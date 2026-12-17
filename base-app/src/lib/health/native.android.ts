import { IHealthWorkout } from "./types";

// Android: o app Saúde (HealthKit) só existe no iPhone.
export const isHealthAvailable = (): boolean => false;

export const askHealthAccess = (): Promise<boolean> => Promise.resolve(false);

export const fetchRunningWorkouts = (_since: Date): Promise<IHealthWorkout[]> =>
	Promise.resolve([]);
