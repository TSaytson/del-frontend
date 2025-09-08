import { DestaqueRequest } from "@/protocols/Destaque";
import api from "./api";

export async function getDestaques(): Promise<DestaqueRequest>{
  const response = await api.get('/destaques?populate=*');
  return response.data;
}