// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

const repo = 'https://github.com/melihmuratpesmen/expo-ai-assistant';
const site = 'https://melihmuratpesmen.github.io';
const base = '/expo-ai-assistant';

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: 'expo-ai-assistant',
      plugins: [
        // Fails the build on broken internal links. The demo is a separate static app.
        starlightLinksValidator({ exclude: [`${base}/demo/`, `${base}/demo/**`] }),
      ],
      description:
        'AI chat UI kit for Expo & React Native: bring your own backend, stream replies, render tool calls, and ship it as a full page, floating button, bottom sheet or modal.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: repo },
        { icon: 'npm', label: 'npm', href: 'https://www.npmjs.com/package/expo-ai-assistant' },
      ],
      editLink: { baseUrl: `${repo}/edit/main/website/` },
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/docs.css',
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}${base}/og.png` } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${site}${base}/og.png` } },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            'getting-started/introduction',
            'getting-started/installation',
            'getting-started/quick-start',
          ],
        },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'Recipes', items: [{ autogenerate: { directory: 'recipes' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        {
          label: 'More',
          items: [
            'comparison',
            // Starlight prefixes internal sidebar links with `base` itself.
            { label: 'Live demo', link: '/demo/', attrs: { target: '_blank' } },
            { label: 'Changelog', link: `${repo}/blob/main/CHANGELOG.md` },
          ],
        },
      ],
    }),
  ],
});
