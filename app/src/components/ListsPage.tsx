import { PlusIcon, Trash2Icon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n/I18nProvider";
import { ProgressBar } from "./ProgressBar";

export type ListSummary = {
	id: string;
	name: string;
	toBuy: number;
	bought: number;
	deletable: boolean;
};

type Props = {
	lists: ListSummary[];
	onOpen: (id: string) => void;
	onCreate: (name: string) => void;
	onRemove: (id: string, name: string) => void;
};

export function ListsPage({ lists, onOpen, onCreate, onRemove }: Props) {
	const { t } = useI18n();
	const [name, setName] = useState("");

	function handleSubmit(event: FormEvent) {
		event.preventDefault();
		onCreate(name);
		setName("");
	}

	return (
		<div className="space-y-4">
			<form onSubmit={handleSubmit} className="grid grid-cols-[1fr_auto] gap-2">
				<Input
					value={name}
					onChange={(event) => setName(event.target.value)}
					placeholder={t("newList")}
					className="h-11 rounded-xl"
					aria-label={t("listName")}
				/>
				<Button type="submit" className="h-11 rounded-xl">
					<PlusIcon /> {t("add")}
				</Button>
			</form>
			<ul className="space-y-2">
				{lists.map((list) => (
					<li key={list.id} className="flex items-center gap-2">
						<button
							type="button"
							onClick={() => onOpen(list.id)}
							className="flex-1 cursor-pointer rounded-xl bg-card p-4 text-left"
						>
							<span className="block font-medium">{list.name}</span>
							<span className="text-muted-foreground block text-sm">
								{list.bought + list.toBuy === 0
									? `0 ${t("itemsToBuy")}`
									: t("listProgress", {
											bought: String(list.bought),
											total: String(list.bought + list.toBuy),
											remaining: String(list.toBuy),
										})}
							</span>
							{list.bought + list.toBuy > 0 && (
								<ProgressBar
									className="mt-2 bg-background"
									bought={list.bought}
									total={list.bought + list.toBuy}
									label={t("shoppingProgress")}
								/>
							)}
						</button>
						{list.deletable && (
							<Button
								size="icon"
								variant="ghost"
								aria-label={t("deleteList", { name: list.name })}
								onClick={() => onRemove(list.id, list.name)}
							>
								<Trash2Icon />
							</Button>
						)}
					</li>
				))}
			</ul>
		</div>
	);
}
