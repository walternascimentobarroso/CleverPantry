"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type Messages, useLocale } from "@/i18n/locale";
import { cn } from "@/lib/utils";
import { type Theme, useTheme } from "@/theme/theme";

const icons = { light: Sun, dark: Moon, system: Monitor };

const themes = Object.keys(icons) as Theme[];

const messages: Messages<{ label: string } & Record<Theme, string>> = {
	en: { label: "Theme", light: "Light", dark: "Dark", system: "System" },
	pt: { label: "Tema", light: "Claro", dark: "Escuro", system: "Sistema" },
};

export function ThemeMenu() {
	const { locale } = useLocale();
	const { theme, setTheme } = useTheme();
	const text = messages[locale];
	const CurrentIcon = icons[theme];

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={text.label}
				className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
			>
				<CurrentIcon aria-hidden="true" />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuRadioGroup
					value={theme}
					onValueChange={(value) => setTheme(value as Theme)}
				>
					{themes.map((option) => {
						const Icon = icons[option];
						return (
							<DropdownMenuRadioItem key={option} value={option} closeOnClick>
								<Icon aria-hidden="true" />
								{text[option]}
							</DropdownMenuRadioItem>
						);
					})}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
