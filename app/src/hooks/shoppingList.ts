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

export const USED_LEVELS = [25, 50, 75] as const;
export type UsedPercent = (typeof USED_LEVELS)[number];

export type Item = {
	id: string;
	name: string;
	quantity: number;
	location: Location;
	expiresAt?: string;
	consumedAt?: string;
	usedPercent?: UsedPercent;
	brand?: string;
	store?: string;
	price?: number;
	listId?: string;
};

export const DEFAULT_LIST_ID = "default";

export function isInList(item: Item, listId: string): boolean {
	return (item.listId ?? DEFAULT_LIST_ID) === listId;
}

export type PurchaseDetails = Pick<Item, "brand" | "store" | "price">;

function cleanDetails({
	brand,
	store,
	price,
}: PurchaseDetails): PurchaseDetails {
	return {
		brand: brand?.trim() || undefined,
		store: store?.trim() || undefined,
		price: price !== undefined && price >= 0 ? price : undefined,
	};
}

export type ExpiryStatus = "expired" | "today" | "soon" | "ok";

const SOON_DAYS = 3;
const DAY_MS = 86_400_000;

export function addItem(
	items: Item[],
	name: string,
	quantity: number,
	location: Location = "shopping",
	expiresAt?: string,
	listId?: string,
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
			listId,
		},
		...items,
	];
}

export function storeItem(
	items: Item[],
	id: string,
	location: Location,
	expiresAt?: string,
	details?: PurchaseDetails,
): Item[] {
	return items.map((item) =>
		item.id === id
			? {
					...item,
					location,
					expiresAt: expiresAt || undefined,
					...(details && cleanDetails(details)),
				}
			: item,
	);
}

export type ItemChanges = Pick<
	Item,
	"name" | "quantity" | "location" | "expiresAt" | "usedPercent"
> &
	PurchaseDetails;

export function updateItem(
	items: Item[],
	id: string,
	changes: ItemChanges,
): Item[] {
	const name = changes.name.trim();
	if (!name || changes.quantity < 1) return items;
	return items.map((item) =>
		item.id === id
			? {
					...item,
					...changes,
					...cleanDetails(changes),
					name,
					expiresAt: changes.expiresAt || undefined,
				}
			: item,
	);
}

export function restockItem(items: Item[], id: string): Item[] {
	const source = items.find((item) => item.id === id);
	if (!source) return items;
	const name = source.name.toLowerCase();
	const alreadyListed = items.some(
		(item) =>
			(item.location === "shopping" || item.location === "bought") &&
			item.name.toLowerCase() === name,
	);
	return alreadyListed ? items : addItem(items, source.name, 1);
}

export function removeListItems(items: Item[], listId: string): Item[] {
	return items.filter(
		(item) =>
			!(
				(item.location === "shopping" || item.location === "bought") &&
				isInList(item, listId)
			),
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

export function itemTotal(item: Item): number | undefined {
	return item.price === undefined ? undefined : item.price * item.quantity;
}

export function purchaseTotal(items: Item[]): number {
	return items
		.filter(
			(item) => item.location === "shopping" || item.location === "bought",
		)
		.reduce((sum, item) => sum + (itemTotal(item) ?? 0), 0);
}

export function formatPrice(value: number, locale: string): string {
	return value.toLocaleString(locale, { style: "currency", currency: "EUR" });
}

export function isConsumed(item: Item): boolean {
	return item.consumedAt !== undefined;
}

export function isOnHand(item: Item): boolean {
	return (
		item.location !== "shopping" &&
		item.location !== "bought" &&
		!isConsumed(item)
	);
}

function toIsoDay(date: Date): string {
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}

export function consumeItem(
	items: Item[],
	id: string,
	today: Date = new Date(),
): Item[] {
	return items.map((item) =>
		item.id === id ? { ...item, consumedAt: toIsoDay(today) } : item,
	);
}

export function unconsumeItem(items: Item[], id: string): Item[] {
	return items.map((item) =>
		item.id === id ? { ...item, consumedAt: undefined } : item,
	);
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
