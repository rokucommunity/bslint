import { BscFile, FunctionExpression, BsDiagnosticInput, Identifier, Locatable, isForStatement, isForEachStatement, isIfStatement, isAssignmentStatement, isNamespaceStatement, NamespaceStatement, Expression, isVariableExpression, isBinaryExpression, TokenKind, Scope, CallableContainerMap, DiagnosticSeverity, isLiteralInvalid, isWhileStatement, isCatchStatement, isLabelStatement, isGotoStatement, ParseMode, util, isMethodStatement, isTryCatchStatement, isConditionalCompileStatement, VariableExpression, isBrsFile, isAliasStatement, AliasStatement, WalkMode } from 'brighterscript';
import { LintState, StatementInfo, NarrowingInfo, VarInfo, VarRestriction } from '.';
import { PluginContext } from '../../util';

export enum VarLintError {
    UninitializedVar = 'uninitialized-variable',
    UnsafeIteratorVar = 'unsafe-iterator-variable',
    UnsafeInitialization = 'unsafe-initialization',
    CaseMismatch = 'case-mismatch',
    UnusedVariable = 'unused-variable',
    UnusedParameter = 'unused-parameter'
}

export enum VarLintLegacyError {
    UninitializedVar = 'LINT1001',
    UnsafeIteratorVar = 'LINT1002',
    UnsafeInitialization = 'LINT1003',
    CaseMismatch = 'LINT1004',
    UnusedVariable = 'LINT1005',
    UnusedParameter = 'LINT1006'
}

enum ValidationKind {
    Assignment = 'Assignment',
    UninitializedVar = 'UninitializedVar',
    Unsafe = 'Unsafe'
}


export const VarTrackingMessages = {
    varCasing: (curr: VarInfo, name: NamedLocatable) => ({
        severity: DiagnosticSeverity.Warning,
        source: 'bslint',
        code: VarLintError.CaseMismatch,
        legacyCode: VarLintLegacyError.CaseMismatch,
        message: `Variable '${name.text}' was previously set with a different casing as '${curr.name}'`,
        data: {
            name: curr.name
        }
    }),
    unsafeIterator: (name: string) => ({
        severity: DiagnosticSeverity.Error,
        source: 'bslint',
        code: VarLintError.UnsafeIteratorVar,
        legacyCode: VarLintLegacyError.UnsafeIteratorVar,
        message: `Using iterator variable '${name}' outside loop`
    }),
    unusedVariable: (name: string) => ({
        severity: DiagnosticSeverity.Warning,
        source: 'bslint',
        code: VarLintError.UnusedVariable,
        legacyCode: VarLintLegacyError.UnusedVariable,
        message: `Variable '${name}' is set but value is never used`
    }),
    unsafeInitialization: (name: string) => ({
        severity: DiagnosticSeverity.Error,
        source: 'bslint',
        code: VarLintError.UnsafeInitialization,
        legacyCode: VarLintLegacyError.UnsafeInitialization,
        message: `Not all the code paths assign '${name}'`
    }),
    uninitializedVariable: (name: string, scopeName: string) => ({
        severity: DiagnosticSeverity.Error,
        source: 'bslint',
        code: VarLintError.UninitializedVar,
        legacyCode: VarLintLegacyError.UninitializedVar,
        message: `Using uninitialised variable '${name}' when this file is included in scope '${scopeName}'`
    })
};


/**
 * A token-like item with a name and a position, such as an `Identifier` or a `NarrowingInfo`
 */
type NamedLocatable = Pick<Identifier, 'text'> & Locatable;

interface ValidationInfo {
    kind: ValidationKind;
    name: string;
    local?: VarInfo;
    locatable: Locatable;
    namespace?: NamespaceStatement;
}

const deferredValidation: Map<string, ValidationInfo[]> = new Map();

function getDeferred(file: BscFile) {
    return deferredValidation.get(file.srcPath);
}

export function resetVarContext(file: BscFile) {
    deferredValidation.set(file.srcPath, []);
}

