# The public page of ExFin

A page that shows what [ExFin](https://exfin.pages.dev/) does. It has three things to play with: splitting a bill, trying on the app's 16 designs, and encrypting a sentence.

Plain HTML, CSS and JavaScript. There is nothing to build, and nothing is loaded from other sites.

| File | What it is |
|---|---|
| `index.html` | The words and the order of the page |
| `style.css` | How it looks |
| `page.js` | The bill, the designs and the encryption |
| `img/` | Pictures of the real app, with made-up people and amounts |
| `fonts/` | Gabarito and Figtree, under the Open Font License |
| `_headers` | Settings for Cloudflare Pages. Other hosts ignore it |

**See it on your computer:** run `npx serve .` in this folder, or `python3 -m http.server 8000` and open http://localhost:8000.

**Keep it true:** when ExFin changes, check the lists under "All of it" and "What it won't do". The second says that Google sign-in is still being tested with invited people. Change that once it is open to everybody.
