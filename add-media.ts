import fs from "node:fs/promises"
import { input, select } from "@inquirer/prompts"
import deburr from "lodash.deburr"
import sharp from "sharp"
import agent from "superagent"
import media, { type Concert, type Film, type Media, type Music, type Place } from "./src/media"

/* ============================
   Constants
============================ */

const IMAGE_SIZE = 500
const IMAGE_QUALITY = 100
const PUBLIC_DIR = "./public"
const MEDIA_PATH = "./src/media/index.json"
const urlRegex = /^(https?):\/\/[^\s/$.?#].[^\s]*$/i
const dateRegex = /^\d{4}-\d{2}-\d{2}$/

/* ============================
   String Helpers
============================ */

function toKebabCase(str: string): string {
	return deburr(str).toLowerCase().trim().replace(/[:/.]/g, "").replace(/\s+/g, "-")
}

const toTitleCase = (s: string | undefined): string | undefined =>
	s
		?.replace(/[-_]/g, " ")
		.split(" ")
		.map((w) => w[0]?.toUpperCase() + w.slice(1).toLowerCase())
		.join(" ")

const getUrlParts = (url: string) => new URL(url).pathname.split("/").filter(Boolean)

/* ============================
   Image Helper
============================ */

async function promptAndSaveImage(filename: string, resize: { width?: number; height: number }) {
	const imageUrl = await input({
		message: "Enter an image url:",
		validate: (v) => urlRegex.test(v),
		required: true,
	})

	const buffer = await agent
		.get(imageUrl)
		.buffer(true)
		.parse(agent.parse.image)
		.then((r) => r.body)

	await sharp(buffer).resize(resize.width, resize.height).jpeg({ quality: IMAGE_QUALITY }).toFile(`${PUBLIC_DIR}/${filename}`)
}

/* ============================
   Entry Creators
============================ */

async function createFilmEntry(rym: string, urlParts: string[], date: string): Promise<Film> {
	const filmTitle = await input({
		message: "Enter the film title:",
		default: toTitleCase(urlParts.at(-1)),
		required: true,
	})

	const director = await input({
		message: "Enter the director:",
		required: true,
	})

	const filename = `film-${toKebabCase(filmTitle)}.jpg`

	await promptAndSaveImage(filename, { height: IMAGE_SIZE })

	return {
		date,
		type: "film",
		rym,
		title: filmTitle,
		director,
		image: filename,
	}
}

async function createMusicEntry(rym: string, urlParts: string[], date: string): Promise<Music> {
	const artist = await input({
		message: "Enter the artist:",
		default: toTitleCase(urlParts.at(-2)),
		required: true,
	})

	const album = await input({
		message: "Enter the album:",
		default: toTitleCase(urlParts.at(-1)),
		required: true,
	})

	const filename = `music-${toKebabCase(album)}_${toKebabCase(artist)}.jpg`

	await promptAndSaveImage(filename, {
		width: IMAGE_SIZE,
		height: IMAGE_SIZE,
	})

	return {
		date,
		type: "music",
		rym,
		artist,
		album,
		image: filename,
	}
}

// Concerts and "somewhere new" places share the same fields: a title, a subtitle, an optional link and an image.
async function createConcertOrPlaceEntry(type: "concert" | "place", date: string): Promise<Concert | Place> {
	const title = await input({
		message: type === "concert" ? "Enter the concert (artist or event):" : "Enter the place name:",
		required: true,
	})

	const subtitle = await input({
		message: type === "concert" ? "Enter the venue:" : "Enter the location (city, region, etc.):",
		required: true,
	})

	const link = await input({
		message: "Enter a link (optional, press enter to skip):",
		validate: (v) => v === "" || urlRegex.test(v),
	})

	const filename = `${type}-${toKebabCase(title)}.jpg`

	await promptAndSaveImage(filename, { height: IMAGE_SIZE })

	const entry = { date, type, title, subtitle, image: filename } as Concert | Place
	if (link) entry.link = link
	return entry
}

/* ============================
   Main
============================ */

const type = await select({
	message: "What are you adding?",
	choices: [
		{ name: "Album", value: "music" },
		{ name: "Film", value: "film" },
		{ name: "Concert", value: "concert" },
		{ name: "Somewhere new", value: "place" },
	],
})

const today = new Intl.DateTimeFormat("en-CA", {
	timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
}).format(new Date())

const date = await input({
	message: "Enter the date (YYYY-MM-DD):",
	default: today,
	validate: (v) => dateRegex.test(v) || "Use the format YYYY-MM-DD",
	required: true,
})

let newEntry: Media

if (type === "music" || type === "film") {
	const rym = await input({
		message: "Enter the RYM url:",
		validate: (v) => urlRegex.test(v),
		required: true,
	})

	const urlParts = getUrlParts(rym)
	newEntry = type === "film" ? await createFilmEntry(rym, urlParts, date) : await createMusicEntry(rym, urlParts, date)
} else {
	newEntry = await createConcertOrPlaceEntry(type, date)
}

await fs.writeFile(MEDIA_PATH, JSON.stringify([...media, newEntry], null, 4))
