import { CodeXml } from "lucide-react";
import { codeToHtml, type BundledLanguage } from "shiki";

interface Props {
  code: string;
  filename?: string;
  language: BundledLanguage | "text";
}

export async function CodeBlock({ code, filename, language }: Props) {
  const html = await codeToHtml(code, {
    lang: language,
    theme: "dark-plus",
    transformers: [
      {
        pre(node) {
          delete node.properties.style;
          node.properties.tabIndex = 0;
          this.addClassToHast(
            node,
            "p-4 overflow-x-auto font-mono text-custom-400 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-custom-200",
          );
        },
        code(node) {
          this.addClassToHast(node, "block w-max min-w-full");
        },
      },
    ],
  });

  return (
    <div className="mt-4 overflow-hidden rounded bg-[#121314]">
      <div className="px-4 py-2 flex items-center gap-2 text-custom-300">
        <CodeXml className="size-4 shrink-0" aria-hidden="true" />
        <span className="truncate font-mono">{filename ?? language}</span>
      </div>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
