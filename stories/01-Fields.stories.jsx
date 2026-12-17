import React, { useState } from "react";
import * as K from "../src/kit";
import { InputPreview } from "./InputPreview";
import { fields, states } from "./fieldTypes";
export default { title: "Поля/Элементы формы" };
function inputStory(kind, name) {
  const field = fields.find((f) => f.id === kind);
  return {
    name,
    args: {
      state: "empty",
      label: field.label,
      placeholder: field.placeholder,
      hint: field.hint,
      required: false,
    },
    argTypes: {
      state: {
        options: Object.keys(states),
        control: { type: "select", labels: states },
      },
    },
    render: ({ state, required, ...overrides }) => (
      <div className="gl">
        <InputPreview
          key={state}
          field={{ ...field, ...overrides }}
          state={state}
          required={required}
          live
        />
      </div>
    ),
  };
}
export const TextField = inputStory("text", "Однострочное поле");
export const Select = inputStory("select", "Выпадающий список");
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
export const SearchField = inputStory("search", "Поиск");
