export function greet(name) {
	const trimmed = typeof name === "string" ? name.trim() : "";
	return `Hello, ${trimmed || "guest"}!`;
}
