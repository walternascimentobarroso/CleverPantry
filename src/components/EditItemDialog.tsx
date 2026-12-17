import { AlertDialog } from "@base-ui/react/alert-dialog";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	type Item,
	type ItemChanges,
	STORE_LOCATIONS,
} from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
	item: Item;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSave: (changes: ItemChanges) => void;
	onRemove: () => void;
	onConsume: () => void;
};

function EditForm({
	item,
	onSave,
	onRemove,
	onConsume,
	onClose,
}: Omit<Props, "open" | "onOpenChange"> & { onClose: () => void }) {
	const { t } = useI18n();
	const [name, setName] = useState(item.name);
	const [quantity, setQuantity] = useState(item.quantity);
	const [location, setLocation] = useState(item.location);
	const [expiresAt, setExpiresAt] = useState(item.expiresAt ?? "");

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		if (!name.trim() || quantity < 1) return;
		onSave({ name, quantity, location, expiresAt: expiresAt || undefined });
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
			<select
				value={location}
				onChange={(event) =>
					setLocation(event.target.value as Item["location"])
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
			<Button
				type="button"
				variant="outline"
				className="w-full"
				onClick={() => {
					onConsume();
					onClose();
				}}
			>
				{t("markConsumed")}
			</Button>
			<div className="flex justify-end gap-2">
				<Button
					type="button"
					variant="destructive"
					className="mr-auto"
					onClick={onRemove}
				>
					{t("confirmRemove")}
				</Button>
				<AlertDialog.Close render={<Button variant="outline" />}>
					{t("cancel")}
				</AlertDialog.Close>
				<Button type="submit">{t("confirmStore")}</Button>
			</div>
		</form>
	);
}

export function EditItemDialog({
	item,
	open,
	onOpenChange,
	onSave,
	onRemove,
	onConsume,
}: Props) {
	return (
		<AlertDialog.Root open={open} onOpenChange={onOpenChange}>
			<AlertDialog.Portal>
				<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
				<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
					<EditForm
						item={item}
						onSave={onSave}
						onRemove={onRemove}
						onConsume={onConsume}
						onClose={() => onOpenChange(false)}
					/>
				</AlertDialog.Popup>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);
}
