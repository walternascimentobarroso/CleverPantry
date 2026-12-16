import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Trash2Icon } from "lucide-react";
import { useState } from "react";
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
	const [confirmingRemoval, setConfirmingRemoval] = useState(false);
	return (
		<>
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: o teclado usa o Checkbox; o clique na linha é só conveniência para o rato */}
			<li
				onClick={() => onToggle(item.id)}
				className={`flex cursor-pointer items-center gap-3 rounded-2xl border-l-4 bg-card p-4 ring-1 ring-foreground/10 ${item.bought ? "border-l-muted opacity-50" : "border-l-primary"}`}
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
					onClick={(event) => {
						event.stopPropagation();
						setConfirmingRemoval(true);
					}}
					aria-label={t("remove", { name: item.name })}
				>
					<Trash2Icon className="text-destructive" />
				</Button>
				<Checkbox
					className="size-8 rounded-full"
					checked={item.bought}
					onClick={(event) => event.stopPropagation()}
					onCheckedChange={() => onToggle(item.id)}
					aria-label={t("boughtLabel", { name: item.name })}
				/>
			</li>
			<AlertDialog.Root
				open={confirmingRemoval}
				onOpenChange={setConfirmingRemoval}
			>
				<AlertDialog.Portal>
					<AlertDialog.Backdrop className="fixed inset-0 bg-black/50" />
					<AlertDialog.Popup className="fixed top-1/2 left-1/2 w-[min(90vw,24rem)] -translate-x-1/2 -translate-y-1/2 space-y-4 rounded-2xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10">
						<AlertDialog.Title className="font-semibold text-lg">
							{t("removeTitle")}
						</AlertDialog.Title>
						<AlertDialog.Description className="text-muted-foreground text-sm">
							{t("removeDescription", { name: item.name })}
						</AlertDialog.Description>
						<div className="flex justify-end gap-2">
							<AlertDialog.Close render={<Button variant="outline" />}>
								{t("cancel")}
							</AlertDialog.Close>
							<Button variant="destructive" onClick={() => onRemove(item.id)}>
								{t("confirmRemove")}
							</Button>
						</div>
					</AlertDialog.Popup>
				</AlertDialog.Portal>
			</AlertDialog.Root>
		</>
	);
}
