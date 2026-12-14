// Port of the dscubed-website MorphNetwork: a network that morphs into nested cubes, then the DS³ logo

type Vec3 = [number, number, number];
type Quat = [number, number, number, number];

export function fromEuler(x: number, y: number, z: number): Quat {
	const [c1, c2, c3] = [Math.cos(x / 2), Math.cos(y / 2), Math.cos(z / 2)];
	const [s1, s2, s3] = [Math.sin(x / 2), Math.sin(y / 2), Math.sin(z / 2)];
	return [
		s1 * c2 * c3 + c1 * s2 * s3,
		c1 * s2 * c3 - s1 * c2 * s3,
		c1 * c2 * s3 + s1 * s2 * c3,
		c1 * c2 * c3 - s1 * s2 * s3
	];
}

function slerp(a: Quat, b: Quat, t: number): Quat {
	let cos = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
	const sign = cos < 0 ? -1 : 1;
	cos *= sign;
	let wa = 1 - t;
	let wb = t * sign;
	if (cos < 0.9995) {
		const th = Math.acos(cos);
		wa = Math.sin((1 - t) * th) / Math.sin(th);
		wb = (Math.sin(t * th) / Math.sin(th)) * sign;
	}
	const q = a.map((v, i) => v * wa + b[i] * wb) as Quat;
	const len = Math.hypot(...q);
	return q.map((v) => v / len) as Quat;
}

export function rotate([qx, qy, qz, qw]: Quat, [vx, vy, vz]: Vec3): Vec3 {
	const tx = 2 * (qy * vz - qz * vy);
	const ty = 2 * (qz * vx - qx * vz);
	const tz = 2 * (qx * vy - qy * vx);
	return [
		vx + qw * tx + qy * tz - qz * ty,
		vy + qw * ty + qz * tx - qx * tz,
		vz + qw * tz + qx * ty - qy * tx
	];
}

const normalize = (v: Vec3): Vec3 => v.map((x) => x / Math.hypot(...v)) as Vec3;
const cross = (a: Vec3, b: Vec3): Vec3 => [
	a[1] * b[2] - a[2] * b[1],
	a[2] * b[0] - a[0] * b[2],
	a[0] * b[1] - a[1] * b[0]
];

// Rotation taking each `from` axis onto the matching `to` axis (same maths as three.js).
function fromBases(from: Vec3[], to: Vec3[]): Quat {
	const m = [0, 1, 2].map((i) =>
		[0, 1, 2].map((j) => from.reduce((sum, f, k) => sum + to[k][i] * f[j], 0))
	);
	const trace = m[0][0] + m[1][1] + m[2][2];
	if (trace > 0) {
		const s = 0.5 / Math.sqrt(trace + 1);
		return [(m[2][1] - m[1][2]) * s, (m[0][2] - m[2][0]) * s, (m[1][0] - m[0][1]) * s, 0.25 / s];
	}
	if (m[0][0] > m[1][1] && m[0][0] > m[2][2]) {
		const s = 2 * Math.sqrt(1 + m[0][0] - m[1][1] - m[2][2]);
		return [0.25 * s, (m[0][1] + m[1][0]) / s, (m[0][2] + m[2][0]) / s, (m[2][1] - m[1][2]) / s];
	}
	if (m[1][1] > m[2][2]) {
		const s = 2 * Math.sqrt(1 + m[1][1] - m[0][0] - m[2][2]);
		return [(m[0][1] + m[1][0]) / s, 0.25 * s, (m[1][2] + m[2][1]) / s, (m[0][2] - m[2][0]) / s];
	}
	const s = 2 * Math.sqrt(1 + m[2][2] - m[0][0] - m[1][1]);
	return [(m[0][2] + m[2][0]) / s, (m[1][2] + m[2][1]) / s, 0.25 * s, (m[1][0] - m[0][1]) / s];
}

