import {
	ArrowLeftIcon,
	GlobeIcon,
	InfoIcon,
	MonitorIcon,
	MoonIcon,
	SunIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useI18n } from "@/i18n/I18nProvider";
import { LOCALES } from "@/i18n/locale";
import { useTheme } from "@/theme/ThemeProvider";
import { version } from "../../package.json";

const THEME_ICONS = {
	light: SunIcon,
	dark: MoonIcon,
	system: MonitorIcon,
};

type SectionProps = { title: string; children: ReactNode };

function Section({ title, children }: SectionProps) {
	return (
		<section className="space-y-2">
			<h2 className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
				{title}
			</h2>
			<Card>
				<CardContent className="divide-y">{children}</CardContent>
			</Card>
		</section>
	);
}

type RowProps = {
	icon: ReactNode;
	label: string;
	description?: string;
	action?: ReactNode;
};

function Row({ icon, label, description, action }: RowProps) {
	return (
		<div className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
			<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
				{icon}
			</span>
			<div className="min-w-0 flex-1">
				<p className="text-sm font-medium">{label}</p>
				{description && (
					<p className="text-xs text-muted-foreground">{description}</p>
				)}
			</div>
			{action}
		</div>
	);
}

export function SettingsPage({ onBack }: { onBack: () => void }) {
	const { t, locale, setLocale } = useI18n();
	const { theme, cycleTheme } = useTheme();
	const ThemeIcon = THEME_ICONS[theme];

	return (
		<div className="space-y-6">
			<div className="flex items-center gap-2">
				<Button
					size="icon"
					variant="ghost"
					aria-label={t("back")}
					onClick={onBack}
				>
					<ArrowLeftIcon />
				</Button>
				<h1 className="text-4xl font-bold tracking-tight">{t("settings")}</h1>
			</div>
			<Section title={t("preferences")}>
				<Row
					icon={<GlobeIcon className="size-4" />}
					label={t("language")}
					action={
						<div className="flex gap-1">
							{LOCALES.map((option) => (
								<Button
									key={option}
									size="sm"
									variant={option === locale ? "default" : "ghost"}
									onClick={() => setLocale(option)}
								>
									{option.toUpperCase()}
								</Button>
							))}
						</div>
					}
				/>
				<Row
					icon={<ThemeIcon className="size-4" />}
					label={t("appearance")}
					description={t(theme)}
					action={
						<Button size="sm" variant="outline" onClick={cycleTheme}>
							{t("change")}
						</Button>
					}
				/>
			</Section>
			<Section title={t("about")}>
				<Row
					icon={<InfoIcon className="size-4" />}
					label={t("version")}
					description={version}
				/>
			</Section>
		</div>
	);
}