export function createVarLinter(
    lintContext: PluginContext,
    file: BscFile,
    fun: FunctionExpression,
    state: LintState,
    diagnostics: BsDiagnosticInput[]
) {
    const { severity } = lintContext;
    const deferred = getDeferred(file);
    let foundLabelAt = 0;

    const args: Map<string, VarInfo> = new Map();
    args.set('m', { name: 'm', locatable: undefined, isParam: true, isUnsafe: false, isUsed: true });
    fun.parameters.forEach((p) => {
        const name = p.tokens.name.text;
        args.set(name.toLowerCase(), { name: name, locatable: p.tokens.name, isParam: true, isUnsafe: false, isUsed: false });
    });

    if (isMethodStatement(fun.parent)) {
        args.set('super', { name: 'super', locatable: undefined, isParam: true, isUnsafe: false, isUsed: true });
    }

    function verifyVarCasing(curr: VarInfo, name: NamedLocatable) {
        if (curr && curr.name !== name.text) {
            diagnostics.push({
                ...VarTrackingMessages.varCasing(curr, name),
                severity: severity.caseSensitivity,
                location: name
            });
        }
    }

    function setLocal(parent: StatementInfo, name: NamedLocatable, restriction?: VarRestriction): VarInfo {
        if (!name) {
            return;
        }
        const key = name.text.toLowerCase();
        const arg = args.get(key);
        const local = {
            name: name.text,
            locatable: name,
            parent: parent,
            restriction: restriction,
            metBranches: 1,
            isUnsafe: false,
            isUsed: false
        };
        if (arg) {
            verifyVarCasing(arg, name);
            return local;
        }

        if (!parent.locals) {
            parent.locals = new Map();
        } else {
            verifyVarCasing(parent.locals.get(key), name);
        }
        parent.locals.set(key, local);

        deferred.push({
            kind: ValidationKind.Assignment,
            name: name.text,
            local: local,
            locatable: name
        });

        return local;
    }

    function findLocal(name: string): VarInfo | undefined {
        const key = name.toLowerCase();
        const arg = args.get(key);
        if (arg) {
            return arg;
        }
        const { parent, blocks, stack } = state;

        if (parent?.locals?.has(key)) {
            return parent.locals.get(key);
        }
        for (let i = stack.length - 2; i >= 0; i--) {
            const block = blocks.get(stack[i]);
            const local = block?.locals?.get(key);
            if (local) {
                return local;
            }
        }
        return undefined;
    }

    // A local was found but it is considered unsafe (e.g. set in an if branch)
    // Found out whether a parent has this variable set safely
    function findSafeLocal(name: string): VarInfo | undefined {
        const key = name.toLowerCase();
        const { blocks, stack } = state;
        if (stack.length < 2) {
            return undefined;
        }
        for (let i = stack.length - 2; i >= 0; i--) {
            const block = blocks.get(stack[i]);
            const local = block?.locals?.get(key);
            // if partial, look up higher in the scope for a non-partial
            if (local && !local.isUnsafe) {
                return local;
            }
        }
    }

    function openBlock(block: StatementInfo) {
        const { stat } = block;
        if (isForStatement(stat)) {
            // for iterator will be declared by the next assignement statement
        } else if (isForEachStatement(stat)) {
            // declare `for each` iterator variable
            setLocal(block, stat.tokens.item, VarRestriction.Iterator);
        } else if (state.parent?.narrows) {
            narrowBlock(block);
        }
    }

    function narrowBlock(block: StatementInfo) {
        const { parent } = state;
        const { stat } = block;

        if (isIfStatement(stat) && isIfStatement(parent.stat)) {
            block.narrows = parent?.narrows;
            return;
        }

        parent?.narrows?.forEach(narrow => {
            if (narrow.block === stat) {
                setLocal(block, narrow).narrowed = narrow;
            } else {
                // opposite narrowing for other branches
                setLocal(block, narrow).narrowed = {
                    ...narrow,
                    type: narrow.type === 'invalid' ? 'valid' : 'invalid'
                };
            }
        });
    }

    function visitStatement(curr: StatementInfo) {
        const { stat } = curr;
        if (isAssignmentStatement(stat) && state.parent) {
            // value = stat.value;
            setLocal(state.parent, stat.tokens.name, isForStatement(state.parent.stat) ? VarRestriction.Iterator : undefined);
        } else if (isCatchStatement(stat) && state.parent) {
            setLocal(curr, (stat.exceptionVariableExpression as VariableExpression)?.tokens?.name, VarRestriction.CatchedError);
        } else if (isLabelStatement(stat) && !foundLabelAt) {
            foundLabelAt = util.getStartPosition(stat).line;
        } else if (foundLabelAt && isGotoStatement(stat) && state.parent) {
            // To avoid false positives when finding a goto statement,
            // very generously mark as used all unused variables after 1st found label line.
            // This isn't accurate but tracking usage across goto jumps is tricky
            const { stack, blocks } = state;
            const labelLine = foundLabelAt;
            for (let i = state.stack.length - 1; i >= 0; i--) {
                const block = blocks.get(stack[i]);
                block?.locals?.forEach(local => {
                    if (util.getStartPosition(local.locatable)?.line > labelLine) {
                        local.isUsed = true;
                    }
                });
            }
        }
    }

    function closeBlock(closed: StatementInfo) {
        const { locals, returns } = closed;
        // a conditional compile statement only has one live branch
        const branches = closed.branches - (isConditionalCompileStatement(closed.stat) ? 1 : 0);
        const { parent } = state;
        if (!parent) {
            // always finalize when closing the function body (no parent)
            // this ensures parameters are checked even if there are no local variables
            finalize(locals ?? new Map());
            return;
        }
        if (!locals) {
            return;
        }
        // when closing a branched statement, evaluate vars with partial branches covered
        if (branches > 1) {
            locals.forEach((local) => {
                if (local.metBranches !== branches) {
                    local.isUnsafe = true;
                }
                local.metBranches = 1;
            });
        } else if (isIfStatement(parent.stat)) {
            locals.forEach(local => {
                // keep narrowed vars if we `return` the invalid branch
                if (local.narrowed) {
                    if (!returns || local.narrowed.type === 'valid') {
                        locals.delete(local.name.toLowerCase());
                    }
                }
            });
        } else if (isCatchStatement(closed.stat)) {
            locals.forEach(local => {
                // drop error variable
                if (local.restriction === VarRestriction.CatchedError) {
                    locals.delete(local.name.toLowerCase());
                }
            });
        }
        // move locals to parent
        const isLoop = isForStatement(closed.stat) || isForEachStatement(closed.stat) || isWhileStatement(closed.stat);
        if (!parent.locals) {
            if (isLoop) {
                locals.forEach(markLoopCarriedLocalUsed);
            }
            parent.locals = locals;
        } else {
            const isParentBranched = isIfStatement(parent.stat) || isTryCatchStatement(parent.stat) || isConditionalCompileStatement(parent.stat);
            locals.forEach((local, name) => {
                const parentLocal = parent.locals.get(name);
                // if var is an iterator var, flag as partial
                if (local.restriction) {
                    local.isUnsafe = true;
                }
                // combine attributes / met branches
                if (isParentBranched) {
                    if (parentLocal) {
                        local.isUnsafe = parentLocal.isUnsafe || local.isUnsafe;
                        local.metBranches = (parentLocal.metBranches ?? 0) + 1;
                    }
                } else if (parentLocal && !parentLocal.isUnsafe) {
                    local.isUnsafe = false;
                }
                if (parentLocal?.restriction) {
                    local.restriction = parentLocal.restriction;
                }
                if (isLoop) {
                    markLoopCarriedLocalUsed(local);
                }
                parent.locals.set(name, local);
            });
        }
    }

    function markLoopCarriedLocalUsed(local: VarInfo) {
        if (!local.isUsed) {
            // avoid false positive if a local set in a loop isn't used
            const someParentLocal = findLocal(local.name);
            if (someParentLocal?.isUsed) {
                local.isUsed = true;
            }
        }
    }

    // A read resolves to the nearest local, which may belong to a sibling branch merged onto an if or try/catch block.
    // Also mark the same-named locals that the read can reach through enclosing if/try blocks, stopping at the first other block.
    function markEnclosingBranchLocalsUsed(name: string) {
        const key = name.toLowerCase();
        const { parent, blocks, stack } = state;
        const enclosingBlocks = [parent, ...stack.slice(0, -1).reverse().map(statement => blocks.get(statement))];
        for (const block of enclosingBlocks) {
            const enclosingLocal = block?.locals?.get(key);
            if (enclosingLocal) {
                enclosingLocal.isUsed = true;
                if (!isIfStatement(block.stat) && !isTryCatchStatement(block.stat)) {
                    break;
                }
            }
        }
    }

    // `markUsedOnly` is set for code in inactive conditional compilation blocks: reads mark known variables
    // as used, but nothing is reported for them
    function visitExpression(expr: Expression, parent: Expression, curr: StatementInfo, markUsedOnly = false) {
        if (isVariableExpression(expr) && !util.isInTypeExpression(expr)) {
            const name = expr.tokens.name.text;
            if (name === 'm') {
                return;
            }

            if (markUsedOnly) {
                const usedLocal = findLocal(name);
                if (usedLocal) {
                    usedLocal.isUsed = true;
                    markEnclosingBranchLocalsUsed(name);
                }
                return;
            }

            const local = findLocal(name);
            if (!local) {
                deferred.push({
                    kind: ValidationKind.UninitializedVar,
                    name: name,
                    locatable: expr,
                    namespace: expr.findAncestor<NamespaceStatement>(isNamespaceStatement)
                });
                return;
            } else {
                local.isUsed = true;
                markEnclosingBranchLocalsUsed(name);
                verifyVarCasing(local, expr.tokens.name);
            }

            if (local.isUnsafe && !findSafeLocal(name)) {
                if (local.restriction) {
                    diagnostics.push({
                        ...VarTrackingMessages.unsafeIterator(name),
                        severity: severity.unsafeIterators,
                        location: expr
                    });
                } else if (!isNarrowing(local, expr, parent, curr)) {
                    diagnostics.push({
                        ...VarTrackingMessages.unsafeInitialization(name),
                        severity: severity.unsafePathLoop, // should this be severity.assignAllPath?
                        location: expr
                    });
                }
            }
        }
    }

    function isNarrowing(local: VarInfo, expr: Expression, parent: Expression, curr: StatementInfo): boolean {
        // Are we inside an `if/elseif` statement condition?
        if (!isIfStatement(curr.stat)) {
            return false;
        }
        const block = curr.stat.thenBranch;
        // look for a statement testing whether variable is `invalid`,
        // like `if x <> invalid` or `else if x = invalid`
        if (!isBinaryExpression(parent) || !(isLiteralInvalid(parent.left) || isLiteralInvalid(parent.right))) {
            // maybe the variable was narrowed as part of the condition
            // e.g. 2nd condition in: if x <> invalid and x.y = z
            return curr.narrows?.some(narrow => narrow.text === local.name);
        }
        const operator = parent.tokens.operator.kind;
        if (operator !== TokenKind.Equal && operator !== TokenKind.LessGreater) {
            return false;
        }
        const narrow: NarrowingInfo = {
            text: local.name,
            startPosition: local.locatable?.startPosition,
            endPosition: local.locatable?.endPosition,
            sourceInfo: local.locatable?.sourceInfo,
            type: operator === TokenKind.Equal ? 'invalid' : 'valid',
            block
        };
        if (!curr.narrows) {
            curr.narrows = [];
        }
        curr.narrows.push(narrow);
        return true;
    }

    function finalize(locals: Map<string, VarInfo>) {
        locals.forEach(local => {
            if (!local.isUsed && !local.restriction) {
                diagnostics.push({
                    ...VarTrackingMessages.unusedVariable(local.name),
                    severity: severity.unusedVariable,
                    location: local.locatable
                });
            }
        });

        args.forEach(arg => {
            // treat a leading underscore as an intentionally unused parameter
            if (!arg.isUsed && !arg.name.startsWith('_')) {
                diagnostics.push({
                    severity: severity.unusedParameter,
                    code: VarLintError.UnusedParameter,
                    legacyCode: VarLintLegacyError.UnusedParameter,
                    message: `Parameter '${arg.name}' is set but value is never used`,
                    location: arg.locatable
                });
            }
        });
    }

    return {
        openBlock: openBlock,
        closeBlock: closeBlock,
        visitStatement: visitStatement,
        visitExpression: visitExpression
    };
}

