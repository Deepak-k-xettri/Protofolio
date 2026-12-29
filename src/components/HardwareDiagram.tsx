import type { HardwareTopic } from '../data/showcase';

interface HardwareDiagramProps {
  activeNode: HardwareTopic['diagramNode'];
  onSelectNode: (node: HardwareTopic['diagramNode']) => void;
}

interface NodeDef {
  id: HardwareTopic['diagramNode'];
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const NODES: NodeDef[] = [
  { id: 'cpu', label: 'CPU', sublabel: 'Compute Core', x: 146, y: 86, w: 120, h: 96 },
  { id: 'memory', label: 'RAM / NVMe', sublabel: 'Memory & Storage', x: 300, y: 86, w: 118, h: 96 },
  { id: 'gpu', label: 'GPU', sublabel: 'Graphics Unit', x: 146, y: 214, w: 186, h: 68 },
  { id: 'bus', label: 'Board / Bus', sublabel: 'PCIe & Power', x: 356, y: 214, w: 94, h: 68 },
  { id: 'chassis', label: 'Enclosure', sublabel: 'Airflow & Desk', x: 36, y: 86, w: 84, h: 196 },
  { id: 'bench', label: 'DIY Bench', sublabel: 'Testing', x: 444, y: 86, w: 68, h: 96 },
];

export function HardwareDiagram({
  activeNode,
  onSelectNode,
}: HardwareDiagramProps) {
  return (
    <div className="relative rounded-sm border border-white/10 bg-[#151719] p-4 md:p-5">
      <div className="flex items-center justify-between font-mono text-[11px] text-[#A4A8AC] mb-3">
        <span>Interactive System Map</span>
        <span>Select a block</span>
      </div>

      <svg
        viewBox="0 0 548 336"
        role="img"
        aria-label="Conceptual computer hardware architecture diagram"
        className="w-full h-auto block"
      >
        {/* Subtle grid background */}
        <defs>
          <pattern
            id="hw-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(255,255,255,0.035)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          x="16"
          y="40"
          width="516"
          height="276"
          rx="4"
          fill="url(#hw-grid)"
          stroke={
            activeNode === 'board'
              ? 'rgba(242,242,240,0.5)'
              : 'rgba(255,255,255,0.1)'
          }
          strokeWidth={activeNode === 'board' ? '1.5' : '1'}
          onClick={() => onSelectNode('board')}
          className="cursor-pointer transition-colors"
        />

        {/* Interconnect traces */}
        <g fill="none" strokeWidth="1.25" className="transition-all duration-300">
          {/* CPU <-> RAM */}
          <line
            x1="266"
            y1="134"
            x2="300"
            y2="134"
            className="transition-[stroke] duration-250"
            stroke={
              activeNode === 'cpu' || activeNode === 'memory' || activeNode === 'board'
                ? 'rgba(242,242,240,0.68)'
                : 'rgba(255,255,255,0.16)'
            }
          />
          {/* CPU <-> GPU */}
          <line
            x1="206"
            y1="182"
            x2="206"
            y2="214"
            className="transition-[stroke] duration-250"
            stroke={
              activeNode === 'cpu' || activeNode === 'gpu' || activeNode === 'bus'
                ? 'rgba(242,242,240,0.68)'
                : 'rgba(255,255,255,0.16)'
            }
          />
          {/* RAM <-> Bus */}
          <path
            d="M 359 182 L 359 198 L 403 198 L 403 214"
            className="transition-[stroke] duration-250"
            stroke={
              activeNode === 'memory' || activeNode === 'bus'
                ? 'rgba(242,242,240,0.68)'
                : 'rgba(255,255,255,0.16)'
            }
          />
          {/* GPU <-> Bus */}
          <line
            x1="332"
            y1="248"
            x2="356"
            y2="248"
            className="transition-[stroke] duration-250"
            stroke={
              activeNode === 'gpu' || activeNode === 'bus'
                ? 'rgba(242,242,240,0.68)'
                : 'rgba(255,255,255,0.16)'
            }
          />
          {/* Chassis airflow guide */}
          <line
            x1="120"
            y1="134"
            x2="146"
            y2="134"
            strokeDasharray="3 4"
            className="transition-[stroke] duration-250"
            stroke={
              activeNode === 'chassis'
                ? 'rgba(242,242,240,0.68)'
                : 'rgba(255,255,255,0.16)'
            }
          />
          <line
            x1="120"
            y1="248"
            x2="146"
            y2="248"
            strokeDasharray="3 4"
            className="transition-[stroke] duration-250"
            stroke={
              activeNode === 'chassis'
                ? 'rgba(242,242,240,0.68)'
                : 'rgba(255,255,255,0.16)'
            }
          />
          {/* Bench probe */}
          <line
            x1="418"
            y1="134"
            x2="444"
            y2="134"
            strokeDasharray="3 4"
            className="transition-[stroke] duration-250"
            stroke={
              activeNode === 'bench'
                ? 'rgba(242,242,240,0.68)'
                : 'rgba(255,255,255,0.16)'
            }
          />
        </g>

        {/* System plane header label */}
        <text
          x="36"
          y="66"
          fill={activeNode === 'board' ? '#F2F2F0' : '#A4A8AC'}
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.06em"
        >
          SYSTEM ARCHITECTURE · CLICK BLOCK TO INSPECT
        </text>

        {/* Interactive component blocks */}
        {NODES.map((node) => {
          const isActive = activeNode === node.id || activeNode === 'board';
          const isPrimary = activeNode === node.id;
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${node.label}`}
              aria-pressed={isPrimary}
              onClick={() => onSelectNode(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode(node.id);
                }
              }}
              className="group cursor-pointer focus:outline-none focus-visible:opacity-100"
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="3"
                className="transition-[fill,stroke,stroke-width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:fill-[rgba(242,242,240,0.09)] group-hover:stroke-[rgba(242,242,240,0.65)] group-focus-visible:stroke-[#F2F2F0]"
                fill={
                  isPrimary
                    ? 'rgba(242,242,240,0.13)'
                    : isActive
                    ? 'rgba(185,189,193,0.06)'
                    : 'rgba(32,35,38,0.85)'
                }
                stroke={
                  isPrimary
                    ? '#F2F2F0'
                    : isActive
                    ? 'rgba(242,242,240,0.34)'
                    : 'rgba(255,255,255,0.14)'
                }
                strokeWidth={isPrimary ? '1.6' : '1'}
              />
              {/* Subtle internal architectural ticks for CPU/RAM */}
              {node.id === 'cpu' && (
                <rect
                  x={node.x + 28}
                  y={node.y + 20}
                  width={node.w - 56}
                  height={30}
                  rx="2"
                  fill="none"
                  stroke={
                    isPrimary ? 'rgba(242,242,240,0.55)' : 'rgba(255,255,255,0.14)'
                  }
                />
              )}
              {node.id === 'memory' && (
                <g
                  stroke={
                    isPrimary ? 'rgba(242,242,240,0.5)' : 'rgba(255,255,255,0.14)'
                  }
                >
                  <line x1={node.x + 22} y1={node.y + 22} x2={node.x + 96} y2={node.y + 22} />
                  <line x1={node.x + 22} y1={node.y + 34} x2={node.x + 96} y2={node.y + 34} />
                  <line x1={node.x + 22} y1={node.y + 46} x2={node.x + 96} y2={node.y + 46} />
                </g>
              )}

              <text
                x={node.x + node.w / 2}
                y={node.y + node.h - 28}
                textAnchor="middle"
                fill={isPrimary ? '#F2F2F0' : '#D4D6D8'}
                fontSize="12"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="500"
              >
                {node.label}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h - 12}
                textAnchor="middle"
                fill="#A4A8AC"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
