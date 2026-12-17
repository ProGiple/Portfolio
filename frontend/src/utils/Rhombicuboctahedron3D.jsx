import { useEffect, useRef } from "react";

const B = 1 + Math.SQRT2;
const NICK_LETTERS = ["P", "R", "O", "G", "I", "P", "L", "E"];

function buildRhombicuboctahedron() {
    const verts = [];
    const indexMap = new Map();

    const addVert = (x, y, z) => {
        const key = `${Math.round(x * 100)},${Math.round(y * 100)},${Math.round(z * 100)}`;
        if (indexMap.has(key)) return indexMap.get(key);
        const idx = verts.length;
        verts.push([x, y, z]);
        indexMap.set(key, idx);
        return idx;
    };

    const faces = [];

    // 6 axial squares
    for (const s of [-1, 1]) {
        faces.push([
            addVert(s * B, -1, -1),
            addVert(s * B, 1, -1),
            addVert(s * B, 1, 1),
            addVert(s * B, -1, 1),
        ]);
        faces.push([
            addVert(-1, s * B, -1),
            addVert(1, s * B, -1),
            addVert(1, s * B, 1),
            addVert(-1, s * B, 1),
        ]);
        faces.push([
            addVert(-1, -1, s * B),
            addVert(1, -1, s * B),
            addVert(1, 1, s * B),
            addVert(-1, 1, s * B),
        ]);
    }

    // 12 bevel squares
    for (const s1 of [-1, 1]) {
        for (const s2 of [-1, 1]) {
            faces.push([
                addVert(s1 * B, s2, -1),
                addVert(s1 * B, s2, 1),
                addVert(s1, s2 * B, 1),
                addVert(s1, s2 * B, -1),
            ]);
            faces.push([
                addVert(s1 * B, -1, s2),
                addVert(s1 * B, 1, s2),
                addVert(s1, 1, s2 * B),
                addVert(s1, -1, s2 * B),
            ]);
            faces.push([
                addVert(-1, s1 * B, s2),
                addVert(1, s1 * B, s2),
                addVert(1, s1, s2 * B),
                addVert(-1, s1, s2 * B),
            ]);
        }
    }

    // 8 corner triangles
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                faces.push([
                    addVert(sx * B, sy, sz),
                    addVert(sx, sy * B, sz),
                    addVert(sx, sy, sz * B),
                ]);
            }
        }
    }

    return { verts, faces };
}

