import { AlertDialog } from "@base-ui/react/alert-dialog";
import { useState } from "react";
import {
	type PurchaseDraft,
	PurchaseFields,
	toDetails,
	toDraft,
} from "@/components/PurchaseFields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Item, PurchaseDetails } from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
	item: Item;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSave: (changes: Pick<Item, "name" | "quantity"> & PurchaseDetails) => void;
};

function DetailsForm({
	item,
	onSave,
	onClose,
}: Pick<Props, "item" | "onSave"> & { onClose: () => void }) {
	const { t } = useI18n();
	const [name, setName] = useState(item.name);
	const [quantity, setQuantity] = useState(item.quantity);
	const [draft, setDraft] = useState<PurchaseDraft>(toDraft(item));

	return (
		<>
			<AlertDialog.Title className="font-semibold text-lg">
				{t("editTitle")}
			</AlertDialog.Title>
			<Input
				value={name}
				onChange={(event) => setName(event.target.value)}
				aria-label={t("itemName")}
			/>
			<Input
				type="number"
				min={1}
				value={quantity}
				onChange={(event) => setQuantity(Number(event.target.value))}
				aria-label={t("quantity")}
			/>
			<PurchaseFields value={draft} onChange={setDraft} />
			<div className="flex justify-end gap-2">
				<AlertDialog.Close render={<Button variant="outline" />}>
					{t("cancel")}
				</AlertDialog.Close>
				<Button
					onClick={() => {
						if (!name.trim() || quantity < 1) return;
						onSave({ name, quantity, ...toDetails(draft) });
						onClose();
					}}
				>
					{t("saveDetails")}
				</Button>
			</div>
		</>
	);
}

export function PurchaseDetailsDialog({
	item,
	open,
	onOpenChange,
	onSave,
}: Props) {
	return (
		<AlertDialog.Root open={open} onOpenChange={onOpenChange}>
			<AlertDialog.Portal>
				<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
				<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 space-y-4 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
					<DetailsForm
						item={item}
						onSave={onSave}
						onClose={() => onOpenChange(false)}
					/>
				</AlertDialog.Popup>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);
}
