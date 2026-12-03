/** Syntax colors for code blocks: pink keywords, purple functions, blue values, green strings. */
interface Palette {
  text: string;
  comment: string;
  keyword: string;
  function: string;
  value: string;
  string: string;
}

function createTheme(name: string, type: "light" | "dark", palette: Palette) {
  const rule = (foreground: string, scope: string[]) => ({ scope, settings: { foreground } });
  return {
    name,
    type,
    colors: { "editor.background": "#00000000", "editor.foreground": palette.text },
    settings: [
      { settings: { foreground: palette.text } },
      rule(palette.value, [
        "constant",
        "support.constant",
        "support.type.property-name",
        "variable.other.constant",
        "variable.other.object",
        "variable.language",
        "entity.name.tag",
        "entity.name.section",
        "markup.heading",
        "support.class",
        "support.variable",
      ]),
      rule(palette.text, [
        "variable.other.property",
        "variable.parameter",
        "meta.object-literal.key",
        "punctuation",
      ]),
      rule(palette.function, [
        "entity.name.function",
        "support.function",
        "entity.name.type",
        "entity.name.class",
        "entity.other.attribute-name",
        "meta.function-call entity.name.function",
      ]),
      rule(palette.keyword, [
        "keyword",
        "storage",
        "punctuation.definition.template-expression",
        "punctuation.definition.list.begin.markdown",
      ]),
      rule(palette.string, ["string", "punctuation.definition.string", "markup.inline.raw"]),
      rule(palette.comment, ["comment", "punctuation.definition.comment"]),
    ],
  };
}

export const codeThemes = {
  dark: createTheme("slopless-dark", "dark", {
    text: "#ededed",
    comment: "#a1a1a1",
    keyword: "#f75f8f",
    function: "#bf7af0",
    value: "#62a6ff",
    string: "#58c760",
  }),
  light: createTheme("slopless-light", "light", {
    text: "#171717",
    comment: "#666666",
    keyword: "#b4235f",
    function: "#7820bc",
    value: "#005bb8",
    string: "#0f6b2b",
  }),
};
