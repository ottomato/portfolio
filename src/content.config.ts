import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const home = defineCollection({
	loader: glob({ pattern: 'home.md', base: './src/content/home' }),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			siteName: z.string().optional(),
			tagline: z.string(),
			enterLabel: z.string().default('Categorieën'),
			heroSlides: z
				.array(
					z.object({
						image: image(),
						alt: z.string().default(''),
					}),
				)
				.default([]),
			introImages: z
				.array(
					z.object({
						image: image(),
						alt: z.string().default(''),
					}),
				)
				.default([]),
		}),
});

const about = defineCollection({
	loader: glob({ pattern: 'about.md', base: './src/content/about' }),
	schema: ({ image }) =>
		z.object({
			title: z.string().default('Over mij'),
			portrait: image(),
			portraitAlt: z.string(),
			email: z.string().optional(),
			instagram: z.string().optional(),
		}),
});

const categories = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/categories' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().default(''),
			order: z.number().default(0),
			image: image(),
			imageAlt: z.string().default(''),
		}),
});

const projects = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			category: z.string(),
			description: z.string().default(''),
			order: z.number().default(0),
			cover: image(),
			coverAlt: z.string().default(''),
			photos: z
				.array(
					z.object({
						image: image(),
						alt: z.string().default(''),
						caption: z.string().default(''),
					}),
				)
				.default([]),
		}),
});

export const collections = { home, about, categories, projects };