const LETTER_SHAPES = {
    P: [
        [[-0.52, -0.78], [-0.24, -0.78], [-0.24, 0.78], [-0.52, 0.78]],
        [[-0.24, 0.50], [0.32, 0.50], [0.52, 0.62], [0.32, 0.78], [-0.24, 0.78]],
        [[0.28, 0.04], [0.54, 0.16], [0.54, 0.56], [0.32, 0.72], [0.24, 0.52], [0.28, 0.44], [0.28, 0.24]],
        [[-0.24, -0.02], [0.34, -0.02], [0.48, 0.12], [0.28, 0.24], [-0.24, 0.24]],
    ],
    R: [
        [[-0.52, -0.78], [-0.24, -0.78], [-0.24, 0.78], [-0.52, 0.78]],
        [[-0.24, 0.50], [0.32, 0.50], [0.52, 0.62], [0.32, 0.78], [-0.24, 0.78]],
        [[0.28, 0.04], [0.54, 0.16], [0.54, 0.56], [0.32, 0.72], [0.24, 0.52], [0.28, 0.44], [0.28, 0.24]],
        [[-0.24, -0.02], [0.34, -0.02], [0.48, 0.12], [0.28, 0.24], [-0.24, 0.24]],
        [[0.02, -0.02], [0.28, -0.02], [0.56, -0.78], [0.26, -0.78]],
    ],
    O: [
        [[-0.56, -0.58], [-0.28, -0.58], [-0.28, 0.58], [-0.56, 0.58]],
        [[0.28, -0.58], [0.56, -0.58], [0.56, 0.58], [0.28, 0.58]],
        [[-0.40, 0.52], [0.40, 0.52], [0.56, 0.62], [0.36, 0.78], [-0.36, 0.78], [-0.56, 0.62]],
        [[-0.40, -0.78], [0.36, -0.78], [0.56, -0.62], [0.40, -0.52], [-0.40, -0.52], [-0.56, -0.62]],
    ],
    G: [
        [[-0.56, -0.58], [-0.28, -0.58], [-0.28, 0.58], [-0.56, 0.58]],
        [[-0.40, 0.52], [0.42, 0.52], [0.54, 0.64], [0.36, 0.78], [-0.36, 0.78], [-0.56, 0.62]],
        [[-0.40, -0.78], [0.36, -0.78], [0.56, -0.62], [0.40, -0.52], [-0.40, -0.52], [-0.56, -0.62]],
        [[0.28, -0.60], [0.56, -0.60], [0.56, 0.08], [0.28, 0.08]],
        [[0.00, -0.14], [0.56, -0.14], [0.56, 0.12], [0.00, 0.12]],
    ],
    I: [
        [[-0.15, -0.78], [0.15, -0.78], [0.15, 0.78], [-0.15, 0.78]],
        [[-0.44, 0.52], [0.44, 0.52], [0.44, 0.78], [-0.44, 0.78]],
        [[-0.44, -0.78], [0.44, -0.78], [0.44, -0.52], [-0.44, -0.52]],
    ],
    L: [
        [[-0.48, -0.78], [-0.20, -0.78], [-0.20, 0.78], [-0.48, 0.78]],
        [[-0.48, -0.78], [0.50, -0.78], [0.50, -0.50], [-0.48, -0.50]],
    ],
    E: [
        [[-0.50, -0.78], [-0.22, -0.78], [-0.22, 0.78], [-0.50, 0.78]],
        [[-0.22, 0.50], [0.50, 0.50], [0.50, 0.78], [-0.22, 0.78]],
        [[-0.22, -0.13], [0.36, -0.13], [0.36, 0.13], [-0.22, 0.13]],
        [[-0.22, -0.78], [0.50, -0.78], [0.50, -0.50], [-0.22, -0.50]],
    ],
};

function buildVolumetricLetter(char) {
    const parts2D = LETTER_SHAPES[char] || LETTER_SHAPES.P;
    const zSteps = 13;
    const zMin = -0.26;
    const zMax = 0.26;
    const slices = [];

    for (let i = 0; i < zSteps; i++) {
        const t = i / (zSteps - 1);
        const z = zMin + t * (zMax - zMin);
        const isCap = i === 0 || i === zSteps - 1;
        slices.push({
            z,
            isCap,
            polys: parts2D.map((poly) => poly.map(([x, y]) => [x, -y, z])),
        });
    }

    return slices;
}

const GEOM = buildRhombicuboctahedron();
const VOLUMETRIC_LETTERS = Object.fromEntries(
    Object.keys(LETTER_SHAPES).map((ch) => [ch, buildVolumetricLetter(ch)])
);

function rotatePoint([x, y, z], ax, ay, az) {
    const cy = Math.cos(ax);
    const sy = Math.sin(ax);
    const y1 = y * cy - z * sy;
    const z1 = y * sy + z * cy;

    const cx = Math.cos(ay);
    const sx = Math.sin(ay);
    const x2 = x * cx + z1 * sx;
    const z2 = -x * sx + z1 * cx;

    const cz = Math.cos(az);
    const sz = Math.sin(az);
    const x3 = x2 * cz - y1 * sz;
    const y3 = x2 * sz + y1 * cz;

    return [x3, y3, z2];
}

function projectPoint([x, y, z], cx, cy, scale, camDist) {
    const factor = camDist / (camDist - z);
    return [cx + x * scale * factor, cy + y * scale * factor, z];
}

