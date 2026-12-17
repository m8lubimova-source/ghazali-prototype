import { CityWindow, Pager, NavMenu } from "./Examples";
import React, { useState } from "react";
import * as K from "../src/kit";
export default { title: "Навигация/Магазин" };
export const NavLink = {
  name: "Меню",
  render: () => <NavMenu />,
};
export const CitySelector = {
  name: "Город",

  render: () => <CityWindow trigger />,
};
export const Breadcrumbs = {
  name: "Хлебные крошки",
  render: () => (
    <K.Breadcrumbs
      items={[
        { href: "#", title: "Главная" },
        { href: "#catalog", title: "Каталог" },
        { title: "Волна" },
      ]}
    />
  ),
};
export const FooterLink = {
  name: "Ссылка подвала",
  render: () => (
    <K.FooterLink
      className="g-footer"
      href="./iframe.html?id=kit--gallery&viewMode=story#checkout"
    >
      Доставка и оплата
    </K.FooterLink>
  ),
};
export const Tabs = {
  name: "Вкладки",
  render: function TabsDemo() {
    let [value, set] = useState(0);
    return (
      <div className="kit-stack">
        <K.Tabs
          items={["Описание", "Доставка", "Возврат", "Оплата"]}
          value={value}
          onChange={set}
        />
        <span className="g-hint">
          {
            [
              "Волна · 130 × 200 см",
              "Пункт выдачи или курьер",
              "В течение 7 дней",
              "В течение 2 часов после оформления",
            ][value]
          }
        </span>
      </div>
    );
  },
};
export const Pagination = {
  name: "Страницы",
  render: () => <Pager />,
};
