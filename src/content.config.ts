import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const dogBreeds = defineCollection({
	loader: glob({ base: './src/content/dog-breeds', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		image: z.string(),
	}),
});

const catBreeds = defineCollection({
	loader: glob({ base: './src/content/cat-breeds', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		image: z.string(),
	}),
});

export const collections = { blog, dogBreeds, catBreeds };
