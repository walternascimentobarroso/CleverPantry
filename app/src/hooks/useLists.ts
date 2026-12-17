import { useEffect, useState } from "react";

const STORAGE_KEY = "shopping-lists";

export type ListInfo = { id: string; name: string };

function loadLists(): ListInfo[] {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
	} catch {
		return [];
	}
}

export function useLists() {
	const [lists, setLists] = useState<ListInfo[]>(loadLists);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
	}, [lists]);

	return {
		lists,
		create: (name: string) => {
			const trimmed = name.trim();
			if (!trimmed) return;
			setLists((current) => [
				...current,
				{ id: crypto.randomUUID(), name: trimmed },
			]);
		},
		remove: (id: string) =>
			setLists((current) => current.filter((list) => list.id !== id)),
	};
}
