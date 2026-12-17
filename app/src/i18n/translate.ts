import type pt from "./pt.json";

export type Messages = typeof pt;
export type MessageKey = keyof Messages;

export function translate(
	messages: Messages,
	key: MessageKey,
	params: Record<string, string> = {},
): string {
	return messages[key].replace(
		/\{(\w+)\}/g,
		(placeholder, name) => params[name] ?? placeholder,
	);
}
