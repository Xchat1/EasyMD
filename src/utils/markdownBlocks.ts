import { EditorSelection } from '@codemirror/state';
import { EditorView } from '@codemirror/view';

export type MarkdownBlock =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'quote'
  | 'task'
  | 'rule'
  | 'code'
  | 'math'
  | 'table'
  | 'mermaid';

const LINE_PREFIXES = {
  h1: { prefix: '# ', placeholder: '一级标题', heading: true },
  h2: { prefix: '## ', placeholder: '二级标题', heading: true },
  h3: { prefix: '### ', placeholder: '三级标题', heading: true },
  quote: { prefix: '> ', placeholder: '引用内容', heading: false },
  task: { prefix: '- [ ] ', placeholder: '待办事项', heading: false },
} as const;

const TABLE = [
  '| 列标题 1 | 列标题 2 | 列标题 3 |',
  '| :--- | :---: | ---: |',
  '| 文本左对齐 | 居中数据 | 靠右数值 |',
  '| 条目 A | 88% | 1,280 |',
].join('\n');

const MERMAID =
  'flowchart TD\n    A[开始] --> B{判断分支}\n    B -->|是| C[执行流程]\n    B -->|否| D[结束]';

// Wrapping blocks: opening line, closing line and default body.
const WRAPPERS = {
  code: { open: '```javascript', close: '```', body: 'console.log("Hello, EasyMD!");' },
  math: { open: '$$', close: '$$', body: 'E = mc^2' },
  mermaid: { open: '```mermaid', close: '```', body: MERMAID },
} as const;

const ATX_HEADING = /^ {0,3}#{1,6}(?:[ \t]+|$)/;

export function insertMarkdownBlock(view: EditorView, kind: MarkdownBlock): void {
  if (view.state.readOnly || !view.state.facet(EditorView.editable)) return;

  if (kind === 'rule' || kind === 'table') {
    insertStandalone(view, kind === 'rule' ? '---' : TABLE);
  } else if (kind === 'code' || kind === 'math' || kind === 'mermaid') {
    wrapBlock(view, kind);
  } else {
    const { prefix, placeholder, heading } = LINE_PREFIXES[kind];
    prefixLines(view, prefix, placeholder, heading);
  }
  view.focus();
}

function prefixLines(view: EditorView, prefix: string, placeholder: string, heading: boolean) {
  const done = new Set<number>();
  const transaction = view.state.changeByRange((range) => {
    const { doc } = view.state;
    const first = doc.lineAt(range.from);
    let last = doc.lineAt(range.to);
    // A selection that ends at the start of a line does not include that line.
    if (range.to > range.from && range.to === last.from && last.number > first.number) {
      last = doc.line(last.number - 1);
    }

    if (range.empty && first.length === 0 && !done.has(first.number)) {
      done.add(first.number);
      const start = first.from + prefix.length;
      return {
        changes: { from: first.from, insert: prefix + placeholder },
        range: EditorSelection.range(start, start + placeholder.length),
      };
    }

    const changes = [];
    for (let n = first.number; n <= last.number; n++) {
      if (done.has(n)) continue;
      done.add(n);
      const line = doc.line(n);
      const existing = heading ? ATX_HEADING.exec(line.text) : null;
      changes.push({ from: line.from, to: line.from + (existing ? existing[0].length : 0), insert: prefix });
    }
    const changeSet = view.state.changes(changes);
    return { changes: changeSet, range: range.map(changeSet, 1) };
  });
  view.dispatch(view.state.update(transaction, { scrollIntoView: true, userEvent: 'input' }));
}

function wrapBlock(view: EditorView, kind: 'code' | 'math' | 'mermaid') {
  let { open, close }: { open: string; close: string } = WRAPPERS[kind];
  const { from, to } = view.state.selection.main;
  const body = from === to ? WRAPPERS[kind].body : view.state.sliceDoc(from, to);
  if (kind !== 'math') {
    // Only a line of backticks can close a fenced block.
    let length = 3;
    for (const match of body.matchAll(/^ {0,3}(`{3,})[ \t]*$/gm)) {
      length = Math.max(length, match[1].length + 1);
    }
    close = '`'.repeat(length);
    open = close + open.slice(3);
  }
  insertStandalone(view, open + '\n' + body + '\n' + close, { offset: open.length + 1, length: body.length });
}

function insertStandalone(view: EditorView, text: string, body?: { offset: number; length: number }) {
  const { state } = view;
  const main = state.selection.main;
  const from = body ? main.from : main.to;
  const to = main.to;
  const before = state.sliceDoc(Math.max(0, from - 2), from);
  const after = state.sliceDoc(to, Math.min(to + 2, state.doc.length));
  const lead = before ? '\n'.repeat(2 - (before.match(/\n*$/)?.[0].length ?? 0)) : '';
  const trail = after || !body ? '\n'.repeat(2 - (after.match(/^\n*/)?.[0].length ?? 0)) : '';
  const start = from + lead.length;
  // Keep a wrapped body selected. For a rule or table, resume typing in the next paragraph.
  const selection = body
    ? EditorSelection.range(start + body.offset, start + body.offset + body.length)
    : EditorSelection.cursor(start + text.length + 2);
  view.dispatch({
    changes: { from, to, insert: lead + text + trail },
    selection,
    scrollIntoView: true,
    userEvent: 'input',
  });
}
