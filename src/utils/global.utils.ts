export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("sv-SE").format(value);

export const parseCurrency = (value: string) =>
  Number(value.replace(/\s/g, ""));
