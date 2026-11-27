import { useMemo } from "react"
import Calendar from "../Calendar/Calendar"
import type { Media } from "../media"
import { ICONS, MEDIA_TYPES, TARGETS } from "../util/targets"
import "./Month.css"

type MonthProps = {
	year: number
	monthIndex: number
	media: Media[]
	todayKey: string
	openDay: (dateKey: string, dayMedia: Media[]) => void
}

const Month = ({ year, monthIndex, media, todayKey, openDay }: MonthProps) => {
	const compliance = useMemo(() => {
		const counts = Object.groupBy(media, (item) => item.type)
		return MEDIA_TYPES.map((type) => ({ type, count: counts[type]?.length ?? 0, target: TARGETS[type] }))
	}, [media])

	return (
		<section className="month">
			<div className="compliance">
				{compliance.map(({ type, count, target }) => (
					<div key={type} className={count >= target ? "met" : undefined}>
						{ICONS[type]} : {count} / {target}
					</div>
				))}
			</div>
			<Calendar year={year} monthIndex={monthIndex} media={media} todayKey={todayKey} openDay={openDay} />
		</section>
	)
}

export default Month
