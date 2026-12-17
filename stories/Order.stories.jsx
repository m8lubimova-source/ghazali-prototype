import { Bill, Status } from "./Examples";
import React, { useState } from "react";
import * as K from "../src/kit";
export default { title: "Заказ/Оформление" };
export const QuantityStepper = {
  name: "Количество",
  render: function Quantity() {
    const [value, set] = useState(1);
    return <K.QuantityStepper value={value} onChange={set} max={3} index={0} />;
  },
};
export const OrderTimeline = {
  name: "Отслеживание",
  args: { status: 2 },
  argTypes: { status: { control: { type: "range", min: 0, max: 4 } } },
  render: (a) => (
    <K.OrderTimeline
      {...a}
      items={["Принят", "Собран", "Передан перевозчику", "В пути", "Получен"]}
    />
  ),
};
export const OrderStatus = {
  name: "Статус",
  args: { status: "shipped" },
  argTypes: {
    status: {
      options: ["accepted", "packed", "shipped", "delivered", "delayed"],
      control: "select",
    },
  },
  render: (a) => <Status {...a} />,
};
export const CheckoutSteps = {
  name: "Шаги",
  args: { step: "delivery" },
  argTypes: { step: { options: ["delivery", "payment"], control: "radio" } },
  render: (a) => <K.CheckoutSteps {...a} />,
};
export const OrderSummary = {
  name: "Сводка",
  parameters: { width: 464 },
  args: { courier: false },
  render: ({ courier }) => <Bill courier={courier} />,
};
export const MapPin = {
  name: "Метка пункта выдачи",
  render: function Pin() {
    const [active, set] = useState(true);
    return (
      <div className="kit-map">
        <K.MapPin
          state={active ? "selected" : "default"}
          onClick={() => set(!active)}
        >
          450 ₽
        </K.MapPin>
        <a
          className="map-credit"
          href="https://www.openstreetmap.org/copyright"
        >
          © OpenStreetMap contributors
        </a>
      </div>
    );
  },
};
