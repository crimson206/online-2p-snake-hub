import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Online 2P Snake',
  tagline: '실전 프로젝트를 AI 오케스트레이션 + MWD로 개발한 케이스 스터디 (14 repos)',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://crimson206.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/online-2p-snake-hub/',
  trailingSlash: false,

  // GitHub pages deployment config.
  organizationName: 'crimson206', // GitHub org/user name.
  projectName: 'online-2p-snake-hub', // repo name.

  onBrokenLinks: 'throw',
  markdown: {
    // Parse .md as CommonMark (allows HTML comment placeholders like
    // <!-- screenshot: ready -->), .mdx as MDX.
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang.
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl:
            'https://github.com/crimson206/online-2p-snake-hub/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Social card (og:image / twitter image). PNG 래스터 도구 부재로 SVG 사용.
    image: 'img/social-card.svg',
    metadata: [
      {
        name: 'description',
        content:
          'Online 2P Snake — AI 에이전트가 TDA와 MWD로 설계·구현·배포한 실시간 멀티플레이 스네이크. 14개 독립 저장소, 권위 서버(Durable Objects) 기반.',
      },
      {
        name: 'keywords',
        content:
          'MWD, AI orchestration, multiplayer snake, Durable Objects, Cloudflare, TDA',
      },
      {property: 'og:type', content: 'website'},
      {name: 'twitter:card', content: 'summary_large_image'},
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Online 2P Snake',
      logo: {
        alt: 'MicrowiseAI · Online 2P Snake',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: '개발기',
        },
        {
          href: 'https://snake.microwiseai.com',
          label: '🎮 Play',
          position: 'right',
        },
        {
          href: 'https://github.com/crimson206/online-2p-snake-hub',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '문서',
          items: [
            {
              label: '개발 개요',
              to: '/docs/',
            },
            {
              label: '저장소 지도',
              to: '/docs/repo-map',
            },
          ],
        },
        {
          title: '플레이 · 소스',
          items: [
            {
              label: '🎮 게임하러 가기',
              href: 'https://snake.microwiseai.com',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/crimson206/online-2p-snake-hub',
            },
          ],
        },
        {
          title: 'MicrowiseAI',
          items: [
            {
              label: 'AI-Native Development Tools',
              href: 'https://microwiseai.com',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} <a href="https://microwiseai.com" target="_blank" rel="noopener noreferrer">MicrowiseAI</a> · Online 2P Snake. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
