import { addons } from "storybook/manager-api";
addons.setConfig({
  layoutCustomisations: {
    showPanel: ({ storyId }, defaultValue) =>
      ["kit--gallery", "fields--gallery"].includes(storyId)
        ? false
        : defaultValue,
  },
});
