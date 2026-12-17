import React from "react";
import { FieldLab } from "./FieldLab";
import { InputPreview } from "./InputPreview";
import { fields, states } from "./fieldTypes";
export default { title: "Поля/Витрина", id: "fields" };
export const Gallery = {
  name: "Все поля ввода",
  parameters: { gallery: true },
  render: () => <FieldLab />,
};
export const Playground = {
  name: "Настроить поле",
  args: { kind: "text", state: "empty", required: false, hints: true },
  argTypes: {
    kind: {
      options: fields.map((f) => f.id),
      control: {
        type: "select",
        labels: Object.fromEntries(fields.map((f) => [f.id, f.title])),
      },
    },
    state: {
      options: Object.keys(states),
      control: { type: "select", labels: states },
    },
  },
  render: ({ kind, ...args }) => (
    <div className="gl">
      <InputPreview
        key={kind + args.state}
        field={fields.find((f) => f.id === kind)}
        {...args}
        live
      />
    </div>
  ),
};
