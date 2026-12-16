import { CheckIcon, ShoppingBasketIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShoppingList } from "@/hooks/useShoppingList";
import { AddItemForm } from "./AddItemForm";
import { ShoppingListItem } from "./ShoppingListItem";
import { StatCard } from "./StatCard";

export function ShoppingList() {
	const { items, add, toggle, remove, clearBought } = useShoppingList();
	const boughtCount = items.filter((item) => item.bought).length;

	return (
		<div className="space-y-4">
			<div className="grid grid-cols-2 gap-3">
				<StatCard
					icon={ShoppingBasketIcon}
					value={items.length}
					label="itens na lista"
				/>
				<StatCard icon={CheckIcon} value={boughtCount} label="comprados" />
			</div>
			{items.length === 0 ? (
				<p className="text-muted-foreground py-6 text-center text-sm">
					A lista está vazia.
				</p>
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
			<AddItemForm onAdd={add} />
			<div className="flex justify-end">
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
