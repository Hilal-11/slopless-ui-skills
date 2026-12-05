import { source } from "@/lib/source";
import { createFromSource } from "fumadocs-core/search/server";

export const { GET } = createFromSource(source, {
  // Skill pages are built from components such as <StylePreview />. Their tags
  // are not text anyone searches for, so they stay out of the index.
  buildIndex(page) {
    const structured = page.data.structuredData;
    return {
      id: page.url,
      url: page.url,
      title: page.data.title ?? page.url,
      description: page.data.description,
      structuredData: {
        ...structured,
        contents: structured.contents.filter((entry) => !entry.content.trimStart().startsWith("<")),
      },
    };
  },
});
