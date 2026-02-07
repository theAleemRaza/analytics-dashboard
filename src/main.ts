import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import "primeflex/primeflex.css";
import "primeicons/primeicons.css";
import "@primeuix/styles";
import HighchartsVue from "highcharts-vue";
import Card from "primevue/card";
import Button from "primevue/button";
import "./style.css";

const app = createApp(App);
app.use(router);
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: false,
    },
  },
  ripple: true,
});
app.component("Card", Card);
app.component("Button", Button);
app.use(HighchartsVue, { tagName: "charts" });
app.mount("#app");
