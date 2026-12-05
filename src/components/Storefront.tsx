"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  Search,
  ShoppingBag,
  Heart,
  UserRound,
  Menu,
  X,
  Plus,
  Minus,
  SlidersHorizontal,
  Truck,
  RotateCcw,
  Headphones,
  ShieldCheck,
  Check,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";
import { brand } from "@/config/brand";
import {
  products,
  collections,
  money,
  getProduct,
  variantStock,
  Product,
} from "@/data/catalog";
import { useStore, lineKey, totals } from "@/lib/store";
import { Photo, ProductPhoto, Modal } from "./ui";
import Runway from "./Runway";
export default function Storefront({ path }: { path: string[] }) {
  const page = path[0] || "home";
  const [overlay, setOverlay] = useState(""),
    [quick, setQuick] = useState<Product | null>(null),
    [menu, setMenu] = useState(""),
    [ready, setReady] = useState(false);
  const store = useStore();
  const reduced = useReducedMotion();
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      anchors: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      if (document.querySelector(".hero"))
        gsap.from(".hero h1 span", {
          y: 100,
          opacity: 0,
          stagger: 0.12,
          duration: 1.1,
          ease: "power3.out",
        });
      if (document.querySelector(".hero-photo"))
        gsap.from(".hero-photo", {
          scale: 1.07,
          duration: 1.6,
          ease: "power2.out",
        });
      gsap.utils
        .toArray<HTMLElement>(
          ".section-heading, .category-card, .product-card, .story-copy, .footer-wordmark",
        )
        .forEach((el) =>
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          }),
        );
      if (document.querySelector(".campaign"))
        gsap.to(".campaign .photo", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".campaign",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
    });
    return () => {
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, [reduced, page]);
  const quickAdd = (p: Product) => setQuick(p);
  const count = ready ? store.lines.reduce((n, l) => n + l.qty, 0) : 0;
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="announcement">
        <Link href="/new-arrivals">
          {brand.announcement} <ArrowUpRight size={12} />
        </Link>
        <span>SRI LANKA · LKR</span>
      </div>
      <header className="header">
        <Link href="/" className="logo">
          {brand.name}
        </Link>
        <nav aria-label="Main navigation">
          {[
            ["New in", "new-arrivals"],
            ["Men", "men"],
            ["Women", "women"],
            ["Collections", "collections"],
            ["Runway", "runway"],
          ].map(([label, url]) => (
            <div
              className="nav-item"
              key={url}
              onMouseEnter={() =>
                setMenu(
                  ["men", "women", "collections"].includes(url) ? url : "",
                )
              }
            >
              <Link
                href={`/${url}`}
                aria-current={page === url ? "page" : undefined}
              >
                {label}
              </Link>
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon"
            aria-label="Search products"
            onClick={() => setOverlay("search")}
          >
            <Search />
          </button>
          <Link
            className="icon account-icon"
            aria-label="My account"
            href="/account"
          >
            <UserRound />
          </Link>
          <Link
            className="icon wishlist-icon"
            aria-label={`Wishlist (${ready ? store.wishlist.length : 0})`}
            href="/wishlist"
          >
            <Heart />
            <span>{(ready && store.wishlist.length) || ""}</span>
          </Link>
          <button
            className="bag-button"
            aria-label={`Open shopping bag (${count})`}
            onClick={() => setOverlay("bag")}
          >
            <ShoppingBag />
            <span>Bag ({count})</span>
          </button>
          <button
            className="icon mobile-menu"
            aria-label="Open menu"
            onClick={() => setOverlay("menu")}
          >
            <Menu />
          </button>
        </div>
        {menu && (
          <div className="mega-menu" onMouseLeave={() => setMenu("")}>
            <div>
              <h2>
                {menu === "collections"
                  ? "Considered collections."
                  : `${menu[0].toUpperCase() + menu.slice(1)}. A new perspective.`}
              </h2>
              <Link href={`/${menu}`} onClick={() => setMenu("")}>
                Explore everything <ArrowUpRight size={18} />
              </Link>
            </div>
            <div>
              {["Tops", "Trousers", "Hoodies", "Footwear"].map((c) => (
                <Link
                  key={c}
                  href={`/${menu === "collections" ? "shop" : menu}?category=${c}`}
                  onClick={() => setMenu("")}
                >
                  {c}
                </Link>
              ))}
            </div>
            <Link href="/new-arrivals" onClick={() => setMenu("")}>
              <Photo src="/images/men.jpg" alt="Discover new arrivals" />
              <span>The latest drop</span>
            </Link>
          </div>
        )}
      </header>
      <main id="main" onClick={() => menu && setMenu("")}>
        {page === "home" ? (
          <>
            <section className="hero">
              <Photo
                src="/images/hero.webp"
                alt="FORM campaign: contemporary streetwear against concrete architecture"
                className="hero-photo"
                priority
              />
              <div className="hero-top">
                <span>COLLECTION / 2026</span>
                <span>DESIGNED FOR EVERYDAY EXPRESSION</span>
              </div>
              <div className="hero-copy">
                <h1>
                  <span>Wear your</span>
                  <span>identity.</span>
                </h1>
                <p>
                  Contemporary essentials.
                  <br />
                  Made to move through life with you.
                </p>
                <Link href="/shop" className="button">
                  Explore the collection <ArrowUpRight size={18} />
                </Link>
              </div>
              <div className="hero-bottom">
                <a href="#categories">
                  SCROLL TO EXPLORE <ArrowDown size={15} />
                </a>
                <span>
                  01 <span className="hero-line" /> 03
                </span>
                <span>THE NEW EVERYDAY</span>
              </div>
            </section>
            <section className="intro-strip">
              <p>
                Less noise.
                <br />
                More you.
              </p>
              <p>
                Good clothes don’t define you. They give you room to be
                yourself. Meet a wardrobe for your everyday.
              </p>
              <span>FORM. / A NEW PERSPECTIVE</span>
            </section>
            <section className="section" id="categories">
              <Heading
                title="Find your direction."
                label="THE EVERYDAY, RECONSIDERED"
                link="/shop"
                action="Explore all"
              />
              <div className="category-grid">
                {[
                  ["Menswear", "men", "Easy shapes. Strong presence."],
                  ["Womenswear", "women", "Your style. Your own terms."],
                  [
                    "Accessories",
                    "accessories",
                    "The details that make it you.",
                  ],
                ].map(([title, url, copy]) => (
                  <Link href={`/${url}`} className="category-card" key={url}>
                    <Photo src={`/images/${url}.jpg`} alt={title} />
                    <div>
                      <h3>{title}</h3>
                      <ArrowUpRight />
                    </div>
                    <p>{copy}</p>
                  </Link>
                ))}
              </div>
            </section>
            <Runway quickAdd={quickAdd} />
            <section className="section">
              <Heading
                title="Fresh arrivals."
                label="JUST LANDED"
                link="/new-arrivals"
                action="Shop new in"
              />
              <div className="product-grid">
                {[products[15], products[0], products[9], products[12]].map(
                  (p) => (
                    <ProductCard key={p.id} product={p} quickAdd={quickAdd} />
                  ),
                )}
              </div>
            </section>
            <section className="campaign">
              <Photo src="/images/hero.webp" alt="The Urban Series campaign" />
              <div>
                <span>THE URBAN SERIES / 01</span>
                <h2>
                  Made for
                  <br />
                  the city.
                </h2>
                <p>Familiar streets. A different point of view.</p>
                <Link
                  href="/collections?collection=The+Urban+Edit"
                  className="button light"
                >
                  Explore the edit <ArrowUpRight size={18} />
                </Link>
              </div>
            </section>
            <section className="section">
              <Heading
                title="The essentials."
                label="ON REPEAT"
                link="/best-sellers"
                action="Discover the essentials"
              />
              <ProductRail quickAdd={quickAdd} />
            </section>
            <section className="story section">
              <Photo
                src="/images/men.jpg"
                alt="Relaxed tailoring and fabric texture"
              />
              <div className="story-copy">
                <span className="eyebrow">CONSIDERED IN EVERY THREAD</span>
                <h2>
                  It’s all in
                  <br />
                  the details.
                </h2>
                <p>
                  The way it falls. The room to move. The piece you reach for,
                  again and again.
                </p>
                {[
                  ["Fabric & texture", "Soft textures, a grounded palette."],
                  ["Fit & construction", "Relaxed shapes that move with you."],
                  [
                    "Everyday comfort",
                    "An easy foundation for your own style.",
                  ],
                ].map(([a, b]) => (
                  <details key={a}>
                    <summary>
                      {a}
                      <Plus size={16} />
                    </summary>
                    <p>
                      {b} Explore each piece for its sample fit and care notes.
                    </p>
                  </details>
                ))}
                <Link href="/shop" className="text-link">
                  Find your everyday <ArrowUpRight size={16} />
                </Link>
              </div>
            </section>
            <Lookbook />
            <div className="benefits">
              {[
                [
                  Truck,
                  "Islandwide delivery",
                  "Explore delivery options",
                  "delivery",
                ],
                [
                  RotateCcw,
                  "A little flexibility",
                  "Exchange information",
                  "returns",
                ],
                [
                  ShieldCheck,
                  "Shop with confidence",
                  "Demo checkout, no payments",
                  "faq",
                ],
                [Headphones, "Here to help", "Get in touch", "contact"],
              ].map(([Icon, title, text, url]) => {
                const I = Icon as typeof Truck;
                return (
                  <Link href={`/${url}`} key={String(title)}>
                    <I size={25} />
                    <div>
                      <strong>{String(title)}</strong>
                      <span>{String(text)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </>
        ) : [
            "shop",
            "men",
            "women",
            "accessories",
            "new-arrivals",
            "best-sellers",
            "collections",
            "sale",
            "wishlist",
          ].includes(page) ? (
          <Shop page={page} quickAdd={quickAdd} />
        ) : page === "runway" ? (
          <>
            <div className="page-intro">
              <span className="eyebrow">YOUR PERSONAL STYLE SESSION</span>
              <h1>Find your form.</h1>
            </div>
            <Runway quickAdd={quickAdd} />
          </>
        ) : page === "lookbook" ? (
          <Lookbook />
        ) : page === "product" ? (
          <ProductPage slug={path[1]} quickAdd={quickAdd} />
        ) : page === "bag" ? (
          <div className="section page-content">
            <h1>Your bag.</h1>
            <Bag />
          </div>
        ) : page === "checkout" ? (
          <Checkout />
        ) : page === "order-confirmation" ? (
          <Confirmation />
        ) : page === "account" ? (
          <Account />
        ) : (
          <Support page={page} />
        )}
      </main>
      <Footer />
      {overlay === "search" && (
        <Modal
          title="Find your next everyday."
          onClose={() => setOverlay("")}
          wide
        >
          <SearchPanel onClose={() => setOverlay("")} />
        </Modal>
      )}
      {overlay === "bag" && (
        <Modal title={`Your bag (${count})`} onClose={() => setOverlay("")} drawer>
          <Bag onClose={() => setOverlay("")} />
        </Modal>
      )}
      {overlay === "menu" && (
        <Modal title={brand.name} onClose={() => setOverlay("")}>
          <nav className="mobile-links">
            {[
              "New arrivals",
              "Men",
              "Women",
              "Accessories",
              "Collections",
              "Runway",
              "Wishlist",
              "Account",
            ].map((n) => (
              <Link
                key={n}
                href={`/${n.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() => setOverlay("")}
              >
                {n}
                <ArrowUpRight />
              </Link>
            ))}
          </nav>
        </Modal>
      )}
      {quick && (
        <Modal title={quick.name} onClose={() => setQuick(null)}>
          <div className="quick-photo">
            <ProductPhoto product={quick} />
          </div>
          <ProductOptions product={quick} />
        </Modal>
      )}
    </>
  );
}
function Heading({
  title,
  label,
  link,
  action,
}: {
  title: string;
  label: string;
  link: string;
  action: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
      </div>
      <Link href={link} className="text-link">
        {action}
        <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}
function ProductCard({
  product: p,
  quickAdd,
}: {
  product: Product;
  quickAdd: (p: Product) => void;
}) {
  const wish = useStore((s) => s.wishlist),
    toggle = useStore((s) => s.toggleWish);
  return (
    <article className="product-card">
      <div className="product-media">
        <Link href={`/product/${p.slug}`}>
          <ProductPhoto product={p} />
        </Link>
        <span className="product-tag">
          {!p.stock
            ? "SOLD OUT"
            : p.originalPrice
              ? "THE EDIT"
              : p.isNew
                ? "NEW"
                : ""}
        </span>
        <button
          className="wish icon"
          onClick={() => toggle(p.id)}
          aria-label={`${wish.includes(p.id) ? "Remove" : "Save"} ${p.name}`}
          aria-pressed={wish.includes(p.id)}
        >
          <Heart
            size={18}
            fill={wish.includes(p.id) ? "currentColor" : "none"}
          />
        </button>
        <button
          className="quick-add"
          disabled={!p.stock}
          onClick={() => quickAdd(p)}
        >
          Quick add <Plus size={16} />
        </button>
      </div>
      <div className="product-info">
        <Link href={`/product/${p.slug}`}>{p.name}</Link>
        <span>{money(p.price)}</span>
      </div>
      <div className="product-meta">
        <span>{p.colors.join(" / ")}</span>
        <span>
          {p.sizes[0]} — {p.sizes.at(-1)}
        </span>
      </div>
    </article>
  );
}
function ProductOptions({ product: p }: { product: Product }) {
  const [size, setSize] = useState(""),
    [color, setColor] = useState(p.colors[0]),
    [qty, setQty] = useState(1),
    [msg, setMsg] = useState("");
  const add = useStore((s) => s.add);
  return (
    <div className="product-options">
      <p>
        {money(p.price)} {p.originalPrice && <s>{money(p.originalPrice)}</s>}
      </p>
      <label className="field">
        Colour
        <select
          value={color}
          onChange={(e) => {
            setColor(e.target.value);
            setSize("");
          }}
        >
          {p.colors.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <div className="size-heading">
        <span>Select size</span>
        <Link href="/size-guide">Size guide</Link>
      </div>
      <div className="size-options">
        {p.sizes.map((s) => (
          <button
            key={s}
            disabled={!variantStock(p, s, color)}
            className={size === s ? "selected" : ""}
            onClick={() => {
              setSize(s);
              setMsg("");
            }}
            aria-pressed={size === s}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="qty">
        <button
          className="icon"
          aria-label="Decrease quantity"
          onClick={() => setQty(Math.max(1, qty - 1))}
        >
          <Minus size={15} />
        </button>
        <span>{qty}</span>
        <button
          className="icon"
          aria-label="Increase quantity"
          onClick={() => setQty(Math.min(p.stock, qty + 1))}
        >
          <Plus size={15} />
        </button>
      </div>
      <button
        className="button full"
        disabled={!p.stock}
        onClick={() => {
          if (!size) return setMsg("Choose a size to add this piece.");
          setMsg(
            add([{ id: p.id, size, color, qty }])
              ? "Added to your bag."
              : "This quantity is not available.",
          );
        }}
      >
        {p.stock ? "Add to bag" : "Sold out"}
        <ShoppingBag size={18} />
      </button>
      <p role="status" className="status">
        {msg}
      </p>
    </div>
  );
}
function Shop({
  page,
  quickAdd,
}: {
  page: string;
  quickAdd: (p: Product) => void;
}) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState(""),
    [sort, setSort] = useState("featured"),
    [collection, setCollection] = useState(""),
    [size, setSize] = useState(""),
    [color, setColor] = useState(""),
    [max, setMax] = useState(10000),
    [stock, setStock] = useState(false),
    [filters, setFilters] = useState(false);
  const wishes = useStore((s) => s.wishlist);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setCategory(q.get("category") || "");
    setCollection(q.get("collection") || "");
    setSort(q.get("sort") || "featured");
  }, []);
  useEffect(() => {
    const q = new URLSearchParams();
    if (category) q.set("category", category);
    if (collection) q.set("collection", collection);
    if (sort !== "featured") q.set("sort", sort);
    history.replaceState(
      null,
      "",
      `${location.pathname}${q.size ? "?" + q : ""}`,
    );
  }, [category, collection, sort]);
  let found = products.filter(
    (p) =>
      (!["men", "women", "accessories"].includes(page) ||
        p.department.toLowerCase() === page) &&
      (page !== "wishlist" || wishes.includes(p.id)) &&
      (page !== "sale" || p.originalPrice) &&
      (page !== "new-arrivals" || p.isNew) &&
      (!category || p.category === category) &&
      (!collection || p.collection === collection) &&
      (!size || p.sizes.includes(size)) &&
      (!color || p.colors.includes(color)) &&
      p.price <= max &&
      (!stock || p.stock > 0) &&
      p.name.toLowerCase().includes(query.toLowerCase()),
  );
  if (sort === "low") found = [...found].sort((a, b) => a.price - b.price);
  if (sort === "high") found = [...found].sort((a, b) => b.price - a.price);
  if (sort === "new")
    found = [...found].sort((a, b) => Number(b.isNew) - Number(a.isNew));
  const title = (
    {
      shop: "Find your everyday.",
      men: "Menswear.",
      women: "Womenswear.",
      accessories: "The finishing touches.",
      wishlist: "Your saved pieces.",
      "new-arrivals": "Fresh arrivals.",
      "best-sellers": "The essentials.",
      collections: "A different perspective.",
      sale: "The considered edit.",
    } as Record<string, string>
  )[page];
  return (
    <section className="section shop-page">
      <p className="breadcrumb">
        <Link href="/">Home</Link> / {page.replaceAll("-", " ")}
      </p>
      <div className="page-intro">
        <span className="eyebrow">THE FORM. WARDROBE</span>
        <h1>{title}</h1>
        <p>Considered shapes. Everyday possibilities.</p>
      </div>
      <div className="shop-toolbar">
        <button onClick={() => setFilters(!filters)}>
          <SlidersHorizontal size={17} /> Filters {filters ? "−" : "+"}
        </button>
        <span>{found.length} pieces</span>
        <label>
          Sort by{" "}
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="new">Newest</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      {filters && (
        <div className="filters" data-ui>
          <label>
            Category
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {Array.from(new Set(products.map((p) => p.category))).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Collection
            <select
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
            >
              <option value="">All collections</option>
              {collections.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Size
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">All sizes</option>
              {[
                "S",
                "M",
                "L",
                "XL",
                "40",
                "41",
                "42",
                "43",
                "44",
                "One size",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Colour
            <select value={color} onChange={(e) => setColor(e.target.value)}>
              <option value="">All colours</option>
              {Array.from(new Set(products.flatMap((p) => p.colors))).map(
                (c) => (
                  <option key={c}>{c}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Maximum: {money(max)}
            <input
              type="range"
              min="3000"
              max="10000"
              step="250"
              value={max}
              onChange={(e) => setMax(Number(e.target.value))}
            />
          </label>
          <label className="check-field">
            <input
              type="checkbox"
              checked={stock}
              onChange={(e) => setStock(e.target.checked)}
            />{" "}
            In stock
          </label>
          <button
            className="text-link"
            onClick={() => {
              setCategory("");
              setCollection("");
              setSize("");
              setColor("");
              setMax(10000);
              setStock(false);
              setQuery("");
            }}
          >
            Clear all
          </button>
        </div>
      )}
      {(category || collection) && (
        <div className="active-filters">
          {category && (
            <button onClick={() => setCategory("")}>
              {category} <X size={14} />
            </button>
          )}
          {collection && (
            <button onClick={() => setCollection("")}>
              {collection}
              <X size={14} />
            </button>
          )}
        </div>
      )}
      <div className="product-grid">
        {found.map((p) => (
          <ProductCard key={p.id} product={p} quickAdd={quickAdd} />
        ))}
      </div>
      {!found.length && (
        <div className="empty">
          <h2>
            {page === "wishlist" ? "A little inspiration?" : "No pieces found."}
          </h2>
          <p>
            {page === "wishlist"
              ? "Save the pieces you love with the heart icon."
              : "Try a different filter or explore all pieces."}
          </p>
          <Link className="button" href="/shop">
            Explore the collection
          </Link>
        </div>
      )}
    </section>
  );
}
function ProductPage({
  slug,
  quickAdd,
}: {
  slug: string;
  quickAdd: (p: Product) => void;
}) {
  const p = products.find((p) => p.slug === slug)!;
  const view = useStore((s) => s.view),
    recent = useStore((s) => s.recent),
    toggle = useStore((s) => s.toggleWish),
    wishes = useStore((s) => s.wishlist);
  const [zoom, setZoom] = useState(false);
  useEffect(() => view(p.id), [p.id, view]);
  return (
    <section className="section">
      <p className="breadcrumb">
        <Link href="/shop">The wardrobe</Link> / {p.name}
      </p>
      <div className="product-detail">
        <button
          className="gallery"
          onClick={() => setZoom(true)}
          aria-label={`Zoom ${p.name}`}
        >
          <ProductPhoto product={p} />
          <span>
            View closer <Plus size={16} />
          </span>
        </button>
        <div className="product-description">
          <span className="eyebrow">{p.collection}</span>
          <h1>{p.name}</h1>
          <p>
            A considered everyday piece. An easy silhouette, with space to make
            it your own.
          </p>
          <ProductOptions product={p} />
          <button className="text-link" onClick={() => toggle(p.id)}>
            <Heart
              size={16}
              fill={wishes.includes(p.id) ? "currentColor" : "none"}
            />
            {wishes.includes(p.id) ? "Saved to wishlist" : "Save for later"}
          </button>
          {[
            [
              "Product details",
              "Relaxed everyday silhouette. This is a sample catalog piece; final garment specifications will be provided before launch.",
            ],
            [
              "Material & care",
              "Follow the care label on your garment. Fabric composition and detailed washing instructions are awaiting final product confirmation.",
            ],
            [
              "Size & fit",
              "Relaxed fit. Choose your usual size for an easy silhouette. See the size guide for sample measurements.",
            ],
            [
              "Delivery information",
              "Demo delivery is LKR 350, complimentary above LKR 20,000. Final service areas and rates require store confirmation.",
            ],
            [
              "Returns & exchanges",
              "Final exchange terms will be published before the store accepts real orders.",
            ],
          ].map(([a, b]) => (
            <details key={a}>
              <summary>
                {a}
                <Plus size={16} />
              </summary>
              <p>{b}</p>
            </details>
          ))}
        </div>
      </div>
      <Heading
        title="Make it your own."
        label="YOU MAY ALSO LIKE"
        link="/shop"
        action="Explore more"
      />
      <div className="product-grid">
        {products
          .filter((x) => x.id !== p.id && x.department === p.department)
          .slice(0, 4)
          .map((x) => (
            <ProductCard key={x.id} product={x} quickAdd={quickAdd} />
          ))}
      </div>
      {recent.length > 1 && (
        <>
          <h2 className="recent-heading">Recently viewed.</h2>
          <div className="product-grid">
            {recent
              .filter((id) => id !== p.id)
              .slice(0, 4)
              .map((id) => (
                <ProductCard
                  key={id}
                  product={getProduct(id)}
                  quickAdd={quickAdd}
                />
              ))}
          </div>
        </>
      )}
      {zoom && (
        <Modal title={p.name} onClose={() => setZoom(false)} wide>
          <div className="zoom-photo">
            <Photo src={p.image} alt={p.name} />
          </div>
        </Modal>
      )}
    </section>
  );
}
function Bag({ onClose }: { onClose?: () => void }) {
  const { lines, quantity, remove } = useStore();
  const sum = totals(lines);
  return (
    <>
      {!lines.length ? (
        <div className="empty">
          <ShoppingBag size={36} />
          <h3>A little room for something new.</h3>
          <p>Your bag is currently empty.</p>
          <Link href="/shop" className="button" onClick={onClose}>
            Explore the collection
          </Link>
        </div>
      ) : (
        <>
          {lines.map((l) => {
            const p = getProduct(l.id);
            return (
              <div className="bag-line" key={lineKey(l)}>
                <ProductPhoto product={p} />
                <div>
                  <Link href={`/product/${p.slug}`} onClick={onClose}>
                    {p.name}
                  </Link>
                  <p>
                    {l.color} / {l.size}
                  </p>
                  <div className="qty">
                    <button
                      className="icon"
                      onClick={() => quantity(lineKey(l), l.qty - 1)}
                      aria-label={`Decrease ${p.name}`}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{l.qty}</span>
                    <button
                      className="icon"
                      onClick={() => quantity(lineKey(l), l.qty + 1)}
                      aria-label={`Increase ${p.name}`}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div>
                  <span>{money(p.price * l.qty)}</span>
                  <button className="remove" onClick={() => remove(lineKey(l))}>
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
          <div className="bag-totals">
            <p>
              Subtotal <span>{money(sum.subtotal)}</span>
            </p>
            {sum.discount > 0 && (
              <p>
                Full look savings <span>− {money(sum.discount)}</span>
              </p>
            )}
            <p className="total">
              Estimated total <span>{money(sum.total)}</span>
            </p>
            <small>Delivery calculated at checkout.</small>
          </div>
          <Link href="/checkout" className="button full" onClick={onClose}>
            Continue to checkout <ArrowRight size={18} />
          </Link>
          <Link href="/shop" className="continue" onClick={onClose}>
            Continue exploring
          </Link>
        </>
      )}
    </>
  );
}
function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState(""),
    [debounced, setDebounced] = useState(""),
    [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try {
      setRecent(JSON.parse(localStorage.getItem("form-searches") || "[]"));
    } catch {}
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 180);
    return () => clearTimeout(t);
  }, [query]);
  const found = products
    .filter((p) =>
      [p.name, p.category, p.collection, ...p.colors]
        .join(" ")
        .toLowerCase()
        .includes(debounced.toLowerCase()),
    )
    .slice(0, 8);
  const save = () => {
    if (query.trim())
      try {
        localStorage.setItem(
          "form-searches",
          JSON.stringify(
            [query, ...recent.filter((s) => s !== query)].slice(0, 5),
          ),
        );
      } catch {}
    onClose();
  };
  return (
    <>
      <div className="search-input">
        <Search />
        <input
          autoFocus
          aria-label="Search catalog"
          placeholder="Try denim, knitwear, or your favourite colour"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            className="icon"
            aria-label="Clear search"
            onClick={() => setQuery("")}
          >
            <X />
          </button>
        )}
      </div>
      {!query && (
        <div className="search-suggestions">
          {[...recent, "Denim", "Tops", "Studio Black"]
            .slice(0, 7)
            .map((q, i) => (
              <button key={`${q}${i}`} onClick={() => setQuery(q)}>
                {q}
              </button>
            ))}
        </div>
      )}
      <p>
        {query
          ? `${found.length} matching pieces`
          : "A few good places to start"}
      </p>
      <div className="search-results">
        {found.map((p) => (
          <Link href={`/product/${p.slug}`} key={p.id} onClick={save}>
            <ProductPhoto product={p} />
            <div>
              {p.name}
              <p>{money(p.price)}</p>
            </div>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </div>
      {!found.length && <p>No pieces found. Try “denim” or “tops”.</p>}
    </>
  );
}
function Lookbook() {
  return (
    <section className="section lookbook">
      <Heading
        title="Beyond the everyday."
        label="THE FORM. JOURNAL"
        link="/runway"
        action="Shop the stories"
      />
      <div className="lookbook-grid">
        <Link href="/runway">
          <Photo
            src="/images/women.jpg"
            alt="Everyday expression, the womenswear edit"
          />
          <div>
            <h3>In your own rhythm.</h3>
            <span>
              THE EVERYDAY EDIT <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>
        <Link href="/collections?collection=Studio+Black">
          <Photo src="/images/men.jpg" alt="City dressing, the studio edit" />
          <div>
            <h3>Nothing to prove.</h3>
            <span>
              STUDIO NOTES <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h2>Stay in the loop.</h2>
          <p>New drops. Fresh perspectives. First access.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <label className="sr-only" htmlFor="newsletter">
            Email address
          </label>
          <div>
            <input
              id="newsletter"
              type="email"
              placeholder="Your email address"
              required
            />
            <button aria-label="Subscribe" type="submit">
              <ArrowRight />
            </button>
          </div>
          <p role="status">
            {done
              ? "You’re on the list — demo signup saved for this visit."
              : "By signing up, you agree to our privacy policy."}
          </p>
        </form>
      </div>
      <div className="footer-links">
        {[
          [
            "Explore",
            ["Men", "Women", "Accessories", "New arrivals", "Runway"],
          ],
          [
            "Customer care",
            ["Contact", "Delivery", "Returns", "Size guide", "FAQ"],
          ],
          ["The world of FORM.", ["About", "Lookbook", "Privacy", "Terms"]],
        ].map(([title, links]) => (
          <div key={String(title)}>
            <h3>{String(title)}</h3>
            {(links as string[]).map((label) => (
              <Link
                href={`/${label.toLowerCase().replaceAll(" ", "-")}`}
                key={label}
              >
                {label === "About" ? "Our story" : label}
              </Link>
            ))}
          </div>
        ))}
        <div>
          <h3>Made for your everyday.</h3>
          <p>
            Based in Sri Lanka.
            <br />
            Open to your interpretation.
          </p>
          <p className="sample-note">
            A concept store. Sample catalog
            <br />
            and demonstration checkout.
          </p>
        </div>
      </div>
      <Link href="/" className="footer-wordmark" aria-label="FORM home">
        {brand.name}
      </Link>
      <div className="footer-bottom">
        <span>© 2026 FORM.</span>
        <span>DESIGNED FOR EVERYDAY EXPRESSION.</span>
        <a href="#main">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
function Checkout() {
  const { lines, clear } = useStore(),
    sum = totals(lines);
  const [placed, setPlaced] = useState(false);
  const shipping = sum.total >= brand.freeDelivery ? 0 : brand.delivery;
  if (placed) return <Confirmation />;
  return (
    <section className="section checkout">
      <p className="breadcrumb">
        <Link href="/bag">Bag</Link> / Checkout
      </p>
      <h1>Make it yours.</h1>
      <p className="demo-notice">
        Demo checkout. No payment, order or delivery will be processed. Please
        use sample information.
      </p>
      {!lines.length ? (
        <Link href="/shop" className="button">
          Explore the collection
        </Link>
      ) : (
        <div className="checkout-grid">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              sessionStorage.setItem(
                "form-demo-order",
                JSON.stringify({
                  number: `FORM-${Date.now().toString().slice(-6)}`,
                  items: lines.map((l) => ({
                    name: getProduct(l.id).name,
                    size: l.size,
                    qty: l.qty,
                    price: getProduct(l.id).price,
                  })),
                  total: sum.total + shipping,
                  city: data.get("city"),
                }),
              );
              clear();
              setPlaced(true);
              history.replaceState(null, "", "/order-confirmation");
            }}
          >
            <h2>Contact & delivery</h2>
            <div className="form-grid">
              {[
                ["First name", "given-name"],
                ["Last name", "family-name"],
                ["Email", "email"],
                ["Phone", "tel"],
                ["Street address", "street-address"],
                ["City", "address-level2"],
                ["District", "address-level1"],
                ["Postal code", "postal-code"],
              ].map(([label, auto]) => (
                <label className="field" key={label}>
                  {label}
                  <input
                    name={label.toLowerCase()}
                    required
                    type={
                      label === "Email"
                        ? "email"
                        : label === "Phone"
                          ? "tel"
                          : "text"
                    }
                    autoComplete={auto}
                    minLength={label === "Phone" ? 9 : 2}
                  />
                </label>
              ))}
            </div>
            <label className="field">
              Delivery instructions (optional)
              <textarea name="instructions" />
            </label>
            <h3>Delivery method</h3>
            <label className="radio-row">
              <input type="radio" checked readOnly /> Standard islandwide
              delivery{" "}
              <span>{shipping ? money(shipping) : "Complimentary"}</span>
            </label>
            <h3>Payment method</h3>
            <label className="radio-row">
              <input type="radio" name="payment" defaultChecked /> Cash on
              delivery — demo
            </label>
            <label className="radio-row">
              <input type="radio" name="payment" /> Card — simulated, no card
              details required
            </label>
            <button className="button full" type="submit">
              Place demo order <ArrowRight size={18} />
            </button>
          </form>
          <aside className="checkout-summary">
            <h2>Your selection</h2>
            {lines.map((l) => (
              <p key={lineKey(l)}>
                {getProduct(l.id).name} × {l.qty}
                <span>{money(getProduct(l.id).price * l.qty)}</span>
              </p>
            ))}
            <p>
              Subtotal <span>{money(sum.subtotal)}</span>
            </p>
            <p>
              Full look savings<span>− {money(sum.discount)}</span>
            </p>
            <p>
              Delivery<span>{money(shipping)}</span>
            </p>
            <p className="total">
              Total<span>{money(sum.total + shipping)}</span>
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
function Confirmation() {
  const [order, setOrder] = useState<{
    number: string;
    total: number;
    city: string;
    items: { name: string; size: string; qty: number }[];
  } | null>(null);
  useEffect(() => {
    try {
      setOrder(JSON.parse(sessionStorage.getItem("form-demo-order") || "null"));
    } catch {}
  }, []);
  return (
    <section className="section confirmation">
      <Check size={42} />
      <h1>{order ? "A new form of everyday." : "Your next chapter."}</h1>
      <p>
        {order
          ? `Demo order ${order.number}`
          : "No demo order has been placed yet."}
      </p>
      <p>
        This is a demonstration. No payment was collected and no order will
        ship.
      </p>
      {order && (
        <div className="order-summary">
          {order.items.map((item, i) => (
            <p key={i}>
              {item.name} · {item.size}
              <span>× {item.qty}</span>
            </p>
          ))}
          <p>
            Demo destination<span>{order.city}</span>
          </p>
          <p>
            Total<span>{money(order.total)}</span>
          </p>
        </div>
      )}
      <Link href="/shop" className="button">
        Keep exploring <ArrowRight size={18} />
      </Link>
    </section>
  );
}
function Account() {
  const [tab, setTab] = useState("Sign in"),
    [demo, setDemo] = useState(false),
    [message, setMessage] = useState("");
  return (
    <section className="section account-page">
      <h1>Your corner of FORM.</h1>
      <p>A demonstration account. No credentials are stored or sent.</p>
      {demo ? (
        <>
          <div className="account-tabs">
            {["Overview", "Profile", "Saved addresses", "Order history"].map(
              (t) => (
                <button
                  key={t}
                  className={tab === t ? "selected" : ""}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ),
            )}
          </div>
          <div className="account-panel">
            <h2>{tab === "Sign in" ? "Welcome back." : tab}</h2>
            {tab === "Profile" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setMessage("Demo profile updated for this visit.");
                }}
              >
                <label className="field">
                  Display name
                  <input defaultValue="FORM Guest" required />
                </label>
                <button className="button">Save profile</button>
                <p role="status">{message}</p>
              </form>
            ) : tab === "Saved addresses" ? (
              <p>
                No saved addresses. Delivery information is entered during demo
                checkout.
              </p>
            ) : tab === "Order history" ? (
              <>
                <p>
                  Your latest demo order is available for this browser session.
                </p>
                <Link className="text-link" href="/order-confirmation">
                  View demo order <ArrowUpRight size={16} />
                </Link>
              </>
            ) : (
              <>
                <p>Your favourites, your wardrobe, your everyday.</p>
                <Link className="button" href="/wishlist">
                  View saved pieces
                </Link>
              </>
            )}
          </div>
          <button
            className="text-link"
            onClick={() => {
              setDemo(false);
              setTab("Sign in");
            }}
          >
            Leave demo account
          </button>
        </>
      ) : (
        <>
          <div className="account-tabs">
            {["Sign in", "Create account", "Forgot password"].map((t) => (
              <button
                key={t}
                className={tab === t ? "selected" : ""}
                onClick={() => {
                  setTab(t);
                  setMessage("");
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <form
            className="account-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (tab === "Forgot password")
                setMessage("Demo only: no reset email has been sent.");
              else setDemo(true);
            }}
          >
            <h2>{tab}</h2>
            {tab === "Create account" && (
              <label className="field">
                Name
                <input required autoComplete="name" />
              </label>
            )}
            <label className="field">
              Email
              <input type="email" required placeholder="you@example.com" />
            </label>
            <p>
              Enter a sample email to preview the account. Real sign-in will be
              connected before launch.
            </p>
            <button className="button">
              {tab === "Forgot password"
                ? "Preview password reset"
                : "Enter demo account"}
            </button>
            <p role="status">{message}</p>
          </form>
        </>
      )}
    </section>
  );
}
function Support({ page }: { page: string }) {
  const [sent, setSent] = useState(false);
  const content: Record<string, [string, string]> = {
    about: [
      "Good clothes. Room to be you.",
      "FORM. is a concept for a contemporary Sri Lankan wardrobe: relaxed shapes, considered details and everyday expression.",
    ],
    delivery: [
      "From our world to yours.",
      "Sample delivery is LKR 350, complimentary for merchandise totals of LKR 20,000 or more after discounts. Service areas and delivery times will be confirmed before launch.",
    ],
    returns: [
      "A little room to change.",
      "Exchange windows, eligibility and collection arrangements will be published before real orders open. No real exchange policy is active in this concept store.",
    ],
    privacy: [
      "Your privacy matters.",
      "This frontend stores your shopping bag, wishlist, recent searches and viewed products on your device. Demo orders are retained only for the browser session. No payments or authentication are processed.",
    ],
    terms: [
      "A note before you shop.",
      "FORM. is a demonstration storefront. Products, prices, availability and policies are illustrative. Placing a demo order does not create a purchase or initiate delivery.",
    ],
    faq: ["A few good answers.", "Everything you need to explore FORM."],
    contact: [
      "Let’s talk.",
      "Questions, ideas, a different perspective. We’re here for it.",
    ],
    "size-guide": [
      "Find your fit.",
      "Sample body measurements in centimetres. Final garment-specific measurements must be confirmed before launch.",
    ],
  };
  const [title, copy] = content[page] || content.about;
  return (
    <section className="section support-page">
      <span className="eyebrow">FORM. / {page.replace("-", " ")}</span>
      <h1>{title}</h1>
      <p className="support-intro">{copy}</p>
      {page === "contact" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label className="field">
            Your name
            <input required />
          </label>
          <label className="field">
            Email address
            <input type="email" required />
          </label>
          <label className="field">
            Your message
            <textarea required minLength={10} />
          </label>
          <button className="button">
            Preview message <ArrowRight size={17} />
          </button>
          <p role="status">
            {sent
              ? "Message preview complete. This demo does not send messages."
              : ""}
          </p>
        </form>
      )}
      {page === "faq" &&
        [
          [
            "Can I place a real order?",
            "Not yet. This is a storefront demonstration. No real payments or orders are processed.",
          ],
          [
            "How does the runway work?",
            "Swipe or use the arrow controls to explore six looks. Select the active model to see its pieces. Choose sizes before adding a piece or full look.",
          ],
          [
            "How do full-look savings work?",
            "Add all three pieces through Shop the full look to receive 10% off. Removing a piece removes the discount; extra individual pieces are charged normally.",
          ],
          [
            "Where are my saved items?",
            "Your bag and wishlist are stored in this browser. They remain here when you return, unless you clear browser data.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={17} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      {page === "size-guide" && (
        <table>
          <thead>
            <tr>
              <th>Size</th>
              <th>Chest</th>
              <th>Waist</th>
              <th>Hip</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["S", "88–94", "74–80", "90–96"],
              ["M", "94–100", "80–86", "96–102"],
              ["L", "100–106", "86–92", "102–108"],
              ["XL", "106–112", "92–98", "108–114"],
            ].map((row) => (
              <tr key={row[0]}>
                {row.map((x) => (
                  <td key={x}>{x}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Link href="/shop" className="text-link">
        Back to the wardrobe <ArrowUpRight size={17} />
      </Link>
    </section>
  );
}

function ProductRail({ quickAdd }: { quickAdd: (p: Product) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const drag = useRef<{ x: number; left: number } | null>(null);
  const moved = useRef(false);
  return (
    <>
      <div className="rail-controls">
        <button
          className="icon"
          aria-label="Previous essentials"
          onClick={() =>
            rail.current?.scrollBy({
              left: -(rail.current.clientWidth / 2),
              behavior: reduced ? "instant" : "smooth",
            })
          }
        >
          <ArrowLeft />
        </button>
        <button
          className="icon"
          aria-label="Next essentials"
          onClick={() =>
            rail.current?.scrollBy({
              left: rail.current.clientWidth / 2,
              behavior: reduced ? "instant" : "smooth",
            })
          }
        >
          <ArrowRight />
        </button>
      </div>
      <div
        ref={rail}
        className="product-rail"
        onPointerDown={(e) => {
          if (
            e.pointerType === "touch" ||
            (e.target as HTMLElement).closest("button")
          )
            return;
          drag.current = { x: e.clientX, left: rail.current!.scrollLeft };
          moved.current = false;
        }}
        onPointerMove={(e) => {
          if (!drag.current || !rail.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 8) {
            moved.current = true;
            rail.current.setPointerCapture(e.pointerId);
            rail.current.scrollLeft = drag.current.left - dx;
          }
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onClickCapture={(e) => {
          if (moved.current) {
            e.preventDefault();
            e.stopPropagation();
            moved.current = false;
          }
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        {[
          products[3],
          products[6],
          products[13],
          products[18],
          products[9],
          products[15],
        ].map((p) => (
          <ProductCard key={p.id} product={p} quickAdd={quickAdd} />
        ))}
      </div>
    </>
  );
}
