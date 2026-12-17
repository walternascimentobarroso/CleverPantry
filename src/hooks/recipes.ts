import { isOnHand, type Item } from "./shoppingList";

export const RECIPE_TYPES = ["snack", "lunch", "dinner", "special"] as const;
export type RecipeType = (typeof RECIPE_TYPES)[number];

export const RECIPES: readonly {
	id: string;
	ingredients: readonly string[];
}[] = [
	{ id: "stroganoff", ingredients: ["rice", "beef", "cream", "mushroom"] },
	{
		id: "lasagna",
		ingredients: ["pasta", "tomatoSauce", "cheese", "beef"],
	},
];

const normalize = (text: string) =>
	text
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase()
		.trim();

// shortcut: matches by exact name in the user's language, upgrade to categories when AI generates recipes
export function matchIngredients(names: readonly string[], items: Item[]) {
	const onHand = new Set(
		items.filter(isOnHand).map((item) => normalize(item.name)),
	);
	return names.map((name) => ({ name, have: onHand.has(normalize(name)) }));
}
