import remarkGfm from 'remark-gfm';
import { getSingletonHighlighter } from 'shiki';
import { escapeSvelte } from 'mdsvex';

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
  remarkPlugins: [remarkGfm],
  highlight: {
    highlighter: async (code, lang = "text") => {
      const shiki = await getSingletonHighlighter({
        themes: ["light-plus", "dark-plus"],
        langs: [
          "js",
          "ts",
          "svelte",
          "bash",
          "json",
          "html",
          "css",
          "md",
          "diff",
          "python"
        ]
      });

      const loaded = shiki.getLoadedLanguages();
      if (!loaded.includes(lang)) {
        lang = "text";
      }


      let html = shiki.codeToHtml(code, {
        lang,
        themes: { light: "light-plus", dark: "dark-plus" },
        structure: "classic",
      });

      return escapeSvelte(html);

    }
  },
  extensions: ['.md', '.svx'],
  smartypants: {
    dashes: 'oldschool'
  }
};

export default mdsvexOptions;
