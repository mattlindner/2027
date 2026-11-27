import type { Media } from "../media"

export const getMediaLabels = (media: Media) => {
	if (media.type === "film") {
		return {
			titleLabel: "Film",
			title: media.title,
			subtitleLabel: "Director",
			subtitle: media.director,
		}
	}
	if (media.type === "concert") {
		return {
			titleLabel: "Concert",
			title: media.title,
			subtitleLabel: "Where",
			subtitle: media.subtitle,
		}
	}
	if (media.type === "place") {
		return {
			titleLabel: "Place",
			title: media.title,
			subtitleLabel: "Where",
			subtitle: media.subtitle,
		}
	}
	return {
		titleLabel: "Album",
		title: media.album,
		subtitleLabel: "Artist",
		subtitle: media.artist,
	}
}

// Music and films link to RYM; concerts and places link only if a link was given.
export const getMediaLink = (media: Media): string | undefined => (media.type === "music" || media.type === "film" ? media.rym : media.link)

export const getImageUrl = (image: string) => `${import.meta.env.BASE_URL}${image}`
