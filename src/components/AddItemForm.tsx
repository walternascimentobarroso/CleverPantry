import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = { onAdd: (name: string, quantity: number) => void };

export function AddItemForm({ onAdd }: Props) {
	const [name, setName] = useState("");
	const [quantity, setQuantity] = useState(1);

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		onAdd(name, quantity);
		setName("");
		setQuantity(1);
	}

	return (
		<form onSubmit={handleSubmit} className="flex gap-2">
			<Input
				value={name}
				onChange={(event) => setName(event.target.value)}
				placeholder="Novo item"
				aria-label="Nome do item"
			/>
			<Input
				type="number"
				min={1}
				value={quantity}
				onChange={(event) => setQuantity(Number(event.target.value))}
				className="w-20"
				aria-label="Quantidade"
			/>
			<Button type="submit">Adicionar</Button>
		</form>
	);
}
