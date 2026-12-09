import * as fs from 'fs';
import { expect } from 'chai';
import { AALiteralExpression, AfterProvideProgramEvent, AssignmentStatement, BrsFile, DiagnosticSeverity, FunctionStatement, ParseMode, Parser, Program, util } from 'brighterscript';
import Linter from '../../Linter';
import CodeStyle, { collectWrappingAAMembersIndexes } from './index';
import bslintFactory, { BsLintConfig } from '../../index';
import { bscCompat, createContext, PluginWrapperContext } from '../../util';
import { expectDiagnostics, expectDiagnosticsFmt, fmtDiagnostics } from '../../testHelpers.spec';
import { messages } from './diagnosticMessages';
import { getFixes } from './styleFixes';
import { applyEdits } from '../../textEdit';

describe('codeStyle', () => {
    let linter: Linter;
    let lintContext: PluginWrapperContext;
    let program: Program;

    const project1 = {
        rootDir: 'test/project1'
    };

    /**
     * By default, all rules are off. So turn on the ones you care about for this test
     */
    function init(rules?: BsLintConfig['rules']) {
        program = new Program({
            rules: {
                'assign-all-paths': 'off',
                'unsafe-path-loop': 'off',
                'unsafe-iterators': 'off',
                'case-sensitivity': 'off',
                'unused-variable': 'off',
                'unused-parameter': 'off',
                'consistent-return': 'off',
                'no-stop': 'off',
                'inline-if-style': 'off',
                'block-if-style': 'off',
                'condition-style': 'off',
                'named-function-style': 'off',
                'anon-function-style': 'off',
                'aa-comma-style': 'off',
                'type-annotations': 'off',
                'no-print': 'off',
                'sorted-imports': 'off',
                'no-todo': 'off',
                'todo-pattern': 'off',
                'eol-last': 'off',
                'color-format': 'off',
                'color-case': 'off',
                'color-alpha': 'off',
                'color-alpha-defaults': 'off',
                'color-cert': 'off',
                'no-regex-duplicates': 'off',
                'for-terminator-style': 'off',
                'prefer-dot-access': 'off',
                ...(rules ?? {})
            }
        } as BsLintConfig);
        program.plugins.add(bslintFactory());
        program.plugins.emit('afterProvideProgram', { builder: {} as any, program: program });
        return program;
    }

    beforeEach(() => {
        linter = new Linter();
        init();

        linter.builder.plugins.add({
            name: 'test',
            afterProvideProgram: (event: AfterProvideProgramEvent) => {
                const { program } = event;
                lintContext = createContext(program);
                const codeStyle = new CodeStyle(lintContext);
                program.plugins.add(codeStyle);
            }
        });
    });

    describe('validate inline if', () => {
        it('allows anything when set to off', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/inline-if.brs'],
                rules: {
                    'inline-if-style': 'off',
                    'block-if-style': 'off',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);
        });

        it('disallow inline if when set to never', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/inline-if.brs'],
                rules: {
                    'inline-if-style': 'never',
                    'block-if-style': 'off',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `02:inline-if-found:Code style: no inline if statement allowed`,
                `06:inline-if-found:Code style: no inline if statement allowed`
            ];
            expect(actual).deep.equal(expected);
        });

        it('require `then` for inline if', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/inline-if.brs'],
                rules: {
                    'inline-if-style': 'then',
                    'block-if-style': 'off',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `06:missing-inline-if-then:Code style: add 'then' keyword`
            ];
            expect(actual).deep.equal(expected);
        });

        it('disallow `then` for inline if', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/inline-if.brs'],
                rules: {
                    'inline-if-style': 'no-then',
                    'block-if-style': 'off',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `02:inline-if-then-found:Code style: remove 'then' keyword`
            ];
            expect(actual).deep.equal(expected);
        });
    });

    describe('validate block if', () => {

        it('allows anything when set to off', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/block-if.brs'],
                rules: {
                    'inline-if-style': 'off',
                    'block-if-style': 'off',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);
        });

        it('require `then` for block if', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/block-if.brs'],
                rules: {
                    'inline-if-style': 'off',
                    'block-if-style': 'then',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `10:missing-block-if-then:Code style: add 'then' keyword`,
                `12:missing-block-if-then:Code style: add 'then' keyword`
            ];
            expect(actual).deep.equal(expected);
        });

        it('disallow `then` for block if', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/block-if.brs'],
                rules: {
                    'inline-if-style': 'off',
                    'block-if-style': 'no-then',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `02:block-if-then-found:Code style: remove 'then' keyword`,
                `04:block-if-then-found:Code style: remove 'then' keyword`
            ];
            expect(actual).deep.equal(expected);
        });
    });

    describe('validate condition style', () => {

        it('allows anything when set to off', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/conditions.brs'],
                rules: {
                    'inline-if-style': 'off',
                    'block-if-style': 'off',
                    'condition-style': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);
        });

        it('requires parenthesis around conditions', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/conditions.brs'],
                rules: {
                    'inline-if-style': 'off',
                    'block-if-style': 'off',
                    'condition-style': 'group',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `03:missing-condition-group:Code style: add parenthesis around condition`,
                `05:missing-condition-group:Code style: add parenthesis around condition`
            ];
            expect(actual).deep.equal(expected);
        });

        it('disallow parenthesis around conditions', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/conditions.brs'],
                rules: {
                    'inline-if-style': 'off',
                    'block-if-style': 'off',
                    'condition-style': 'no-group',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `12:condition-group-found:Code style: remove parenthesis around condition`,
                `14:condition-group-found:Code style: remove parenthesis around condition`
            ];
            expect(actual).deep.equal(expected);
        });
    });

    describe('validate for terminator style', () => {
        const mixedSource = `
            sub test()
                for i = 0 to 5
                    print i
                end for

                for i = 0 to 5
                    print i
                next

                for each x in [1, 2, 3]
                    print x
                end for

                for each x in [1, 2, 3]
                    print x
                next

                while true
                    print "loop"
                end while

                for i = 0 to 2
                    for j = 0 to 2
                        print j
                    next
                end for
            end sub
        `;

        it('does nothing when set to off', () => {
            init({ 'for-terminator-style': 'off' });
            program.setFile('source/main.brs', mixedSource);
            program.validate();
            expectDiagnosticsFmt(program, []);
        });

        it(`flags 'next' under end-for mode (default)`, () => {
            init({ 'for-terminator-style': 'end-for' });
            program.setFile('source/main.brs', mixedSource);
            program.validate();
            expectDiagnosticsFmt(program, [
                `09:missing-end-for:Code style: expected 'end for' terminator`,
                `17:missing-end-for:Code style: expected 'end for' terminator`,
                `26:missing-end-for:Code style: expected 'end for' terminator`
            ]);
        });

        it(`flags 'end for' under next mode`, () => {
            init({ 'for-terminator-style': 'next' });
            program.setFile('source/main.brs', mixedSource);
            program.validate();
            expectDiagnosticsFmt(program, [
                `05:missing-next:Code style: expected 'next' terminator`,
                `13:missing-next:Code style: expected 'next' terminator`,
                `27:missing-next:Code style: expected 'next' terminator`
            ]);
        });

        it('never flags while loops regardless of mode', () => {
            for (const mode of ['end-for', 'next', 'off'] as const) {
                init({ 'for-terminator-style': mode });
                program.setFile('source/main.brs', `
                    sub test()
                        while true
                            print "loop"
                        end while
                    end sub
                `);
                program.validate();
                expectDiagnosticsFmt(program, []);
            }
        });

        it('flags nested loops independently', () => {
            // outer `end for` and inner `next` under end-for mode → only inner is flagged
            init({ 'for-terminator-style': 'end-for' });
            program.setFile('source/main.brs', `
                sub test()
                    for i = 0 to 2
                        for j = 0 to 2
                            print j
                        next
                    end for
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                `06:missing-end-for:Code style: expected 'end for' terminator`
            ]);
        });

        function applyAllFixes(src: string, code: string): string {
            const diagnostics = program.getDiagnostics().filter(d => d.code === code || d.legacyCode === code);
            const allChanges = diagnostics.flatMap(d => getFixes(d as any).changes);
            return applyEdits(src, allChanges);
        }

        it(`fix replaces 'next' with 'end for' under end-for mode`, () => {
            init({ 'for-terminator-style': 'end-for' });
            program.setFile('source/main.brs', mixedSource);
            program.validate();

            const fixed = applyAllFixes(mixedSource, 'missing-end-for');
            const expected = `
            sub test()
                for i = 0 to 5
                    print i
                end for

                for i = 0 to 5
                    print i
                end for

                for each x in [1, 2, 3]
                    print x
                end for

                for each x in [1, 2, 3]
                    print x
                end for

                while true
                    print "loop"
                end while

                for i = 0 to 2
                    for j = 0 to 2
                        print j
                    end for
                end for
            end sub
        `;
            expect(fixed).to.equal(expected);
        });

        it(`fix replaces 'end for' with 'next' under next mode`, () => {
            init({ 'for-terminator-style': 'next' });
            program.setFile('source/main.brs', mixedSource);
            program.validate();

            const fixed = applyAllFixes(mixedSource, 'missing-next');
            const expected = `
            sub test()
                for i = 0 to 5
                    print i
                next

                for i = 0 to 5
                    print i
                next

                for each x in [1, 2, 3]
                    print x
                next

                for each x in [1, 2, 3]
                    print x
                next

                while true
                    print "loop"
                end while

                for i = 0 to 2
                    for j = 0 to 2
                        print j
                    next
                next
            end sub
        `;
            expect(fixed).to.equal(expected);
        });

        it('fix preserves indentation and trailing comment', () => {
            init({ 'for-terminator-style': 'end-for' });
            const src = `
                sub test()
                    for i = 0 to 2
                        print i
                    next ' done iterating
                end sub
            `;
            program.setFile('source/main.brs', src);
            program.validate();

            const fixed = applyAllFixes(src, 'missing-end-for');
            // 'next' replaced in place; preceding indent and trailing comment stay
            expect(fixed).to.contain(`                    end for ' done iterating\n`);
        });

        it(`fix on nested loops only touches the targeted terminator`, () => {
            init({ 'for-terminator-style': 'end-for' });
            const src = `
                sub test()
                    for i = 0 to 2
                        for j = 0 to 2
                            print j
                        next
                    end for
                end sub
            `;
            program.setFile('source/main.brs', src);
            program.validate();

            const fixed = applyAllFixes(src, 'missing-end-for');
            // outer 'end for' was already correct; inner 'next' became 'end for'
            const innerEndFor = fixed.indexOf('                        end for');
            const outerEndFor = fixed.indexOf('                    end for');
            expect(innerEndFor).to.be.greaterThan(0);
            expect(outerEndFor).to.be.greaterThan(0);
            expect(fixed).to.not.contain('next');
        });
    });

    describe('validate function style', () => {
        it('enforce no-function style', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/function-style.brs'],
                rules: {
                    'named-function-style': 'no-function',
                    'anon-function-style': 'no-function',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `08:missing-sub-keyword:Code style: expected 'sub' keyword (always use 'sub')`,
                `10:missing-sub-keyword:Code style: expected 'sub' keyword (always use 'sub')`,
                `16:missing-sub-keyword:Code style: expected 'sub' keyword (always use 'sub')`
            ];
            expect(actual).deep.equal(expected);
        });

        it('enforce no-sub style', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/no-sub-style.brs'],
                rules: {
                    'named-function-style': 'no-sub',
                    'anon-function-style': 'no-sub',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `08:missing-function-keyword:Code style: expected 'function' keyword (always use 'function')`,
                `10:missing-function-keyword:Code style: expected 'function' keyword (always use 'function')`
            ];
            expect(actual).deep.equal(expected);
        });

        it('enforce auto style', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/auto-function-style.brs'],
                rules: {
                    'named-function-style': 'auto',
                    'anon-function-style': 'auto',
                    'no-print': 'off'
                },
                diagnosticFilters: [1142]
            } as any);
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `22:missing-function-keyword:Code style: expected 'function' keyword (use 'function' when a value is returned)`,
                `23:missing-function-keyword:Code style: expected 'function' keyword (use 'function' when a value is returned)`,
                `24:return-type-mismatch:Type 'string' is not compatible with declared return type 'void' '`,
                `24:unexpected-return-value:Void sub may not return a value`,
                `26:return-type-mismatch:Type 'string' is not compatible with declared return type 'void' '`,
                `26:unexpected-return-value:Void sub may not return a value`,
                `29:missing-sub-keyword:Code style: expected 'sub' keyword (use 'sub' when no value is returned)`,
                `31:missing-sub-keyword:Code style: expected 'sub' keyword (use 'sub' when no value is returned)`,
                `36:missing-sub-keyword:Code style: expected 'sub' keyword (use 'sub' when no value is returned)`,
                `38:missing-sub-keyword:Code style: expected 'sub' keyword (use 'sub' when no value is returned)`
            ];
            expect(actual).deep.equal(expected);
        });
    });

    describe('type annotations', () => {
        it('do nothing when disabled', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-annotations.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'type-annotations': 'off',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);
        });

        it('enforce return type only', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-annotations.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'type-annotations': 'return',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `05:missing-return-type:Strictness: function should declare the return type`
            ];
            expect(actual).deep.equal(expected);
            // should only highlight the function name
            expect(diagnostics[0].location.range).to.eql(
                util.createRange(4, 0, 4, 8)
            );
        });

        it('enforce arguments type only', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-annotations.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'type-annotations': 'args',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `01:missing-type:Strictness: type annotation required`,
                `05:missing-type:Strictness: type annotation required`,
                `13:missing-type:Strictness: type annotation required`
            ];
            expect(actual).deep.equal(expected);
        });

        it('enforce all annotations', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-annotations.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'type-annotations': 'all',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `01:missing-type:Strictness: type annotation required`,
                `05:missing-return-type:Strictness: function should declare the return type`,
                `05:missing-type:Strictness: type annotation required`,
                `13:missing-type:Strictness: type annotation required`
            ];
            expect(actual).deep.equal(expected);
        });

        it('allows implicit type definitions with default values', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-annotations-implicit.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'type-annotations': 'all-allow-implicit',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `01:missing-type:Strictness: type annotation required`,
                `05:missing-return-type:Strictness: function should declare the return type`,
                `05:missing-type:Strictness: type annotation required`,
                `17:missing-return-type:Strictness: function should declare the return type`
            ];
            expect(actual).deep.equal(expected);
        });


        it('allows implicit type definitions with default values for args only', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-annotations-implicit.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'type-annotations': 'args-allow-implicit',
                    'no-print': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `01:missing-type:Strictness: type annotation required`,
                `05:missing-type:Strictness: type annotation required`
            ];
            expect(actual).deep.equal(expected);
        });

    });

    it('enforce no print', async () => {
        const diagnostics = await linter.run({
            ...project1,
            files: ['source/no-print.brs'],
            rules: {
                'no-print': 'error'
            }
        });
        const actual = fmtDiagnostics(diagnostics);
        const expected = [
            `02:no-print:Code style: Avoid using direct Print statements`,
            `03:no-print:Code style: Avoid using direct Print statements`
        ];
        expect(actual).deep.equal(expected);
    });

    it('does not crash when node has no leadingTrivia', () => {
        (program.options as any).rules['consistent-return'] = 'error';
        const file = program.setFile<BrsFile>('source/main.bs', `
            'comment
            sub test()
            end sub

            'TODO
            sub test2()
            end sub
        `);
        (file.ast.statements[0] as FunctionStatement).func.tokens.functionType.leadingTrivia = undefined;
        program.validate();
        const codeStyle = new CodeStyle(createContext(program));
        codeStyle.validateBrsFile(file);
    });

    describe('enforce no todo', () => {
        it('default todo pattern', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/no-todo.brs'],
                rules: {
                    'no-todo': 'error'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `02:no-todo:Code style: Avoid using TODO comments`,
                `04:no-todo:Code style: Avoid using TODO comments`,
                `06:no-todo:Code style: Avoid using TODO comments`,
                `08:no-todo:Code style: Avoid using TODO comments`,
                '10:no-todo:Code style: Avoid using TODO comments',
                '12:no-todo:Code style: Avoid using TODO comments'
            ];
            expect(actual).deep.equal(expected);
        });

        it('modified todo pattern', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/no-todo.brs'],
                rules: {
                    'no-todo': 'error',
                    'todo-pattern': 'PLEASEFIX'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = ['19:no-todo:Code style: Avoid using TODO comments'];
            expect(actual).deep.equal(expected);
        });
    });
    it('enforce no stop', async () => {
        const diagnostics = await linter.run({
            ...project1,
            files: ['source/no-stop.brs'],
            // Should be warn by default
            rules: {
                'no-stop': 'error'
            }
        });
        const actual = fmtDiagnostics(diagnostics);
        const expected = [
            `03:no-stop:Code style: STOP statements are not allowed in published applications`
        ];
        expect(actual).deep.equal(expected);
    });

    describe('validate sorted imports', () => {
        it('flags imports that are out of order within their group', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: [
                    'source/sorted-imports.bs',
                    'source/imports/a.bs',
                    'source/imports/b.bs',
                    'source/imports/c.bs',
                    'source/imports/d.bs',
                    'source/imports/e.bs'
                ],
                rules: {
                    'sorted-imports': 'error'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `03:unsorted-import:Code style: imports should be sorted alphabetically within their group`,
                `08:unsorted-import:Code style: imports should be sorted alphabetically within their group`
            ];
            expect(actual).deep.equal(expected);
        });

        it('allows imports that are already sorted within their group', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: [
                    'source/sorted-imports-ok.bs',
                    'source/imports/a.bs',
                    'source/imports/b.bs',
                    'source/imports/c.bs',
                    'source/imports/d.bs',
                    'source/imports/e.bs'
                ],
                rules: {
                    'sorted-imports': 'error'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            expect(actual).deep.equal([]);
        });

        it('allows anything when set to off', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: [
                    'source/sorted-imports.bs',
                    'source/imports/a.bs',
                    'source/imports/b.bs',
                    'source/imports/c.bs',
                    'source/imports/d.bs',
                    'source/imports/e.bs'
                ],
                rules: {
                    'sorted-imports': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            expect(actual).deep.equal([]);
        });
    });

    describe('enforce eol at end of file', () => {
        it('eol always', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/no-eol-last.brs'],
                rules: {
                    'eol-last': 'always'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `03:missing-eol-last:Code style: File should end with a newline`
            ];
            expect(actual).deep.equal(expected);
        });

        it('eol never', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/eol-last.brs'],
                rules: {
                    'eol-last': 'never'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `03:eol-last-found:Code style: File should not end with a newline`
            ];
            expect(actual).deep.equal(expected);
        });

        it('empty file', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/empty.brs'],
                rules: {
                    'eol-last': 'always'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);
        });

        it('off without eol', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/no-eol-last.brs'],
                rules: {
                    'eol-last': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);
        });

        it('off with eol', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/eol-last.brs'],
                rules: {
                    'eol-last': 'off'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);
        });
    });

    it('enforce no assocarray component field type', async () => {
        const diagnostics = await linter.run({
            ...project1,
            files: ['components/interfaceTest.xml'],
            rules: {
                'no-assocarray-component-field-type': 'info'
            }
        } as any);
        const actual = fmtDiagnostics(diagnostics);
        const expected = [
            `06:no-assocarray-field-type:Avoid using field type 'assocarray'`,
            `07:no-assocarray-field-type:Avoid using field type 'assocarray'`
        ];
        expect(actual).deep.equal(expected);
    });

    it('enforce no array component field type', async () => {
        const diagnostics = await linter.run({
            ...project1,
            files: ['components/interfaceTest.xml'],
            rules: {
                'no-array-component-field-type': 'info'
            }
        } as any);
        const actual = fmtDiagnostics(diagnostics);
        const expected = [
            `04:no-array-field-type:Avoid using field type 'array'`,
            `08:no-array-field-type:Avoid using field type 'array'`
        ];
        expect(actual).deep.equal(expected);
    });

    describe('component rules moved from brighterscript', () => {
        const reportsDiagnostic = bscCompat.reportsDiagnostic;

        beforeEach(() => {
            // brighterscript v1 no longer reports these, so bslint does
            bscCompat.reportsDiagnostic = () => false;
        });

        afterEach(() => {
            bscCompat.reportsDiagnostic = reportsDiagnostic;
        });

        function lines(...items: string[]) {
            return items.join('\n');
        }

        function getLintDiagnostics(code: string) {
            return program.getDiagnostics().filter(d => d.source === 'bslint' && d.code === code);
        }

        // only bslint's own fixes (brighterscript also adds `bs:disable` actions)
        function getCodeActions(srcPath: string, line: number, character: number) {
            return program.getCodeActions(srcPath, util.createRange(line, character, line, character))
                .filter(a => a.title.startsWith('Code style:') || a.title.startsWith('Fix all: Code style:'));
        }

        function getEdits(action: { edit?: { changes?: Record<string, { range: unknown; newText: string }[]> } }) {
            return Object.values(action.edit.changes).flat();
        }

        function applyAllFixes(src: string, code: string): string {
            const allChanges = getLintDiagnostics(code).flatMap(d => getFixes(d as any).changes);
            return applyEdits(src, allChanges);
        }

        describe('no-redundant-script-import', () => {
            const parentXml = lines(
                '<?xml version="1.0" encoding="utf-8" ?>',
                '<component name="ParentScene" extends="Scene">',
                '    <script type="text/brightscript" uri="pkg:/source/lib1.brs" />',
                '    <script type="text/brightscript" uri="pkg:/source/lib2.brs" />',
                '</component>'
            );
            const childXml = lines(
                '<?xml version="1.0" encoding="utf-8" ?>',
                '<component name="ChildScene" extends="ParentScene">',
                '    <script type="text/brightscript" uri="pkg:/source/lib1.brs" />',
                '    <script type="text/brightscript" uri="pkg:/source/child.brs" />',
                '</component>'
            );

            function setFiles(child = childXml) {
                program.setFile('components/parent.xml', parentXml);
                program.setFile('source/lib1.brs', '');
                program.setFile('source/lib2.brs', '');
                program.setFile('source/child.brs', '');
                program.setFile('components/child.xml', child);
            }

            it('flags a script already imported by the parent', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                expectDiagnostics(getLintDiagnostics('no-redundant-script-import'), [{
                    code: 'no-redundant-script-import',
                    severity: DiagnosticSeverity.Warning,
                    message: `Code style: remove script import already imported by ancestor component 'ParentScene'`,
                    location: {
                        uri: util.pathToUri(program.getFile('components/child.xml').srcPath),
                        range: util.createRange(2, 42, 2, 62)
                    }
                }]);
            });

            it('flags a script imported by a grandparent', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.setFile('components/grandchild.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="GrandchildScene" extends="ChildScene">',
                    '    <script type="text/brightscript" uri="pkg:/source/lib2.brs" />',
                    '</component>'
                ));
                program.validate();
                const diagnostics = getLintDiagnostics('no-redundant-script-import');
                expect(diagnostics.map(d => d.location.uri.split('/').pop()).sort()).to.eql(['child.xml', 'grandchild.xml']);
                expect(diagnostics.find(d => d.location.uri.endsWith('grandchild.xml')).message).to.include(`'ParentScene'`);
            });

            it('does not flag components without a redundant import', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles(lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="ChildScene" extends="ParentScene">',
                    '    <script type="text/brightscript" uri="pkg:/source/child.brs" />',
                    '</component>'
                ));
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(0);
            });

            it('clears the diagnostic when the parent stops importing the script', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(1);

                program.setFile('components/parent.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="ParentScene" extends="Scene">',
                    '    <script type="text/brightscript" uri="pkg:/source/lib2.brs" />',
                    '</component>'
                ));
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(0);
            });

            it('can be turned off', () => {
                init({ 'no-redundant-script-import': 'off' });
                setFiles();
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(0);
            });

            it('does not double-report when brighterscript reports it', () => {
                bscCompat.reportsDiagnostic = () => true;
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(0);
            });

            it('fix removes the redundant import line', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                expect(applyAllFixes(childXml, 'no-redundant-script-import')).to.equal(lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="ChildScene" extends="ParentScene">',
                    '    <script type="text/brightscript" uri="pkg:/source/child.brs" />',
                    '</component>'
                ));
            });

            it('offers a code action to remove the import', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                const actions = getCodeActions('components/child.xml', 2, 50);
                expect(actions.map(a => a.title)).to.eql([
                    `Code style: remove script import already imported by ancestor component 'ParentScene'`
                ]);
                expect(getEdits(actions[0])).to.eql([{
                    range: util.createRange(2, 0, 3, 0),
                    newText: ''
                }]);
            });

            it('offers fix-all when there are multiple redundant imports', () => {
                init({ 'no-redundant-script-import': 'warn' });
                const child = lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="ChildScene" extends="ParentScene">',
                    '    <script type="text/brightscript" uri="pkg:/source/lib1.brs" />',
                    '    <script type="text/brightscript" uri="pkg:/source/lib2.brs" />',
                    '</component>'
                );
                setFiles(child);
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(2);

                const actions = getCodeActions('components/child.xml', 2, 50);
                const fixAll = actions.find(a => a.title.startsWith('Fix all:'));
                expect(fixAll).to.not.equal(undefined);
                expect(getEdits(fixAll)).to.have.length(2);

                expect(applyAllFixes(child, 'no-redundant-script-import')).to.equal(lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="ChildScene" extends="ParentScene">',
                    '</component>'
                ));
            });
        });

        describe('missing-component-extends', () => {
            it('flags a component without extends', () => {
                init({ 'missing-component-extends': 'warn' });
                program.setFile('components/comp1.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1">',
                    '</component>'
                ));
                program.validate();
                expectDiagnostics(getLintDiagnostics('missing-component-extends'), [{
                    code: 'missing-component-extends',
                    severity: DiagnosticSeverity.Warning,
                    message: `Code style: add 'extends' attribute (components extend 'Group' by default)`,
                    location: {
                        uri: util.pathToUri(program.getFile('components/comp1.xml').srcPath),
                        range: util.createRange(1, 1, 1, 10)
                    }
                }]);
            });

            it('does not flag a component with extends', () => {
                init({ 'missing-component-extends': 'warn' });
                program.setFile('components/comp1.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1" extends="Group">',
                    '</component>'
                ));
                program.validate();
                expect(getLintDiagnostics('missing-component-extends')).to.have.length(0);
            });

            it('can be turned off', () => {
                init({ 'missing-component-extends': 'off' });
                program.setFile('components/comp1.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1">',
                    '</component>'
                ));
                program.validate();
                expect(getLintDiagnostics('missing-component-extends')).to.have.length(0);
            });

            it('does not double-report when brighterscript reports it', () => {
                bscCompat.reportsDiagnostic = () => true;
                init({ 'missing-component-extends': 'warn' });
                program.setFile('components/comp1.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1">',
                    '</component>'
                ));
                program.validate();
                expect(getLintDiagnostics('missing-component-extends')).to.have.length(0);
            });

            it('suggests Group, Task and ContentNode', () => {
                init({ 'missing-component-extends': 'warn' });
                program.setFile('components/comp1.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1">',
                    '</component>'
                ));
                program.validate();
                const actions = getCodeActions('components/comp1.xml', 1, 5);
                expect(actions.map(a => ({ title: a.title, isPreferred: a.isPreferred, edits: getEdits(a) }))).to.eql([{
                    title: `Code style: add 'extends' attribute (components extend 'Group' by default)`,
                    isPreferred: true,
                    edits: [{ range: util.createRange(1, 23, 1, 23), newText: ' extends="Group"' }]
                }, {
                    title: 'Code style: add extends="Task"',
                    isPreferred: undefined,
                    edits: [{ range: util.createRange(1, 23, 1, 23), newText: ' extends="Task"' }]
                }, {
                    title: 'Code style: add extends="ContentNode"',
                    isPreferred: undefined,
                    edits: [{ range: util.createRange(1, 23, 1, 23), newText: ' extends="ContentNode"' }]
                }]);
            });

            it('inserts extends after the last attribute', () => {
                init({ 'missing-component-extends': 'warn' });
                const src = lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1" attr2="attr3" attr3="attr3">',
                    '</component>'
                );
                program.setFile('components/comp1.xml', src);
                program.validate();
                expect(applyAllFixes(src, 'missing-component-extends')).to.equal(lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1" attr2="attr3" attr3="attr3" extends="Group">',
                    '</component>'
                ));
            });

            it('inserts extends after the tag name when there are no attributes', () => {
                init({ 'missing-component-extends': 'warn' });
                const src = lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component>',
                    '</component>'
                );
                program.setFile('components/comp1.xml', src);
                program.validate();
                expect(applyAllFixes(src, 'missing-component-extends')).to.equal(lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component extends="Group">',
                    '</component>'
                ));
            });
        });

        describe('no-redundant-script-import (codebehind)', () => {
            const codebehindMessage = `Code style: remove script import already auto-imported as the component's codebehind file ('autoImportComponentScript')`;
            const compXml = lines(
                '<?xml version="1.0" encoding="utf-8" ?>',
                '<component name="comp1" extends="Scene">',
                '    <script type="text/brightscript" uri="pkg:/components/comp1.brs" />',
                '    <script type="text/brightscript" uri="pkg:/source/lib.brs" />',
                '</component>'
            );

            function setFiles(autoImportComponentScript = true) {
                program.options.autoImportComponentScript = autoImportComponentScript;
                program.setFile('components/comp1.brs', '');
                program.setFile('source/lib.brs', '');
                program.setFile('components/comp1.xml', compXml);
            }

            it('flags an explicit import of the codebehind file', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                expectDiagnostics(getLintDiagnostics('no-redundant-script-import'), [{
                    code: 'no-redundant-script-import',
                    severity: DiagnosticSeverity.Warning,
                    message: codebehindMessage,
                    location: {
                        uri: util.pathToUri(program.getFile('components/comp1.xml').srcPath),
                        range: util.createRange(2, 42, 2, 67)
                    }
                }]);
            });

            it('does not flag when autoImportComponentScript is disabled', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles(false);
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(0);
            });

            it('can be turned off', () => {
                init({ 'no-redundant-script-import': 'off' });
                setFiles();
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(0);
            });

            it('does not double-report when brighterscript reports it', () => {
                bscCompat.reportsDiagnostic = () => true;
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                expect(getLintDiagnostics('no-redundant-script-import')).to.have.length(0);
            });

            it('fix removes the codebehind import line', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                expect(applyAllFixes(compXml, 'no-redundant-script-import')).to.equal(lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1" extends="Scene">',
                    '    <script type="text/brightscript" uri="pkg:/source/lib.brs" />',
                    '</component>'
                ));
            });

            it('offers a code action to remove the import', () => {
                init({ 'no-redundant-script-import': 'warn' });
                setFiles();
                program.validate();
                const actions = getCodeActions('components/comp1.xml', 2, 50);
                expect(actions.map(a => a.title)).to.eql([codebehindMessage]);
                expect(getEdits(actions[0])).to.eql([{
                    range: util.createRange(2, 0, 3, 0),
                    newText: ''
                }]);
            });

            it('reports an import once when it is both inherited and the codebehind file', () => {
                init({ 'no-redundant-script-import': 'warn' });
                program.options.autoImportComponentScript = true;
                program.setFile('components/comp1.brs', '');
                program.setFile('components/parent.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="ParentScene" extends="Scene">',
                    '    <script type="text/brightscript" uri="pkg:/components/comp1.brs" />',
                    '</component>'
                ));
                program.setFile('components/comp1.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1" extends="ParentScene">',
                    '    <script type="text/brightscript" uri="pkg:/components/comp1.brs" />',
                    '</component>'
                ));
                program.validate();
                const diagnostics = getLintDiagnostics('no-redundant-script-import')
                    .filter(d => d.location.uri.endsWith('comp1.xml'));
                expect(diagnostics.map(d => d.message)).to.eql([
                    `Code style: remove script import already imported by ancestor component 'ParentScene'`
                ]);
            });

            it('fix-all removes inherited and codebehind imports together', () => {
                init({ 'no-redundant-script-import': 'warn' });
                program.options.autoImportComponentScript = true;
                program.setFile('components/comp1.brs', '');
                program.setFile('source/lib.brs', '');
                program.setFile('components/parent.xml', lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="ParentScene" extends="Scene">',
                    '    <script type="text/brightscript" uri="pkg:/source/lib.brs" />',
                    '</component>'
                ));
                const child = lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1" extends="ParentScene">',
                    '    <script type="text/brightscript" uri="pkg:/components/comp1.brs" />',
                    '    <script type="text/brightscript" uri="pkg:/source/lib.brs" />',
                    '</component>'
                );
                program.setFile('components/comp1.xml', child);
                program.validate();

                const fixAll = getCodeActions('components/comp1.xml', 2, 50).find(a => a.title.startsWith('Fix all:'));
                expect(fixAll).to.not.equal(undefined);
                expect(getEdits(fixAll)).to.have.length(2);
                expect(applyAllFixes(child, 'no-redundant-script-import')).to.equal(lines(
                    '<?xml version="1.0" encoding="utf-8" ?>',
                    '<component name="comp1" extends="ParentScene">',
                    '</component>'
                ));
            });
        });
    });

    describe('AA style', () => {
        it('collects wrapping AA members indexes', () => {
            const { statements } = Parser.parse(`
                aa = {}
                aa = {
                    p1: 1
                }
                aa = {
                    p1: 1,
                    p2: 2
                }
                aa = { 'comment
                    p1: 1,
                    'comment
                    p2: 2
                    'comment
                }
                aa = {
                    p1: 1, 'comment
                    p2: 2 'comment
                }
                aa = { p1: 1 }
                aa = { p1: 1, p2: 2 }
                aa = { p1: 1, p2: 2, }
            `, { mode: ParseMode.BrightScript }).ast;
            const indexes = statements.map(s => {
                const assign = s as AssignmentStatement;
                const value: AALiteralExpression = assign.value as AALiteralExpression;
                return collectWrappingAAMembersIndexes(value);
            });
            expect(indexes).to.deep.equal([
                [],
                [0],
                [0, 1],
                [0, 1],
                [0, 1],
                [0],
                [1],
                [1]
            ]);
        });

        it('enforce aa comma, never', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/aa-style.brs'],
                rules: {
                    'aa-comma-style': 'never'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `03:aa-comma-found:Remove optional comma`,
                `04:aa-comma-found:Remove optional comma`,
                `11:aa-comma-found:Remove optional comma`,
                `12:aa-comma-found:Remove optional comma`,
                `13:aa-comma-found:Remove optional comma`,
                `31:aa-comma-found:Remove optional comma`
            ];
            expect(actual).deep.equal(expected);
        });

        it('enforce aa comma, no dangling', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/aa-style.brs'],
                rules: {
                    'aa-comma-style': 'no-dangling'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `13:aa-comma-found:Remove optional comma`,
                `19:missing-aa-comma:Add comma after the expression`,
                `20:missing-aa-comma:Add comma after the expression`,
                `31:aa-comma-found:Remove optional comma`
            ];
            expect(actual).deep.equal(expected);
        });

        it('enforce aa comma, always', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/aa-style.brs'],
                rules: {
                    'aa-comma-style': 'always'
                }
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [
                `05:missing-aa-comma:Add comma after the expression`,
                `19:missing-aa-comma:Add comma after the expression`,
                `20:missing-aa-comma:Add comma after the expression`,
                `21:missing-aa-comma:Add comma after the expression`,
                `31:aa-comma-found:Remove optional comma`
            ];
            expect(actual).deep.equal(expected);
        });
    });

    describe('enforce no regex re-creation', () => {
        it('within loop', () => {
            init({
                'no-regex-duplicates': 'warn'
            });
            program.setFile('source/main.brs', `
                sub init()
                    ? type(5)
                    for i = 0 to 10
                        CreateObject("roRegex", "test", "")
                        for i = 0 to 10
                            if false
                                ? type(5)
                                CreateObject("roRegex", "test2", "")
                            end if
                            CreateObject("roRegex", "test3", "")
                        end for
                    end for
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '05:no-regex-duplicates:Avoid redeclaring identical regular expressions in a loop',
                '11:no-regex-duplicates:Avoid redeclaring identical regular expressions in a loop'
            ]);
        });

        it('no error within if', () => {
            init({
                'no-regex-duplicates': 'warn'
            });
            program.setFile('source/main.brs', `
                sub init()
                    CreateObject("roRegex", "test", "")
                    ? type(5)
                    if false
                        CreateObject("roRegex", "test", "")
                    end if
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, []);
        });

        it('anonymous function', () => {
            init({
                'no-regex-duplicates': 'warn'
            });
            program.setFile('source/main.brs', `
                sub init()
                CreateObject("roRegex", "test", "")
                    someAnonFunc = sub()
                        CreateObject("roRegex", "test", "")
                        ? type(5)
                        CreateObject("roRegex", "test2", "")
                        temp = CreateObject("roRegex", "test2", "")
                    end sub
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, ['08:no-regex-duplicates:Avoid redeclaring identical regular expressions']);
        });


    });

    describe('color-format', () => {
        it('finds colors in various templateString expression styles', () => {
            /* eslint-disable no-template-curly-in-string */

            doTest('print `0xffffff`', [7, 15]); // string-like
            doTest('print `${"0xffffff"}`', [9, 19]); // expression with a string in it
            doTest('print `0xffffff${"0xffffff"}`', [17, 27]); // color then expression
            doTest('print `${"0xffffff"}0xffffff`', [9, 19]); // expression then color
            doTest('print `${"0xffffff"}0xffffff${"0xffffff"}`', [9, 19], [30, 40]); // expression then color then expression
            doTest('print `0xffffff${"0xffffff"}0xffffff`', [17, 27]); // color then expression then color

            function doTest(code: string, ...diagnosticCharLocations: Array<[startChar: number, endChar: number]>) {
                init({
                    'color-format': 'quoted-numeric-hex',
                    'color-case': 'upper'
                });
                const file = program.setFile(
                    'source/main.bs',
                    `sub init()\n${code}\nend sub`
                );
                program.validate();
                expectDiagnostics(
                    program,
                    diagnosticCharLocations.map(x => ({
                        ...messages.expectedColorCase(undefined),
                        location: util.createLocationFromFileRange(file, util.createRange(1, x[0], 1, x[1]))
                    }))
                );
            }
            /* eslint-enable no-template-curly-in-string */
        });

        it('quoted-numeric-hex & uppercase', () => {
            init({
                'color-format': 'quoted-numeric-hex',
                'color-case': 'upper'
            });
            program.setFile('source/main.brs', `
                sub init()
                    colors = ["0xff0000", "0x00FF00"]
                    nonValidColorsWrongColorFormat = [
                        "#xxffff" ' this string is skipped because xx is not valid hex
                    ]
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '03:color-case:Code style: File should follow color case'
            ]);
        });

        it('hash-hex & lowercase', () => {
            init({
                'color-format': 'hash-hex',
                'color-case': 'lower'
            });
            program.setFile('source/main.brs', `
                sub init()
                    colors = {
                        value1: "#0000ff",
                        value2: "#00FFff",
                        value3: "#ff0000",
                        shortFormColorHash: "#f0F"
                    }
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '05:color-case:Code style: File should follow color case'
            ]);
        });

        it('has-hex & lowercase & template strings', () => {
            init({
                'color-format': 'hash-hex',
                'color-case': 'lower'
            });
            program.setFile('source/main.bs', `
                sub init()
                    colors = {
                        value1: \`#00FFff\`,
                        value2: \`#0000ff\`,
                        value3: \`#ff0000\`,
                        value4: \`#ff00FF\`,
                        shortFormColorHash: \`#f0F\`
                    }
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '04:color-case:Code style: File should follow color case',
                '07:color-case:Code style: File should follow color case'
            ]);
        });

        it('BRS file color format is none - no color values found', () => {
            init({
                'color-format': 'never'
            });
            program.setFile('source/main.bs', `
                sub init()
                    colorLengthStringNoColorValues = "abcdefg"
                    colorLengthStringInvalidColorValues = "0xxx0000"
                    shortFormColorHash = "#f00"
                    shortFormColorQuoteNumeric = "0xf00"

                    colorLengthStringNoColorValues = \`abcdefg\`
                    colorLengthStringInvalidColorValues = \`0xxx0000\`
                    shortFormColorHash = \`#f00\`
                    shortFormColorQuoteNumeric = \`0xf00\`
                end sub
            `);
            expectDiagnosticsFmt(program, []);
        });

        it('color-format:never but color values found', () => {
            init({
                'color-format': 'never'
            });
            program.setFile('source/main.bs', `
                sub init()
                    colors = {
                        value1: "#0000ff",
                        value2: "#00FFff",
                        value3: "#ff0000",
                        shortFormColorHash: "#f0F"
                    }
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '04:color-format:Code style: File should follow color format',
                '05:color-format:Code style: File should follow color format',
                '06:color-format:Code style: File should follow color format'
            ]);
        });

        it('quoted-numeric-hex & color-cert:always', () => {
            init({
                'color-format': 'quoted-numeric-hex',
                'color-cert': 'always'
            });
            program.setFile('source/main.bs', `
                sub init()
                    color = "0xEBEBEC"
                    color = "0x161616"
                    color = "0xEBEBEBFF"
                    color = "0x161615"
                    longStringWithColors = "Long string value with 0x161615 non broadcast safe color values defined"
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '03:color-cert-compliant:Code style: File should follow Roku broadcast safe color cert requirement',
                '06:color-cert-compliant:Code style: File should follow Roku broadcast safe color cert requirement'
            ]);
        });

        it('quoted-numeric-hex & color-cert:off', () => {
            init({
                'color-format': 'quoted-numeric-hex',
                'color-cert': 'off'
            });
            program.setFile('source/main.bs', `
                sub init()
                    color = "0xDBDBDC"
                    color = "0x161616"
                    color = "0xEBEBEBFF"
                    color = "0x161615"
                    longStringWithColors = "Long string value with 0x161615 non broadcast safe color values defined"
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, []);
        });

        it('quoted-numeric-hex, color-alpha:allowed, color-alpha-defaults:never', () => {
            init({
                'color-format': 'quoted-numeric-hex',
                'color-alpha': 'allowed',
                'color-alpha-defaults': 'never'
            });
            program.setFile('source/main.bs', `
                sub init()
                    color = "0xf00000"
                    color = "0xff0000cc"
                    color = "0xfff000"
                    color = "0xffff0000"
                    color = "0xfffff0FF"
                    colorLengthStringNoColorValues = "abcdefg"
                    colorLengthStringInvalidColorValues = "0xxx0000"
                    shortFormColorHash = "#f00"
                    shortFormColorQuoteNumeric = "0xf00"
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '06:color-alpha-defaults:Code style: File should follow color alpha defaults rule',
                '07:color-alpha-defaults:Code style: File should follow color alpha defaults rule'
            ]);
        });

        it('quoted-numeric-hex, alpha values are allowed and only hidden alpha (00) defaults are allowed', () => {
            init({
                'color-format': 'quoted-numeric-hex',
                'color-alpha': 'allowed',
                'color-alpha-defaults': 'only-hidden'
            });
            program.setFile('source/main.bs', `
                sub init()
                    color = "0xf00000"
                    color = "0xff0000cc"
                    color = "0xfff000"
                    color = "0xffff0000"
                    color = "0xfffff0FF"
                    colorLengthStringNoColorValues = "abcdefg"
                    colorLengthStringInvalidColorValues = "0xxx0000"
                    shortFormColorHash = "#f00"
                    shortFormColorQuoteNumeric = "0xf00"
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '07:color-alpha-defaults:Code style: File should follow color alpha defaults rule'
            ]);
        });

        it('quoted-numeric-hex and alpha values are not allowed', () => {
            init({
                'color-format': 'quoted-numeric-hex',
                'color-alpha': 'never'
            });
            program.setFile('source/main.bs', `
                sub init()
                    color = "0xf00000"
                    color = "0xff0000cc"
                    color = "0xfff000"
                    color = "0xffff0000"
                    color = "0xfffff0FF"
                    colorLengthStringNoColorValues = "abcdefg"
                    colorLengthStringInvalidColorValues = "0xxx0000"
                    shortFormColorHash = "#f00"
                    shortFormColorQuoteNumeric = "0xf00"
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '04:color-alpha:Code style: File should follow color alpha rule',
                '06:color-alpha:Code style: File should follow color alpha rule',
                '07:color-alpha:Code style: File should follow color alpha rule'
            ]);
        });

        it('quoted-numeric-hex and alpha values are required', () => {
            init({
                'color-format': 'quoted-numeric-hex',
                'color-alpha': 'always'
            });
            program.setFile('source/main.bs', `
                sub init()
                    color = "0xf00000"
                    color = "0xff0000cc"
                    color = "0xfff000"
                    color = "0xffff0000"
                    color = "0xfffff0FF"
                    colorLengthStringNoColorValues = "abcdefg"
                    colorLengthStringInvalidColorValues = "0xxx0000"
                    shortFormColorHash = "#f00"
                    shortFormColorQuoteNumeric = "0xf00"
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                '03:color-alpha:Code style: File should follow color alpha rule',
                '05:color-alpha:Code style: File should follow color alpha rule'
            ]);
        });
    });

    describe('name-shadowing', () => {
        it('detects name shadowings', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/name-shadowing.bs'],
                rules: {
                    'name-shadowing': 'error'
                }
            });
            expectDiagnosticsFmt(diagnostics, [
                '15:name-shadowing:Strictness: Class has same name as Class \'TestClass\'',
                '18:name-shadowing:Strictness: Enum has same name as Enum \'TestEnum\'',
                '21:name-shadowing:Strictness: Interface has same name as Interface \'TestInterface\'',
                '24:name-shadowing:Strictness: Const has same name as Const \'TestConst\'',
                '26:name-shadowing:Strictness: Const has same name as Namespace \'TestNamespace\''
            ]);
        });

        it('detects name shadowings across scope', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/name-shadowing.bs', 'source/name-shadowing-import.bs'],
                rules: {
                    'name-shadowing': 'error'
                }
            });
            expectDiagnosticsFmt(diagnostics, [
                '02:name-shadowing:Strictness: Class has same name as Class \'TestImportClass\'',
                '05:name-shadowing:Strictness: Enum has same name as Enum \'TestImportEnum\'',
                '08:name-shadowing:Strictness: Interface has same name as Interface \'TestImportInterface\'',
                '11:name-shadowing:Strictness: Const has same name as Const \'TestImportConst\'',
                '15:name-shadowing:Strictness: Class has same name as Class \'TestClass\'',
                '18:name-shadowing:Strictness: Enum has same name as Enum \'TestEnum\'',
                '21:name-shadowing:Strictness: Interface has same name as Interface \'TestInterface\'',
                '24:name-shadowing:Strictness: Const has same name as Const \'TestConst\'',
                '26:name-shadowing:Strictness: Const has same name as Namespace \'TestNamespace\''

            ]);
        });

        it('detects name shadowing function', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/name-shadowing-functions.bs'],
                rules: {
                    'name-shadowing': 'error'
                }
            });
            expectDiagnosticsFmt(diagnostics, [
                '02:name-shadowing:Strictness: Const has same name as Function \'TestFunction\'',
                '03:name-shadowing:Strictness: Const has same name as Global Function \'Lcase\''
            ]);
        });
    });

    describe('type-reassignment', () => {
        it('detects type reassignment', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-reassignment.brs'],
                rules: {
                    'type-reassignment': 'error'
                }
            });
            expectDiagnosticsFmt(diagnostics, [
                '12:type-reassignment:Strictness: Reassignment of the type of \'param\' from string to integer',
                '18:type-reassignment:Strictness: Reassignment of the type of \'value\' from integer to string',
                '27:type-reassignment:Strictness: Reassignment of the type of \'value\' from integer to dynamic',
                '53:type-reassignment:Strictness: Reassignment of the type of \'obj\' from integer to roAssociativeArray'
            ]);
        });

        it('allows type reassignment with custom types', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-reassignment-custom.bs'],
                rules: {
                    'type-reassignment': 'error'
                }
            });
            expectDiagnosticsFmt(diagnostics, [
                '30:type-reassignment:Strictness: Reassignment of the type of \'arg\' from Iface1 to roAssociativeArray',
                '44:type-reassignment:Strictness: Reassignment of the type of \'arg\' from Child to Parent'
            ]);
        });

        it('does not crash on a value with no type', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/type-reassignment-untyped.bs'],
                rules: {
                    'type-reassignment': 'error'
                }
            });
            // the reassignment after the untyped value is still checked
            expectDiagnosticsFmt(diagnostics.filter(x => x.code === 'type-reassignment'), [
                '10:type-reassignment:Strictness: Reassignment of the type of \'count\' from integer to string'
            ]);
        });
    });

    describe('prefer-dot-access', () => {
        function applyAllFixes(src: string): string {
            const diagnostics = program.getDiagnostics().filter(d => d.code === 'prefer-dot-access');
            const allChanges = diagnostics.flatMap(d => getFixes(d as any).changes);
            return applyEdits(src, allChanges);
        }

        it('is a warning by default', () => {
            expect(createContext(new Program({})).severity.preferDotAccess).to.eql(DiagnosticSeverity.Warning);
        });

        it('does nothing when set to off', () => {
            init({ 'prefer-dot-access': 'off' });
            program.setFile('source/main.brs', `
                sub test(node as object)
                    print node["title"]
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, []);
        });

        it('flags string literal keys on gets and sets for any type', () => {
            init({ 'prefer-dot-access': 'error' });
            program.setFile('source/main.bs', `
                sub test(node as roSGNodeContentNode, thing)
                    aa = {}
                    print node["title"]
                    node["title"] = "hello"
                    aa["key"] = 1
                    print aa["key"]
                    print thing["anything"].child
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                `04:prefer-dot-access:Code style: use dot access ('.title') instead of bracket access with a string literal`,
                `05:prefer-dot-access:Code style: use dot access ('.title') instead of bracket access with a string literal`,
                `06:prefer-dot-access:Code style: use dot access ('.key') instead of bracket access with a string literal`,
                `07:prefer-dot-access:Code style: use dot access ('.key') instead of bracket access with a string literal`,
                `08:prefer-dot-access:Code style: use dot access ('.anything') instead of bracket access with a string literal`
            ]);
        });

        it('does not flag keys that cannot be written with dot access', () => {
            init({ 'prefer-dot-access': 'error' });
            program.setFile('source/main.brs', `
                sub test(aa as object, key as string)
                    print aa[key]
                    print aa["my-key"]
                    print aa["has space"]
                    print aa["1abc"]
                    print aa["name$"]
                    print aa[""]
                    print aa[1]
                    print aa["a" + "b"]
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, []);
        });

        it('allows keywords that are valid property names', () => {
            init({ 'prefer-dot-access': 'error' });
            program.setFile('source/main.brs', `
                sub test(aa as object)
                    print aa["next"]
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                `03:prefer-dot-access:Code style: use dot access ('.next') instead of bracket access with a string literal`
            ]);
        });

        it('does not flag setting a mixed case key on an associative array, since dot access would lowercase the key', () => {
            init({ 'prefer-dot-access': 'error' });
            program.setFile('source/main.brs', `
                sub test(thing)
                    aa = {}
                    aa["camelCase"] = 1
                    thing["camelCase"] = 1
                    print aa["camelCase"]
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                `06:prefer-dot-access:Code style: use dot access ('.camelCase') instead of bracket access with a string literal`
            ]);
        });

        it('flags setting a mixed case key on a node, since node fields are case insensitive', () => {
            init({ 'prefer-dot-access': 'error' });
            program.setFile('source/main.brs', `
                sub test()
                    node = createObject("roSGNode", "ContentNode")
                    node["shortDescriptionLine1"] = "hello"
                end sub
            `);
            program.validate();
            expectDiagnosticsFmt(program, [
                `04:prefer-dot-access:Code style: use dot access ('.shortDescriptionLine1') instead of bracket access with a string literal`
            ]);
        });

        it('fixes to dot access, keeping optional chaining', () => {
            init({ 'prefer-dot-access': 'error' });
            const src = `
                sub test(node as roSGNodeContentNode, aa as object)
                    print node["title"]
                    node["title"] = "hello"
                    print aa?["key"]
                    print aa?.["key"].child
                    print aa["outer"]["inner"]
                end sub
            `;
            program.setFile('source/main.bs', src);
            program.validate();
            expect(applyAllFixes(src)).to.eql(`
                sub test(node as roSGNodeContentNode, aa as object)
                    print node.title
                    node.title = "hello"
                    print aa?.key
                    print aa?.key.child
                    print aa.outer.inner
                end sub
            `);
        });
    });

    describe('fix', () => {
        // Filenames (without the extension) that we want to copy with a "-temp" suffix
        const tmpFileNames = [
            'function-style',
            'if-style',
            'aa-style',
            'eol-last',
            'no-eol-last',
            'single-line'
        ];

        beforeEach(() => {
            tmpFileNames.forEach(filename => fs.copyFileSync(
                `${project1.rootDir}/source/${filename}.brs`,
                `${project1.rootDir}/source/${filename}-temp.brs`
            ));
        });

        afterEach(() => {
            // Clear temp files
            tmpFileNames.forEach(filename => fs.unlinkSync(
                `${project1.rootDir}/source/${filename}-temp.brs`
            ));
        });

        it('replaces `sub` with `function`', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/function-style-temp.brs'],
                rules: {
                    'named-function-style': 'no-function',
                    'anon-function-style': 'no-function',
                    'no-print': 'off'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/function-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/function-style-nofun.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('replaces `function` with `sub`', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/function-style-temp.brs'],
                rules: {
                    'named-function-style': 'no-sub',
                    'anon-function-style': 'no-sub',
                    'no-print': 'off'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/function-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/function-style-nosub.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('removes optional `then`', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/if-style-temp.brs'],
                rules: {
                    'named-function-style': 'off',
                    'block-if-style': 'no-then',
                    'inline-if-style': 'no-then',
                    'condition-style': 'off',
                    'no-print': 'off'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-nothen.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('adds optional `then`', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/if-style-temp.brs'],
                rules: {
                    'named-function-style': 'off',
                    'block-if-style': 'then',
                    'inline-if-style': 'then',
                    'condition-style': 'off',
                    'no-print': 'off'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-then.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('remove optional condition group', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/if-style-temp.brs'],
                rules: {
                    'named-function-style': 'off',
                    'block-if-style': 'off',
                    'inline-if-style': 'off',
                    'condition-style': 'no-group',
                    'no-print': 'off'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-nogroup.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('add optional condition group', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/if-style-temp.brs'],
                rules: {
                    'named-function-style': 'off',
                    'block-if-style': 'off',
                    'inline-if-style': 'off',
                    'condition-style': 'group',
                    'no-print': 'off'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/if-style-group.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('remove optional aa comma', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/aa-style-temp.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'no-print': 'off',
                    'aa-comma-style': 'never'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/aa-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/aa-style-nocomma.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('add missing aa comma, always', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/aa-style-temp.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'no-print': 'off',
                    'aa-comma-style': 'always'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/aa-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/aa-style-always.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('add missing aa comma, no dangling', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/aa-style-temp.brs'],
                rules: {
                    'named-function-style': 'off',
                    'anon-function-style': 'off',
                    'no-print': 'off',
                    'aa-comma-style': 'no-dangling'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/aa-style-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/aa-style-nodangling.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('adds eol last', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/no-eol-last-temp.brs'],
                rules: {
                    'eol-last': 'always'
                },
                fix: true
            });

            const actual = fmtDiagnostics(diagnostics);
            const expected = [];

            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/no-eol-last-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/eol-last.brs`).toString();

            expect(actualSrc).to.equal(expectedSrc);
        });

        it('adds eol last to single line file', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/single-line-temp.brs'],
                rules: {
                    'eol-last': 'always'
                },
                fix: true
            });

            const actual = fmtDiagnostics(diagnostics);
            const expected = [];

            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/single-line-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/single-line-eol.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });

        it('removes eol last', async () => {
            const diagnostics = await linter.run({
                ...project1,
                files: ['source/eol-last-temp.brs'],
                rules: {
                    'eol-last': 'never'
                },
                fix: true
            });
            const actual = fmtDiagnostics(diagnostics);
            const expected = [];
            expect(actual).deep.equal(expected);

            expect(lintContext.pendingFixes.size).equals(1);
            await lintContext.applyFixes();
            expect(lintContext.pendingFixes.size).equals(0);

            const actualSrc = fs.readFileSync(`${project1.rootDir}/source/eol-last-temp.brs`).toString();
            const expectedSrc = fs.readFileSync(`${project1.rootDir}/source/no-eol-last.brs`).toString();
            expect(actualSrc).to.equal(expectedSrc);
        });
    });

    describe('onGetCodeActions', () => {
        function getCodeActions(srcPath: string, line: number) {
            const range = { start: { line, character: 0 }, end: { line, character: 999 } } as any;
            return program.getCodeActions(srcPath, range);
        }

        it('does not offer fix-all when only one occurrence exists', () => {
            init({ 'aa-comma-style': 'always' });
            program.setFile('source/main.brs', `
                sub init()
                    a = {
                        p1: 1
                    }
                end sub
            `);
            program.validate();
            const diagnostics = program.getDiagnostics().filter(d => d.code === 'missing-aa-comma');
            expect(diagnostics).to.have.length(1);

            const actions = getCodeActions('source/main.brs', diagnostics[0].location.range.start.line);
            const titles = actions.map(a => a.title);
            expect(titles).to.include('Add comma after the expression');
            expect(titles).to.not.include('Fix all: Add comma after the expression');
        });

        it('offers fix-all when multiple occurrences exist', () => {
            init({ 'aa-comma-style': 'always' });
            program.setFile('source/main.brs', `
                sub init()
                    a = {
                        p1: 1
                        p2: 2
                    }
                end sub
            `);
            program.validate();
            const diagnostics = program.getDiagnostics().filter(d => d.code === 'missing-aa-comma');
            expect(diagnostics).to.have.length(2);

            const actions = getCodeActions('source/main.brs', diagnostics[0].location.range.start.line);
            expect(actions.map(a => a.title)).to.include('Fix all: Add comma after the expression');
        });

        it('fix-all action contains changes for all occurrences in the file', () => {
            init({ 'aa-comma-style': 'always' });
            program.setFile('source/main.brs', `
                sub init()
                    a = {
                        p1: 1
                        p2: 2
                        p3: 3
                    }
                end sub
            `);
            program.validate();
            const diagnostics = program.getDiagnostics().filter(d => d.code === 'missing-aa-comma');
            expect(diagnostics).to.have.length(3);

            const actions = getCodeActions('source/main.brs', diagnostics[0].location.range.start.line);
            const fixAll = actions.find(a => a.title === 'Fix all: Add comma after the expression');
            expect(fixAll).to.not.equal(undefined);

            const allEdits = Object.values(fixAll.edit.changes as Record<string, unknown[]>).flat();
            expect(allEdits).to.have.length(3);
        });

        it('fix-all covers occurrences outside the cursor range', () => {
            init({ 'aa-comma-style': 'always' });
            program.setFile('source/main.brs', `
                sub init()
                    a = {
                        p1: 1
                        p2: 2
                    }
                    b = {
                        q1: 1
                        q2: 2
                    }
                end sub
            `);
            program.validate();
            const diagnostics = program.getDiagnostics().filter(d => d.code === 'missing-aa-comma');
            expect(diagnostics).to.have.length(4);

            // Only request actions at the first diagnostic — cursor is not near q1/q2
            const actions = getCodeActions('source/main.brs', diagnostics[0].location.range.start.line);
            const fixAll = actions.find(a => a.title === 'Fix all: Add comma after the expression');
            expect(fixAll).to.not.equal(undefined);

            const allEdits = Object.values(fixAll.edit.changes as Record<string, unknown[]>).flat();
            expect(allEdits).to.have.length(4);
        });
    });
});
