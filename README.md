# aibottemplates-site

Static site for **[AI Bot Templates](https://aibottemplates.com)** — free [Grok Bot](https://grok.com) templates from a personal bot crew, added one at a time as they're ready. The site's line is "One person. A full executive team of AI bots." Every listed template is free.

Live site: [https://aibottemplates.com](https://aibottemplates.com)

## What's on the site

- A homepage with the crew story, an org chart, and links to each template page.
- Individual pages under `/bots/` for the templates listed on the site. As of 2026-12-14 the sitemap and homepage list 20 bots, starting with Chief of Staff (2026-10-06) and running through App Developer (2026-12-14). New templates are added as they're ready.
- Official `x.ai/bot/` share links and, for most releases, an X post. Three examples:

  - [Chief of Staff](https://x.ai/bot/npnG9DhKdJOlD1nmzJxXK)
  - [Chief Administrative Officer](https://x.ai/bot/sqJpRQBtQTdPJ-L1C8-7k)
  - [Health Coach](https://x.ai/bot/YT5ogjDNfbE9AW4OhfEo1)

 - **Build Better Bots: The Crew Log** — a short video series about building a bot crew ([/crew-log/](https://aibottemplates.com/crew-log/)). The [Season 1 preview](https://youtu.be/O79KmpNDC7w), [Episode 1](https://youtu.be/WmXNHMU8ft8), [Episode 2](https://youtu.be/SjWkAITToec), and [Episode 3](https://youtu.be/ZK6AdZKyfqI) are on YouTube. The site also points to [youtube.com/@AIBotTemplates](https://www.youtube.com/@AIBotTemplates) and [x.com/hjackson2](https://x.com/hjackson2).
 - A homepage videos section with the App Developer (Kepler) walkthrough and five Crew Log Shorts from the @AIBotTemplates YouTube channel.
 
 ## How it's built and hosted
 
 This repo is a static HTML/CSS/JS site (no build step or package manifest). It is published with [GitHub Pages](https://docs.github.com/pages). The custom domain `aibottemplates.com` is set in the repo's `CNAME` file.
 
 The live site responds with `server: GitHub.com`, which matches that hosting.
 
 ## Repo layout
 
 - `index.html` — homepage (includes the template list)
 - `CNAME` — `aibottemplates.com`
 - `bots/` — one folder per template page
 - `crew-log/` — the Crew Log series page
 - `assets/`, `sitemap.xml`, `robots.txt`

## Links

- Live site: [aibottemplates.com](https://aibottemplates.com)
- All templates: [aibottemplates.com](https://aibottemplates.com) (full list on the homepage and in the sitemap)
- [Try Grok Bot free](https://grok.com/refer/bot?code=J4MZQ5VHDWBC)
 
