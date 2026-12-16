import { ClockIcon, ShoppingBasketIcon } from "lucide-react";
import { useState } from "react";
import { isUseFirst, LOCATIONS, type Location } from "@/hooks/shoppingList";
import { useShoppingList } from "@/hooks/useShoppingList";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { AddItemForm } from "./AddItemForm";
import { ShoppingListItem } from "./ShoppingListItem";
import { StatCard } from "./StatCard";

export function ShoppingList() {
	const { t } = useI18n();
	const { items, add, store, remove } = useShoppingList();
	const [activeLocation, setActiveLocation] = useState<Location>("shopping");
	const visibleItems = items.filter((item) => item.location === activeLocation);
	const itemsOnHand = items.filter((item) => item.location !== "shopping");

	return (
		<div className="space-y-4">
			<div className="grid grid-cols-2 gap-3">
				<StatCard
					icon={ShoppingBasketIcon}
					value={itemsOnHand.length}
					label={t("itemsOnHand")}
				/>
				<StatCard
					icon={ClockIcon}
					value={items.filter((item) => isUseFirst(item)).length}
					label={t("useFirst")}
				/>
			</div>
			<div role="tablist" className="grid grid-cols-4 gap-2">
				{LOCATIONS.map((location) => (
					<button
						key={location}
						type="button"
						role="tab"
						aria-selected={location === activeLocation}
						onClick={() => setActiveLocation(location)}
						className={cn(
							"whitespace-nowrap rounded-full px-2 py-1.5 text-center text-sm font-medium",
							location === activeLocation
								? "bg-primary/15 text-primary"
								: "bg-card",
						)}
					>
						{t(location)}
					</button>
				))}
			</div>
			{visibleItems.length === 0 ? (
				<p className="text-muted-foreground py-6 text-center text-sm">
					{t("emptyList")}
				</p>
			) : (
				<ul className="space-y-2">
					{visibleItems.map((item) => (
						<ShoppingListItem
							key={item.id}
							item={item}
							onStore={store}
							onRemove={remove}
						/>
					))}
				</ul>
			)}
			{activeLocation === "shopping" && <AddItemForm onAdd={add} />}
		</div>
	);
}
