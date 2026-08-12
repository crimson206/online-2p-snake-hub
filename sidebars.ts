import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Online 2P Snake — 기술 문서 사이드바.
 * 단일 카테고리 '개발기 (Behind the Build)' 안에 개발 문서를 순서대로 배치.
 */
const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: '개발기 (Behind the Build)',
      collapsible: false,
      collapsed: false,
      items: [
        'overview',
        'architecture',
        'repo-map',
        'layering-evidence',
        'mwd-toolchain',
        'ai-opponent',
        'about-game',
      ],
    },
  ],
};

export default sidebars;