export default function Rhombicuboctahedron3D({ size = 230, stepMs = 525 }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        canvas.width = size * dpr;
        canvas.height = size * dpr;

        let rafId = null;
        let angleY = 0.4;
        let angleX = 0.35;
        let angleZ = 0.08;
        const startTime = performance.now();

        const render = (now) => {
            angleY += 0.024;
            angleX = 0.35 + Math.sin(angleY * 0.7) * 0.22;
            angleZ = Math.cos(angleY * 0.5) * 0.12;

            const elapsed = now - startTime;
            const letterIndex = Math.min(
                NICK_LETTERS.length - 1,
                Math.floor(elapsed / stepMs)
            );
            const activeChar = NICK_LETTERS[letterIndex];
            const activeSlices = VOLUMETRIC_LETTERS[activeChar] || VOLUMETRIC_LETTERS.P;

            ctx.save();
            ctx.scale(dpr, dpr);
            ctx.clearRect(0, 0, size, size);

            const cx = size / 2;
            const cy = size / 2;
            const scale = size * 0.155;
            const camDist = 8.5;

            const rotatedVerts = GEOM.verts.map((v) => rotatePoint(v, angleX, angleY, angleZ));
            const projectedVerts = rotatedVerts.map((v) => projectPoint(v, cx, cy, scale, camDist));

            const sortedFaces = GEOM.faces.map((faceIdx) => {
                const pts = faceIdx.map((idx) => projectedVerts[idx]);
                const avgZ = pts.reduce((sum, p) => sum + p[2], 0) / pts.length;
                return { pts, avgZ, isTri: faceIdx.length === 3 };
            }).sort((a, b) => a.avgZ - b.avgZ);

            const drawFace = (face, isFront) => {
                ctx.beginPath();
                face.pts.forEach(([px, py], i) => {
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                });
                ctx.closePath();

                if (isFront) {
                    ctx.fillStyle = face.isTri
                        ? "rgba(255, 0, 144, 0.11)"
                        : "rgba(192, 132, 252, 0.07)";
                    ctx.strokeStyle = "rgba(255, 0, 144, 0.92)";
                    ctx.lineWidth = 1.45;
                    ctx.shadowColor = "rgba(255, 0, 144, 0.75)";
                    ctx.shadowBlur = 8;
                } else {
                    ctx.fillStyle = "rgba(16, 14, 24, 0.28)";
                    ctx.strokeStyle = "rgba(255, 0, 144, 0.32)";
                    ctx.lineWidth = 1;
                    ctx.shadowBlur = 0;
                }

                ctx.fill();
                ctx.stroke();
            };

            // Back half of the rhombicuboctahedron
            for (const face of sortedFaces) {
                if (face.avgZ < 0) {
                    drawFace(face, false);
                }
            }

            // Volumetric 3D letter inside the center
            const pScale = scale * 1.12;
            const rotatedSlices = activeSlices.map((slice) => {
                const projPolys = slice.polys.map((poly) =>
                    poly.map((pt) => {
                        const r = rotatePoint(pt, angleX, angleY, angleZ);
                        return projectPoint(r, cx, cy, pScale, camDist);
                    })
                );
                const avgZ = projPolys[0].reduce((s, p) => s + p[2], 0) / projPolys[0].length;
                return { projPolys, avgZ, isCap: slice.isCap };
            }).sort((a, b) => a.avgZ - b.avgZ);

            for (const slice of rotatedSlices) {
                ctx.fillStyle = slice.isCap ? "#ffffff" : "rgba(255, 0, 144, 0.92)";
                ctx.strokeStyle = slice.isCap ? "#ff0090" : "rgba(255, 0, 144, 0.65)";
                ctx.lineWidth = slice.isCap ? 1.1 : 0.7;
                ctx.shadowColor = "rgba(255, 0, 144, 0.85)";
                ctx.shadowBlur = slice.isCap ? 12 : 5;

                for (const poly of slice.projPolys) {
                    ctx.beginPath();
                    poly.forEach(([px, py], i) => {
                        if (i === 0) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    });
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                }
            }

            // Front half of the rhombicuboctahedron
            for (const face of sortedFaces) {
                if (face.avgZ >= 0) {
                    drawFace(face, true);
                }
            }

            ctx.restore();
            rafId = requestAnimationFrame(render);
        };

        rafId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(rafId);
    }, [size, stepMs]);

    return (
        <canvas
            ref={canvasRef}
            style={{ width: size, height: size, display: "block" }}
            aria-label="3D Rhombicuboctahedron Logo"
        />
    );
}
