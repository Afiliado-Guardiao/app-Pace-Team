import { IHealthAccess, IHealthWorkout } from "./types";

// Prévia web: não há app de saúde.
export const isHealthAvailable = (): boolean => false;

export const askHealthAccess = (): Promise<IHealthAccess> => Promise.resolve("missing");

export const fetchRunningWorkouts = (_since: Date, _canAsk = false): Promise<IHealthWorkout[]> =>
	Promise.resolve([]);
