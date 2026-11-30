import mermaid from 'mermaid';
import DOMPurify from 'dompurify';
import { assertOfflineDiagram, allowPreviewAttribute } from './previewPrivacy';

function scopeDiagramCss(css: string, diagramId: string): string {
  const prefix = `#${diagramId}`;
  // Strip comments and @import/@charset directives so diagrams cannot load external CSS or alter host styles.
  const cleaned = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/@(?:import|charset)\b[^;]*;?/gi, '');
  // Scope every selector block that is not already anchored to this diagram's SVG ID.
  return cleaned.replace(/(^|[{}])\s*([^@{}][^{}]*?)\s*(?=\{)/g, (match, lead, selectorList: string) => {
    const trimmed = selectorList.trim();
    if (!trimmed) return match;
    const scoped = trimmed
      .split(',')
      .map((part) => {
        const selector = part.trim();
        if (!selector) return '';
        if (selector === prefix || selector.startsWith(`${prefix} `) || selector.startsWith(`${prefix}:`) || selector.startsWith(`${prefix}.`) || selector.startsWith(`${prefix}#`) || selector.startsWith(`${prefix}[`) || selector.startsWith(`${prefix}>`)) {
          return selector;
        }
        return `${prefix} ${selector}`;
      })
      .filter(Boolean)
      .join(', ');
    return `${lead}${scoped}`;
  });
}

// Mermaid has global configuration and a temporary DOM. Serialize preview and
// export jobs so a theme switch cannot change another in-flight render.
let pending: Promise<unknown> = Promise.resolve();
let renderId = 0;
export function renderMermaidSvg(source: string, dark = false, allowNetwork = false, signal?: AbortSignal): Promise<string> {
  const job = pending.then(async () => {
    if (signal?.aborted) throw new DOMException('图表预览已取消', 'AbortError');
    if (!allowNetwork) assertOfflineDiagram(source);
    const diagramId = `easymd-diagram-${++renderId}`;
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      secure: ['secure', 'securityLevel', 'startOnLoad', 'maxTextSize', 'suppressErrorRendering', 'maxEdges', 'themeCSS'],
      theme: dark ? 'dark' : 'default',
      suppressErrorRendering: true,
      htmlLabels: false,
      flowchart: { htmlLabels: false },
      fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
    });
    const result = await mermaid.render(diagramId, source);
    const purifier = DOMPurify(window);
    purifier.addHook('uponSanitizeAttribute', (node, data) => {
      if (!allowPreviewAttribute(node.tagName.toLowerCase(), data.attrName, data.attrValue, allowNetwork)) data.keepAttr = false;
    });
    purifier.addHook('afterSanitizeElements', (node) => {
      if (node.nodeName.toLowerCase() === 'style' && node.textContent) {
        node.textContent = scopeDiagramCss(node.textContent, diagramId);
      }
    });
    return purifier.sanitize(result.svg, { USE_PROFILES: { html: true, svg: true, svgFilters: true }, ADD_TAGS: ['style', 'foreignObject'], HTML_INTEGRATION_POINTS: { foreignobject: true } });
  });
  pending = job.catch(() => undefined);
  return job;
}


/** Arrow syntax contains "-->"; DOMPurify's XML safety check intentionally
 * removes it from attribute values. Keep source URI-encoded, with text fallback
 * for imported/older markup, rather than weakening the sanitizer. */
export function readMermaidSource(node: HTMLElement): string {
  const source = node.getAttribute('data-source');
  if (source !== null) {
    if (node.getAttribute('data-source-encoding') === 'uri') {
      try { return decodeURIComponent(source); } catch { /* use visible source */ }
    } else {
      return source;
    }
  }
  return node.textContent || '';
}
