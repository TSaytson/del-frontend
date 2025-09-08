import { PacketType } from "@/protocols";

export function validatePacketsImageUrl(items: PacketType[]){
  const validItems: PacketType[] = []

  items.forEach((item, index) => {
    try {
      new URL(item.imageUrl)
      validItems.push(item)
    } catch (error) {
      if (error instanceof TypeError)
        console.log(`${item.nome} has wrong imageUrl: ${item.imageUrl}`)
    }
  })
  return validItems
}