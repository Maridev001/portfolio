import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

function mulberry32(seed) {
    return function () {
        seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Does segment (a1,a2) cross segment (b1,b2)?
function segsCross(a1, a2, b1, b2) {
    const d = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    const d1 = d(b1, b2, a1);
    const d2 = d(b1, b2, a2);
    const d3 = d(a1, a2, b1);
    const d4 = d(a1, a2, b2);
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
}

function pointInRect(p, rect) {
    return p.x >= rect.x0 && p.x <= rect.x1 && p.y >= rect.y0 && p.y <= rect.y1;
}

// Does the segment a->b touch the rectangle at all (endpoint inside, or crossing an edge)?
function segIntersectsRect(a, b, rect) {
    if (pointInRect(a, rect) || pointInRect(b, rect)) return true;
    const corners = [
        { x: rect.x0, y: rect.y0 }, { x: rect.x1, y: rect.y0 },
        { x: rect.x1, y: rect.y1 }, { x: rect.x0, y: rect.y1 },
    ];
    for (let i = 0; i < 4; i++) {
        if (segsCross(a, b, corners[i], corners[(i + 1) % 4])) return true;
    }
    return false;
}

// An even grid across the whole rectangle — like a building's structure,
// beams evenly spaced — not a funnel narrowing toward one side. The
// imperfection lives in the jitter of each joint, not in the overall shape.
// The highlighted "process" route is walked through real edges only, and
// steers clear of the text card's rectangle so nothing ever covers it.
function buildMesh(width, height, textRect) {
    const rand = mulberry32(42);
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
            nodes.push({ x: xj, y, col: c });
        }
        return nodes;
    });

    const edges = [];
    const adjacency = columns.map(() => []);
    for (let c = 0; c < columns.length - 1; c++) {
        adjacency[c] = columns[c].map(() => []);
        columns[c].forEach((n1, i1) => {
            const linkCount = columns[c + 1].length <= 2 ? columns[c + 1].length : 3;
            const nearest = columns[c + 1]
                .map((n2, i2) => ({ i2, d: Math.abs(n2.y - n1.y) }))
                .sort((a, b) => a.d - b.d)
                .slice(0, linkCount);
            nearest.forEach(({ i2 }) => {
                edges.push({ x1: n1.x, y1: n1.y, x2: columns[c + 1][i2].x, y2: columns[c + 1][i2].y });
                adjacency[c][i1].push(i2);
            });
        });
    }

    // Walk a real route through the mesh, start to end. At each step, prefer
    // neighbors whose edge doesn't cross the text card; only fall back to a
    // crossing edge if every option would cross it.
    function buildRoute() {
        const route = [];
        let colIdx = 0;
        let nodeIdx = Math.floor(rand() * columns[0].length);
        route.push(columns[0][nodeIdx]);
        while (colIdx < columns.length - 1) {
            const current = columns[colIdx][nodeIdx];
            const options = adjacency[colIdx][nodeIdx];
            const safe = textRect
                ? options.filter((i2) => !segIntersectsRect(current, columns[colIdx + 1][i2], textRect))
                : options;
            const pool = safe.length ? safe : options;
            const pick = pool.length > 1 ? pool[Math.floor(rand() * pool.length)] : pool[0];
            colIdx += 1;
            nodeIdx = pick;
            route.push(columns[colIdx][nodeIdx]);
        }
        return route;
    }
    const route = buildRoute();

    const nodes = columns.flat().map((n) => ({ ...n, r: 4 + rand() * 1.5, delay: 0.1 + rand() * 0.6 }));
    const edgesWithDelay = edges.map((e) => ({ ...e, delay: 0.2 + rand() * 0.9 }));

    const endNode = route[route.length - 1];

    const routeD = 'M' + route.map((n) => n.x + ',' + n.y).join(' L');
    const ballDur = route.length * 0.85;
    const ballBegin = 1.0 + route.length * 0.25 + 0.6;

    return { nodes, edges: edgesWithDelay, route, endNode, routeD, ballDur, ballBegin, width, height, textRect };
}

function rectsOverlap(a, b) {
    return a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
}

