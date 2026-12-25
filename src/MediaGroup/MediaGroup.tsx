import type { Media } from "../media"
import { getImageUrl, getMediaLabels } from "../util/mediaLabels"
import { GROUP_LABELS, type MediaType, TARGETS } from "../util/targets"
import "./MediaGroup.css"

type MediaGroupProps = {
	type: MediaType
	items: Media[]
	setSelectedMedia: (media: Media) => void
}

const MediaGroup = ({ type, items, setSelectedMedia }: MediaGroupProps) => {
	const target = TARGETS[type]
	// Slot numbers for the goals not met yet, so placeholders always follow the filled slots.
	const placeholderSlots = Array.from({ length: Math.max(0, target - items.length) }, (_, i) => items.length + i + 1)

	return (
		<div className={`group group-${type}`}>
			<div className="group-header">{GROUP_LABELS[type]}</div>
			<div className="group-slots">
				{items.map((item) => {
					const { title, subtitle } = getMediaLabels(item)
					return (
						<button
							type="button"
							className="slot"
							key={`${item.date}-${item.image}`}
							aria-label={`${title} (${subtitle})`}
							onClick={() => setSelectedMedia(item)}
						>
							<img src={getImageUrl(item.image)} alt="" />
						</button>
					)
				})}
				{placeholderSlots.map((slot) => (
					<div className="slot placeholder" key={`placeholder-${slot}`} />
				))}
			</div>
		</div>
	)
}

export default MediaGroup
