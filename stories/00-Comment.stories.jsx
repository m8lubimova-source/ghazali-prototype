import React from "react";
import { Textarea } from "../src/kit";

const example = {
  label: "Комментарий к заказу",
  hint: "Необязательно. Прочитаем до отправки.",
  placeholder: "Например: проверьте, что размер 130 × 200",
};
export default {
  title: "Поля/Комментарий",
  component: Textarea,
  parameters: { width: 860 },
  args: { ...example, disabled: false, error: "", defaultValue: "" },
  render: (args) => <Textarea key={args.defaultValue} {...args} />,
};
export const Playground = { name: "Комментарий к заказу" };
export const Focus = { name: "Ввод", args: { autoFocus: true } };
export const Filled = {
  name: "Заполнено",
  args: { defaultValue: "Пожалуйста, позвоните за час до доставки." },
};
export const ErrorState = {
  name: "Ошибка",
  args: {
    label: "Расскажите о ковре",
    defaultValue: "Ок",
    error: "Напишите хотя бы 10 символов",
  },
};
export const Disabled = { name: "Недоступно", args: { disabled: true } };
export const Review = {
  name: "Отзыв со счётчиком",
  args: {
    label: "Расскажите о ковре",
    placeholder: "Совпал с фото. Через два дня следы от рулона ушли.",
    hint: "До 500 символов",
    showCount: true,
    maxLength: 500,
  },
};
export const Compare = {
  name: "Сравнить состояния",
  render: () => (
    <div className="kit-stack">
      <Textarea {...example} />
      <Textarea
        {...example}
        label="Комментарий для курьера"
        defaultValue="Позвоните за час до доставки"
        hint="Необязательно. Передадим курьеру."
      />
      <Textarea {...ErrorState.args} />
      <Textarea {...example} disabled />
    </div>
  ),
};
