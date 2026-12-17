import { goName } from "./icons";

const defaultColor = { kubai: "5393FF", duotone: "5A76F2", line: "000000" };

/** Both Go toolkits take the same View options, but use different color constructors. */
export function goSnippets(style: keyof typeof defaultColor, name: string, color: string, fields: string[] = []) {
  const hex = color.replace(/^#/, "").toUpperCase();
  const custom = /^[0-9A-F]{6}$/.test(hex) && hex !== defaultColor[style];
  const snippet = (pkg: "mygo" | "nsgo") => {
    const imports = [`"github.com/kubai087/kubai-icons/packages/${pkg}/${style}"`];
    const options = ["Size: 32"];
    if (custom) {
      if (pkg === "mygo") {
        imports.unshift('"github.com/egoist/mygo/style"');
        options.push(`Color: style.Hex("#${hex}")`);
      } else {
        imports.push('"github.com/nsgo-dev/nsgo/core"');
        options.push(`Color: core.RGB(0x${hex})`);
      }
    }
    const paths = imports.length === 1 ? imports[0] : `(\n\t${imports.join("\n\t")}\n)`;
    return `import ${paths}\n\n${style}.${goName(name)}().View(${style}.Options{${[...options, ...fields].join(", ")}})`;
  };
  return { mygo: snippet("mygo"), nsgo: snippet("nsgo") };
}
