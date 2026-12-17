import { Input } from "@/components/ui/input";
import type { PurchaseDetails } from "@/hooks/shoppingList";
import { useI18n } from "@/i18n/I18nProvider";

export type PurchaseDraft = { brand: string; store: string; price: string };

export function toDraft(details: PurchaseDetails): PurchaseDraft {
	return {
		brand: details.brand ?? "",
		store: details.store ?? "",
		price: details.price === undefined ? "" : String(details.price),
	};
}

export function toDetails(draft: PurchaseDraft): PurchaseDetails {
	return {
		brand: draft.brand,
		store: draft.store,
		price: draft.price === "" ? undefined : Number(draft.price),
	};
}

type Props = {
	value: PurchaseDraft;
	onChange: (value: PurchaseDraft) => void;
};

export function PurchaseFields({ value, onChange }: Props) {
	const { t } = useI18n();
	return (
		<>
			<Input
				value={value.brand}
				onChange={(event) => onChange({ ...value, brand: event.target.value })}
				placeholder={t("brand")}
				aria-label={t("brand")}
			/>
			<Input
				value={value.store}
				onChange={(event) => onChange({ ...value, store: event.target.value })}
				placeholder={t("purchaseStore")}
				aria-label={t("purchaseStore")}
			/>
			<Input
				type="number"
				min={0}
				step="0.01"
				value={value.price}
				onChange={(event) => onChange({ ...value, price: event.target.value })}
				placeholder={t("price")}
				aria-label={t("price")}
			/>
		</>
	);
}
