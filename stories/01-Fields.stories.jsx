import { Sorting, MenuStates } from "./Dropdown";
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
  render: function Example({ selected, children }) {
    const [active, set] = useState(selected);
    return (
      <div role="listbox" className="ui-options">
        <K.SelectOption selected={active} onClick={() => set(!active)}>
          {children}
        </K.SelectOption>
      </div>
    );
  },
};
export const SelectMenu = {
  name: "Меню",
  render: () => <Sorting />,
};
export const SearchField = inputStory("search", "Поиск");

export const DropdownStates = {
  name: "Ошибка и недоступное поле",
  render: () => <MenuStates />,
};
