import React, { useState } from "react";
import * as K from "../src/kit";
export default { title: "Сообщения/Состояния" };
export const Alert = {
  name: "Ошибка",
  render: () => <K.Alert>Не удалось рассчитать доставку</K.Alert>,
};
export const Note = {
  name: "Подсказка",
  render: () => (
    <K.Note>После выбора пункта покажем точную сумму и срок доставки.</K.Note>
  ),
};
export const StatusIllustration = {
  name: "Иконка статуса",
  args: { variant: "success" },
  render: (a) => <K.StatusIllustration {...a} />,
};
export const StatusMessage = {
  name: "Пустой экран",
  args: {
    title: "В избранном пока пусто",
    description: "Нажмите на сердечко у ковра в каталоге.",
    variant: "empty-favorites",
  },
  render: (a) => (
    <K.StatusMessage {...a}>
      <K.Button>Перейти в каталог</K.Button>
    </K.StatusMessage>
  ),
};
export const FaqItem = {
  name: "Ответ на вопрос",
  render: () => (
    <K.FaqItem title="Когда нужно оплатить заказ?">
      В течение двух часов после оформления.
    </K.FaqItem>
  ),
};
function Dialog({ Component }) {
  const [open, set] = useState(false);
  return (
    <>
      <K.Button onClick={() => set(true)}>Открыть</K.Button>
      <Component
        title="Ваш город — Москва?"
        open={open}
        onClose={() => set(false)}
      >
        <p>По городу считаем цену и срок доставки.</p>
        <K.Button onClick={() => set(false)}>Да, верно</K.Button>
      </Component>
    </>
  );
}
export const Modal = {
  name: "Диалог",
  render: () => <Dialog Component={K.Modal} />,
};
export const BottomSheet = {
  name: "Нижняя панель",
  render: () => <Dialog Component={K.BottomSheet} />,
};
