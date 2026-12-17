import type { Metadata } from "next";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { LocaleProvider } from "@/i18n/locale";
import { SITE_URL } from "@/lib/site";
import { THEME_INIT_SCRIPT, ThemeProvider } from "@/theme/theme";
import "./globals.css";

const TITLE = "CleverPantry";
const DESCRIPTION =
	"Know what you have, use it in time, shop only what you need.";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		siteName: TITLE,
		title: TITLE,
		description: DESCRIPTION,
		url: "/",
		locale: "en_US",
	},
	twitter: {
		card: "summary_large_image",
		title: TITLE,
		description: DESCRIPTION,
	},
	icons: {
		icon: [
			{ url: "/logo.svg", type: "image/svg+xml" },
			{ url: "/favicon.ico" },
		],
		apple: "/apple-touch-icon.png",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
			</head>
			<body className="min-h-screen bg-background text-foreground antialiased">
				<noscript>
					<style>
						{
							'[style*="opacity: 0"]{opacity:1!important;transform:none!important}'
						}
					</style>
				</noscript>
				<MotionProvider>
					<ThemeProvider>
						<LocaleProvider>
							<ContactProvider>{children}</ContactProvider>
						</LocaleProvider>
					</ThemeProvider>
				</MotionProvider>
			</body>
		</html>
	);
}
