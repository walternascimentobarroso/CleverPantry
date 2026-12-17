import { AlertDialog } from "@base-ui/react/alert-dialog";
import { PlusIcon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type Location, STORE_LOCATIONS } from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
	defaultLocation: Location;
	onAdd: (
		name: string,
		quantity: number,
		location: Location,
		expiresAt?: string,
	) => void;
};

export function AddPantryItemDialog({ defaultLocation, onAdd }: Props) {
	const { t } = useI18n();
	const [open, setOpen] = useState(false);
	const [name, setName] = useState("");
	const [quantity, setQuantity] = useState(1);
	const [location, setLocation] = useState(defaultLocation);
	const [expiresAt, setExpiresAt] = useState("");

	function handleOpenChange(next: boolean) {
		if (next) {
			setName("");
			setQuantity(1);
			setLocation(defaultLocation);
			setExpiresAt("");
		}
		setOpen(next);
	}

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		if (!name.trim() || quantity < 1) return;
		onAdd(name, quantity, location, expiresAt || undefined);
		setOpen(false);
	}

	return (
		<AlertDialog.Root open={open} onOpenChange={handleOpenChange}>
			<AlertDialog.Trigger
				render={
					<Button className="h-12 w-full cursor-pointer rounded-xl text-base font-semibold" />
				}
			>
				<PlusIcon /> {t("add")}
			</AlertDialog.Trigger>
			<AlertDialog.Portal>
				<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
				<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
					<form onSubmit={handleSubmit} className="space-y-4">
						<AlertDialog.Title className="font-semibold text-lg">
							{t("addToPantry")}
						</AlertDialog.Title>
						<Input
							value={name}
							onChange={(event) => setName(event.target.value)}
							placeholder={t("newItem")}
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
							onChange={(event) => setLocation(event.target.value as Location)}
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
							<Button type="submit">{t("add")}</Button>
						</div>
					</form>
				</AlertDialog.Popup>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);
}
