import React, { useState } from "react";
import * as K from "../src/kit";
import image from "../images/rug3.webp";

export default { title: "Каталог/Товары" };
const sizes = ["130×200", "160×230", "200×300"];
const product = {
  id: 3,
  image,
  price: "6 890 ₽",
  title: "Волна",
  href: "#product",
  sizeIndex: 1,
  sizes,
};
function Card({ saved, width }) {
  const [fav, set] = useState(saved);
  const [added, add] = useState(false);
  return (
    <div
      className={saved ? "fav-grid" : "catalog"}
      style={{ display: "block" }}
    >
      <div
        className="grid kit-card"
        style={{ width, maxWidth: "100%" }}
        onClick={(e) => {
          if (e.target.closest('[data-a^="toCart"]')) add(true);
        }}
      >
        <K.ProductCard
          product={{ ...product, sizes: saved ? sizes.slice(0, 1) : sizes }}
          favorite={fav}
          canAdd={saved}
          onFavorite={() => set(!fav)}
        />
        {added && <p role="status">Волна · 130×200 · 1 шт.</p>}
      </div>
    </div>
  );
}
export const ProductCard = {
  name: "Карточка товара",
  args: { width: 225, saved: false },
  render: (a) => <Card key={String(a.saved)} {...a} />,
};
export const Saved = {
  name: "Избранное",
  args: { width: 308, saved: true },
  render: ProductCard.render,
};
export const SizeTags = {
  name: "Размеры в одну строку",
  args: { width: 193, count: 4 },
  argTypes: {
    count: { control: { type: "range", min: 1, max: 24 } },
    width: { control: { type: "range", min: 112, max: 450 } },
  },
  render: ({ width, count }) => (
    <div style={{ width, maxWidth: "100%" }}>
      <K.SizeTags
        values={Array.from(
          { length: count },
          (_, i) => sizes[i] || 130 + i + "×200",
        )}
      />
    </div>
  ),
};
export const SizeSelect = {
  name: "Выбор размера",
  render: function Sizes() {
    const [index, set] = useState(1);
    return (
      <div
        className="two dimensions"
        onClick={(e) => {
          let b = e.target.closest('[data-a^="pickSize"]');
          if (b) {
            set(Number(b.dataset.a.split(":")[1]));
            b.closest("[popover]").hidePopover();
          }
        }}
        onChange={(e) => set(+e.target.value)}
      >
        <K.SizeSelect
          key={index}
          sizes={["80×150", ...sizes, "200×400"]}
          prices={["", "6 890 ₽", "9 490 ₽", "12 990 ₽", ""]}
          index={index}
          wave
        />
      </div>
    );
  },
};
export const Thumbnail = {
  name: "Миниатюра",
  args: { selected: true },
  render: (a) => (
    <div className="thumbs">
      <K.Thumbnail src={image} alt="Волна" {...a} />
    </div>
  ),
};
export const Tag = {
  name: "Метка",
  args: { children: "В наличии", tone: "neutral" },
  render: (a) => <K.Tag {...a} />,
};
export const SpecsList = {
  name: "Характеристики",
  render: () => (
    <K.SpecsList
      rows={[
        ["Размер", "130 × 200 см"],
        ["Форма", "Прямоугольный"],
      ]}
    />
  ),
};
