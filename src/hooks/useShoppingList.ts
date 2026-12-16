import { useEffect, useState } from "react";
import {
	addItem,
	clearBought,
	type Item,
	removeItem,
	toggleItem,
} from "./shoppingList";

const STORAGE_KEY = "shopping-list";

function loadItems(): Item[] {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
	} catch {
		return [];
	}
}

export function useShoppingList() {
	const [items, setItems] = useState<Item[]>(loadItems);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
	}, [items]);

	return {
		items,
		add: (name: string, quantity: number) =>
			setItems((current) => addItem(current, name, quantity)),
		toggle: (id: string) => setItems((current) => toggleItem(current, id)),
		remove: (id: string) => setItems((current) => removeItem(current, id)),
		clearBought: () => setItems(clearBought),
	};
}
