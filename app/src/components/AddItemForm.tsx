import { PlusIcon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n/I18nProvider";

type Props = { onAdd: (name: string, quantity: number) => void };

export function AddItemForm({ onAdd }: Props) {
	const { t } = useI18n();
	const [name, setName] = useState("");
	const [quantity, setQuantity] = useState(1);

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		onAdd(name, quantity);
		setName("");
		setQuantity(1);
	}

	return (
		<form onSubmit={handleSubmit} className="grid grid-cols-[1fr_auto] gap-2">
			<Input
				value={name}
				onChange={(event) => setName(event.target.value)}
				placeholder={t("newItem")}
				className="h-11 rounded-xl"
				aria-label={t("itemName")}
			/>
			<Input
				type="number"
				min={1}
				value={quantity}
				onChange={(event) => setQuantity(Number(event.target.value))}
				className="h-11 w-20 rounded-xl"
				aria-label={t("quantity")}
			/>
			<Button
				type="submit"
				className="col-span-2 h-12 rounded-xl text-base font-semibold"
			>
				<PlusIcon /> {t("add")}
			</Button>
		</form>
	);
}
