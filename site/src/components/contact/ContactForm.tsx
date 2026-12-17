"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { type Messages, useLocale } from "@/i18n/locale";
import { CONTACT_EMAIL } from "@/lib/contact";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

type Status = "idle" | "sending" | "sent" | "error";

const messages: Messages<{
	name: string;
	email: string;
	message: string;
	send: string;
	sending: string;
	sent: string;
	error: string;
}> = {
	en: {
		name: "Name",
		email: "Email",
		message: "Message",
		send: "Send message",
		sending: "Sending…",
		sent: "Thanks! Your message was sent.",
		error: "Something went wrong. Please email us at",
	},
	pt: {
		name: "Nome",
		email: "E-mail",
		message: "Mensagem",
		send: "Enviar mensagem",
		sending: "A enviar…",
		sent: "Obrigado! A tua mensagem foi enviada.",
		error: "Algo correu mal. Escreve-nos para",
	},
};

const fieldClass =
	"w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function ContactForm() {
	const { locale } = useLocale();
	const t = messages[locale];
	const [status, setStatus] = useState<Status>("idle");

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		if (!WEB3FORMS_ACCESS_KEY) return setStatus("error");
		setStatus("sending");
		try {
			const response = await fetch(WEB3FORMS_URL, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					...Object.fromEntries(new FormData(form)),
					access_key: WEB3FORMS_ACCESS_KEY,
					subject: "CleverPantry contact",
				}),
			});
			const { success } = await response.json();
			if (!success) return setStatus("error");
			form.reset();
			setStatus("sent");
		} catch {
			setStatus("error");
		}
	}

	if (status === "sent") {
		return <p className="mt-6 text-sm font-medium text-forest">{t.sent}</p>;
	}

	return (
		<form onSubmit={handleSubmit} className="mt-6 grid gap-4">
			<input
				type="checkbox"
				name="botcheck"
				className="hidden"
				tabIndex={-1}
				autoComplete="off"
			/>
			<label className="grid gap-1.5 text-sm font-medium">
				{t.name}
				<input name="name" required maxLength={100} className={fieldClass} />
			</label>
			<label className="grid gap-1.5 text-sm font-medium">
				{t.email}
				<input
					name="email"
					type="email"
					required
					maxLength={200}
					className={fieldClass}
				/>
			</label>
			<label className="grid gap-1.5 text-sm font-medium">
				{t.message}
				<textarea
					name="message"
					required
					rows={4}
					maxLength={2000}
					className={fieldClass}
				/>
			</label>
			{status === "error" && (
				<p role="alert" className="text-sm text-destructive">
					{t.error}{" "}
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						className="font-medium underline underline-offset-4"
					>
						{CONTACT_EMAIL}
					</a>
				</p>
			)}
			<Button type="submit" size="pill" disabled={status === "sending"}>
				{status === "sending" ? t.sending : t.send}
			</Button>
		</form>
	);
}
