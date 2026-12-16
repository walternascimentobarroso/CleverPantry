import { ShoppingList } from "@/components/ShoppingList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function App() {
	return (
		<main className="mx-auto max-w-md p-4">
			<Card>
				<CardHeader>
					<CardTitle>Lista de compras</CardTitle>
				</CardHeader>
				<CardContent>
					<ShoppingList />
				</CardContent>
			</Card>
		</main>
	);
}
