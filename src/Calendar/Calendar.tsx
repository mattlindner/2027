import Day, { type DayInfo } from "../Day/Day"
import type { Media } from "../media"
import { toDateKey } from "../util/dates"
import "./Calendar.css"

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

type CalendarProps = {
	year: number
	monthIndex: number
	media: Media[]
	todayKey: string
	openDay: (dateKey: string, dayMedia: Media[]) => void
}

const Calendar = ({ year, monthIndex, media, todayKey, openDay }: CalendarProps) => {
	const monthTitle = new Intl.DateTimeFormat("en-US", { month: "long" }).format(new Date(year, monthIndex, 1))
	const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
	const firstDayOfMonth = new Date(year, monthIndex, 1).getDay() // 0 = Sunday

	const mediaByDate = Object.groupBy(media, (item) => item.date)

	const days: (DayInfo | undefined)[] = Array.from({ length: firstDayOfMonth }, () => undefined)
	for (let day = 1; day <= daysInMonth; day++) {
		const dateKey = toDateKey(new Date(year, monthIndex, day))
		days.push({
			dayNumber: day,
			dateKey,
			isToday: dateKey === todayKey,
			isFuture: dateKey > todayKey,
			media: mediaByDate[dateKey] ?? [],
		})
	}

	return (
		<div className="calendar">
			<h1>{monthTitle}</h1>
			<div className="weekdays">
				{dayNames.map((name) => (
					<div key={name}>{name}</div>
				))}
			</div>
			<ul className="days">
				{days.map((day, index) => (
					<Day key={day?.dateKey ?? `empty-${index}`} day={day} openDay={openDay} />
				))}
			</ul>
		</div>
	)
}

export default Calendar
