import { ImageResponse } from "next/og";

export const alt =
	"CleverPantry — Know what you have. Use it in time. Shop only what you need.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const LINES = [
	"Know what you have.",
	"Use it in time.",
	"Shop only what you need.",
];

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				padding: 80,
				background: "#bbec4c",
				color: "#0b2010",
			}}
		>
			<div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
				CleverPantry
			</div>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					fontSize: 76,
					fontWeight: 700,
					lineHeight: 1.1,
				}}
			>
				{LINES.map((line) => (
					<div key={line}>{line}</div>
				))}
			</div>
		</div>,
		size,
	);
}