// Places a label next to its node, trying several spots and keeping the one
// that doesn't touch the highlighted route, the text card or another label.
// On narrow screens the route zigzags tightly, so a fixed offset would let the
// line run straight through the words.
function placeLabel(node, text, { gap, prefs, fontSize, mesh, placed }) {
    const w = text.length * fontSize * 0.64;
    const h = fontSize;
    const edge = 4;
    const spots = {
        below: { cx: node.x, top: node.y + gap },
        above: { cx: node.x, top: node.y - gap - h },
        belowLeft: { x1: node.x, top: node.y + gap },
        belowRight: { x0: node.x, top: node.y + gap },
        aboveLeft: { x1: node.x, top: node.y - gap - h },
        aboveRight: { x0: node.x, top: node.y - gap - h },
        left: { x1: node.x - gap, top: node.y - h / 2 },
        right: { x0: node.x + gap, top: node.y - h / 2 },
    };
    const segments = mesh.route.slice(0, -1).map((a, i) => [a, mesh.route[i + 1]]);

    let best = null;
    prefs.forEach((name, order) => {
        const spot = spots[name];
        let x0 = spot.cx !== undefined ? spot.cx - w / 2 : spot.x0 !== undefined ? spot.x0 : spot.x1 - w;
        x0 = Math.min(Math.max(x0, edge), mesh.width - edge - w);
        const box = { x0, x1: x0 + w, y0: spot.top, y1: spot.top + h };
        if (box.y0 < edge || box.y1 > mesh.height - edge) return;

        const padded = { x0: box.x0 - 3, x1: box.x1 + 3, y0: box.y0 - 3, y1: box.y1 + 3 };
        let score = order;
        segments.forEach(([a, b]) => { if (segIntersectsRect(a, b, padded)) score += 100; });
        if (mesh.textRect && rectsOverlap(padded, mesh.textRect)) score += 100;
        placed.forEach((other) => { if (rectsOverlap(padded, other)) score += 100; });
        if (!best || score < best.score) best = { score, box };
    });

    if (!best) {
        const x0 = Math.min(Math.max(node.x - w / 2, edge), mesh.width - edge - w);
        best = { box: { x0, x1: x0 + w, y0: node.y + gap, y1: node.y + gap + h } };
    }
    placed.push(best.box);
    // Text is drawn from its left edge; the baseline sits a little above the box bottom.
    return { x: best.box.x0, y: best.box.y1 - fontSize * 0.15, anchor: 'start' };
}