const NETWORK: Vec3[] = [
	[5.398126341474347, 12.104259447220764, 1.8080497581650483],
	[-1.981195477859582, 6.763470758628738, 9.060538942506216],
	[10.229667072486562, -0.15082564874835605, 0.2561293094734186],
	[-8.230095896621705, 1.0, -1.898982044488417],
	[4.982734172556226, -1.3711144563192816, 9.712204659786991],
	[-1.8230601053545095, 4.463904107174396, -7.883693960037585],
	[3.917340945751632, -7.609676182384553, 1.256398542081088],
	[-3.937883504745913, 13.061277763883474, -0.6022948786244067]
];
const NET_CENTER = NETWORK.reduce<Vec3>(
	(a, p) => [a[0] + p[0] / 8, a[1] + p[1] / 8, a[2] + p[2] / 8],
	[0, 0, 0]
);

// The two hexagon paths of the DSCUBED logo, in SVG units.
const LOGO_PATHS: [number, number][][] = [
	[
		[111.282, 53.2729],
		[94.443, 62.9744],
		[94.443, 94.0229],
		[67.4986, 109.546],
		[40.557, 94.0229],
		[40.557, 62.9744],
		[67.4986, 47.4515],
		[67.4986, 28.0486],
		[23.7181, 53.2729],
		[23.7181, 103.724],
		[67.4986, 128.952],
		[111.282, 103.724]
	],
	[
		[134.857, 117.309],
		[118.018, 107.607],
		[67.4986, 136.714],
		[16.9821, 107.607],
		[16.9821, 49.3928],
		[67.4986, 20.2857],
		[118.018, 49.3928],
		[134.857, 39.6914],
		[67.4986, 0.88],
		[0.143188, 39.6914],
		[0.143188, 117.309],
		[67.4986, 156.117]
	]
];
const LOGO_SCALE = 0.13;
// The camera looks from -z, so screen-right is -x, and SVG y points down
const logoPoint = ([x, y]: [number, number]): Vec3 => [
	-(x - 67.5) * LOGO_SCALE,
	-(y - 78.5) * LOGO_SCALE,
	0
];

// A corner-on cube's outline radius is 1.633 x its half-size, matching the logo hexagons
const OUTER_H = (77.6 * LOGO_SCALE) / 1.633;
const INNER_H = (50.5 * LOGO_SCALE) / 1.633;
const corner = (i: number, h: number): Vec3 => [i & 1 ? h : -h, i & 2 ? h : -h, i & 4 ? h : -h];

// Cube diagonal pointing at the camera with one outline corner straight up, like the logo.
const ISO_UP = normalize([-2, 4, -2]);
const ISO_DIAG = normalize([1, 1, 1]);
export const Q_ISO = fromBases(
	[cross(ISO_UP, ISO_DIAG), ISO_UP, ISO_DIAG],
	[
		[-1, 0, 0],
		[0, 1, 0],
		[0, 0, -1]
	]
);

// Outer-cube corners holding the always-visible nodes, from the original's word labels
const WORD_CUBE_CORNER = [7, 5, 1, 2, 3, 0, 4, 6];

type Node = { net: Vec3; cube: Vec3; logo: Vec3; word: number; inCube: boolean };
type Edge = [number, number];

