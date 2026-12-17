"use client";

import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const DESKTOP_QUERY = "(min-width: 768px)";

export function Parallax({
	children,
	distance = 40,
	className,
}: {
	children: React.ReactNode;
	distance?: number;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const reduceMotion = useReducedMotion();
	const [isDesktop, setIsDesktop] = useState(false);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});
	const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

	useEffect(() => {
		const query = window.matchMedia(DESKTOP_QUERY);
		const update = () => setIsDesktop(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);

	return (
		<motion.div
			ref={ref}
			className={cn(className)}
			style={isDesktop && !reduceMotion ? { y } : undefined}
		>
			{children}
		</motion.div>
	);
}
