import React, { useState } from "react";
import * as K from "../src/kit";
export default { title: "Навигация/Магазин" };
export const NavLink = {
  name: "Меню",
  args: { hasMenu: true, children: "Каталог" },
  render: (a) => <K.NavLink href="#catalog" {...a} />,
};
export const CitySelector = {
  name: "Город",
  args: { children: "Москва" },
  render: (a) => <K.CitySelector {...a} />,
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
  render: () => <K.FooterLink href="#contacts">Контакты</K.FooterLink>,
};
export const Tabs = {
  name: "Вкладки",
  render: function TabsDemo() {
    let [value, set] = useState(0);
    return (
      <K.Tabs
        items={["Описание", "Доставка", "Оплата", "Возврат"]}
        value={value}
        onChange={set}
      />
    );
  },
};
export const Pagination = {
  name: "Страницы",
  render: function Pages() {
    let [page, set] = useState(1);
    return <K.Pagination pageCount={12} page={page} onChange={set} />;
  },
};
