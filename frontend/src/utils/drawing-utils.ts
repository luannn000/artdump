import type { KonvaEventObject, Node, NodeConfig } from "konva/lib/Node";

function getTool(
  e: KonvaEventObject<MouseEvent | TouchEvent, Node<NodeConfig>>,
  tool: "pen" | "eraser",
): "pen" | "eraser" {
  if (e.evt instanceof MouseEvent) {
    return e.evt.button === 0 ? "pen" : "eraser";
  } else {
    return tool;
  }
}

export { getTool };
