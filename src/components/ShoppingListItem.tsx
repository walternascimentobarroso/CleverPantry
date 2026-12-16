import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { Item } from "@/hooks/shoppingList";

type Props = {
	item: Item;
	onToggle: (id: string) => void;
	onRemove: (id: string) => void;
};

export function ShoppingListItem({ item, onToggle, onRemove }: Props) {
	return (
		<li className="flex items-center gap-3">
			<Checkbox
				checked={item.bought}
				onCheckedChange={() => onToggle(item.id)}
				aria-label={`Comprado: ${item.name}`}
			/>
			<span className={item.bought ? "line-through opacity-50" : undefined}>
				{item.quantity}× {item.name}
			</span>
			<Button
				variant="ghost"
				size="sm"
				className="ml-auto"
				onClick={() => onRemove(item.id)}
				aria-label={`Remover ${item.name}`}
			>
				✕
			</Button>
		</li>
	);
}
