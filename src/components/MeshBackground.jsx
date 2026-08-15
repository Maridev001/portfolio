import { useEffect, useRef, useState } from 'react';

function mulberry32(seed) {
    return function () {
        seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Same even grid as the hero mesh, minus the highlighted route — just the
// dots-and-lines texture, meant to sit quietly behind page content.
function buildGrid(width, height, seed) {
    const rand = mulberry32(seed);
    const PAD = Math.max(40, width * 0.04);
    const COL_COUNT = 6;
    const ROWS = 5;
    const JITTER = 30;

    const columns = Array(COL_COUNT).fill(ROWS).map((count, c) => {
        const x = PAD + (c * (width - PAD * 2)) / (COL_COUNT - 1);
        const jitterX = Math.min(JITTER, (width - PAD * 2) / COL_COUNT / 2);
        const jitterY = JITTER * 1.3;
        const nodes = [];
        for (let i = 0; i < count; i++) {
            const baseY = (i + 0.5) * (height / count);
            const y = Math.min(height - PAD * 0.3, Math.max(PAD * 0.5, baseY + (rand() - 0.5) * jitterY));
            const xj = Math.min(width - PAD * 0.4, Math.max(PAD * 0.4, x + (rand() - 0.5) * jitterX));
            nodes.push({ x: xj, y });
        }
        return nodes;
    });

    const edges = [];
    for (let c = 0; c < columns.length - 1; c++) {
        columns[c].forEach((n1) => {
            const linkCount = columns[c + 1].length <= 2 ? columns[c + 1].length : 3;
            const nearest = columns[c + 1]
                .map((n2, i2) => ({ i2, d: Math.abs(n2.y - n1.y) }))
                .sort((a, b) => a.d - b.d)
                .slice(0, linkCount);
            nearest.forEach(({ i2 }) => {
                edges.push({ x1: n1.x, y1: n1.y, x2: columns[c + 1][i2].x, y2: columns[c + 1][i2].y });
            });
        });
    }

    const nodes = columns.flat().map((n) => ({ ...n, r: 4 + rand() * 1.5, delay: 0.1 + rand() * 0.6 }));
    const edgesWithDelay = edges.map((e) => ({ ...e, delay: 0.2 + rand() * 0.9 }));

    return { nodes, edges: edgesWithDelay };
}

export default function MeshBackground({ seed = 7, opacity = 0.55, lineColor, nodeColor }) {
    const containerRef = useRef(null);
    const [mesh, setMesh] = useState(null);
    const [viewBoxSize, setViewBoxSize] = useState({ width: 1440, height: 810 });

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        function measure() {
            const width = Math.round(el.clientWidth) || 1440;
            const height = Math.round(el.clientHeight) || 810;
            setViewBoxSize({ width, height });
            setMesh(buildGrid(width, height, seed));
        }

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [seed]);

    const style = {
        '--mesh-bg-opacity': opacity,
        ...(lineColor ? { '--mesh-line-color': lineColor } : {}),
        ...(nodeColor ? { '--mesh-node-color': nodeColor } : {}),
    };

    return (
        <div className="mesh-bg" ref={containerRef} style={style} aria-hidden="true">
            {mesh && (
                <svg
                    className="mesh-bg-svg"
                    viewBox={`0 0 ${viewBoxSize.width} ${viewBoxSize.height}`}
                    preserveAspectRatio="none"
                >
                    <g>
                        {mesh.edges.map((e, i) => (
                            <line
                                key={i}
                                x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
                                className="mesh-bg-edge"
                                style={{ animationDelay: `${e.delay}s` }}
                            />
                        ))}
                    </g>
                    <g>
                        {mesh.nodes.map((n, i) => (
                            <circle
                                key={i}
                                cx={n.x} cy={n.y} r={n.r}
                                className="mesh-bg-node"
                                style={{ animationDelay: `${n.delay}s` }}
                            />
                        ))}
                    </g>
                </svg>
            )}
        </div>
    );
}
