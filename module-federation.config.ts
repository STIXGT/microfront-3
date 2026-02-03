export const mfConfig = {
  name: "app_03",
  exposes: {
    "./ProductList": "./src/components/ProductList.tsx",
    "./useProductList": "./src/hooks/useProductList.ts",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },

  filename: "remoteEntry.js",
};
