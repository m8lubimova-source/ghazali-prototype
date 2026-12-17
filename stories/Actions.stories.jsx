import React from "react";
import * as K from "../src/kit";
export default { title: "Действия/Дополнительные" };
export const LinkButton = {
  name: "Ссылка",
  args: { children: "Подробнее", icon: "right" },
  render: (a) => <K.LinkButton {...a} />,
};
export const IconButton = {
  name: "Кнопка с иконкой",
  args: { label: "В избранное", icon: "heart", active: true, disabled: false },
  render: (a) => <K.IconButton {...a} />,
};
export const OverlayButton = {
  name: "Поверх фотографии",
  args: { icon: "camera", count: 5 },
  render: (a) => <K.OverlayButton {...a} />,
};
export const CartBadge = {
  name: "Счётчик корзины",
  args: { count: 2 },
  render: (a) => (
    <div className="actions">
      <span className="ico cart">
        <K.Icon name="cart" />
        <K.CartBadge {...a} />
      </span>
    </div>
  ),
};
