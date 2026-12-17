import React from "react";
import KitLab from "./KitLab";
export default {
  title: "UI-кит/Компоненты",
  id: "kit",
  parameters: { gallery: true },
};
export const Gallery = { name: "Вся библиотека", render: () => <KitLab /> };
