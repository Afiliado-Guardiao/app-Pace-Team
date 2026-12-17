// Nome de quem gravou a corrida no Health Connect (Android), para o
// histórico mostrar "Samsung Health" em vez de "com.sec.android.app.shealth"
const APPS: Record<string, string> = {
	"com.sec.android.app.shealth": "Samsung Health",
	"com.garmin.android.apps.connectmobile": "Garmin Connect",
	"com.google.android.apps.fitness": "Google Fit",
	"com.fitbit.FitbitMobile": "Fitbit",
	"com.xiaomi.wearable": "Mi Fitness",
	"com.huami.watch.hmwatchmanager": "Zepp",
	"com.huawei.health": "Huawei Health",
	"fi.polar.polarflow": "Polar Flow",
	"com.strava": "Strava",
	"com.nike.plusgps": "Nike Run Club",
	"com.google.android.apps.healthdata": "Health Connect",
};

const NAME_MAX = 60;

interface IHealthDevice {
	manufacturer?: string;
	model?: string;
}

export const healthAppName = (
	origin: string | undefined,
	device: IHealthDevice | undefined,
): string | null => {
	const app = origin ? APPS[origin] : undefined;
	if (app) return app;
	const gadget = [device?.manufacturer, device?.model].filter(Boolean).join(" ").trim();
	const name = gadget || origin || "";
	return name ? name.slice(0, NAME_MAX) : null;
};
