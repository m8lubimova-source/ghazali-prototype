export default {
  staticDirs: [{ from: "../stories/brand", to: "/brand" }],
  stories: ["../stories/**/*.stories.jsx"],
  framework: "@storybook/react-vite",
  managerHead: (head) =>
    head +
    '<link rel="icon" type="image/svg+xml" href="./brand/ghazali.svg"><meta name="robots" content="noindex,nofollow">',
  previewHead: (head) =>
    head +
    '<link rel="icon" type="image/svg+xml" href="./brand/ghazali.svg"><meta name="robots" content="noindex,nofollow">',
  core: { disableTelemetry: true },
  async viteFinal(config) {
    config.base = "./";
    config.build = { ...config.build, sourcemap: false };
    return config;
  },
};
