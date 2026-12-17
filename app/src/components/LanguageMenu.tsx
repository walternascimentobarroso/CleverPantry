import { ChevronDownIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/I18nProvider";
import { type Locale, LOCALES } from "@/i18n/locale";
import { cn } from "@/lib/utils";

const LANGUAGES: Record<Locale, { flag: string; label: string }> = {
	en: { flag: "🇬🇧", label: "English" },
	pt: { flag: "🇧🇷", label: "Português" },
};

export function LanguageMenu() {
	const { t, locale, setLocale } = useI18n();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={t("language")}
				className={cn(buttonVariants({ variant: "ghost" }), "gap-1.5")}
			>
				<span aria-hidden="true">{LANGUAGES[locale].flag}</span>
				<ChevronDownIcon className="size-3.5 opacity-60" aria-hidden="true" />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuRadioGroup
					value={locale}
					onValueChange={(value) => setLocale(value as Locale)}
				>
					{LOCALES.map((option) => (
						<DropdownMenuRadioItem key={option} value={option} closeOnClick>
							<span aria-hidden="true">{LANGUAGES[option].flag}</span>
							{LANGUAGES[option].label}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
