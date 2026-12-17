import {
	ClockIcon,
	RefrigeratorIcon,
	ShoppingBasketIcon,
	ShoppingCartIcon,
} from "lucide-react";
import { useState } from "react";
import {
	isUseFirst,
	type Location,
	STORE_LOCATIONS,
} from "@/hooks/shoppingList";
import { useShoppingList } from "@/hooks/useShoppingList";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { AddItemForm } from "./AddItemForm";
import { AddPantryItemDialog } from "./AddPantryItemDialog";
import { ShoppingListItem } from "./ShoppingListItem";
import { StatCard } from "./StatCard";

export function ShoppingList() {
	const { t } = useI18n();
	const { items, add, store, remove } = useShoppingList();
	const [activeLocation, setActiveLocation] = useState<Location>("shopping");
	const visibleItems = items.filter((item) => item.location === activeLocation);
	const isShopping = activeLocation === "shopping";
	const sections = [
		{
			key: "shoppingList",
			icon: ShoppingCartIcon,
			active: isShopping,
			open: "shopping",
		},
		{
			key: "pantries",
			icon: RefrigeratorIcon,
			active: !isShopping,
			open: "fridge",
		},
	] as const;
	const itemsOnHand = items.filter((item) => item.location !== "shopping");

	return (
		<div className="space-y-4 pb-20">
			{isShopping ? (
				<StatCard
					icon={ShoppingCartIcon}
					value={visibleItems.length}
					label={t("itemsToBuy")}
				/>
			) : (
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
			)}
			{isShopping && <AddItemForm onAdd={add} />}
			{!isShopping && (
				<div role="tablist" className="grid grid-cols-3 gap-2">
					{STORE_LOCATIONS.map((location) => (
						<button
							key={location}
							type="button"
							role="tab"
							aria-selected={location === activeLocation}
							onClick={() => setActiveLocation(location)}
							className={cn(
								"cursor-pointer whitespace-nowrap rounded-full px-2 py-1.5 text-center text-sm font-medium",
								location === activeLocation
									? "bg-primary/15 text-primary"
									: "bg-card",
							)}
						>
							{t(location)}
						</button>
					))}
				</div>
			)}
			{!isShopping && (
				<AddPantryItemDialog
					defaultLocation={activeLocation}
					onAdd={(name, quantity, location, expiresAt) => {
						add(name, quantity, location, expiresAt);
						setActiveLocation(location);
					}}
				/>
			)}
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
			<nav className="fixed inset-x-0 bottom-0 border-t bg-card">
				<div className="mx-auto grid max-w-xl grid-cols-2">
					{sections.map(({ key, icon: Icon, active, open }) => (
						<button
							key={key}
							type="button"
							aria-current={active ? "page" : undefined}
							onClick={() => active || setActiveLocation(open)}
							className={cn(
								"flex cursor-pointer flex-col items-center gap-1 py-3 text-xs font-medium",
								active ? "text-primary" : "text-muted-foreground",
							)}
						>
							<Icon className="size-5" />
							{t(key)}
						</button>
					))}
				</div>
			</nav>
		</div>
	);
}
