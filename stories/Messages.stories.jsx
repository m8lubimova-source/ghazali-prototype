import { CityWindow, Notice } from "./Examples";
import React, { useState } from "react";
import * as K from "../src/kit";
export default { title: "Сообщения/Состояния" };
export const Alert = {
  name: "Ошибка",
  render: () => <Notice />,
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
    description: "Нажмите на сердечко на странице товара.",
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
export const Modal = {
  name: "Диалог",
  render: () => <CityWindow />,
};
export const BottomSheet = {
  name: "Нижняя панель",
  render: () => <CityWindow sheet />,
};
