import AsyncStorage from "@react-native-async-storage/async-storage";

import { AUTH_STORAGE_KEY } from "./client";
import { sharedAuthStorage } from "./sharedAuthStorage";
import { IUser } from "./types";

// Último atleta lido do servidor, guardado no aparelho: sem internet o app
// abre com ele (o login continua guardado pelo supabase-js).
const LAST_USER_KEY = "pace-last-user";

export const rememberUser = async (user: IUser | null): Promise<void> => {
	try {
		if (user) await AsyncStorage.setItem(LAST_USER_KEY, JSON.stringify(user));
		else await AsyncStorage.removeItem(LAST_USER_KEY);
	} catch {
		// Sem espaço no aparelho: só não abre offline
	}
};

// O atleta guardado, só se ainda é o mesmo do login salvo no aparelho
export const rememberedUser = async (): Promise<IUser | null> => {
	try {
		const [rawSession, rawUser] = await Promise.all([
			sharedAuthStorage.getItem(AUTH_STORAGE_KEY),
			AsyncStorage.getItem(LAST_USER_KEY),
		]);
		if (!rawSession || !rawUser) return null;
		const session = JSON.parse(rawSession) as { user?: { id?: string } } | null;
		const user = JSON.parse(rawUser) as IUser;
		return session?.user?.id === user.id ? user : null;
	} catch {
		return null;
	}
};
