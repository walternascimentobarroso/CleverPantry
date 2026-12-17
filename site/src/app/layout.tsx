import type { Metadata } from "next";
import { LocaleProvider } from "@/i18n/locale";
import "./globals.css";

export const metadata: Metadata = {
	title: "CleverPantry",
	description: "Know what you have, use it in time, shop only what you need.",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="min-h-screen bg-background text-foreground antialiased">
				<LocaleProvider>{children}</LocaleProvider>
			</body>
		</html>
	);
}
