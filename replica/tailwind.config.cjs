module.exports = {
  content: ["./src/**/*.jsx", "./index.html"],
  prefix: "tw-",
  corePlugins: { preflight: false },
  theme: { extend: { colors: { action: "#008cff", ink: "#00121c" } } },
};
