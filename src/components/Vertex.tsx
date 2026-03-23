export default function Vertex({
  identifyingLabel = "A",
  x = 0,
  y = 0,
}: VertexProps) {
  return (
    <div
      className="bg-blue-500 w-10 h-10 text-white flex items-center justify-center rounded-full absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: x, top: y }}
    >
      {identifyingLabel}
    </div>
  );
}

interface VertexProps {
  identifyingLabel?: string;
  x?: number;
  y?: number;
}
