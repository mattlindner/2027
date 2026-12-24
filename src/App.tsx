import { useCallback, useMemo, useState } from "react"
import "./App.css"
import Month from "./Month/Month"
import media, { type Media } from "./media"
import Popup from "./Popup/Popup"
import { monthKey } from "./util/dates"

const YEAR = 2027

const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "long" })

const App = () => {
	const months = useMemo(() => {
		const today = new Date()
		// Before 2027 only January is shown so the page isn't empty; after 2027 all twelve months are shown.
		const monthCount = today.getFullYear() > YEAR ? 12 : today.getFullYear() < YEAR ? 1 : today.getMonth() + 1
		// Newest month first.
		return [...Array(monthCount).keys()].reverse()
	}, [])

	const mediaByMonth = useMemo(() => Object.groupBy(media, (item) => item.date.slice(0, 7)), [])

	const [selectedMedia, setSelectedMedia] = useState<Media | null>(null)
	const closeModal = useCallback(() => setSelectedMedia(null), [])

	return (
		<div>
			{months.map((monthIndex) => {
				const key = monthKey(YEAR, monthIndex)
				return (
					<Month
						key={key}
						monthName={monthFormatter.format(new Date(YEAR, monthIndex, 1))}
						media={mediaByMonth[key] ?? []}
						setSelectedMedia={setSelectedMedia}
					/>
				)
			})}
			<Popup media={selectedMedia} closeModal={closeModal} />
		</div>
	)
}

export default App
