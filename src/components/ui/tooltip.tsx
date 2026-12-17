import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type { ReactElement } from "react";

type Props = {
	label: string;
	children: ReactElement;
};

export function Tooltip({ label, children }: Props) {
	return (
		<TooltipPrimitive.Root>
			<TooltipPrimitive.Trigger delay={300} render={children} />
			<TooltipPrimitive.Portal>
				<TooltipPrimitive.Positioner sideOffset={6}>
					<TooltipPrimitive.Popup className="rounded-lg bg-popover px-2 py-1 text-popover-foreground text-xs ring-1 ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95">
						{label}
					</TooltipPrimitive.Popup>
				</TooltipPrimitive.Positioner>
			</TooltipPrimitive.Portal>
		</TooltipPrimitive.Root>
	);
}
