import React from "react";
import "../colors.css";
import "../style.css";
import "../info.css";
import "../kit.css";
import "../shop.css";
import "../frames.css";
import "../controls.css";
import "../components.css";
import "./preview.css";
import "../stories/refined.css";
import "../stories/order-preview.css";

export default {
  parameters: {
    layout: "fullscreen",
    options: {
      storySort: {
        order: [
          "UI-кит",
          "Поля",
          ["Витрина", "Комментарий"],
          "Основы",
          "Действия",
          "Выбор",
          "Каталог",
          "Заказ",
          "Отзывы",
          "Навигация",
          "Сообщения",
        ],
      },
    },
  },
  decorators: [
    (Story, { parameters }) =>
      parameters.gallery ? (
        <Story />
      ) : (
        <div id="main" className="kit-stage">
          <section
            className="kit-example"
            style={{ maxWidth: parameters.width || 640 }}
          >
            <Story />
          </section>
        </div>
      ),
  ],
};