export function runDeferredValidation(
    lintContext: PluginContext,
    scope: Scope,
    files: BscFile[],
    callables: CallableContainerMap
) {
    const topLevelVars = buildTopLevelVars(scope, lintContext.globals);
    const diagnostics: BsDiagnosticInput[] = [];
    files.forEach((file) => {
        const deferred = deferredValidation.get(file.srcPath);
        if (deferred) {
            deferredVarLinter(scope, file, callables, topLevelVars, deferred, diagnostics);
        }
    });
    return diagnostics;
}

/**
 * Get a list of all top level variables available in the scope
 */
function buildTopLevelVars(scope: Scope, globals: string[]) {
    // lookups for namespaces, classes, enums, etc...
    // to add them to the topLevel so that they don't get marked as unused.
    const toplevel = new Set<string>(globals);

    for (const namespace of scope.getAllNamespaceStatements()) {
        toplevel.add(getRootNamespaceName(namespace).toLowerCase()); // keep root of namespace
    }
    for (const [, cls] of scope.getClassMap()) {
        toplevel.add(cls.item.tokens.name.text.toLowerCase());
    }
    for (const [, enm] of scope.getEnumMap()) {
        toplevel.add(enm.item.name.toLowerCase());
    }
    for (const [, cnst] of scope.getConstMap()) {
        toplevel.add(cnst.item.name.toLowerCase());
    }
    return toplevel;
}

