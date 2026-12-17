import React, { useState } from "react";
import * as K from "../src/kit";
export default { title: "Поля/Элементы формы" };
export const TextField = {
  name: "Однострочное поле",
  component: K.TextField,
  args: {
    label: "Имя",
    placeholder: "Анна",
    disabled: false,
    hint: "",
    error: "",
  },
  render: (a) => <K.TextField {...a} />,
};
export const Select = {
  name: "Выпадающий список",
  args: { disabled: false },
  render: (a) => (
    <K.Select {...a} label="Тема" options={["Доставка", "Оплата", "Другое"]} />
  ),
};
export const SelectOption = {
  name: "Вариант",
  args: { selected: true, children: "Доставка" },
  render: (a) => (
    <div className="ui-options">
      <K.SelectOption {...a} />
    </div>
  ),
};
export const SelectMenu = {
  name: "Меню",
  render: function Menu() {
    const [value, set] = useState(0);
    return (
      <K.SelectMenu
        options={["Сначала новые", "Сначала дешевле", "Сначала дороже"]}
        value={value}
        onChange={set}
      />
    );
  },
};
export const SearchField = {
  name: "Поиск",
  render: function Search() {
    const [q, set] = useState("Волна");
    return (
      <K.SearchField
        value={q}
        placeholder="Поиск"
        onChange={(e) => set(e.target.value)}
        onClear={() => set("")}
      />
    );
  },
};
