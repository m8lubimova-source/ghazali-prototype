import React from "react";
import * as K from "../src/kit";
export default { title: "Основы/Стиль" };
export const Logo = { name: "Логотип", render: () => <K.Logo /> };
export const Icon = {
  name: "Иконки",
  args: { size: 24 },
  render: ({ size }) => (
    <div className="kit-row">
      {[
        "heart",
        "cart",
        "search",
        "check",
        "map-pin",
        "filter",
        "star",
        "truck",
        "phone",
        "copy",
        "upload",
        "close",
        "chevron-down",
        "arrow-right",
        "menu",
        "shield",
        "camera",
        "plus",
        "minus",
        "chat",
        "share",
        "trash",
        "mail",
        "package",
        "clock",
      ].map((n) => (
        <span title={n} key={n}>
          <K.Icon size={size} name={n} />
        </span>
      ))}
    </div>
  ),
};
export const Colors = {
  name: "Цвета полей",
  render: () => (
    <div className="kit-stack">
      {[
        "textarea-surface",
        "textarea-hover",
        "textarea-focus",
        "textarea-ring",
        "fg-primary",
        "fg-secondary",
        "bg-danger-subtle",
        "br-danger",
      ].map((token) => (
        <div className="kit-swatch" key={token}>
          <i
            style={{
              background: "var(--" + token + ")",
              boxShadow: "inset 0 0 0 1px var(--br-default)",
            }}
          />
          <code>{token}</code>
        </div>
      ))}
    </div>
  ),
};
export const Type = {
  name: "Типографика",
  render: () => (
    <div className="kit-stack">
      {[
        ["Основной текст", "400 16px/22px Inter"],
        ["Подпись", "500 14px/20px Inter"],
        ["Подсказка", "400 14px/20px Inter"],
        ["Кнопка L и M", "var(--font-button)"],
        ["Кнопка S", "var(--font-button-sm)"],
      ].map(([label, font]) => (
        <div key={label} style={{ font }}>
          {label} · {font}
        </div>
      ))}
    </div>
  ),
};
