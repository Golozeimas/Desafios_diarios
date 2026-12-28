const formateEmReais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const formateEmPorcentagem = new Intl.NumberFormat("pt-BR", {
  style: "percent",
});

const formateQuantidade = new Intl.NumberFormat("pt-BR", {
  style: "decimal",
});

const formateData = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formataEmReais(value: number) {
  return formateEmReais.format(value);
}

export function formataEmPorcentagem(value: number) {
  return formateEmPorcentagem.format(value);
}

export function formataEstoque(value: number) {
  return formateQuantidade.format(value);
}

export function formataData(data: Date) {
  return formateData.format(data);
}

export function formataID(id: number | string): string {
  return String(id).padStart(5, "0");
}

export function precoDescontado(price: number, discount: number) {
  const valor_do_desconto = price * discount;
  const valor_com_desconto = price - valor_do_desconto;

  return valor_com_desconto;
}
