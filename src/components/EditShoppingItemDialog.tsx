import { AlertDialog } from "@base-ui/react/alert-dialog";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Item } from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
	item: Item;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSave: (changes: Pick<Item, "name" | "quantity">) => void;
};

function EditForm({
	item,
	onSave,
	onClose,
}: Pick<Props, "item" | "onSave"> & { onClose: () => void }) {
	const { t } = useI18n();
	const [name, setName] = useState(item.name);
	const [quantity, setQuantity] = useState(item.quantity);

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		if (!name.trim() || quantity < 1) return;
		onSave({ name, quantity });
		onClose();
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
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
			<div className="flex justify-end gap-2">
				<AlertDialog.Close render={<Button variant="outline" />}>
					{t("cancel")}
				</AlertDialog.Close>
				<Button type="submit">{t("saveDetails")}</Button>
			</div>
		</form>
	);
}

export function EditShoppingItemDialog({
	item,
	open,
	onOpenChange,
	onSave,
}: Props) {
	return (
		<AlertDialog.Root open={open} onOpenChange={onOpenChange}>
			<AlertDialog.Portal>
				<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
				<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
					<EditForm
						item={item}
						onSave={onSave}
						onClose={() => onOpenChange(false)}
					/>
				</AlertDialog.Popup>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);
}