function deferredVarLinter(
    scope: Scope,
    file: BscFile,
    callables: CallableContainerMap,
    toplevel: Set<string>,
    deferred: ValidationInfo[],
    diagnostics: BsDiagnosticInput[]
) {
    const fileAliases = getFileAliasNames(file);
    deferred.forEach(({ kind, name, locatable, namespace }) => {
        const key = name?.toLowerCase();
        let hasCallable = key ? callables.has(key) || toplevel.has(key) || fileAliases.has(key) : false;
        if (key && !hasCallable && namespace) {
            // check if this could be a callable in the current namespace
            const keyUnderNamespace = `${namespace.getName(ParseMode.BrightScript)}_${key}`.toLowerCase();
            hasCallable = callables.has(keyUnderNamespace);
        }
        switch (kind) {
            case ValidationKind.UninitializedVar:
                if (!hasCallable) {
                    diagnostics.push({
                        ...VarTrackingMessages.uninitializedVariable(name, scope.name),
                        severity: DiagnosticSeverity.Error,
                        location: locatable
                    });
                }
                // TODO else test case
                break;
            case ValidationKind.Assignment:
                break;
            case ValidationKind.Unsafe:
                break;
        }
    });
}

/**
 * Get the (lower-cased) names declared by `alias` statements in a file.
 * Aliases are file-scoped in bsc, so they must not be added to the scope-wide top level vars.
 */
function getFileAliasNames(file: BscFile) {
    const names = new Set<string>();
    if (isBrsFile(file)) {
        for (const stmt of file.ast.findChildren<AliasStatement>(isAliasStatement, { walkMode: WalkMode.visitStatements })) {
            const name = stmt.tokens.name?.text;
            if (name) {
                names.add(name.toLowerCase());
            }
        }
    }
    return names;
}

/**
 * Get the leftmost part of the namespace name. (i.e. `alpha` from `alpha.beta.charlie`) by walking
 * up the namespace chain until we get to the very topmost namespace. Then grabbing the leftmost token's name.
 *
 */
export function getRootNamespaceName(namespace: NamespaceStatement) {
    const nameParts = namespace.getNameParts();
    return nameParts[0].text;
}
