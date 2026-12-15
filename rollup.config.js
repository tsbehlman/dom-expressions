export default {
  input: "src/index.js",
  external: ["@babel/plugin-syntax-jsx", "@babel/helper-module-imports", "@babel/types"],
  output: {
    file: "index.js",
    format: "cjs"
  }
};
