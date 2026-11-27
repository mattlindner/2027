interface BaseMedia {
	image: string
	date: string
}

export interface Music extends BaseMedia {
	type: "music"
	rym: string
	artist: string
	album: string
}

export interface Film extends BaseMedia {
	type: "film"
	rym: string
	title: string
	director: string
}

export interface Concert extends BaseMedia {
	type: "concert"
	title: string
	subtitle: string
	link?: string
}

export interface Place extends BaseMedia {
	type: "place"
	title: string
	subtitle: string
	link?: string
}

export type Media = Music | Film | Concert | Place

export type MediaData = Media[]

const value: MediaData
export default value
