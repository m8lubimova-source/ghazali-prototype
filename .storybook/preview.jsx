import React from "react";
import "../stories/styles";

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
