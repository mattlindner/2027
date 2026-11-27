import { type CSSProperties, useContext } from "react"
import type { Media } from "../media"
import { getImageUrl, getMediaLabels, getMediaLink } from "../util/mediaLabels"
import { ScreenContext } from "../util/screenContext"
import "./Day.css"

export type DayInfo = {
	dayNumber: number
	dateKey: string
	isToday: boolean
	isFuture: boolean
	media: Media[]
}

type DayProps = {
	day?: DayInfo
	openDay: (dateKey: string, dayMedia: Media[]) => void
}

// Each stacked image gets a small rotation, alternating direction by day, as in album-a-day.
const tilt = (index: number, dayNumber: number) => {
	const isOddIndex = index % 2 !== 0
	const sign = isOddIndex ? (dayNumber % 2 === 0 ? "-" : "+") : ""
	const angle = (index * 11) % 30
	return `rotate(${sign}${angle}deg)`
}

const Day = ({ day, openDay }: DayProps) => {
	const isMobile = useContext(ScreenContext)

	if (!day) return <li className="day empty-day" />

	const { dayNumber, dateKey, isToday, isFuture, media } = day

	const classes = ["day", isToday && "today", isFuture && "future", media.length === 0 && "no-media"].filter(Boolean).join(" ")

	const handleImageClick = (item: Media) => {
		if (isMobile) {
			const link = getMediaLink(item)
			if (link) window.open(link, "_blank")
		} else {
			openDay(dateKey, media)
		}
	}

	return (
		<li className={classes}>
			<time dateTime={dateKey}>{dayNumber}</time>
			<div className="albums">
				{media.map((item, index) => {
					const { titleLabel, title, subtitleLabel, subtitle } = getMediaLabels(item)
					return (
						<div className="album" key={`${item.date}-${item.image}`}>
							<button
								type="button"
								className="album-button"
								aria-label={`${title} (${subtitle})`}
								onClick={() => handleImageClick(item)}
								style={{ "--tilt": tilt(index, dayNumber), zIndex: index + 1 } as CSSProperties}
							>
								<img src={getImageUrl(item.image)} alt="" />
							</button>
							<div className="info">
								<div>
									{titleLabel}: <span className="big">{title}</span>
								</div>
								<div>
									{subtitleLabel}: <span className="big">{subtitle}</span>
								</div>
							</div>
						</div>
					)
				})}
			</div>
		</li>
	)
}

export default Day
