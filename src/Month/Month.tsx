import { useContext, useMemo } from "react"
import MediaGroup from "../MediaGroup/MediaGroup"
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

	const { sortedMedia, groups, compliance } = useMemo(() => {
		const counts = Object.groupBy(media, (item) => item.type)
		return {
			// Mobile list: newest first.
			sortedMedia: [...media].sort((a, b) => b.date.localeCompare(a.date)),
			// Desktop groups: oldest first.
			groups: Object.groupBy(
				[...media].sort((a, b) => a.date.localeCompare(b.date)),
				(item) => item.type,
			),
			compliance: MEDIA_TYPES.map((type) => ({ type, count: counts[type]?.length ?? 0, target: TARGETS[type] })),
		}
	}, [media])

	return (
		<section className="month">
			<div className="month-name">{monthName}</div>
			{/* Desktop: concerts and places over films on the left, albums on the right. */}
			<div className="groups">
				<div className="groups-left">
					<div className="groups-top">
						<MediaGroup type="concert" items={groups.concert ?? []} setSelectedMedia={setSelectedMedia} />
						<MediaGroup type="place" items={groups.place ?? []} setSelectedMedia={setSelectedMedia} />
					</div>
					<MediaGroup type="film" items={groups.film ?? []} setSelectedMedia={setSelectedMedia} />
				</div>
				<MediaGroup type="music" items={groups.music ?? []} setSelectedMedia={setSelectedMedia} />
			</div>
			{/* Mobile: compliance row and a single newest-first list. */}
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
