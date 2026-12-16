import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { Item } from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
	item: Item;
	onToggle: (id: string) => void;
	onRemove: (id: string) => void;
};

export function ShoppingListItem({ item, onToggle, onRemove }: Props) {
	const { t } = useI18n();
	return (
		<li
			className={`flex items-center gap-3 rounded-2xl border-l-4 bg-card p-4 ring-1 ring-foreground/10 ${item.bought ? "border-l-muted opacity-50" : "border-l-primary"}`}
		>
			<div className="min-w-0 flex-1">
				<p
					className={`truncate font-semibold ${item.bought ? "line-through" : ""}`}
				>
					{item.name}
				</p>
				<p className="text-muted-foreground text-sm">{item.quantity}×</p>
			</div>
			<Button
				variant="ghost"
				size="icon-sm"
				onClick={() => onRemove(item.id)}
				aria-label={t("remove", { name: item.name })}
			>
				<XIcon />
			</Button>
			<Checkbox
				className="size-8 rounded-full"
				checked={item.bought}
				onCheckedChange={() => onToggle(item.id)}
				aria-label={t("boughtLabel", { name: item.name })}
			/>
		</li>
	);
}
