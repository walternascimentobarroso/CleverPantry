import { AlertDialog } from "@base-ui/react/alert-dialog";
import {
	CheckIcon,
	EyeIcon,
	RefrigeratorIcon,
	ShoppingCartIcon,
	Trash2Icon,
} from "lucide-react";
import { useState } from "react";
import { ConsumedItemDialog, formatDay } from "@/components/ConsumedItemDialog";
import { EditItemDialog } from "@/components/EditItemDialog";
import { EditShoppingItemDialog } from "@/components/EditShoppingItemDialog";
import { PurchaseDetailsDialog } from "@/components/PurchaseDetailsDialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Tooltip } from "@/components/ui/tooltip";
import {
	daysLeft,
	type ExpiryStatus,
	expiryStatus,
	formatPrice,
	type Item,
	type ItemChanges,
	isConsumed,
	itemTotal,
	type Location,
	type PurchaseDetails,
	STORE_LOCATIONS,
} from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

const STATUS_STYLES: Record<ExpiryStatus, { border: string; label: string }> = {
	today: {
		border: "border-l-destructive",
		label: "rounded-full bg-destructive/15 px-2 text-destructive",
	},
	expired: {
		border: "border-l-red-600",
		label: "rounded-full bg-red-600 px-2 text-white",
	},
	soon: {
		border: "border-l-amber-500",
		label: "rounded-full bg-amber-500/15 px-2 text-amber-500",
	},
	ok: {
		border: "border-l-green-500",
		label: "rounded-full bg-green-500/15 px-2 text-green-500",
	},
};

type Props = {
	item: Item;
	onBuy: (id: string) => void;
	onUnbuy: (id: string) => void;
	onRestock: (id: string) => void;
	onUpdate: (id: string, changes: ItemChanges) => void;
	onStore: (
		id: string,
		location: Location,
		expiresAt?: string,
		details?: PurchaseDetails,
	) => void;
	onRemove: (id: string) => void;
	onConsume: (id: string) => void;
	onUnconsume: (id: string) => void;
};

