import resolve from "@rollup/plugin-node-resolve";

export default {
  input: "src/index.js",
  output: [
    {
      file: "dist/index.js",
      format: "umd",
      name: "grapesjsIconSet"
    },
    {
      file: "dist/index.esm.js",
      format: "es"
    }
  ],
  plugins: [resolve()]
};