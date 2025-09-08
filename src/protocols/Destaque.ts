export type DestaqueRequest = {
  data: Destaque[]
}

export type Destaque = {
  id: number,
  Titulo: string,
  Imagens: ImagemDestaque[]
}

export type ImagemDestaque = {
  id: number,
  name: string,
  documentId: string,
  url: string
}