import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const home = defineCollection({
	loader: glob({ pattern: 'home.md', base: './src/content/home' }),
	schema: z.object({
		name: z.string(),
		siteName: z.string().optional(),
		tagline: z.string(),
		enterLabel: z.string().default('Enter the gallery'),
	}),
});

const about = defineCollection({
	loader: glob({ pattern: 'about.md', base: './src/content/about' }),
	schema: ({ image }) =>
		z.object({
			title: z.string().default('About'),
			portrait: image(),
			portraitAlt: z.string(),
			email: z.string().optional(),
			instagram: z.string().optional(),
		}),
});

const photos = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/photos' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			alt: z.string(),
			caption: z.string().default(''),
			date: z.coerce.date(),
			order: z.number().default(0),
			featured: z.boolean().default(false),
			image: image(),
		}),
});

export const collections = { home, about, photos };
