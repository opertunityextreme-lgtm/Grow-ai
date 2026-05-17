import { useEffect, useState } from "react";
import { useWebSocket } from "./useWebSocket";
import { PresenceNode } from "../types";

export const usePresenceNodes = () => {
  const { socket } = useWebSocket();
  const [nodes, setNodes] = useState<PresenceNode[]>([]);

  useEffect(() => {
    if (!socket) return;

    socket.on("presence_update", (data: { nodes: PresenceNode[] }) => {
      setNodes(data.nodes);
    });

    return () => {
      socket.off("presence_update");
    };
  }, [socket]);

  return nodes;
};
