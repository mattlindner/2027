const pad = (n: number) => n.toString().padStart(2, "0")

// YYYY-MM prefix, matching the dates in index.json.
export const monthKey = (year: number, monthIndex: number) => `${year}-${pad(monthIndex + 1)}`

export const formatLongDate = (dateKey: string) => {
	const [year, month, day] = dateKey.split("-").map(Number)
	return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date(year, month - 1, day))
}
