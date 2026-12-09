// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import "i18next";
import type en from "./i18n/locales/en.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: {
      translation: typeof en;
    };
  }
}