function buildModel() {
	const nodes: Node[] = [];
	const outer: number[] = [];
	const inner: number[] = [];
	for (let i = 0; i < 8; i++) {
		const w = WORD_CUBE_CORNER.indexOf(i);
		outer.push(nodes.length);
		nodes.push({
			net: [
				NETWORK[w][0] - NET_CENTER[0],
				NETWORK[w][1] - NET_CENTER[1],
				NETWORK[w][2] - NET_CENTER[2]
			],
			cube: corner(i, OUTER_H),
			logo: [0, 0, 0],
			word: w,
			inCube: true
		});
	}
	for (let i = 0; i < 8; i++) {
		inner.push(nodes.length);
		nodes.push({
			net: [0, 0, 0],
			cube: corner(i, INNER_H),
			logo: [0, 0, 0],
			word: -1,
			inCube: true
		});
	}

	// Match logo vertices to cube corners as seen corner-on.
	const seen = (n: Node) => rotate(Q_ISO, n.cube);
	const onDiagonal = (ni: number) => Math.hypot(seen(nodes[ni])[0], seen(nodes[ni])[1]) < 1;
	const logoVerts = LOGO_PATHS.map((path) => path.map(logoPoint));
	const vertNode = logoVerts.map((p) => p.map(() => -1));
	const claim = (cands: number[], pi: number) => {
		for (const ni of cands) {
			if (onDiagonal(ni)) continue;
			const [sx, sy] = seen(nodes[ni]);
			let best = -1;
			let bestD = Infinity;
			logoVerts[pi].forEach((v, vi) => {
				const d = Math.hypot(v[0] - sx, v[1] - sy);
				if (vertNode[pi][vi] < 0 && d < bestD) {
					bestD = d;
					best = vi;
				}
			});
			vertNode[pi][best] = ni;
			nodes[ni].logo = logoVerts[pi][best];
		}
	};
	claim(outer, 1);
	claim(inner, 0);
	// Send each cube's diagonal corners, which sit at the centre when corner-on, to the notches
	const diag = (cands: number[], targets: [number, number][]) => {
		const ds = cands.filter(onDiagonal).sort((a, b) => seen(nodes[a])[2] - seen(nodes[b])[2]);
		ds.forEach((ni, k) => {
			const [pi, vi] = targets[k];
			vertNode[pi][vi] = ni;
			nodes[ni].logo = logoVerts[pi][vi];
		});
	};
	diag(outer, [
		[0, 6],
		[0, 3]
	]);
	diag(inner, [
		[0, 5],
		[0, 2]
	]);
	// Remaining logo vertices ride on the nearest cube corner until the logo forms.
	const all = [...outer, ...inner];
	logoVerts.forEach((path, pi) =>
		path.forEach((v, vi) => {
			if (vertNode[pi][vi] >= 0) return;
			let near = all[0];
			let nd = Infinity;
			for (const ni of all) {
				const s = seen(nodes[ni]);
				const d = Math.hypot(v[0] - s[0], v[1] - s[1]);
				if (d < nd) {
					nd = d;
					near = ni;
				}
			}
			vertNode[pi][vi] = nodes.length;
			nodes.push({ net: [0, 0, 0], cube: nodes[near].cube, logo: v, word: -1, inCube: false });
		})
	);

	const netEdges: Edge[] = [];
	for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) netEdges.push([outer[i], outer[j]]);
	const cubeEdges: Edge[] = [];
	for (const set of [outer, inner])
		for (let i = 0; i < 8; i++)
			for (let j = i + 1; j < 8; j++) {
				const d = i ^ j;
				if (d === 1 || d === 2 || d === 4) cubeEdges.push([set[i], set[j]]);
			}
	const logoEdges: Edge[] = [];
	vertNode.forEach((ids) => ids.forEach((a, k) => logoEdges.push([a, ids[(k + 1) % ids.length]])));
	return { nodes, netEdges, cubeEdges, logoEdges };
}
export const MODEL = buildModel();

const HOLD = { net: 3.5, cube: 3.5, logo: 4.5 };
const T_NET_CUBE = 1.6;
const T_CUBE_LOGO = 2.6;
const T_LOGO_NET = 1.6;
export const CYCLE = HOLD.net + T_NET_CUBE + HOLD.cube + T_CUBE_LOGO + HOLD.logo + T_LOGO_NET;
export const DRAW_DURATION = 1.0;
const LINE_OPACITY = 0.5;
const CUBE_TILT = 0.5;
const CUBE_SPIN = 0.35;
const LOGO_TILT = fromEuler(0.1, -0.28, 0);

