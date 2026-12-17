export const LOCATIONS = [
	"shopping",
	"bought",
	"fridge",
	"pantry",
	"freezer",
] as const;
export type Location = (typeof LOCATIONS)[number];
export const STORE_LOCATIONS = LOCATIONS.filter(
	(location): location is Exclude<Location, "shopping" | "bought"> =>
		location !== "shopping" && location !== "bought",
);

export type Item = {
	id: string;
	name: string;
	quantity: number;
	location: Location;
	expiresAt?: string;
};

export type ExpiryStatus = "expired" | "today" | "soon" | "ok";

const SOON_DAYS = 3;
const DAY_MS = 86_400_000;

export function addItem(
	items: Item[],
	name: string,
	quantity: number,
	location: Location = "shopping",
	expiresAt?: string,
): Item[] {
	const trimmed = name.trim();
	if (!trimmed || quantity < 1) return items;
	return [
		{
			id: crypto.randomUUID(),
			name: trimmed,
			quantity,
			location,
			expiresAt: expiresAt || undefined,
		},
		...items,
	];
}

export function storeItem(
	items: Item[],
	id: string,
	location: Location,
	expiresAt?: string,
): Item[] {
	return items.map((item) =>
		item.id === id
			? { ...item, location, expiresAt: expiresAt || undefined }
			: item,
	);
}

export function removeItem(items: Item[], id: string): Item[] {
	return items.filter((item) => item.id !== id);
}

export function daysLeft(expiresAt: string, today: Date = new Date()): number {
	const todayUtc = Date.UTC(
		today.getFullYear(),
		today.getMonth(),
		today.getDate(),
	);
	return Math.round((Date.parse(expiresAt) - todayUtc) / DAY_MS);
}

export function expiryStatus(days: number): ExpiryStatus {
	if (days < 0) return "expired";
	if (days === 0) return "today";
	return days <= SOON_DAYS ? "soon" : "ok";
}

export function isOnHand(item: Item): boolean {
	return item.location !== "shopping" && item.location !== "bought";
}

export function isUseFirst(item: Item, today: Date = new Date()): boolean {
	if (!isOnHand(item) || !item.expiresAt) return false;
	return expiryStatus(daysLeft(item.expiresAt, today)) !== "ok";
}

type StoredItem = Partial<Item> & { bought?: boolean };

export function migrateItem(stored: StoredItem): Item {
	const { bought, ...item } = stored;
	return {
		...item,
		location: item.location ?? (bought ? "pantry" : "shopping"),
	} as Item;
}
