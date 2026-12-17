import { cn } from "@/lib/utils";

type Props = {
	bought: number;
	total: number;
	label: string;
	className?: string;
};

export function ProgressBar({ bought, total, label, className }: Props) {
	return (
		<div
			role="progressbar"
			aria-label={label}
			aria-valuemin={0}
			aria-valuemax={total}
			aria-valuenow={bought}
			className={cn("h-2 overflow-hidden rounded-full bg-card", className)}
		>
			<div
				className="h-full bg-primary transition-all"
				style={{ width: `${(bought / total) * 100}%` }}
			/>
		</div>
	);
}
