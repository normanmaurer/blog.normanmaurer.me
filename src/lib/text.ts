const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Minimal inline formatting for config strings: `*text*` → <em>text</em>. */
export function inline(s: string): string {
  return escape(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
