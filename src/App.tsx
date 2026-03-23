import Vertex from "./components/Vertex";

function App() {
  const nodes = [
    { id: "A", x: 100, y: 100 },
    { id: "B", x: 300, y: 120 },
    { id: "C", x: 220, y: 250 },
  ];

  const edges = [
    { from: "A", to: "B" },
    { from: "B", to: "C" },
    { from: "A", to: "C" },
  ];

  /**
   * This allows to access the coordinates of nodes without
   * having to iterate through the nodes array.
   */
  const nodeMap = Object.fromEntries(nodes.map((node) => [node.id, node]));

  return (
    <section className="p-12">
      <h2 className="text-2xl font-bold">Sample Graph</h2>
      <div className="relative mt-6 h-80 w-full max-w-xl rounded-xl border border-slate-300 bg-slate-50">
        <svg
          className="absolute inset-0 h-full w-full"
          aria-label="Graph edges"
        >
          {edges.map((edge) => {
            const source = nodeMap[edge.from];
            const target = nodeMap[edge.to];

            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke="#334155"
                strokeWidth={2}
              />
            );
          })}
        </svg>

        {nodes.map((node) => (
          <Vertex
            key={node.id}
            identifyingLabel={node.id}
            x={node.x}
            y={node.y}
          />
        ))}
      </div>
    </section>
  );
}

export default App;
