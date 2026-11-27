const pad = (n: number) => n.toString().padStart(2, "0")

// Local-time YYYY-MM-DD key, matching the keys in index.json.
export const toDateKey = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const monthKey = (year: number, monthIndex: number) => `${year}-${pad(monthIndex + 1)}`

export const formatLongDate = (dateKey: string) => {
	const [year, month, day] = dateKey.split("-").map(Number)
	return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date(year, month - 1, day))
}
