"use client";

import { createContext, useContext, useState } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";
import { type Messages, useLocale } from "@/i18n/locale";

const messages: Messages<{ title: string; description: string }> = {
	en: {
		title: "Say hello",
		description: "Send us a message and we will get back to you by email.",
	},
	pt: {
		title: "Diz olá",
		description: "Envia-nos uma mensagem e respondemos por e-mail.",
	},
};

const ContactContext = createContext<() => void>(() => {});

export function ContactProvider({ children }: { children: React.ReactNode }) {
	const { locale } = useLocale();
	const { title, description } = messages[locale];
	const [isOpen, setIsOpen] = useState(false);

	return (
		<ContactContext.Provider value={() => setIsOpen(true)}>
			{children}
			<Dialog open={isOpen} onOpenChange={setIsOpen}>
				<DialogContent>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
					<ContactForm />
				</DialogContent>
			</Dialog>
		</ContactContext.Provider>
	);
}

export const useOpenContact = () => useContext(ContactContext);
