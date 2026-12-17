import CardsLab from "./CardsLab";
import "./kit-lab.css";
import { SizeMenu } from "./Dropdown";
import React, { useState } from "react";
import * as K from "../src/kit";
import image from "../images/rug3.webp";

export default { title: "Каталог/Товары" };
const sizes = ["130×200", "160×230", "200×300"];
function Card({ saved, width }) {
  return (
    <div className="gh-kit">
      <CardsLab
        key={String(saved) + width}
        single
        initialSaved={saved}
        initialWidth={width}
      />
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
  render: () => <SizeMenu />,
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
