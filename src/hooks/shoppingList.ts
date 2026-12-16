export type Item = {
	id: string;
	name: string;
	quantity: number;
	bought: boolean;
};

export function addItem(items: Item[], name: string, quantity: number): Item[] {
	const trimmed = name.trim();
	if (!trimmed || quantity < 1) return items;
	return [
		...items,
		{ id: crypto.randomUUID(), name: trimmed, quantity, bought: false },
	];
}

export function toggleItem(items: Item[], id: string): Item[] {
	return items.map((item) =>
		item.id === id ? { ...item, bought: !item.bought } : item,
	);
}

export function removeItem(items: Item[], id: string): Item[] {
	return items.filter((item) => item.id !== id);
}

export function clearBought(items: Item[]): Item[] {
	return items.filter((item) => !item.bought);
}
