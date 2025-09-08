import { RodapeRequest } from "@/protocols/Rodape";
import api from "./api"

export async function getRodapes()
:Promise<RodapeRequest>{
  const response = await api.get('/rodapes?populate=*');
  return response.data
}