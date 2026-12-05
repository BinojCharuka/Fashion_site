"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play, Plus } from "lucide-react";
import { useReducedMotion } from "motion/react";
import {
  looks,
  modelImage,
  getProduct,
  money,
  variantStock,
  Product,
} from "@/data/catalog";
import { useStore } from "@/lib/store";
import { Modal, ProductPhoto } from "./ui";
export default function Runway({
  quickAdd,
}: {
  quickAdd: (p: Product) => void;
}) {
  const [position, setPosition] = useState(0),
    [playing, setPlaying] = useState(true),
    [visible, setVisible] = useState(false),
    [detail, setDetail] = useState(false),
    [hot, setHot] = useState(0),
    [bundle, setBundle] = useState(false),
    [sizes, setSizes] = useState<Record<string, string>>({}),
    [message, setMessage] = useState("");
  const stage = useRef<HTMLDivElement>(null),
    actors = useRef<(HTMLButtonElement | null)[]>([]),
    current = useRef(0),
    suppressClick = useRef(false),
    pointer = useRef<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion(),
    add = useStore((s) => s.add);
  const index = ((position % 6) + 6) % 6,
    look = looks[index],
    items = look.ids.map(getProduct);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.15,
    });
    if (stage.current) ob.observe(stage.current);
    return () => ob.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || reduced || !visible || detail || bundle) return;
    const timer = setInterval(() => {
      if (!document.hidden) setPosition((p) => p + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, [playing, reduced, visible, detail, bundle, position]);
  useEffect(() => {
    if (!visible) return;
    let raf = 0,
      last = 0,
      velocity = 0;
    const render = (time: number) => {
      const dt = Math.min((time - last) / 1000 || 1 / 60, 0.034);
      last = time;
      for (let i = 0; i < 3; i++) {
        velocity +=
          ((-95 * (current.current - position) - 19.49 * velocity) * dt) / 3;
        current.current += (velocity * dt) / 3;
      }
      if (reduced) current.current = position;
      const w = stage.current?.clientWidth || 800;
      const mobile = w < 600;
      actors.current.forEach((el, i) => {
        if (!el) return;
        let k = ((((i - current.current) % 6) + 9) % 6) - 3;
        let scale, x, y, opacity;
        if (mobile) {
          if (k < -0.5) k += 6;
          scale = Math.pow(0.76, Math.max(k, 0));
          x = w * (0.32 + 0.33 * k);
          y = 22 * Math.max(k, 0);
          opacity = k < 3 ? 1 : 0;
        } else {
          const angle = (k * Math.PI) / 4;
          const perspective = 1.65 / (1.65 + 0.62 * (1 - Math.cos(angle)));
          scale = perspective * (1 + 0.08 * Math.max(0, 1 - Math.abs(k)));
          x = w / 2 + w * 0.54 * Math.sin(angle) * perspective;
          y = (1 - perspective) * 180;
          opacity =
            Math.abs(k) > 2.5
              ? 0
              : 0.55 + 0.45 * Math.max(0, 1 - Math.abs(k) / 3);
        }
        el.style.transform = `translate3d(${x}px,${-y}px,0) translateX(-50%) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.filter = `blur(${Math.min(Math.abs(k) * 1.5, 4)}px)`;
        el.style.zIndex = String(Math.round(scale * 100));
        el.style.pointerEvents = opacity === 0 ? "none" : "auto";
      });
      if (
        Math.abs(current.current - position) > 0.0005 ||
        Math.abs(velocity) > 0.0005
      )
        raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    const resize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(render);
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [position, reduced, visible]);
  const go = (n: number) => {
    setPosition((p) => p + n);
    setMessage("");
  };
  const openDetail = () => {
    setPlaying(false);
    setDetail(true);
  };
  return (
    <section className="runway-section" id="runway">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE INTERACTIVE RUNWAY</span>
          <h2>Try the look.</h2>
        </div>
        <p>
          Six looks. Endless expression.
          <br />
          Find a form that feels like you.
        </p>
      </div>
      <div className="runway-grid">
        <div className="runway-left">
          <div
            ref={stage}
            className="runway-stage"
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Outfit runway. Use left and right arrow keys"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                setPlaying(false);
                go(e.key === "ArrowRight" ? 1 : -1);
              }
            }}
            onPointerDown={(e) => {
              suppressClick.current = false;
              pointer.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              if (!pointer.current) return;
              const dx = e.clientX - pointer.current.x,
                dy = e.clientY - pointer.current.y;
              pointer.current = null;
              if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
                suppressClick.current = true;
                setPlaying(false);
                go(dx < 0 ? 1 : -1);
              }
            }}
            onPointerCancel={() => (pointer.current = null)}
          >
            {looks.map((l, i) => (
              <button
                ref={(el) => {
                  actors.current[i] = el;
                }}
                key={l.name}
                className="runway-model"
                aria-label={`View ${l.name}`}
                tabIndex={i === index ? 0 : -1}
                onClick={() => {
                  if (suppressClick.current) return;
                  if (i === index) openDetail();
                  else {
                    setPlaying(false);
                    go(((i - index + 9) % 6) - 3);
                  }
                }}
              >
                <Image
                  src={modelImage(l.model)}
                  alt={`Full outfit: ${l.name}`}
                  width={640}
                  height={1138}
                  sizes="(max-width: 700px) 280px, 380px"
                  draggable={false}
                />
              </button>
            ))}
            <span className="stage-note">DRAG TO DISCOVER</span>
          </div>
          <div className="runway-controls">
            <button
              className="icon"
              onClick={() => go(-1)}
              aria-label="Previous look"
            >
              <ArrowLeft />
            </button>
            <div className="look-ticks">
              {looks.map((l, i) => (
                <button
                  aria-label={`Look ${i + 1}: ${l.name}`}
                  aria-current={i === index ? "true" : undefined}
                  className={i === index ? "active" : ""}
                  key={l.name}
                  onClick={() => {
                    setPlaying(false);
                    go(((i - index + 9) % 6) - 3);
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                  {i === index && (
                    <span
                      key={position}
                      className={
                        playing && !reduced ? "progress playing" : "progress"
                      }
                    />
                  )}
                </button>
              ))}
            </div>
            <button
              className="icon"
              aria-label={playing ? "Pause runway" : "Play runway"}
              aria-pressed={playing}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button
              className="icon"
              onClick={() => go(1)}
              aria-label="Next look"
            >
              <ArrowRight />
            </button>
          </div>
          <p className="look-caption" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {look.name}
          </p>
        </div>
        <aside className="look-panel" onPointerEnter={() => setPlaying(false)}>
          <div className="panel-heading">
            <h3>In this look</h3>
            <span>03 PIECES</span>
          </div>
          {items.map((p) => (
            <div className="look-product" key={p.id}>
              <ProductPhoto product={p} />
              <div>
                <a href={`/product/${p.slug}`}>{p.name}</a>
                <p>{money(p.price)}</p>
              </div>
              <button
                className="icon"
                aria-label={`Choose size for ${p.name}`}
                onClick={() => {
                  setPlaying(false);
                  quickAdd(p);
                }}
              >
                <Plus size={19} />
              </button>
            </div>
          ))}
          <div className="bundle-summary">
            <p>
              Make it yours.<span>Save 10% with all three pieces.</span>
            </p>
            <strong>
              {money(Math.round(items.reduce((s, p) => s + p.price, 0) * 0.9))}
            </strong>
          </div>
          <button
            className="button full"
            onClick={() => {
              setPlaying(false);
              setBundle(true);
              setSizes({});
              setMessage("");
            }}
          >
            Shop the full look <ArrowRight size={17} />
          </button>
        </aside>
      </div>
      {detail && (
        <Modal title={look.name} onClose={() => setDetail(false)} wide>
          <div className="look-detail">
            <div className="hotspot-model">
              <Image
                src={modelImage(look.model)}
                width={640}
                height={1138}
                alt={look.name}
              />
              {items.map((p, i) => (
                <button
                  key={p.id}
                  style={{
                    top: `${[35, 65, 90][i]}%`,
                    left: `${[57, 48, 55][i]}%`,
                  }}
                  className={`hotspot ${hot === i ? "active" : ""}`}
                  aria-label={`Show ${p.name}`}
                  onClick={() => setHot(i)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div>
              <p>PIECE {hot + 1} OF 3</p>
              <h3>{items[hot].name}</h3>
              <p>{money(items[hot].price)}</p>
              <ProductPhoto product={items[hot]} />
              <button
                className="button"
                onClick={() => {
                  setDetail(false);
                  quickAdd(items[hot]);
                }}
              >
                Choose your size
              </button>
            </div>
          </div>
        </Modal>
      )}
      {bundle && (
        <Modal title="Complete the look" onClose={() => setBundle(false)}>
          <p>
            Select a size for each piece. Your 10% discount is applied in the
            bag.
          </p>
          {items.map((p) => (
            <label className="field" key={p.id}>
              {p.name}
              <select
                value={sizes[p.id] || ""}
                onChange={(e) => setSizes({ ...sizes, [p.id]: e.target.value })}
              >
                <option value="">Choose size</option>
                {p.sizes.map((s) => (
                  <option key={s} disabled={!variantStock(p, s, p.colors[0])}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button
            className="button full"
            onClick={() => {
              if (items.some((p) => !sizes[p.id]))
                return setMessage("Please choose a size for every piece.");
              const ok = add(
                items.map((p) => ({
                  id: p.id,
                  size: sizes[p.id],
                  color: p.colors[0],
                  qty: 1,
                  bundle: look.name,
                })),
              );
              setMessage(
                ok
                  ? "Full look added to your bag."
                  : "Not enough stock for this selection.",
              );
            }}
          >
            Add full look ·{" "}
            {money(Math.round(items.reduce((s, p) => s + p.price, 0) * 0.9))}
          </button>
          <p role="status">{message}</p>
        </Modal>
      )}
    </section>
  );
}
