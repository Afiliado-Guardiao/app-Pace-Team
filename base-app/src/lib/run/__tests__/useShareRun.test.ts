import { act, renderHook } from "@testing-library/react-native";

import { useRunStore } from "../runStore";
import { useShareRun } from "../useShareRun";

const point = (lat: number, t: number) => ({ lat, lng: -46.6, t, accuracy: 5 });

describe("useShareRun", () => {
	beforeEach(() => {
		act(() => {
			useRunStore.setState({
				status: "idle",
				points: [],
				meters: 0,
				elapsedBefore: 0,
				segmentStart: null,
				lastResult: null,
			});
		});
	});

	it("uses the run in progress when opened from a paused run", () => {
		act(() => {
			useRunStore.setState({
				status: "paused",
				meters: 770,
				elapsedBefore: 173_000,
				points: [point(-23.5, 1), point(-23.501, 2)],
			});
		});
		const { result } = renderHook(() => useShareRun());
		expect(result.current?.km).toBeCloseTo(0.77);
		expect(Math.round(result.current?.seconds ?? 0)).toBe(173);
		expect(result.current?.points).toHaveLength(2);
	});

	it("uses the last finished run when there is no run in progress", () => {
		const last = { seconds: 600, km: 2, points: [], mode: "free" as const, finishedAt: 1 };
		act(() => {
			useRunStore.setState({ lastResult: last });
		});
		const { result } = renderHook(() => useShareRun());
		expect(result.current).toEqual(last);
	});
});
