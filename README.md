# SME Group website (independent of SME-TMS)
Run: `npm install`, `npm run dev`. Build: `npm run build`.
## Photos (JPG, 16:9, under 300 KB)
public/assets/hero: feldspar, crusher, roads, about
public/assets/products: gitti, grains, dust, feldspar
public/assets/infrastructure: shreeji, terracore, tradex, crusher-plant
public/assets/gallery: crusher-plant, mineral-stockpiles, heavy-machinery, mobile-crushing-unit, excavation-work (videos: mobile-crusher.mp4, excavation.mp4)
Text is in src/data.
## Netlify
1. Push this folder to a new GitHub repository.
2. In Netlify, add a new site and import that repository (not the TMS site).
3. Build command `npm run build`, publish directory `dist`.
4. Domain management: add smegroup.in.
5. At your DNS provider, add the root and www records exactly as Netlify shows. Leave the `tms` record unchanged.
6. Once DNS resolves, enable HTTPS.
## Enquiry form
It opens the visitor's email app. No backend is connected.
# sme-group
