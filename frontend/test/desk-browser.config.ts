// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "vitest/config";
import config from "../vitest.config.ts";

export default defineConfig({
  ...config,
  test: { ...config.test, include: ["test/desk-browser.fixture.tsx"] },
});
