import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Button } from "@/components/ui/button";
import { formatPrice, type Item } from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
	item: Item;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onBuyAgain: () => void;
	onReturn: () => void;
	onRemove: () => void;
};

export function formatDay(day: string, locale: string): string {
	return new Date(`${day}T00:00`).toLocaleDateString(locale);
}

export function ConsumedItemDialog({
	item,
	open,
	onOpenChange,
	onBuyAgain,
	onReturn,
	onRemove,
}: Props) {
	const { t, locale } = useI18n();
	const details = [
		[t("quantity"), `${item.quantity}×`],
		[t("location"), t(item.location)],
		item.brand && [t("brand"), item.brand],
		item.store && [t("purchaseStore"), item.store],
		item.price !== undefined && [t("price"), formatPrice(item.price, locale)],
		item.expiresAt && [t("expiryDate"), formatDay(item.expiresAt, locale)],
		item.consumedAt && [t("consumedAt"), formatDay(item.consumedAt, locale)],
	].filter((row): row is string[] => Array.isArray(row));

	return (
		<AlertDialog.Root open={open} onOpenChange={onOpenChange}>
			<AlertDialog.Portal>
				<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
				<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 space-y-4 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
					<AlertDialog.Title className="font-semibold text-lg">
						{item.name}
					</AlertDialog.Title>
					<dl className="space-y-1 text-sm">
						{details.map(([label, value]) => (
							<div key={label} className="flex justify-between gap-4">
								<dt className="text-muted-foreground">{label}</dt>
								<dd>{value}</dd>
							</div>
						))}
					</dl>
					<div className="grid gap-2">
						<Button
							onClick={() => {
								onBuyAgain();
								onOpenChange(false);
							}}
						>
							{t("buyAgain")}
						</Button>
						<Button
							variant="outline"
							onClick={() => {
								onReturn();
								onOpenChange(false);
							}}
						>
							{t("returnToPantry")}
						</Button>
					</div>
					<div className="flex justify-end gap-2">
						<Button
							variant="destructive"
							className="mr-auto"
							onClick={onRemove}
						>
							{t("confirmRemove")}
						</Button>
						<AlertDialog.Close render={<Button variant="outline" />}>
							{t("cancel")}
						</AlertDialog.Close>
					</div>
				</AlertDialog.Popup>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);
}
