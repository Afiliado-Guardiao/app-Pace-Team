import { formatMl } from "@/lib/hydration/day";
import { IHydroNotice } from "@/lib/hydration/notice";
import { formatDistance, formatDuration, formatKm, formatPace } from "@/lib/pace";
import { decimalMark } from "@/i18n";

import { HYDRO_NOTICE_COPY as C } from "./constants";

export interface INoticeRow {
	icon: string;
	label: string;
	value: string;
}

const liters = (lph: number): string => C.perHour(lph.toFixed(1).replace(".", decimalMark()));

const whenOf = (startedAt: string): string => {
	const d = new Date(startedAt);
	if (!Number.isFinite(d.getTime())) return "";
	const hour = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
	return C.at(hour);
};

// Cada dado que entrou na conta, na ordem em que ela é feita
export const noticeRows = (n: IHydroNotice): INoticeRow[] => {
	const rows: (INoticeRow | null)[] = [
		{
			icon: "footprints",
			label: C.ran(whenOf(n.startedAt)),
			value: C.distanceIn(formatDistance(n.km), formatDuration(n.seconds)),
		},
		n.km > 0 ? { icon: "gauge", label: C.pace, value: `${formatPace(n.seconds / n.km)}/km` } : null,
		n.tempC === null
			? null
			: {
					icon: "thermometer",
					label: C.temperature,
					value: `${String(Math.round(n.tempC))} °C`,
				},
		n.weightKg === null
			? null
			: { icon: "user", label: C.weight, value: `${formatKm(n.weightKg, 1)} kg` },
		{
			icon: "droplets",
			label: n.isPersonal ? C.sweatPersonal : C.sweatEstimated,
			value: liters(n.rateLph),
		},
		{ icon: "droplet", label: C.lost, value: formatMl(n.lossMl) },
	];
	return rows.filter((r): r is INoticeRow => r !== null);
};
