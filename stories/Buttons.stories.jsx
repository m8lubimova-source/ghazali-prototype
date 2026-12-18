import React from "react";
import { Button } from "../src/kit";
const select = (options) => ({ control: "select", options });
export default {
  title: "Действия/Кнопка",
  component: Button,
  args: {
    children: "В корзину",
    size: "md",
    variant: "primary",
    state: "default",
    fullWidth: false,
    disabled: false,
  },
  argTypes: {
    size: select(["sm", "md", "lg"]),
    variant: select(["primary", "secondary"]),
    state: select(["default", "loading", "disabled"]),
  },
};
export const Action = { name: "Основная" };
export const Secondary = {
  name: "Второстепенная",
  args: { variant: "secondary", children: "Продолжить покупки" },
};
export const All = {
  name: "Размеры и состояния",
  render: () => (
    <div className="kit-stack">
      {["sm", "md", "lg"].map((size) => (
        <section key={size}>
          <div className="kit-caption">
            {{ sm: "S · 40 px", md: "M · 48 px", lg: "L · 56 px" }[size]} ·
            Inter SemiBold{" "}
            {size === "sm" ? "14/20" : size === "md" ? "16/22" : "18/24"}
          </div>
          <div className="kit-row">
            {["primary", "secondary"].flatMap((variant) =>
              ["default", "loading", "disabled"].map((state) => (
                <Button key={variant + state} {...{ variant, size, state }}>
                  В корзину
                </Button>
              )),
            )}
          </div>
        </section>
      ))}
    </div>
  ),
};
