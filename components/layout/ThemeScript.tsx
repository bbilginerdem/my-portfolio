"use client";

import { useSyncExternalStore } from "react";

// Runs before first paint to apply the stored or system theme and avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")}catch(e){document.documentElement.classList.add("dark")}})()`;

const subscribe = () => () => {};

// The script only needs to exist in the server HTML. During hydration React uses the
// server snapshot, so the markup matches; when the layout is rendered on the client
// (e.g. a locale switch), it renders nothing instead of an inert <script> that React
// warns about and browsers never execute.
export default function ThemeScript() {
	const isClientRender = useSyncExternalStore(
		subscribe,
		() => true,
		() => false,
	);

	if (isClientRender) {
		return null;
	}

	return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}
