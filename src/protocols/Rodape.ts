export type RodapeRequest = {
  data: Rodape[]
}

export type Rodape = {
  id: number,
  Titulo: string,
  item_rodapes: ItemRodape[]
}

export type ItemRodape = {
  id: number,
  Nome: string,
}