export default function HeroNetwork() {
    const { t } = useLanguage();
    const heroRef = useRef(null);
    const cardRef = useRef(null);
    const [mesh, setMesh] = useState(null);
    const [viewBoxSize, setViewBoxSize] = useState({ width: 1440, height: 810 });

    useEffect(() => {
        const heroEl = heroRef.current;
        const cardEl = cardRef.current;
        if (!heroEl || !cardEl) return;

        function measure() {
            const width = Math.round(heroEl.clientWidth) || 1440;
            const height = Math.round(heroEl.clientHeight) || 810;
            setViewBoxSize({ width, height });

            const cardBox = cardEl.getBoundingClientRect();
            const heroBox = heroEl.getBoundingClientRect();
            // The card is bottom-anchored, centered, inside 2rem/1.5rem padding.
            const textRect = {
                x0: cardBox.left - heroBox.left - 12,
                x1: cardBox.right - heroBox.left + 12,
                y0: cardBox.top - heroBox.top - 12,
                y1: height,
            };
            setMesh(buildMesh(width, height, textRect));
        }

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(heroEl);
        return () => observer.disconnect();
    }, []);

    let labels = [];
    if (mesh) {
        const fontSize = mesh.width <= 640 ? 11 : 14;
        const placed = [];
        const route = mesh.route;
        const common = { fontSize, mesh, placed };
        const all = ['below', 'above', 'belowRight', 'belowLeft', 'aboveRight', 'aboveLeft', 'right', 'left'];
        labels = [
            { key: 'problema', text: t('hero-net-problema'), node: route[0], gap: 14,
              prefs: ['below', 'belowRight', 'above', 'aboveRight', 'right', ...all] },
            { key: 'proceso', text: t('hero-net-proceso'), node: route[Math.floor(route.length / 2)], gap: 14,
              prefs: all },
            { key: 'solucion', text: t('hero-net-solucion'), node: route[route.length - 1], gap: 22, accent: true,
              prefs: ['below', 'belowLeft', 'left', 'above', 'aboveLeft', ...all] },
        ].map((l) => ({ ...l, ...placeLabel(l.node, l.text, { ...common, gap: l.gap, prefs: l.prefs }) }));
    }

    return (
        <section className="hero-network" id="home" ref={heroRef}>
            {mesh && (
                <svg
                    className="hero-net-maze"
                    viewBox={`0 0 ${viewBoxSize.width} ${viewBoxSize.height}`}
                    preserveAspectRatio="none"
                >
                    <defs>
                        <radialGradient id="heroNetNodeGrad" cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="var(--hero-net-node)" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="var(--hero-net-node)" stopOpacity="0.95" />
                        </radialGradient>
                        <radialGradient id="heroNetBallGrad" cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="var(--accent-color)" />
                            <stop offset="100%" stopColor="var(--primary-color)" />
                        </radialGradient>
                    </defs>

                    <g>
                        {mesh.edges.map((e, i) => (
                            <line
                                key={i}
                                x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
                                className="hero-net-edge"
                                style={{ animationDelay: `${e.delay}s` }}
                            />
                        ))}
                    </g>

                    <g>
                        {mesh.nodes.map((n, i) => (
                            <circle
                                key={i}
                                cx={n.x} cy={n.y} r={n.r}
                                className="hero-net-node"
                                fill="url(#heroNetNodeGrad)"
                                style={{ animationDelay: `${n.delay}s` }}
                            />
                        ))}
                    </g>

                    <g>
                        {mesh.route.slice(0, -1).map((n, i) => {
                            const b = mesh.route[i + 1];
                            return (
                                <line
                                    key={i}
                                    x1={n.x} y1={n.y} x2={b.x} y2={b.y}
                                    className="hero-net-path-edge"
                                    style={{ animationDelay: `${1.0 + i * 0.25}s` }}
                                />
                            );
                        })}
                        {mesh.route.map((n, i) => (
                            <circle
                                key={i}
                                cx={n.x} cy={n.y}
                                r={i === mesh.route.length - 1 ? 7 : 5}
                                className="hero-net-path-node"
                                style={{ animationDelay: `${1.0 + i * 0.25}s` }}
                            />
                        ))}
                        <circle
                            cx={mesh.endNode.x} cy={mesh.endNode.y} r="14"
                            className="hero-net-endpoint-ring"
                            style={{ animationDelay: `${1.0 + mesh.route.length * 0.25}s` }}
                        />
                    </g>

                    <circle r="6.5" className="hero-net-ball" fill="url(#heroNetBallGrad)">
                        <animateMotion
                            path={mesh.routeD}
                            dur={`${mesh.ballDur}s`}
                            begin={`${mesh.ballBegin}s`}
                            repeatCount="indefinite"
                        />
                        <animate
                            attributeName="r"
                            values="6.5;6.5;12;6.5"
                            keyTimes="0;0.8;0.97;1"
                            dur={`${mesh.ballDur}s`}
                            begin={`${mesh.ballBegin}s`}
                            repeatCount="indefinite"
                        />
                    </circle>

                    <g>
                        {labels.map((l) => (
                            <text
                                key={l.key}
                                x={l.x} y={l.y}
                                textAnchor={l.anchor}
                                className={`hero-net-label${l.accent ? ' accent' : ''}`}
                            >
                                {l.text}
                            </text>
                        ))}
                    </g>
                </svg>
            )}

            <div className="hero-net-content">
                <div className="hero-net-card" ref={cardRef}>
                    <h1>
                        {t('hero-net-line1')}<br />
                        {t('hero-net-line2')} <em>{t('hero-net-line2-em')}</em>
                    </h1>
                    <p>{t('hero-net-desc')}</p>
                    <a className="hero-net-cta" href="https://calendly.com/mariprofessional/" target="_blank" rel="noreferrer">
                        {t('hero-net-cta')}
                    </a>
                </div>
            </div>
        </section>
    );
}
