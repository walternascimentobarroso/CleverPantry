import { ShoppingBasketIcon } from "lucide-react";
import { ShoppingList } from "@/components/ShoppingList";

export default function App() {
	return (
		<main className="mx-auto min-h-screen max-w-md space-y-6 p-6">
			<header className="space-y-4">
				<p className="flex items-center gap-2 text-sm font-bold tracking-wide text-primary">
					<ShoppingBasketIcon className="size-5" />
					<span className="text-foreground">MINHA COZINHA</span>
				</p>
				<h1 className="text-4xl font-bold tracking-tight">Lista de compras</h1>
			</header>
			<ShoppingList />
		</main>
	);
}
