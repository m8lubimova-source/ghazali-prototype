import React from "react";
import { createRoot } from "react-dom/client";
import "../.storybook/preview.jsx";
import KitLab from "./KitLab";
import { FieldLab } from "./FieldLab";
const fields = new URLSearchParams(location.search).has("fields");
if (fields) document.title = "Поля ввода · Ghazali";
createRoot(document.getElementById("root")).render(
  fields ? <FieldLab /> : <KitLab />,
);
