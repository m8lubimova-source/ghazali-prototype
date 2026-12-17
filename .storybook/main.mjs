export default {
  stories: ["../stories/**/*.stories.jsx"],
  framework: "@storybook/react-vite",
  managerHead: (head) =>
    head + '<meta name="robots" content="noindex,nofollow">',
  previewHead: (head) =>
    head + '<meta name="robots" content="noindex,nofollow">',
  core: { disableTelemetry: true },
  async viteFinal(config) {
    config.base = "./";
    config.build = { ...config.build, sourcemap: false };
    return config;
  },
};
