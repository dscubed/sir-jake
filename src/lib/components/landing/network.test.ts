import { describe, expect, it } from 'vitest';
import {
	CYCLE,
	MODEL,
	Q_ISO,
	frameAt,
	fromEuler,
	makeCamera,
	networkAt,
	project,
	rotate
} from './network.ts';

describe('network model', () => {
	it('has 8 word nodes and the original edge counts', () => {
		expect(MODEL.nodes.filter((n) => n.word >= 0)).toHaveLength(8);
		expect(MODEL.netEdges).toHaveLength(28);
		expect(MODEL.cubeEdges).toHaveLength(24);
		expect(MODEL.logoEdges).toHaveLength(24);
		expect(MODEL.logoEdges.flat().every((i) => i >= 0 && i < MODEL.nodes.length)).toBe(true);
	});

	it('turns the cube diagonal to face the camera', () => {
		const s = 1 / Math.sqrt(3);
		const [x, y, z] = rotate(Q_ISO, [s, s, s]);
		expect(x).toBeCloseTo(0);
		expect(y).toBeCloseTo(0);
		expect(z).toBeCloseTo(-1);
	});

	it('keeps the phase weights summing to 1 across the cycle', () => {
		for (let t = 0; t < CYCLE * 2; t += 0.01) {
			const f = frameAt(t);
			expect(f.wNet + f.wCube + f.wLogo).toBeCloseTo(1);
		}
	});

	it('puts the graph centre on the requested pixel', () => {
		const cam = makeCamera(1200, 800, 900, 380, -40);
		const [x, y] = project(cam, [0, 0, 0])!;
		expect(x).toBeCloseTo(900);
		expect(y).toBeCloseTo(380);
	});

	it('draws the network fully once the draw-in is over', () => {
		const cam = makeCamera(1200, 800, 600, 400, -40);
		const { nodes, edges } = networkAt(1.5, fromEuler(0, 0, 0), cam);
		expect(nodes.filter((n) => n.word >= 0)).toHaveLength(8);
		expect(edges[0].segments).toHaveLength(28);
		expect(edges[1].segments).toHaveLength(0);
	});
});
