// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
