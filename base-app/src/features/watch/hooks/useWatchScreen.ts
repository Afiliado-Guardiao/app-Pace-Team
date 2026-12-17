import { useState } from "react";

import { useRouter } from "expo-router";

import { IFloatingToastData, useFloatingToast } from "@/components/pace";
import { useWatchSync } from "@/lib/data";
import { askHealthAccess, isHealthAvailable, useWatchStore } from "@/lib/health";
import { IS_PREVIEW } from "@/constants/preview";

import { importedToast, WATCH_ANDROID_TOASTS, WATCH_COPY, WATCH_TOASTS } from "../constants";

const MINUTE = 60_000;

// "17 de nov" (na língua escolhida)
const dayLabel = (ms: number): string => {
	const d = new Date(ms);
	return WATCH_COPY.dayLabel(String(d.getDate()), WATCH_COPY.months[d.getMonth()] ?? "");
};

// "agora há pouco" / "há 12 min" / "17 de nov, 08:40"
const agoLabel = (ms: number, now: number): string => {
	const minutes = Math.round((now - ms) / MINUTE);
	if (minutes < 2) return WATCH_COPY.justNow;
	if (minutes < 60) return WATCH_COPY.minutesAgo(String(minutes));
	const d = new Date(ms);
	const clock = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
	return `${dayLabel(ms)}, ${clock}`;
};

interface IUseWatchScreenReturn {
	isConnected: boolean;
	isBusy: boolean;
	since: string;
	lastSync: string | null;
	importedCount: number;
	toast: IFloatingToastData | null;
	connect: () => void;
	syncNow: () => void;
	disconnect: () => void;
	goBack: () => void;
}

// Relógio e Apple Saúde (Health Connect no Android): conectar (tela de
// permissão), buscar
// agora e desconectar. A busca automática roda na área logada.
export const useWatchScreen = (): IUseWatchScreenReturn => {
	const router = useRouter();
	const { toast, showToast } = useFloatingToast();
	const { syncNow } = useWatchSync();
	const connectedAt = useWatchStore((s) => s.connectedAt);
	const lastSyncAt = useWatchStore((s) => s.lastSyncAt);
	const importedCount = useWatchStore((s) => s.importedCount);
	const [isBusy, setIsBusy] = useState(false);

	const search = async (isQuietWhenEmpty: boolean): Promise<void> => {
		setIsBusy(true);
		const count = await syncNow(true);
		setIsBusy(false);
		if (count === null) showToast(WATCH_TOASTS.error);
		else if (count > 0) showToast(importedToast(count));
		else if (!isQuietWhenEmpty) showToast(WATCH_TOASTS.none);
	};

	const connect = (): void => {
		if (!IS_PREVIEW && !isHealthAvailable()) {
			showToast(WATCH_TOASTS.unavailable);
			return;
		}
		setIsBusy(true);
		void (async () => {
			// A Apple não conta se o atleta negou: seguimos e, se não vier
			// corrida, a tela mostra onde conferir a permissão. O Android conta
			// (e sem o Health Connect instalado, abre a Play Store).
			const access = IS_PREVIEW
				? "granted"
				: await askHealthAccess().catch(() => "denied" as const);
			if (access !== "granted") {
				showToast(WATCH_ANDROID_TOASTS[access]);
				return;
			}
			useWatchStore.getState().connect(Date.now());
			showToast(WATCH_TOASTS.connected);
			await search(true);
		})().finally(() => {
			setIsBusy(false);
		});
	};

	return {
		isConnected: connectedAt !== null,
		isBusy,
		since: connectedAt ? dayLabel(connectedAt) : "",
		lastSync: lastSyncAt ? agoLabel(lastSyncAt, Date.now()) : null,
		importedCount,
		toast,
		connect,
		syncNow: () => {
			void search(false);
		},
		disconnect: () => {
			useWatchStore.getState().disconnect();
		},
		goBack: () => {
			router.back();
		},
	};
};
