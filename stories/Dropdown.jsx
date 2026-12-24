import React, { useState } from "react";
import { Dropdown, SizeSelect } from "../src/kit";
export { Dropdown };
export const options = (values) =>
  values.map((label) => ({ label, value: label }));
export function SizeMenu() {
  const [index, set] = useState(1);
  return (
    <SizeSelect
      sizes={["80×150", "130×200", "160×230", "200×300", "200×400"]}
      prices={["", "6 890 ₽", "9 490 ₽", "12 990 ₽", ""]}
      index={index}
      wave
      guideHref="../#article/0"
      onChange={set}
    />
  );
}
export function Sorting() {
  const [v, set] = useState("Сначала новые");
  return (
    <Dropdown
      label="Сортировка"
      items={options([
        "Сначала новые",
        "Сначала дешевле",
        "Сначала дороже",
        "По популярности",
      ])}
      value={v}
      onChange={set}
    />
  );
}
export function MenuStates() {
  const [v, set] = useState();
  const items = options([
    "Москва",
    "Санкт-Петербург",
    "Екатеринбург",
    "Казань",
    "Новосибирск",
    "Самара",
    "Уфа",
    "Краснодар",
    "Владивосток",
  ]);
  return (
    <div className="kit-stack">
      <Dropdown
        label="Город доставки"
        items={items}
        value={v}
        onChange={set}
        error={!v ? "Выберите город" : ""}
      />
      <Dropdown
        label="Способ доставки"
        items={options(["Пункт выдачи"])}
        value="Пункт выдачи"
        disabled
      />
    </div>
  );
}