export function ShoppingListItem({
	item,
	onBuy,
	onUnbuy,
	onRestock,
	onUpdate,
	onStore,
	onRemove,
	onConsume,
	onUnconsume,
}: Props) {
	const { t, locale } = useI18n();
	const [confirmingRemoval, setConfirmingRemoval] = useState(false);
	const [justAdded, setJustAdded] = useState(false);
	const [viewing, setViewing] = useState(false);
	const [storing, setStoring] = useState(false);
	const [location, setLocation] = useState<Location>("fridge");
	const [expiresAt, setExpiresAt] = useState("");
	const [detailing, setDetailing] = useState(false);
	const isShopping = item.location === "shopping";
	const isBought = item.location === "bought";
	const isPending = isShopping || isBought;
	const consumed = isConsumed(item);
	const total = itemTotal(item);
	const days = item.expiresAt ? daysLeft(item.expiresAt) : undefined;
	const status = days === undefined ? undefined : expiryStatus(days);
	const styles = STATUS_STYLES[status ?? "ok"];
	const openDialog = () => {
		if (isShopping) return onBuy(item.id);
		return isBought ? setDetailing(true) : setViewing(true);
	};
	const expiryText =
		status === "today"
			? t("useToday")
			: status === "expired"
				? t("expired")
				: t("daysLeft", { count: String(days ?? 0) });

	return (
		<>
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: o teclado usa o Checkbox; o clique na linha é só conveniência para o rato */}
			<li
				onClick={openDialog}
				className={`flex cursor-pointer items-center gap-3 rounded-2xl border-l-4 bg-card p-4 ring-1 ring-foreground/10 ${isPending ? "border-l-primary" : styles.border} ${isBought ? "opacity-60" : ""}`}
			>
				<span className="min-w-8 rounded-full bg-muted px-2 py-0.5 text-center text-muted-foreground text-sm">
					{item.quantity}×
				</span>
				<div className="min-w-0 flex-1">
					<p
						className={`truncate font-semibold ${isBought ? "line-through" : ""}`}
					>
						{item.name}
					</p>
					{isPending && total !== undefined && (
						<p className="text-muted-foreground text-sm">
							{formatPrice(total, locale)}
						</p>
					)}
					{!isPending && (
						<div className="flex items-center gap-2 text-sm">
							<span className="text-muted-foreground">{t(item.location)}</span>
							{item.usedPercent && (
								<span className="text-muted-foreground">
									{t("usedPercent", { percent: String(item.usedPercent) })}
								</span>
							)}
							{consumed && item.consumedAt ? (
								<span className="text-muted-foreground">
									{t("consumedOn", {
										date: formatDay(item.consumedAt, locale),
									})}
								</span>
							) : (
								status && <span className={styles.label}>{expiryText}</span>
							)}
						</div>
					)}
				</div>
				{!isBought && (
					<Tooltip label={t("tipView")}>
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={(event) => {
								event.stopPropagation();
								setViewing(true);
							}}
							aria-label={t("viewLabel", { name: item.name })}
						>
							<EyeIcon className="text-muted-foreground" />
						</Button>
					</Tooltip>
				)}
				{!isPending && (
					<Tooltip label={t("tipRestock")}>
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={(event) => {
								event.stopPropagation();
								onRestock(item.id);
								setJustAdded(true);
								setTimeout(() => setJustAdded(false), 600);
							}}
							aria-label={t("restockLabel", { name: item.name })}
							className="active:scale-90"
						>
							{justAdded ? (
								<CheckIcon className="animate-in zoom-in-50 text-green-500" />
							) : (
								<ShoppingCartIcon className="text-primary" />
							)}
						</Button>
					</Tooltip>
				)}
				{isBought && (
					<Tooltip label={t("tipStore")}>
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={(event) => {
								event.stopPropagation();
								setStoring(true);
							}}
							aria-label={t("storeLabel", { name: item.name })}
						>
							<RefrigeratorIcon className="text-primary" />
						</Button>
					</Tooltip>
				)}
				{isPending && (
					<Tooltip label={t("confirmRemove")}>
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={(event) => {
								event.stopPropagation();
								setConfirmingRemoval(true);
							}}
							aria-label={t("remove", { name: item.name })}
						>
							<Trash2Icon className="text-destructive" />
						</Button>
					</Tooltip>
				)}
				{isPending && (
					<Tooltip label={t(isBought ? "tipUnbuy" : "tipBuy")}>
						<Checkbox
							className="size-8 rounded-full"
							checked={isBought}
							onClick={(event) => event.stopPropagation()}
							onCheckedChange={isBought ? () => onUnbuy(item.id) : openDialog}
							aria-label={t("boughtLabel", { name: item.name })}
						/>
					</Tooltip>
				)}
			</li>
			{!isPending && consumed && (
				<ConsumedItemDialog
					item={item}
					open={viewing}
					onOpenChange={setViewing}
					onBuyAgain={() => onRestock(item.id)}
					onReturn={() => onUnconsume(item.id)}
					onRemove={() => setConfirmingRemoval(true)}
				/>
			)}
			{isShopping && (
				<EditShoppingItemDialog
					item={item}
					open={viewing}
					onOpenChange={setViewing}
					onSave={(changes) =>
						onUpdate(item.id, {
							...changes,
							location: item.location,
							expiresAt: item.expiresAt,
							usedPercent: item.usedPercent,
							brand: item.brand,
							store: item.store,
							price: item.price,
						})
					}
				/>
			)}
			{!isPending && !consumed && (
				<EditItemDialog
					item={item}
					open={viewing}
					onOpenChange={setViewing}
					onSave={(changes) => onUpdate(item.id, changes)}
					onRemove={() => setConfirmingRemoval(true)}
					onConsume={() => onConsume(item.id)}
				/>
			)}
			{isBought && (
				<PurchaseDetailsDialog
					item={item}
					open={detailing}
					onOpenChange={setDetailing}
					onSave={(changes) =>
						onUpdate(item.id, {
							...changes,
							location: item.location,
							expiresAt: item.expiresAt,
							usedPercent: item.usedPercent,
						})
					}
				/>
			)}
			{isBought && (
				<AlertDialog.Root open={storing} onOpenChange={setStoring}>
					<AlertDialog.Portal>
						<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
						<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 space-y-4 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
							<AlertDialog.Title className="font-semibold text-lg">
								{t("storeTitle", { name: item.name })}
							</AlertDialog.Title>
							<select
								value={location}
								onChange={(event) =>
									setLocation(event.target.value as Location)
								}
								className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
							>
								{STORE_LOCATIONS.map((option) => (
									<option key={option} value={option}>
										{t(option)}
									</option>
								))}
							</select>
							<div className="space-y-1 text-sm">
								<span className="text-muted-foreground">{t("expiryDate")}</span>
								<Input
									type="date"
									aria-label={t("expiryDate")}
									value={expiresAt}
									onChange={(event) => setExpiresAt(event.target.value)}
								/>
							</div>
							<div className="flex justify-end gap-2">
								<AlertDialog.Close render={<Button variant="outline" />}>
									{t("cancel")}
								</AlertDialog.Close>
								<Button
									onClick={() => {
										onStore(item.id, location, expiresAt || undefined);
										setStoring(false);
									}}
								>
									{t("confirmStore")}
								</Button>
							</div>
						</AlertDialog.Popup>
					</AlertDialog.Portal>
				</AlertDialog.Root>
			)}
			<AlertDialog.Root
				open={confirmingRemoval}
				onOpenChange={setConfirmingRemoval}
			>
				<AlertDialog.Portal>
					<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
					<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 space-y-4 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
						<AlertDialog.Title className="font-semibold text-lg">
							{t("removeTitle")}
						</AlertDialog.Title>
						<AlertDialog.Description className="text-muted-foreground text-sm">
							{t("removeDescription", { name: item.name })}
						</AlertDialog.Description>
						<div className="flex justify-end gap-2">
							<AlertDialog.Close render={<Button variant="outline" />}>
								{t("cancel")}
							</AlertDialog.Close>
							<Button variant="destructive" onClick={() => onRemove(item.id)}>
								{t("confirmRemove")}
							</Button>
						</div>
					</AlertDialog.Popup>
				</AlertDialog.Portal>
			</AlertDialog.Root>
		</>
	);
}
