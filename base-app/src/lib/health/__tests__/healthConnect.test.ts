import { Linking } from "react-native";

import { healthAppName } from "../healthApps";

const mockSdk = jest.fn();
const mockRead = jest.fn();
const mockAggregate = jest.fn();
const mockPermission = jest.fn();
const mockRoute = jest.fn();

jest.mock("react-native-health-connect", () => ({
	ExerciseType: { RUNNING: 56, RUNNING_TREADMILL: 57, WALKING: 79 },
	SdkAvailabilityStatus: { SDK_UNAVAILABLE: 1, SDK_AVAILABLE: 3 },
	getSdkStatus: () => mockSdk(),
	initialize: () => Promise.resolve(true),
	readRecords: (type: string, options: unknown) => mockRead(type, options),
	aggregateRecord: (request: { recordType: string }) => mockAggregate(request),
	requestPermission: (list: unknown) => mockPermission(list),
	requestExerciseRoute: (id: string) => mockRoute(id),
}));

// eslint-disable-next-line @typescript-eslint/no-require-imports
const load = (): typeof import("../native.android") => require("../native.android");

const session = (id: string, exerciseType: number, route?: object) => ({
	exerciseType,
	startTime: "2026-12-17T10:00:00.000Z",
	endTime: "2026-12-17T10:40:00.000Z",
	metadata: { id, dataOrigin: "com.sec.android.app.shealth" },
	exerciseRoute: route,
});

beforeEach(() => {
	jest.resetModules();
	jest.clearAllMocks();
	mockSdk.mockResolvedValue(3);
	mockAggregate.mockImplementation(({ recordType }: { recordType: string }) => {
		if (recordType === "Distance") return Promise.resolve({ DISTANCE: { inMeters: 5200 } });
		if (recordType === "HeartRate")
			return Promise.resolve({ BPM_AVG: 152, MEASUREMENTS_COUNT: 900 });
		return Promise.resolve({ EXERCISE_DURATION_TOTAL: { inSeconds: 2280 } });
	});
});

describe("Health Connect (Android)", () => {
	it("reads only runs, with distance, moving time, heart rate and app name", async () => {
		mockRead.mockResolvedValue({
			records: [
				session("a", 56, { type: "DATA", route: [{ latitude: -23.5, longitude: -46.6 }] }),
				session("b", 79),
				session("c", 57, { type: "NO_DATA", route: [] }),
			],
		});
		const runs = await load().fetchRunningWorkouts(new Date("2026-12-16"));
		expect(runs).toHaveLength(2);
		expect(runs[0]).toMatchObject({
			uuid: "a",
			durationSeconds: 2280,
			distance: { quantity: 5200, unit: "m" },
			avgHr: 152,
			sourceName: "Samsung Health",
			route: [{ latitude: -23.5, longitude: -46.6 }],
			isIndoor: false,
		});
		expect(runs[1]).toMatchObject({ uuid: "c", isIndoor: true, route: [] });
	});

	it("asks for the route only when the athlete tapped to fetch", async () => {
		mockRead.mockResolvedValue({
			records: [session("a", 56, { type: "CONSENT_REQUIRED", route: [] })],
		});
		mockRoute.mockResolvedValue([{ latitude: 1, longitude: 2 }]);
		const quiet = await load().fetchRunningWorkouts(new Date(), false);
		expect(mockRoute).not.toHaveBeenCalled();
		expect(quiet[0]?.route).toEqual([]);
		const asked = await load().fetchRunningWorkouts(new Date(), true);
		expect(mockRoute).toHaveBeenCalledWith("a");
		expect(asked[0]?.route).toEqual([{ latitude: 1, longitude: 2 }]);
	});

	it("sends the athlete to the Play Store when Health Connect is missing", async () => {
		mockSdk.mockResolvedValue(1);
		const open = jest.spyOn(Linking, "openURL").mockResolvedValue(true);
		await expect(load().askHealthAccess()).resolves.toBe("missing");
		expect(open).toHaveBeenCalledWith(
			expect.stringContaining("com.google.android.apps.healthdata"),
		);
		await expect(load().fetchRunningWorkouts(new Date())).resolves.toEqual([]);
	});

	it("knows when the athlete denied the runs", async () => {
		mockPermission.mockResolvedValue([{ accessType: "read", recordType: "HeartRate" }]);
		await expect(load().askHealthAccess()).resolves.toBe("denied");
		mockPermission.mockResolvedValue([{ accessType: "read", recordType: "ExerciseSession" }]);
		await expect(load().askHealthAccess()).resolves.toBe("granted");
	});
});

describe("healthAppName", () => {
	it("names known apps, then the device, then the package", () => {
		expect(healthAppName("com.garmin.android.apps.connectmobile", undefined)).toBe(
			"Garmin Connect",
		);
		expect(healthAppName("com.example.watch", { manufacturer: "Acme", model: "Run 2" })).toBe(
			"Acme Run 2",
		);
		expect(healthAppName("com.example.watch", undefined)).toBe("com.example.watch");
		expect(healthAppName(undefined, undefined)).toBeNull();
	});
});
