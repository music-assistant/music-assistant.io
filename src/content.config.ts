import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { blogSchema } from 'starlight-blog/schema'

/**
 * The sections of the plugin list at the bottom of /plugins/, in the order
 * they appear there. A plugin page joins the list by naming one of these as
 * its `pluginGroup`. See PluginList.astro.
 */
export const PLUGIN_GROUPS = [
	{ id: 'discover', title: 'Finding something to play' },
	{ id: 'incoming', title: 'Playing to Music Assistant from something else' },
	{ id: 'shared', title: 'Listening with other people' },
	{ id: 'visuals', title: 'Enhancing with lights and visuals' },
	{ id: 'scrobbling', title: 'Reporting what you played' },
	{ id: 'other-systems', title: 'Connecting to other systems' },
	{ id: 'diagnostics', title: 'Diagnostics' },
] as const;

const pluginGroupIds = PLUGIN_GROUPS.map((group) => group.id) as unknown as [
	string,
	...string[],
];

export const collections = {
	/**
	 * The link-in-bio page's data file, src/data/bio.yml. Its rules are
	 * checked by src/utils/bio.mjs, which names the item at fault, so the
	 * schema here accepts any map.
	 */
	bio: defineCollection({
		loader: glob({ base: './src/data', pattern: 'bio.yml' }),
		schema: z.object({}).passthrough(),
	}),
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: (context) => blogSchema(context).extend({
				/**
				 * If set, the post is a crosspost and its blog card says where it
				 * is shared from. See components/marketing/BlogCard.astro.
				 */
				crosspostSource: z.string().optional(),
				/**
				 * Set on a plugin page to put it in the list on the Plugins
				 * overview, in this group. The name and the line beside it there
				 * are the page's own title and description. See PluginList.astro.
				 */
				pluginGroup: z.enum(pluginGroupIds).optional(),
				/**
				 * Turns on the banner at the top of every page, linking to this
				 * post. Only the newest post with a banner is shown. See
				 * src/data/site-banner.ts. The same field works on
				 * home-assistant.io and esphome.io.
				 */
				sitewide_banner: z
					.union([
						z.literal('security'),
						z.object({
							type: z.literal('security'),
							/** Bold start of the banner. Defaults to the post title. */
							title: z.string().optional(),
							/** One short sentence after the title. */
							message: z.string().optional(),
							/** The last day the banner is shown, in UTC. */
							until: z.coerce.date().optional(),
						}),
					])
					.optional(),
				/**
				 * A live post, updated as an event develops with `live-update`
				 * blocks. See src/utils/live-updates.mjs.
				 */
				live: z.boolean().optional(),
				/** Whether a live post's event is ongoing or resolved. */
				status: z.enum(['ongoing', 'resolved']).optional(),
			}),
		}),
	}),
};
