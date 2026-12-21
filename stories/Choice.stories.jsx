import { Delivery } from "./Examples";
import React, { useState } from "react";
import * as K from "../src/kit";
export default { title: "Выбор/Фильтры и варианты" };
export const Checkbox = {
  name: "Чекбокс",
  args: { label: "Гостиная", count: 180, disabled: false },
  render: (a) => (
    <div id="filter-draft">
      <div className="facet">
        <K.Checkbox {...a} />
      </div>
    </div>
  ),
};
export const Radio = {
  name: "Радиокнопка",
  render: () => (
    <div className="kit-stack">
      <K.Radio name="method" defaultChecked label="Пункт выдачи" />
      <K.Radio name="method" label="Курьер до двери" />
      <div className="radio-muted">
        <K.Radio surface="muted" name="muted" defaultChecked label="Пункт выдачи" />
        <K.Radio surface="muted" name="muted" label="Курьер до двери" />
        <K.Radio surface="muted" name="muted" disabled label="Недоступно" />
      </div>
    </div>
  ),
};
export const OptionCard = {
  name: "Способ доставки",
  render: () => <Delivery />,
};
export const Chip = {
  name: "Быстрые и применённые фильтры",
  render: function Filters() {
    const [active, set] = useState(["160×230"]);
    return (
      <div id="filters">
        <div className="quick-prices">
          {["130×200", "160×230", "200×300"].map((v) => (
            <K.Chip
              key={v}
              selected={active.includes(v)}
              onClick={() =>
                set(
                  active.includes(v)
                    ? active.filter((a) => a !== v)
                    : [...active, v],
                )
              }
            >
              {v}
            </K.Chip>
          ))}
        </div>
        <div className="kit-row">
          {active.map((v) => (
            <K.Chip
              key={v}
              variant="applied"
              onRemove={() => set(active.filter((a) => a !== v))}
            >
              {v}
            </K.Chip>
          ))}
        </div>
      </div>
    );
  },
};
