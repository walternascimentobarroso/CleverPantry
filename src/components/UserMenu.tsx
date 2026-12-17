import { Menu } from "@base-ui/react/menu";
import { LogOutIcon, SettingsIcon, UserIcon } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

const USER = {
	name: "Walter Nascimento",
	email: "walter@example.com",
	avatarUrl: "/avatar.jpg",
};

const ITEM_CLASS =
	"flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none data-highlighted:bg-muted";

export function UserMenu({ onSettings }: { onSettings: () => void }) {
	const { t } = useI18n();
	const [avatarFailed, setAvatarFailed] = useState(false);

	return (
		<Menu.Root>
			<Menu.Trigger
				aria-label={t("userMenu")}
				className="flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-muted outline-none ring-1 ring-foreground/10 focus-visible:ring-3 focus-visible:ring-ring/50"
			>
				{avatarFailed ? (
					<UserIcon className="size-4" />
				) : (
					<img
						src={USER.avatarUrl}
						alt=""
						className="size-full object-cover"
						onError={() => setAvatarFailed(true)}
					/>
				)}
			</Menu.Trigger>
			<Menu.Portal>
				<Menu.Positioner align="end" sideOffset={6}>
					<Menu.Popup className="min-w-52 rounded-lg bg-popover p-1 text-popover-foreground ring-1 ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95">
						<div className="px-2 py-1.5">
							<p className="text-sm font-medium">{USER.name}</p>
							<p className="text-xs text-muted-foreground">{USER.email}</p>
						</div>
						<Menu.Separator className="my-1 h-px bg-border" />
						<Menu.Item className={ITEM_CLASS} onClick={onSettings}>
							<SettingsIcon className="size-4" />
							{t("settings")}
						</Menu.Item>
						<Menu.Item className={`${ITEM_CLASS} text-destructive`}>
							<LogOutIcon className="size-4" />
							{t("logout")}
						</Menu.Item>
					</Menu.Popup>
				</Menu.Positioner>
			</Menu.Portal>
		</Menu.Root>
	);
}
