# The public page of ExFin

Online at https://exfinapp.pages.dev/

A page that shows what [ExFin](https://exfin.pages.dev/) does. It has four things to play with: splitting a bill, seeing a family's month three ways, trying on the app's 16 designs, and encrypting a sentence.

Plain HTML, CSS and JavaScript. There is nothing to build, and nothing is loaded from other sites.

| File | What it is |
|---|---|
| `index.html` | The words and the order of the page |
| `style.css` | How it looks |
| `page.js` | The bill, the family, the designs and the encryption |
| `img/` | Pictures of the real app, with made-up people and amounts |
| `img/coffee.svg` | The logo of Buy Me a Coffee, from their own site. It is their trademark |
| `fonts/` | Gabarito and Figtree, under the Open Font License |
| `_headers` | Settings for Cloudflare Pages. Other hosts ignore it |

**See it on your computer:** run `npx serve .` in this folder, or `python3 -m http.server 8000` and open http://localhost:8000.

**Publish a change** (Cloudflare Pages, project `exfinapp`). This sends what is committed, without this file:

```bash
rm -rf /tmp/exfin-site && mkdir /tmp/exfin-site && git archive HEAD | tar -x -C /tmp/exfin-site && rm /tmp/exfin-site/README.md && npx wrangler@4.173.1 pages deploy /tmp/exfin-site --project-name exfinapp --branch main
```

If the address ever changes, change it in the `og:` lines and the `canonical` line of `index.html` too.

**Keep it true:** when ExFin changes, check the lists under "All of it" and "What it won't do". The second says that the administrator approves new people, and that those the administrator invites can start at once. Change that if it is no longer so. When the app looks different, take the pictures again. The amounts in the first picture are also in the two labels beside it.
