import { CheckIcon, ShoppingBasketIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShoppingList } from "@/hooks/useShoppingList";
import { useI18n } from "@/i18n/I18nProvider";
import { AddItemForm } from "./AddItemForm";
import { ShoppingListItem } from "./ShoppingListItem";
import { StatCard } from "./StatCard";

export function ShoppingList() {
	const { t } = useI18n();
	const { items, add, toggle, remove, clearBought } = useShoppingList();
	const boughtCount = items.filter((item) => item.bought).length;

	return (
		<div className="space-y-4">
			<div className="grid grid-cols-2 gap-3">
				<StatCard
					icon={ShoppingBasketIcon}
					value={items.length}
					label={t("itemsInList")}
				/>
				<StatCard icon={CheckIcon} value={boughtCount} label={t("bought")} />
			</div>
			{items.length === 0 ? (
				<p className="text-muted-foreground py-6 text-center text-sm">
					{t("emptyList")}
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
					{t("clearBought")}
				</Button>
			</div>
		</div>
	);
}
