import { useCallback, useMemo, useState } from "react"
import "./App.css"
import Month from "./Month/Month"
import media, { type Media } from "./media"
import Popup from "./Popup/Popup"
import { formatLongDate, monthKey, toDateKey } from "./util/dates"

const YEAR = 2027

type SelectedDay = { label: string; media: Media[] }

const App = () => {
	const { todayKey, months } = useMemo(() => {
		const today = new Date()
		// Before 2027 only January is shown so the page isn't empty; after 2027 all twelve months are shown.
		const monthCount = today.getFullYear() > YEAR ? 12 : today.getFullYear() < YEAR ? 1 : today.getMonth() + 1
		// Newest month first.
		const months = [...Array(monthCount).keys()].reverse()
		return { todayKey: toDateKey(today), months }
	}, [])

	const mediaByMonth = useMemo(() => Object.groupBy(media, (item) => item.date.slice(0, 7)), [])

	const [selectedDay, setSelectedDay] = useState<SelectedDay | null>(null)

	const openDay = useCallback((dateKey: string, dayMedia: Media[]) => {
		setSelectedDay({ label: formatLongDate(dateKey), media: dayMedia })
	}, [])

	const closeModal = useCallback(() => setSelectedDay(null), [])

	return (
		<div>
			{months.map((monthIndex) => {
				const key = monthKey(YEAR, monthIndex)
				return <Month key={key} year={YEAR} monthIndex={monthIndex} media={mediaByMonth[key] ?? []} todayKey={todayKey} openDay={openDay} />
			})}
			<Popup selected={selectedDay} closeModal={closeModal} />
		</div>
	)
}

export default App
