"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Reveal({
	children,
	delay = 0,
	x = 0,
	y = 24,
	className,
}: {
	children: React.ReactNode;
	delay?: number;
	x?: number;
	y?: number;
	className?: string;
}) {
	return (
		<motion.div
			className={cn(className)}
			initial={{ opacity: 0, x, y }}
			whileInView={{ opacity: 1, x: 0, y: 0 }}
			viewport={{ once: true, amount: 0.15 }}
			transition={{ duration: 0.6, delay, ease: "easeOut" }}
		>
			{children}
		</motion.div>
	);
}
