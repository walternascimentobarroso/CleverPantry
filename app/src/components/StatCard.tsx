import type { LucideIcon } from "lucide-react";

type Props = { icon: LucideIcon; value: number | string; label: string };

export function StatCard({ icon: Icon, value, label }: Props) {
	return (
		<div className="space-y-3 rounded-3xl bg-card p-5 ring-1 ring-foreground/10">
			<span className="flex size-10 items-center justify-center rounded-full bg-primary/15 text-primary">
				<Icon className="size-5" />
			</span>
			<p className="text-4xl font-bold">{value}</p>
			<p className="text-muted-foreground">{label}</p>
		</div>
	);
}
