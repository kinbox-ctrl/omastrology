# Om Astrology website

Built with Astro, GSAP, Lenis and astronomy-engine. Needs Node 22.12 or newer.

    npm install
    npm run dev       # local preview at http://localhost:4321
    npm test          # checks the astrology calculations
    npm run build     # output in dist/

- Text, phone numbers, prices, services: `src/data/site.ts`
- Gemstone text: `src/data/gems.ts`
- 3D sky: `src/lib/cosmos.ts`
- Gem pictures (rendered in the browser): `src/lib/gemRender.ts`
- Calculations: `src/lib/jyotish.ts`
- Going live: upload the contents of `dist/` next to the existing PHP site, then add the lines in
  `deploy/htaccess-redirects.txt` to the server's `.htaccess`. Shop, blog and legal pages stay on PHP.
  Back up the server first. Make sure `index.html` is served before `index.php`.
- The "Latest readings" section is read from the blog when the site is built, so rebuild to refresh it.