export const ease = (t: number) => {
	const x = Math.min(1, Math.max(0, t));
	return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

type Frame = {
	wNet: number;
	wCube: number;
	wLogo: number;
	iso: number;
	face: number;
	cubeTime: number;
};

export function frameAt(t: number): Frame {
	let u = t % CYCLE;
	const f: Frame = { wNet: 0, wCube: 0, wLogo: 0, iso: 0, face: 0, cubeTime: 0 };
	if (u < HOLD.net) return { ...f, wNet: 1 };
	u -= HOLD.net;
	if (u < T_NET_CUBE) {
		const e = ease(u / T_NET_CUBE);
		return { ...f, wNet: 1 - e, wCube: e };
	}
	u -= T_NET_CUBE;
	if (u < HOLD.cube) return { ...f, wCube: 1, cubeTime: u };
	u -= HOLD.cube;
	if (u < T_CUBE_LOGO) {
		const p = u / T_CUBE_LOGO;
		const turn = ease(p / 0.65);
		const slide = ease((p - 0.5) / 0.5);
		return { ...f, wCube: 1 - slide, wLogo: slide, iso: turn, face: turn, cubeTime: HOLD.cube };
	}
	u -= T_CUBE_LOGO;
	if (u < HOLD.logo) return { ...f, wLogo: 1, iso: 1, face: 1 };
	u -= HOLD.logo;
	const e = ease(u / T_LOGO_NET);
	return { ...f, wLogo: 1 - e, wNet: e, iso: 1, face: 1 - e };
}

// Perspective camera at (0, 0, z) with a 50° vertical FOV. `offset` centres the graph on pixel (x, y)
type Camera = { cx: number; cy: number; f: number; z: number; offset: Vec3 };

export function makeCamera(width: number, height: number, x: number, y: number, z: number): Camera {
	const f = height / 2 / Math.tan((25 * Math.PI) / 180);
	return {
		cx: width / 2,
		cy: height / 2,
		f,
		z,
		offset: [((width / 2 - x) * -z) / f, ((height / 2 - y) * -z) / f, 0]
	};
}

// Screen x, y and pixels per world unit at that depth, or null when behind the camera
export function project(cam: Camera, p: Vec3): [number, number, number] | null {
	const depth = p[2] + cam.offset[2] - cam.z;
	if (depth < 0.1) return null;
	const s = cam.f / depth;
	return [cam.cx - (p[0] + cam.offset[0]) * s, cam.cy - (p[1] + cam.offset[1]) * s, s];
}

// Centres the graph, closer on wide screens so it fills the hero
export function placementFor(width: number, height: number) {
	return {
		x: width / 2,
		y: height / 2,
		z: width >= 1024 ? -30 : width >= 640 ? -45 : width >= 480 ? -52 : -64
	};
}

type ScreenNode = { x: number; y: number; s: number; alpha: number; word: number };
type EdgeSet = { alpha: number; segments: [number, number, number, number][] };

// `t` counts from the start of the draw-in, `groupQ` is the auto-spin
export function networkAt(t: number, groupQ: Quat, cam: Camera) {
	const draw = Math.min(1, t / DRAW_DURATION);
	const fr = frameAt(Math.max(0, t - DRAW_DURATION));
	// Stateless stand-in for the original's damped slerp: same end pose, no drag to smooth.
	const world = slerp(groupQ, LOGO_TILT, fr.face);
	const cube = slerp(fromEuler(CUBE_TILT, 0.6 + fr.cubeTime * CUBE_SPIN, 0), Q_ISO, fr.iso);

	const points = MODEL.nodes.map((n) => {
		const c = rotate(cube, n.cube);
		return rotate(
			world,
			[0, 1, 2].map((k) => n.net[k] * fr.wNet + c[k] * fr.wCube + n.logo[k] * fr.wLogo) as Vec3
		);
	});
	const nodes: ScreenNode[] = [];
	MODEL.nodes.forEach((n, i) => {
		const p = project(cam, points[i]);
		const vis = n.word >= 0 ? 1 : 0.85 * (n.inCube ? Math.max(fr.wCube, fr.wLogo) : fr.wLogo);
		if (p && vis > 0) nodes.push({ x: p[0], y: p[1], s: p[2], alpha: vis, word: n.word });
	});

	const sets: [Edge[], number][] = [
		[MODEL.netEdges, LINE_OPACITY * fr.wNet],
		[MODEL.cubeEdges, (LINE_OPACITY + 0.1) * fr.wCube],
		[MODEL.logoEdges, (LINE_OPACITY + 0.15) * fr.wLogo]
	];
	const edges: EdgeSet[] = sets.map(([list, alpha]) => ({
		alpha,
		segments:
			alpha <= 0
				? []
				: list.flatMap(([a, b]) => {
						const A = points[a];
						const B = points[b];
						const pa = project(cam, A);
						const pb = project(cam, [0, 1, 2].map((k) => A[k] + (B[k] - A[k]) * draw) as Vec3);
						return pa && pb
							? [[pa[0], pa[1], pb[0], pb[1]] as [number, number, number, number]]
							: [];
					})
	}));
	return { nodes, edges };
}
