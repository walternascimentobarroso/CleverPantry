import { SparklesIcon } from "lucide-react";
import { useState } from "react";
import { matchIngredients, RECIPE_TYPES, RECIPES } from "@/hooks/recipes";
import type { Item } from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";
import type { MessageKey } from "@/i18n/translate";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";

const typeKey = (type: string) =>
	`recipeType${type[0].toUpperCase()}${type.slice(1)}` as MessageKey;

export function Recipes({ itemsOnHand }: { itemsOnHand: Item[] }) {
	const { t } = useI18n();
	const [selectedType, setSelectedType] = useState<string>(RECIPE_TYPES[0]);
	const [generated, setGenerated] = useState(false);
	const [openId, setOpenId] = useState<string | null>(null);

	return (
		<div className="space-y-6">
			<section className="space-y-3">
				<p className="text-muted-foreground text-sm">{t("generatorHint")}</p>
				<div role="tablist" className="grid grid-cols-2 gap-2">
					{RECIPE_TYPES.map((type) => (
						<button
							key={type}
							type="button"
							role="tab"
							aria-selected={type === selectedType}
							onClick={() => setSelectedType(type)}
							className={cn(
								"cursor-pointer whitespace-nowrap rounded-full px-2 py-1.5 text-center text-sm font-medium",
								type === selectedType
									? "bg-primary/15 text-primary"
									: "bg-card",
							)}
						>
							{t(typeKey(type))}
						</button>
					))}
				</div>
				<Button className="w-full" onClick={() => setGenerated(true)}>
					<SparklesIcon />
					{t("generateRecipe")}
				</Button>
				{generated && (
					<div className="space-y-1 rounded-3xl bg-card p-5 ring-1 ring-foreground/10">
						<p className="font-bold">{t("generatedRecipeTitle")}</p>
						<p className="text-muted-foreground text-sm">
							{t("generatedRecipeBody")}
						</p>
					</div>
				)}
			</section>
			<section className="space-y-3">
				<h2 className="text-lg font-bold">{t("readyRecipes")}</h2>
				<ul className="space-y-2">
					{RECIPES.map((recipe) => {
						const ingredients = matchIngredients(
							recipe.ingredients.map((id) =>
								t(`ingredient_${id}` as MessageKey),
							),
							itemsOnHand,
						);
						const missing = ingredients.filter(({ have }) => !have).length;
						const isOpen = openId === recipe.id;
						return (
							<li
								key={recipe.id}
								className="rounded-3xl bg-card ring-1 ring-foreground/10"
							>
								<button
									type="button"
									aria-expanded={isOpen}
									onClick={() => setOpenId(isOpen ? null : recipe.id)}
									className="flex w-full cursor-pointer items-center justify-between gap-2 p-4 text-left"
								>
									<span className="font-medium">
										{t(`recipe_${recipe.id}` as MessageKey)}
									</span>
									<span
										className={cn(
											"rounded-full px-2 py-0.5 text-xs font-medium",
											missing === 0
												? "bg-primary/15 text-primary"
												: "bg-muted text-muted-foreground",
										)}
									>
										{missing === 0
											? t("canMake")
											: t("missingCount", { count: String(missing) })}
									</span>
								</button>
								{isOpen && (
									<div className="space-y-4 px-4 pb-4">
										<ul className="space-y-2">
											{ingredients.map(({ name, have }) => (
												<li
													key={name}
													className="flex items-center gap-2 text-sm"
												>
													<Checkbox checked={have} disabled />
													{name}
												</li>
											))}
										</ul>
										<div className="space-y-2">
											<h3 className="text-sm font-bold">{t("method")}</h3>
											<ol className="list-decimal space-y-2 pl-5 text-sm">
												{t(`recipe_${recipe.id}_steps` as MessageKey)
													.split("\n")
													.map((step) => (
														<li key={step}>{step}</li>
													))}
											</ol>
										</div>
									</div>
								)}
							</li>
						);
					})}
				</ul>
			</section>
		</div>
	);
}
