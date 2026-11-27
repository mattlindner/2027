import { useEffect } from "react"
import type { Media } from "../media"
import { getImageUrl, getMediaLabels, getMediaLink } from "../util/mediaLabels"
import "./Popup.css"

type PopupProps = {
	selected: { label: string; media: Media[] } | null
	closeModal: () => void
}

const Popup = ({ selected, closeModal }: PopupProps) => {
	useEffect(() => {
		if (!selected) return

		const onKeyDown = ({ key }: KeyboardEvent) => {
			if (key === "Escape") closeModal()
		}

		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [selected, closeModal])

	if (!selected) return null

	return (
		<div className="modal">
			<button type="button" className="modal-backdrop" onClick={closeModal} aria-label="Close" />
			<div className="modal-content">
				<button type="button" className="modal-close" onClick={closeModal} aria-label="Close">
					x
				</button>
				<h1>{selected.label}</h1>
				<div>
					{selected.media.map((item, index) => {
						const { titleLabel, title, subtitleLabel, subtitle } = getMediaLabels(item)
						const link = getMediaLink(item)
						const image = <img src={getImageUrl(item.image)} alt={title} />
						return (
							<div key={`${item.date}-${item.image}`}>
								{index > 0 ? <hr /> : null}
								<div className="popup-album">
									{link ? (
										<a href={link} target="_blank" rel="noreferrer">
											{image}
										</a>
									) : (
										image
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
						)
					})}
				</div>
			</div>
		</div>
	)
}

export default Popup
