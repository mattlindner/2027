import type { Media } from "../media"

export type MediaType = Media["type"]

export const MEDIA_TYPES: MediaType[] = ["music", "film", "concert", "place"]

export const TARGETS: Record<MediaType, number> = {
	music: 12,
	film: 4,
	concert: 1,
	place: 1,
}

export const GROUP_LABELS: Record<MediaType, string> = {
	music: "Albums",
	film: "Films",
	concert: "Concerts",
	place: "Places",
}

export const ICONS: Record<MediaType, string> = {
	music: "🎵",
	film: "🎥",
	concert: "🎤",
	place: "🗺️",
}
