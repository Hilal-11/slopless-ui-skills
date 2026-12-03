import { llms, loader } from "fumadocs-core/source";
import { lucideIconsPlugin } from "fumadocs-core/source/plugins/lucide-icons";
import { pageSchema } from "fumadocs-core/source/schema";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";
import { codeThemes } from "./code-themes";
import { docsRoute } from "./shared";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema.extend({ status: z.enum(["planned"]).optional() }),
    mdxOptions: applyMdxPreset({
      rehypeCodeOptions: { themes: codeThemes },
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [
    lucideIconsPlugin(),
    {
      name: "page-status",
      // Expose the frontmatter status so the sidebar can label planned pages.
      transformPageTree: {
        file(node, path) {
          const file = path ? this.storage.read(path) : undefined;
          if (file?.format === "page" && "status" in file.data) {
            Object.assign(node, { status: file.data.status });
          }
          return node;
        },
      },
    },
  ],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});
