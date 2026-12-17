import { fitCamera, panCamera, project, toScreen, unproject } from "../mercator";
import { tilesFor } from "../TileLayer";

const SP: readonly [number, number] = [-23.5855, -46.6565];
const SIZE = { width: 400, height: 800 };

describe("mapa em quadradinhos (Android)", () => {
	it("projeta e volta para o mesmo ponto", () => {
		const back = unproject(project(SP, 15), 15);
		expect(back[0]).toBeCloseTo(SP[0], 6);
		expect(back[1]).toBeCloseTo(SP[1], 6);
	});

	it("o centro da câmera fica no meio da tela", () => {
		const p = toScreen(SP, { center: SP, zoom: 16 }, SIZE);
		expect(p.x).toBeCloseTo(200, 3);
		expect(p.y).toBeCloseTo(400, 3);
	});

	it("enquadra a rota dentro da margem", () => {
		const route = [SP, [-23.575, -46.645] as const, [-23.59, -46.66] as const];
		const cam = fitCamera(route, SIZE, 40);
		expect(cam).not.toBeNull();
		if (!cam) return;
		for (const p of route) {
			const s = toScreen(p, cam, SIZE);
			expect(s.x).toBeGreaterThanOrEqual(39);
			expect(s.x).toBeLessThanOrEqual(361);
			expect(s.y).toBeGreaterThanOrEqual(39);
			expect(s.y).toBeLessThanOrEqual(761);
		}
	});

	it("arrastar para a direita leva o ponto junto", () => {
		const cam = { center: SP, zoom: 16 };
		const moved = panCamera(cam, 50, 0);
		expect(toScreen(SP, moved, SIZE).x).toBeCloseTo(250, 3);
	});

	it("os quadradinhos cobrem a tela inteira", () => {
		const tiles = tilesFor({ center: SP, zoom: 15.5 }, SIZE);
		expect(tiles.length).toBeGreaterThan(0);
		expect(Math.min(...tiles.map((t) => t.left))).toBeLessThanOrEqual(0);
		expect(Math.min(...tiles.map((t) => t.top))).toBeLessThanOrEqual(0);
		expect(Math.max(...tiles.map((t) => t.left + t.side))).toBeGreaterThanOrEqual(400);
		expect(Math.max(...tiles.map((t) => t.top + t.side))).toBeGreaterThanOrEqual(800);
		expect(tiles[0]?.uri).toMatch(/^https:\/\/tile\.openstreetmap\.org\/15\/\d+\/\d+\.png$/);
	});
});
