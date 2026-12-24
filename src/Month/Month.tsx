import { useContext, useMemo } from "react"
import type { Media } from "../media"
import { getImageUrl, getMediaLabels, getMediaLink } from "../util/mediaLabels"
import { ScreenContext } from "../util/screenContext"
import { ICONS, MEDIA_TYPES, TARGETS } from "../util/targets"
import "./Month.css"

type MonthProps = {
	monthName: string
	media: Media[]
	setSelectedMedia: (media: Media) => void
}

const Month = ({ monthName, media, setSelectedMedia }: MonthProps) => {
	const isMobile = useContext(ScreenContext)

	const { sortedMedia, compliance } = useMemo(() => {
		const counts = Object.groupBy(media, (item) => item.type)
		return {
			sortedMedia: [...media].sort((a, b) => b.date.localeCompare(a.date)),
			compliance: MEDIA_TYPES.map((type) => ({ type, count: counts[type]?.length ?? 0, target: TARGETS[type] })),
		}
	}, [media])

	return (
		<section className="month">
			<div className="month-name">{monthName}</div>
			<div className="compliance">
				{compliance.map(({ type, count, target }) => (
					<div key={type}>
						{ICONS[type]} : {count} / {target}
					</div>
				))}
			</div>
			<div className="media">
				{sortedMedia.map((item) => {
					const { titleLabel, title, subtitleLabel, subtitle } = getMediaLabels(item)
					return (
						<div className="media-item" key={`${item.date}-${item.image}`}>
							<hr />
							<button
								type="button"
								className="media-button"
								aria-label={`${title} (${subtitle})`}
								onClick={() => {
									if (isMobile) {
										const link = getMediaLink(item)
										if (link) window.open(link, "_blank")
									} else {
										setSelectedMedia(item)
									}
								}}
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
		</section>
	)
}

export default Month
