import {
	ArrowLeftIcon,
	ChefHatIcon,
	CircleCheckIcon,
	ClockIcon,
	CookingPotIcon,
	RefrigeratorIcon,
	ShoppingBasketIcon,
	ShoppingCartIcon,
	WalletIcon,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	DEFAULT_LIST_ID,
	formatPrice,
	type Item,
	isConsumed,
	isInList,
	isOnHand,
	isUseFirst,
	type Location,
	purchaseTotal,
	STORE_LOCATIONS,
} from "@/hooks/shoppingList";
import { useLists } from "@/hooks/useLists";
import { useShoppingList } from "@/hooks/useShoppingList";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { AddItemForm } from "./AddItemForm";
import { AddPantryItemDialog } from "./AddPantryItemDialog";
import { ListsPage } from "./ListsPage";
import { ProgressBar } from "./ProgressBar";
import { Recipes } from "./Recipes";
import { ShoppingListItem } from "./ShoppingListItem";
import { StatCard } from "./StatCard";

const SHOPPING_TABS = ["shopping", "bought"] as const;

export function ShoppingList() {
	const { t, locale } = useI18n();
	const {
		items,
		add,
		store,
		markBought,
		unmarkBought,
		restock,
		update,
		remove,
		consume,
		unconsume,
		removeList,
	} = useShoppingList();
	const {
		lists: customLists,
		create: createList,
		remove: forgetList,
	} = useLists();
	const [openListId, setOpenListId] = useState<string | null>(null);
	const [activeLocation, setActiveLocation] = useState<
		Location | "consumed" | "recipes"
	>("shopping");
	const isShopping = activeLocation === "shopping";
	const isConsumedSection = activeLocation === "consumed";
	const isRecipesSection = activeLocation === "recipes";
	const isShoppingSection = isShopping || activeLocation === "bought";
	const tabs: readonly Location[] = isShoppingSection
		? SHOPPING_TABS
		: STORE_LOCATIONS;
	const inOpenList = (item: Item) =>
		(item.location !== "shopping" && item.location !== "bought") ||
		openListId === null ||
		isInList(item, openListId);
	const visibleItems = items.filter((item) =>
		isConsumedSection
			? isConsumed(item)
			: !isConsumed(item) &&
				item.location === activeLocation &&
				inOpenList(item),
	);
	const countInList = (location: Location, listId: string) =>
		items.filter((item) => item.location === location && isInList(item, listId))
			.length;
	const listSummaries = [
		{ id: DEFAULT_LIST_ID, name: t("shoppingList"), deletable: false },
		...customLists.map((list) => ({ ...list, deletable: true })),
	].map((list) => ({
		...list,
		toBuy: countInList("shopping", list.id),
		bought: countInList("bought", list.id),
	}));
	const showLists = isShoppingSection && openListId === null;
	const sections = [
		{
			key: "shoppingList",
			icon: ShoppingCartIcon,
			active: isShoppingSection,
			open: "shopping",
		},
		{
			key: "pantries",
			icon: RefrigeratorIcon,
			active: !isShoppingSection && !isConsumedSection && !isRecipesSection,
			open: "fridge",
		},
		{
			key: "consumed",
			icon: CookingPotIcon,
			active: isConsumedSection,
			open: "consumed",
		},
		{
			key: "recipes",
			icon: ChefHatIcon,
			active: isRecipesSection,
			open: "recipes",
		},
	] as const;
	const countAt = (location: Location) =>
		items.filter(
			(item) =>
				!isConsumed(item) && item.location === location && inOpenList(item),
		).length;
	const itemsOnHand = items.filter(isOnHand);
	const boughtCount = countAt("bought");
	const totalToShop = boughtCount + countAt("shopping");

	function openSection(
		key: string,
		location: Location | "consumed" | "recipes",
	) {
		if (key === "shoppingList") setOpenListId(null);
		setActiveLocation(location);
	}

	function handleRemoveList(id: string, name: string) {
		if (!window.confirm(t("confirmDeleteList", { name }))) return;
		removeList(id);
		forgetList(id);
	}

	return (
		<div className="space-y-4 pb-20">
			{showLists ? (
				<ListsPage
					lists={listSummaries}
					onOpen={setOpenListId}
					onCreate={createList}
					onRemove={handleRemoveList}
				/>
			) : isRecipesSection ? (
				<Recipes itemsOnHand={itemsOnHand} />
			) : (
				<>
					{isShoppingSection ? (
						<>
							<Button variant="ghost" onClick={() => setOpenListId(null)}>
								<ArrowLeftIcon /> {t("back")}
							</Button>
							<div className="grid grid-cols-2 gap-3">
								<StatCard
									icon={ShoppingCartIcon}
									value={countAt("shopping")}
									label={t("itemsToBuy")}
								/>
								<StatCard
									icon={CircleCheckIcon}
									value={countAt("bought")}
									label={t("itemsBought")}
								/>
								<div className="col-span-2">
									<StatCard
										icon={WalletIcon}
										value={formatPrice(
											purchaseTotal(items.filter(inOpenList)),
											locale,
										)}
										label={t("purchaseTotal")}
									/>
								</div>
							</div>
							{totalToShop > 0 && (
								<ProgressBar
									bought={boughtCount}
									total={totalToShop}
									label={t("shoppingProgress")}
								/>
							)}
						</>
					) : isConsumedSection ? (
						<StatCard
							icon={CookingPotIcon}
							value={visibleItems.length}
							label={t("itemsConsumed")}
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
					{!isConsumedSection && (
						<div
							role="tablist"
							className={cn(
								"grid gap-2",
								isShoppingSection ? "grid-cols-2" : "grid-cols-3",
							)}
						>
							{tabs.map((location) => (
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
									{t(location === "shopping" ? "toBuy" : location)}
								</button>
							))}
						</div>
					)}
					{isShopping && (
						<AddItemForm
							onAdd={(name, quantity) =>
								add(
									name,
									quantity,
									"shopping",
									undefined,
									openListId ?? undefined,
								)
							}
						/>
					)}
					{!isShoppingSection && !isConsumedSection && (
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
							{t(isConsumedSection ? "emptyConsumed" : "emptyList")}
						</p>
					) : (
						<ul className="space-y-2">
							{visibleItems.map((item) => (
								<ShoppingListItem
									key={item.id}
									item={item}
									onBuy={markBought}
									onUnbuy={unmarkBought}
									onStore={store}
									onRestock={restock}
									onUpdate={update}
									onRemove={remove}
									onConsume={consume}
									onUnconsume={unconsume}
								/>
							))}
						</ul>
					)}
				</>
			)}
			<nav className="fixed inset-x-0 bottom-0 border-t bg-card">
				<div className="mx-auto grid max-w-xl grid-cols-4">
					{sections.map(({ key, icon: Icon, active, open }) => (
						<button
							key={key}
							type="button"
							aria-current={active ? "page" : undefined}
							onClick={() => openSection(key, open)}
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
