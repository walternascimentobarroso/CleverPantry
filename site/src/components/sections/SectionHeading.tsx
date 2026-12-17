export function SectionHeading({
	eyebrow,
	lead,
	accent,
}: {
	eyebrow: string;
	lead: string;
	accent: string;
}) {
	return (
		<div>
			<p className="text-xs font-medium uppercase tracking-widest text-forest">
				{eyebrow}
			</p>
			<h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
				{lead}
				<br />
				<span className="text-muted-foreground">{accent}</span>
			</h2>
		</div>
	);
}
