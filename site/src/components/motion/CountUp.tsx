"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function CountUp({ value }: { value: number }) {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true });
	const reduceMotion = useReducedMotion();
	const [shown, setShown] = useState(value);

	useEffect(() => {
		if (!inView || reduceMotion) {
			setShown(value);
			return;
		}
		const controls = animate(shown, value, {
			duration: 0.8,
			onUpdate: (latest) => setShown(Math.round(latest)),
		});
		return () => controls.stop();
		// shown é o ponto de partida da animação, não uma dependência
		// biome-ignore lint/correctness/useExhaustiveDependencies: ver acima
	}, [inView, value, reduceMotion]);

	return <span ref={ref}>{shown}</span>;
}
