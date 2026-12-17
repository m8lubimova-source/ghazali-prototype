import React, { useState } from "react";
import * as K from "../src/kit";
import a from "../images/rug0.webp";
import b from "../images/rug1.webp";
import c from "../images/rug2.webp";
import d from "../images/rug3.webp";
const sizes = ["130×200", "80×150", "160×230", "200×300", "200×400"];
const products = ["Тишина", "Волна", "Течение", "Медальон"].map(
  (title, id) => ({
    title,
    id,
    image: [a, d, c, b][id],
    price: ["9 300", "6 890", "8 490", "6 890"][id] + " ₽",
    href: "#catalog",
    sizes: id === 1 ? sizes.filter((_, i) => ![1, 4].includes(i)) : sizes,
  }),
);
export function Toggle({ label, values, value, set }) {
  return (
    <div className="gh-toggle" role="group" aria-label={label}>
      {values.map((v) => (
        <button
          type="button"
          key={v}
          aria-pressed={v === value}
          onClick={() => set(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
export function Photos() {
  const [i, set] = useState(0);
  return (
    <div className="gh-photos">
      <img src={products[i].image} alt={products[i].title} />
      <div className="thumbs">
        {products.map((p, j) => (
          <K.Thumbnail
            key={j}
            src={p.image}
            alt={p.title}
            selected={i === j}
            onClick={() => set(j)}
          />
        ))}
      </div>
    </div>
  );
}
export default function CardsLab({
  single = false,
  initialSaved = false,
  initialWidth = "Авто",
}) {
  const [view, change] = useState(initialSaved ? "Избранное" : "Каталог"),
    [width, resize] = useState(initialWidth),
    [count, setCount] = useState("Как в магазине"),
    [liked, like] = useState(initialSaved ? [1] : [0]),
    [detail, show] = useState(null),
    [notice, tell] = useState("");
  const saved = view === "Избранное",
    compact = width === 168;
  function add(p) {
    tell(p.title + " · " + p.sizes[0] + " · в корзине");
    show(null);
  }
  return (
    <>
      {!single && (
        <div className="gh-controls">
          <Toggle
            label="Вариант карточки"
            values={["Каталог", "Избранное"]}
            value={view}
            set={(v) => {
              change(v);
              like(v === "Избранное" ? [0, 1, 2, 3] : [0]);
              resize("Авто");
              tell("");
            }}
          />
          <Toggle
            label="Ширина в пикселях"
            values={["Авто", 168, ...(saved ? [308, 352] : [225, 232])]}
            value={width}
            set={resize}
          />
        </div>
      )}
      <div className="gh-canvas">
        <div
          id={saved ? undefined : "results"}
          className={saved ? "gh-saved" : "catalog"}
          style={{ display: "block", margin: 0, padding: 0, width: "100%" }}
        >
          <div
            className={
              "grid gh-grid " +
              (saved ? "fav-grid " : "") +
              (compact ? "gh-compact " : "") +
              (width === "Авто" ? "" : "gh-fixed ") +
              (width === 232 ? "gh-tablet" : "")
            }
            style={{
              "--card": (width === "Авто" ? (saved ? 308 : 225) : width) + "px",
            }}
          >
            {(single ? [products[1]] : products).map((p) => {
              const item = {
                ...p,
                sizes: saved
                  ? p.sizes.slice(0, 1)
                  : typeof count === "number"
                    ? Array.from(
                        { length: count },
                        (_, i) => p.sizes[i] || 100 + i + "×250",
                      )
                    : p.sizes,
              };
              return (
                <div
                  key={p.id}
                  className="gh-tile"
                  onClick={(e) => {
                    if (e.target.closest("a")) {
                      e.preventDefault();
                      show(item);
                    }
                    if (e.target.closest('[data-a^="toCart"]')) add(item);
                  }}
                >
                  <K.ProductCard
                    product={item}
                    favorite={liked.includes(p.id)}
                    canAdd={saved}
                    onFavorite={() =>
                      like(
                        liked.includes(p.id)
                          ? liked.filter((v) => v !== p.id)
                          : [...liked, p.id],
                      )
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {notice && (
        <div className="gh-note" role="status">
          {notice}
        </div>
      )}
      {!single && !saved && (
        <div className="gh-controls">
          <span>Размеры на карточке</span>
          <Toggle
            label="Количество размеров"
            values={["Как в магазине", 1, 2, 4, 12, 24]}
            value={count}
            set={setCount}
          />
        </div>
      )}
      <K.Modal open={!!detail} onClose={() => show(null)} title={detail?.title}>
        {detail && (
          <div className="kit-stack">
            <img className="gh-large" src={detail.image} alt={detail.title} />
            <strong>{detail.price}</strong>
            <div className="kit-row">
              {detail.sizes.map((s) => (
                <K.Tag key={s}>{s}</K.Tag>
              ))}
            </div>
            <K.Button onClick={() => add(detail)}>
              В корзину · {detail.sizes[0]}
            </K.Button>
          </div>
        )}
      </K.Modal>
    </>
  );
}
