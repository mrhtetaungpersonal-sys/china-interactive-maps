# China Interactive Maps

Interactive standalone HTML maps for **Suzhou**, **Shanghai**, **Guangzhou**, and **Hangzhou**, hosted on GitHub Pages.

## Live Site

- **Hub:** https://mrhtetaungpersonal-sys.github.io/china-interactive-maps/
- **Suzhou (苏州市):** https://mrhtetaungpersonal-sys.github.io/china-interactive-maps/suzhou/
- **Shanghai (上海市):** https://mrhtetaungpersonal-sys.github.io/china-interactive-maps/shanghai/
- **Guangzhou (广州市):** https://mrhtetaungpersonal-sys.github.io/china-interactive-maps/guangzhou/
- **Hangzhou (杭州市):** https://mrhtetaungpersonal-sys.github.io/china-interactive-maps/hangzhou/

## Updating from Google Drive Source Files

Source files live in `/Users/ka/My Drive/KnowledgeOS/30_Projects/`:

```bash
cp "/Users/ka/My Drive/KnowledgeOS/30_Projects/Suzhou interactive Map/suzhou-map-complete.html" suzhou/index.html
cp "/Users/ka/My Drive/KnowledgeOS/30_Projects/Shanghai interactive Map/shanghai-map-complete.html" shanghai/index.html
cp "/Users/ka/My Drive/KnowledgeOS/30_Projects/Guangzhou interactive Map/guangzhou-map-complete.html" guangzhou/index.html
cp "/Users/ka/My Drive/KnowledgeOS/30_Projects/Hangzhou interactive Map/hangzhou-map-complete.html" hangzhou/index.html
git add -A && git commit -m "Sync latest maps" && git push
```
