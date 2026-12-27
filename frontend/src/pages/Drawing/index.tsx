import type { KonvaEventObject, Node, NodeConfig } from "konva/lib/Node";
import { useCallback, useMemo, useRef, useState } from "react";
import { Layer, Line, Stage } from "react-konva";
import { getTool } from "../../utils/drawing-utils";
import { useParams } from "react-router";

import "./styles.css";
import useRoomSocket from "../../hooks/useRoomSocket";
import type { LineDto } from "../../interfaces/line";
import type { CursorDto } from "../../interfaces/cursor";
import socket from "../../server/socket";
import Cursor from "../../components/cursor";
import useDocumentEvents from "../../hooks/useDocumentEvents";

function Drawing() {
  const params = useParams<{ code: string }>();

  const [lines, setLines] = useState<LineDto[]>([]);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [color, setColor] = useState<string>("#000000");
  const [stroke, setStroke] = useState<number>(5);
  const isDrawing = useRef(false);

  const [cursors, setCursors] = useState<CursorDto[]>([]);

  const isTouchDevice = useMemo(
    () => "ontouchstart" in window || navigator.maxTouchPoints > 0,
    [],
  );

  const cursorsUI = useMemo(() => {
    return cursors.map((c) => (
      <Cursor key={c.id} color={c.color} pos={c.pos} />
    ));
  }, [cursors]);

  const onMouseDown = useCallback(
    (e: KonvaEventObject<MouseEvent | TouchEvent, Node<NodeConfig>>) => {
      isDrawing.current = true;

      const pos = e.target.getStage()?.getPointerPosition();
      const lineTool = getTool(e, tool);

      setLines([
        ...lines,
        {
          tool: lineTool,
          points: pos ? [pos.x, pos.y] : [],
          color: color,
          width: stroke,
        },
      ]);
    },
    [isDrawing, lines, color, stroke, tool],
  );

  const onMouseMove = useCallback(
    (e: KonvaEventObject<MouseEvent | TouchEvent, Node<NodeConfig>>) => {
      if (!isDrawing.current) return;
      const stage = e.target.getStage();
      const point = stage!.getPointerPosition();

      setLines((prevLines) => {
        const lastLine = prevLines[prevLines.length - 1];
        if (!lastLine) return prevLines;

        return [
          ...prevLines.slice(0, -1),
          {
            ...lastLine,
            points: [...lastLine.points, point!.x, point!.y],
          },
        ];
      });
    },
    [isDrawing, lines, color, stroke, tool],
  );

  const onMouseUp = useCallback(() => {
    isDrawing.current = false;
  }, [isDrawing]);

  useRoomSocket({ socket, params, setLines, setCursors });
  useDocumentEvents({ socket, color });

  return (
    <main>
      <div id="input-div">
        {isTouchDevice && (
          <select
            name="tool"
            id="tool"
            value={tool}
            onChange={(e) => setTool(e.target.value as "pen" | "eraser")}
          >
            <option value="pen">Pen</option>
            <option value="eraser">Eraser</option>
          </select>
        )}
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <input
          type="number"
          value={stroke}
          onChange={(e) => setStroke(Number(e.target.value))}
        />
      </div>
      {cursorsUI}
      <Stage
        width={window.innerWidth * 3}
        height={window.innerHeight * 3}
        onContextMenu={(e) => e.evt.preventDefault()}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onTouchStart={onMouseDown}
        onTouchMove={onMouseMove}
        onTouchEnd={onMouseUp}
      >
        <Layer>
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke={line.color}
              strokeWidth={line.width}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation={
                line.tool === "eraser" ? "destination-out" : "source-over"
              }
            />
          ))}
        </Layer>
      </Stage>
    </main>
  );
}

export default Drawing;
