import { Button } from "@/components/ui/button";
import { useShoppingList } from "@/hooks/useShoppingList";
import { AddItemForm } from "./AddItemForm";
import { ShoppingListItem } from "./ShoppingListItem";

export function ShoppingList() {
	const { items, add, toggle, remove, clearBought } = useShoppingList();
	const boughtCount = items.filter((item) => item.bought).length;

	return (
		<div className="space-y-4">
			<AddItemForm onAdd={add} />
			{items.length === 0 ? (
				<p className="text-muted-foreground text-sm">A lista está vazia.</p>
			) : (
				<ul className="space-y-2">
					{items.map((item) => (
						<ShoppingListItem
							key={item.id}
							item={item}
							onToggle={toggle}
							onRemove={remove}
						/>
					))}
				</ul>
			)}
			<div className="flex items-center justify-between text-sm">
				<span>
					{boughtCount}/{items.length} comprados
				</span>
				<Button
					variant="outline"
					size="sm"
					disabled={boughtCount === 0}
					onClick={clearBought}
				>
					Limpar comprados
				</Button>
			</div>
		</div>
	);
}
