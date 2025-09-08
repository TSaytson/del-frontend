import { useContext } from "react";
import { PacketContext } from "../contexts/PacketContext";

export default function usePacket(){
  const packetContext = useContext(PacketContext)
  if (!packetContext) throw new Error("Should have a default packet state")

  return packetContext
}