import { useEffect } from "react"
import type { Media } from "../media"
import { formatLongDate } from "../util/dates"
import { getImageUrl, getMediaLabels, getMediaLink } from "../util/mediaLabels"
import "./Popup.css"

type PopupProps = {
	media: Media | null
	closeModal: () => void
}

const Popup = ({ media, closeModal }: PopupProps) => {
	useEffect(() => {
		if (!media) return

		const onKeyDown = ({ key }: KeyboardEvent) => {
			if (key === "Escape") closeModal()
		}

		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [media, closeModal])

	if (!media) return null

	const { titleLabel, title, subtitleLabel, subtitle } = getMediaLabels(media)
	const link = getMediaLink(media)
	const image = <img src={getImageUrl(media.image)} alt={title} />

	return (
		<div className="modal">
			<button type="button" className="modal-backdrop" onClick={closeModal} aria-label="Close" />
			<div className="modal-content">
				<button type="button" className="modal-close" onClick={closeModal} aria-label="Close">
					x
				</button>
				<h1>{formatLongDate(media.date)}</h1>
				<div className="popup-album">
					{link ? (
						<a href={link} target="_blank" rel="noreferrer">
							{image}
						</a>
					) : (
						<span className="popup-image">{image}</span>
					)}
					<div className="popup-info">
						<div>{titleLabel}:</div>
						<div>
							<span className="big">{title}</span>
						</div>
						<div>{subtitleLabel}:</div>
						<div>
							<span className="big">{subtitle}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Popup
