import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EditorState, Transaction } from '@codemirror/state';
import { compileMarkdown } from '../src/utils/markdown.ts';
import { insertMarkdownBlock } from '../src/utils/markdownBlocks.ts';

function applyBlock(kind, doc, anchor, head = anchor, typeAfter = '') {
  const view = {
    state: EditorState.create({ doc, selection: { anchor, head } }),
    dispatch(update) { this.state = update instanceof Transaction ? update.state : this.state.update(update).state; },
    focus() {},
  };
  insertMarkdownBlock(view, kind);
  if (typeAfter) view.dispatch(view.state.replaceSelection(typeAfter));
  return view.state.doc.toString();
}

test('heading actions format the cursor line and replace its previous heading level', () => {
  assert.equal(applyBlock('h1', 'Alpha', 2), '# Alpha');
  assert.equal(applyBlock('h2', 'above\n\nbelow', 6), 'above\n## 二级标题\nbelow');
  assert.equal(applyBlock('h3', '## Alpha', 5), '### Alpha');
});

test('quote and task markers cover selected lines, stopping before an unselected final line', () => {
  const input = 'one\ntwo\nthree';
  assert.equal(applyBlock('quote', input, 1, 8), '> one\n> two\nthree');
  assert.equal(applyBlock('task', input, 8, 1), '- [ ] one\n- [ ] two\nthree');
});

test('wrapping a selection leaves spaces outside of the selected text intact', () => {
  const input = 'previous\n  word  \nnext';
  const start = input.indexOf('word');
  const output = applyBlock('code', input, start, start + 4);
  assert.ok(output.startsWith('previous\n  '));
  assert.ok(output.endsWith('  \nnext'));
});

test('wrapping a large selection with many separate backticks retains the entire selection', () => {
  const body = '`x'.repeat(150_000);
  const output = applyBlock('code', body, 0, body.length);
  assert.equal(output.trimEnd(), '```javascript\n' + body + '\n```');
});

test('typing after inserting a divider at the end starts a new paragraph', () => {
  const output = applyBlock('rule', 'before', 6, 6, 'after');
  assert.match(compileMarkdown(output).trim(), /^<p>before<\/p>\s*<hr\s*\/?>\s*<p>after<\/p>$/);
});

for (const [kind, markup] of [
  ['rule', /<hr\s*\/?>/],
  ['code', /<pre><code\b/],
  ['math', /class="katex-display-wrapper"/],
  ['table', /<table>/],
  ['mermaid', /class="mermaid"/],
]) {
  test(`inserting a ${kind} mid-paragraph preserves the text on each side as separate paragraphs`, () => {
    const html = compileMarkdown(applyBlock(kind, 'leftRIGHT', 4)).trim();
    assert.ok(html.startsWith('<p>left</p>'));
    assert.match(html, markup);
    assert.ok(html.endsWith('<p>RIGHT</p>'));
  });
}
