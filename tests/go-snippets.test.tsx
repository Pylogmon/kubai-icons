import { describe, expect, it } from 'vitest';
import { goSnippets } from '../site/src/lib/go-snippets';

describe('Go snippets in the icon browser', () => {
  it.each([
    ['kubai', '#5393ff'],
    ['duotone', '#5A76F2'],
    ['line', '#000000'],
  ] as const)('omits the default color and its import for %s', (style, color) => {
    const snippets = goSnippets(style, 'folder', color);
    for (const pkg of ['mygo', 'nsgo'] as const) {
      expect(snippets[pkg]).toBe(`import "github.com/kubai087/kubai-icons/packages/${pkg}/${style}"\n\n${style}.Folder().View(${style}.Options{Size: 32})`);
    }
  });

  it('imports the matching color constructor and keeps line settings', () => {
    const { mygo, nsgo } = goSnippets('line', 'scan-qr', '#ec4899', ['Variant: line.SolidTint', 'StrokeWidth: 1.5']);
    expect(mygo).toContain('"github.com/egoist/mygo/style"');
    expect(mygo).toContain('line.ScanQR().View(line.Options{Size: 32, Color: style.Hex("#EC4899"), Variant: line.SolidTint, StrokeWidth: 1.5})');
    expect(nsgo).toContain('"github.com/nsgo-dev/nsgo/core"');
    expect(nsgo).toContain('line.ScanQR().View(line.Options{Size: 32, Color: core.RGB(0xEC4899), Variant: line.SolidTint, StrokeWidth: 1.5})');
  });
});
