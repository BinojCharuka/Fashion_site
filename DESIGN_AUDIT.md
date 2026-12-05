# Automated design audit

Final gate status: OPEN 47, no waivers. This is separate from the passing browser functional regression. The run predates the last narrow product/lookbook sizing correction. Some checks enforce a different editorial system; others require further accessibility review. The complete unedited output follows.

```text
gate: checking http://localhost:3100/ (product); this takes a few minutes on a CPU Chrome
gate: rounds used up; 47 FAIL open
  FAIL flush            section.hero.drop-hero > div.drop-visual > div.photo.hero-photo > img "img: Two streetwear  [1440]
       its last line sits 0px above the lower edge of section.hero.drop-hero, where the ground changes to section#new-drop
       fix: give the section its padding at the edge where the ground changes (the closing call keeps a clear gap above the footer)
  FAIL spill            div.runway-left > div.runway-stage > button.runway-model:nth-of-type(3) > img "img: Full o  [1440, 390]
       runs 26px past the right edge of the panel it sits on (div.runway-left > div.runway-stage > button.runway-model:nth-of-type(2) > img)
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL spill            div.runway-left > div.runway-stage > button.runway-model:nth-of-type(6) > img "img: Full o  [1440]
       runs 73px past the right edge of the panel it sits on (div.runway-left > div.runway-stage > button.runway-model:nth-of-type(5) > img)
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL scroll-reveal    section#runway > div.runway-grid > div.runway-left > div.runway-stage "DRAG TO DISCOVER"  [1440, 390]
       starts "opacity" (0.2 s) the moment it is scrolled into view (an IntersectionObserver) on button.runway-model:nth-of-type(2)
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL cta              main#main > div.benefits "Islandwide delivery Explore delivery opt"  [1440, 390]
       the last section before the footer ends with no button
       fix: add the action: a button in the hero, one on every priced item, one in the closing section
  FAIL copy-headline    main#main > section.hero.drop-hero > div.drop-copy > h1 "OFF SCRIPT."  [1440]
       "OFF SCRIPT." does not name what is sold (streetwear, from flags)
       fix: put the category noun in the h1 (and who it is for, or where), in 2 to 8 words
  FAIL copy-headings    section#new-drop > div.section-heading > div > h2 "IN THE ROTATION."  [1440]
       "IN THE ROTATION." names no product, part, place or section (8 headings like it; at most one brand line per page) (and 7 more like it: "GOOD FITS. NO RULES.", "TRY THE LOOK.", "In this look", "MEN", ...)
       fix: name the thing in every heading: the product, a part, the place or a section noun
  FAIL heading-scale    div.chapter-list > a.chapter-card:nth-of-type(1) > div:nth-of-type(2) > h3 "MEN"  [1440, 390]
       h3 headings in 2 sizes, 18px ("In this look") to 57.6px (x3.20)
       fix: size headings by level: the h1 largest, one size per level, each level below the one above
  FAIL stagger          section#runway > div.runway-grid > aside.look-panel "In this look 03 PIECES Oversized Whit  [1440, 390]
       3 rows start at 3 different left offsets (+0, +7, +126px)
       fix: start every row of the list on one left edge
  FAIL tilt             main#main > section.hero.drop-hero > div.drop-visual > a.hero-sticker "6 LOOKS. YOUR RULES  [1440, 390]
       rotated 10.0°
       fix: set it straight
  FAIL photo-repeat     div.product-media > a > div.photo.product-photo > img "image"  [1440, 390]
       the photograph image is shown 16 times on the page: a picture the visitor has already seen
       fix: show each view of the product once: the hero side, the product section three-quarter, the use scene, the parts as close-ups or the exploded view, the order rear-quarter
  FAIL product-shown    section.hero.drop-hero > div.drop-visual > div.photo.hero-photo > img "img: Two streetwear  [1440]
       the hero's product is drawn 709 x 788px, 56% of the 1267px content width at 1440px (its img is 709px wide): a product page shows the product at 80% of the content width or more (under 60% FAILs)
       fix: make the product the hero: the picture across the full content width (a stage as wide as the container, the product filling it, not a rounded box with the product at its middle); a render's still cropped to the product (
  FAIL effect-kind      main#main > section.form-statement > h2.mo-wh  [1440]
       1 [data-moment] mark that never runs: word-highlight on main#main > section.form-statement > h2.mo-wh (assets/moments/word-highlight/moment.js was never loaded); a moment is judged as one only when it runs
       fix: load assets/moments/moments.js (system.js does it for a page with [data-moment]) and keep the dealt id, or take the data-moment mark off the section
  FAIL effect-kind      (the page)  [1440]
       a product page (--type) moves with the scroll: scroll libraries or timelines (ScrollTrigger, ScrollSmoother, Lenis) (a product with a technical subject: pass --tech-subject or mark <meta name="site-kind" content="tech">)
       fix: take the scroll-driven motion off: on a place, shop or service page the page scrolls plainly and the parts sit still
  FAIL focus-hidden     div.product-grid:nth-of-type(2) > article.product-card:nth-of-type(2) > div.product-media:  [1440]
       Tab stop 22, "Save Essential Sweatshirt" is wholly under header.header: a keyboard user cannot see where they are
       fix: a focused control must stay in view: nothing fixed may cover it (the header is opaque and --nav tall; leave room under it)
  FAIL focus-hidden     div.product-grid:nth-of-type(2) > article.product-card:nth-of-type(3) > div.product-media:  [1440]
       Tab stop 26, "Save Olive Knitwear" is wholly under header.header: a keyboard user cannot see where they are
       fix: a focused control must stay in view: nothing fixed may cover it (the header is opaque and --nav tall; leave room under it)
  FAIL focus-hidden     div.product-grid:nth-of-type(2) > article.product-card:nth-of-type(4) > div.product-media:  [1440]
       Tab stop 30, "Save Oversized White Tee" is wholly under header.header: a keyboard user cannot see where they are
       fix: a focused control must stay in view: nothing fixed may cover it (the header is opaque and --nav tall; leave room under it)
  FAIL hero-enter       main#main > section.hero.drop-hero  [1440]
       the hero does not enter on load: no data-enter on the hero and no head line setting html.m-enter (motion.md, The hero's entrance)
       fix: put data-enter on the hero <section> and keep the head line from starter.html that sets html.m-enter
  FAIL hero-screen      section.hero.drop-hero > div.drop-visual > div.photo.hero-photo > img "Two streetwear mode  [1440]
       "Two streetwear models on concret" ends at 900px, below the hero's content line at 876px (the 900px screen less 24px) (SR-1)
       fix: keep the hero's content between the nav and 24px above the fold (and the action bar): shorten the picture or the text; a docked strip 96px at most
  FAIL section-height   section#categories "CHOOSE YOUR SIDEALLFORMS.WELCOME.Shop ev"  [1440]
       the section is 3136px tall (3.5 screens), 1336px over two screens (1800px): every section after the hero is one screen or two, 2px either way (SR-2)
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height   main#main > div.benefits "Islandwide deliveryExplore delivery opti"  [1440]
       the section is 133px tall (0.1 screens), 767px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height   section#runway "THE INTERACTIVE RUNWAYTry the look.Six l"  [1440]
       the section starts at 2325px, 375px above the screen grid (3 x 900px): sections start on whole screens (SR-2)
       fix: make every section above it exactly one or two screens tall, so this one starts on a whole screen
  FAIL section-height   footer.footer "GET THE NEXT DROP.The next rotation star"  [1440]
       the section's content does not fit it: its lowest content ends 1008px below its top, past 957px (the section less 72px of bottom padding) (and 1 more like it: "Islandwide deliveryExplo") (SR-2)
       fix: fit the content above the section's bottom padding (--padb), or make it two screens (.g2) in two groups
  FAIL section-air      main#main > section.campaign.campaign-v2 / main#main > div.benefits  [1440]
       41px of air between the content of these two sections: 128-480px (64-600px WARN) (every gap out of the band at 1440px, top to bottom: 100px after "CHOOSE YOUR SIDEALLF", 41px after "THE CITY IS YOUR RUN") (SR-3)
       fix: keep 128-480px of air between the content of neighbouring sections (112-420px on a phone): the sections' padding (--padt, --padb)
  FAIL section-air      main#main > div.benefits "Islandwide deliveryExplore delivery opti"  [1440]
       the content fills 39% of the section's height (52 of 133px): 55% or more (40% WARN) (SR-3)
       fix: fill the section to 55%: more content, a picture or a background layer, or merge it into the section above as its last block
  FAIL section-air      footer.footer > div.footer-top "GET THE NEXT DROP.The next rotation star"  [1440]
       a bottom border across 99% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3)
       fix: take the rule out: sections and their parts are parted by their ground and the air between them
  FAIL one-section      section#runway > div.section-heading > div > h2 "Try the look."  [1440]
       the screen at scroll 1800px (stride 2) shows 375px of section 4 and the heading of section 4 whole and the content of 2 sections, over 24px each beside section 3: a screen shows one section (another may peek 8px, 24px WA
       fix: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks
  FAIL one-section      section#categories "CHOOSE YOUR SIDEALLFORMS.WELCOME.Shop ev"  [1440]
       the screen at scroll 2700px (stride 3) shows 305px of section 5 and the content of 2 sections, over 24px each beside section 4: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
       fix: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks
  FAIL one-section      main#main > div.benefits "Islandwide deliveryExplore delivery opti"  [1440]
       a <div> sits directly in <main>: every part of <main> is a <section> (SR-4)
       fix: put every block of <main> in a <section>, and give a band its own section instead of a ground inside one
  FAIL one-heading      section#runway > div.section-heading > div > h2 "Try the look."  [1440]
       headings of two sections show whole on one screen at 8 of 148 scroll positions (5.4%; at scroll 1650, 1700, 1750, 1800px), here with "GOOD FITS. NO RULES.": at most 3% on a desktop (SR-5)
       fix: make the sections one screen tall so their headings sit a screen apart and two never share one
  FAIL container-edges  main#main > section.hero.drop-hero "FORM. INDEPENDENT EVERYDAY WEARDROP 026O"  [1440]
       the content of section 1 runs 0px from the left and 0px from the right (read from its outermost blocks: no .wrap): the page's container starts at 58px; the margin is 64-120px at 1440px (one container, equal margins, 2px 
       fix: use one container on every section and the nav (.wrap): one margin left and right, 64-120px on a desktop, 16-24px on a phone
  FAIL container-edges  main#main > section.campaign.campaign-v2 "THE CITY IS YOUR RUNWAY.TAKE ITOUTSIDE.O"  [1440]
       the content of section 6 runs 0px from the left and 0px from the right (read from its outermost blocks: no .wrap): the page's container starts at 58px; the margin is 64-120px at 1440px (one container, equal margins, 2px 
       fix: use one container on every section and the nav (.wrap): one margin left and right, 64-120px on a desktop, 16-24px on a phone
  FAIL container-edges  a.skip-link "Skip to content"  [1440]
       a <a> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
       fix: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing
  FAIL container-edges  div.announcement "DROP 026 IS HERE. Find your next rotatio"  [1440]
       a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (and 10 more like it: "FORM.New inMenWomenColle", "GET THE NEXT DROP.The ne", "FORM. INDEPENDENT EVERYD") (SR-6)
       fix: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing
  FAIL container-edges  main#main > section.campaign.campaign-v2 > div:nth-of-type(2) > h2 "TAKE ITOUTSIDE."  [1440]
       the h2 starts 778px right of the container's left: every h1 and h2 starts on it, 2px either way (SR-6)
       fix: start the text on the container's left, or on the one split line every split shares
  FAIL container-edges  footer.footer > div.footer-top > form > label.newsletter-label "Email address"  [1440]
       2 text blocks start on a left line at x 833, 776px from the container's left: text starts on the container's left, or on one split line (x 620, 732, 844) (also "By signing up, you agree to our ") (and 7 more like it: x 7
       fix: start the text on the container's left, or on the one split line every split shares
  FAIL container-edges  section#runway > div.runway-grid > div.runway-left > p.look-caption "01 / The Urban Edit"  [1440]
       "01 / The Urban Edit" is set centred across 1025px, over half the 1325px container: text that wide is set left (SR-6)
       fix: set the text left (text-align: start)
  FAIL container-edges  footer.footer > div.footer-top "GET THE NEXT DROP.The next rotation star"  [1440]
       a box over half the container wide runs 58-1382px, not on the container's lines at 50-1382px (and 1 more like it: "© 2026 FORM.DESIGNED FOR") (SR-6)
       fix: run the picture or box from the container's left line to its right line, or put it in a row or a split
  FAIL row-lines        footer.footer > div.footer-links "ExploreMenWomenAccessoriesNew arrivalsRu"  [1440]
       a row of 4 items: its first item starts at 58px, the container's left line at 50px (2px either way) (SR-7)
       fix: start the row's first item on the container's left line and end its last on the right line, every item one height
  FAIL split-pair       footer.footer > div.footer-top "GET THE NEXT DROP.The next rotation star"  [1440]
       the split's columns are off the page's one pair of lines: its right column starts at x 826, on none of the split lines 615 (k=5), 728 (k=6), 841 (k=7) (SR-8)
       fix: start every split's right column on one shared line (wrap.left + k x (width + 24) / 12, k 5, 6 or 7; 6 on a place page) and end the left one 24px before it
  FAIL empty-visual     section#runway > div.runway-grid > div.runway-left > div.runway-stage  [390]
       the frame shows nothing here: 100% of it is one colour (#dee4f2); its img is faded to nothing at rest
       fix: make the visual draw at every width: a picture that loads, an effect that renders, or its still fallback; never an empty frame
  FAIL spill            div.runway-left > div.runway-stage > button.runway-model:nth-of-type(2) > img "img: Full o  [390]
       runs 89px past the right edge of the panel it sits on (div.runway-left > div.runway-stage > button.runway-model:nth-of-type(1) > img)
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL text-only        main#main > div.benefits "Islandwide delivery Explore delivery opt"  [390]
       the closing section is only text: no picture, icon, mock or effect in it
       fix: give the section a visual: a photograph that fits, the real icons, or a UI fragment on a ground
  FAIL button-styles    (the page)  [390]
       3 button styles on the page: pill, fill #d5ff57 x4 ("Bag (0)"); pill, fill #131513 x4 ("Quick add"); pill, fill #263fee x1 ("Shop the full look")
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL heading-scale    main#main > section.campaign.campaign-v2 > div:nth-of-type(2) > h2 "TAKE IT OUTSIDE."  [390]
       h2 headings in 3 sizes, 44px ("IN THE ROTATION.") to 74.1px (x1.68)
       fix: size headings by level: the h1 largest, one size per level, each level below the one above
  FAIL tap-size         div.product-grid > article.product-card:nth-of-type(1) > div.product-info > a "Studio Blac  [320]
       a 134x18px tap target (and 1 more like it on this screen): 0px from the next one ("FORM."), so a thumb lands on the wrong one
       fix: make every link and control outside running text 44px tall on a phone: display: inline-flex; align-items: center; min-height: 44px (a footer list then needs no gap), a 44px small button, or a transparent ::before laid pa
  FAIL container        page  [1440, 390]
       no .wrap
       fix: put the content in one .wrap
  32 WARN (not blocking), first: flush main#main > section.campaign.campaign-v2; scroll-reveal main#main > section.form-statement > h2.; pinned section#categories > div.chapter-heading; copy-buttons header.header > div.header-actions > but; copy-actions (the page)
Stop fixing: put these open FAILs and the waivers in your report, then finish.
GATE: OPEN 47 (rounds used up)

```
