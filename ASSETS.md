# Photography inventory
All imagery is temporary concept imagery; replace it with approved final product photography before commercial launch.

| Asset | Source / intended placement | Status |
|---|---|---|
| `public/images/hero.webp` | Original image generated with built-in imagegen; 1536×1024, neutral South Asian streetwear campaign against concrete architecture; homepage and Urban Series | Original concept asset |
| `public/images/men.jpg` | Built-in imagegen: South Asian male model, stone hoodie and loose trousers, neutral studio; menswear editorial and detail story | Original generated concept asset; not actual inventory |
| `public/images/women.jpg` | Built-in imagegen: South Asian female model, grey sweatshirt and sand trousers, neutral studio; womenswear editorial | Original generated concept asset; not actual inventory |
| `public/images/accessories.jpg` | Built-in imagegen: androgynous South Asian model in cream bomber, black cap and tote; accessories editorial | Original generated concept asset; not actual inventory |
| `public/images/runway/model-{1..6}.webp` | User-provided reference export: six transparent 640×1138 runway figures. Copied locally from the supplied export to make the project self-contained. Product previews crop their corresponding worn garments with CSS. | User-provided demo assets; replace with owned product photography for launch |

Final catalog needs unique front/back/detail images for all 30 products, additional colour-variant shots, six approved full-body transparent models (640 and 1080 widths), a textile macro, and a separate second campaign. Current extra catalog items use editorial placeholders, not item-accurate photographs. No fabricated product back view is supplied.

Generated hero prompt: wide 3:2 luxury streetwear campaign for FORM; two young adult South Asian fashion models, woman left and man right, oversized charcoal and stone layers, monumental pale concrete architecture, models on right half with left negative space for typography, soft overcast light, authentic textures, no text/logos/watermarks. Tool: built-in imagegen.

Category generation prompt: vertical 3:4 luxury fashion editorial, centered full-body model with generous space, soft directional daylight on a warm light-grey seamless studio background, cotton textures, relaxed styling, no text/logos/watermarks. Subject-specific wardrobe is listed in the inventory table. All generated final assets are saved under public/images/.

## Off Script redesign campaign
`public/images/campaign-v2.webp`: generated with the built-in imagegen tool on December 5, 2026. Original: `/Users/charu/.codex/generated_images/01a246e0-e041-7562-b0e7-3966d21da06c/exec-303100d1-8676-4dfb-a6a7-484fa47929df.png`. Art direction: two adult South Asian streetwear models, low-angle concrete steps, saturated blue sky and cobalt windbreaker. AI campaign illustration; not a claim that the pictured jacket is a stocked product. Compressed locally with Sharp.

`src/vendor/moments/`: unmodified word-highlight module and shared helpers from the installed design-taste frontend skill v2.5.1; React wrapper in `src/components/Statement.tsx`.
