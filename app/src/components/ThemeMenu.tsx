import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { type Theme, THEMES } from "@/theme/theme";
import { useTheme } from "@/theme/ThemeProvider";

const ICONS = { light: SunIcon, dark: MoonIcon, system: MonitorIcon };

export function ThemeMenu() {
	const { t } = useI18n();
	const { theme, setTheme } = useTheme();
	const CurrentIcon = ICONS[theme];

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={t("theme", { name: t(theme) })}
				className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
			>
				<CurrentIcon aria-hidden="true" />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuRadioGroup
					value={theme}
					onValueChange={(value) => setTheme(value as Theme)}
				>
					{THEMES.map((option) => {
						const Icon = ICONS[option];
						return (
							<DropdownMenuRadioItem
								key={option}
								value={option}
								closeOnClick
								className="capitalize"
							>
								<Icon aria-hidden="true" />
								{t(option)}
							</DropdownMenuRadioItem>
						);
					})}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
