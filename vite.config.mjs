import config from "./EduPath/frontend/vite.config.mjs";
export default {
  ...config,
  root: "EduPath/frontend",
  server: { ...config.server, host: "0.0.0.0" },
};
