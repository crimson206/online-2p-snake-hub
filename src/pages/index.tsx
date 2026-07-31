import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

// TODO: 실제 게임 스크린샷/GIF으로 교체 예정. 현재는 게임 룩을 흉내낸 CSS/SVG 목업.
function GameMockup() {
  const cell = 20; // grid 20px
  const w = 320;
  const h = 220;
  // P1(Green) 뱀 세그먼트
  const p1 = [
    [3, 5],
    [4, 5],
    [5, 5],
    [6, 5],
    [7, 5],
  ];
  // P2(Blue) 뱀 세그먼트
  const p2 = [
    [12, 7],
    [11, 7],
    [10, 7],
    [9, 7],
  ];
  const foods = [
    [9, 3],
    [5, 9],
  ];
  return (
    <div className={styles.mockupWrap} aria-label="Online 2P Snake gameplay mockup">
      <div className={styles.scoreboard}>
        <span className={styles.scoreP1}>● P1 &nbsp;07</span>
        <span className={styles.scoreTick}>2P · Online</span>
        <span className={styles.scoreP2}>04 &nbsp;P2 ●</span>
      </div>
      <svg
        className={styles.board}
        viewBox={`0 0 ${w} ${h}`}
        width="100%"
        role="img">
        <rect x="0" y="0" width={w} height={h} fill="#0b0f14" />
        {/* grid */}
        {Array.from({length: w / cell + 1}).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * cell}
            y1={0}
            x2={i * cell}
            y2={h}
            stroke="#16202b"
            strokeWidth={1}
          />
        ))}
        {Array.from({length: h / cell + 1}).map((_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            y1={i * cell}
            x2={w}
            y2={i * cell}
            stroke="#16202b"
            strokeWidth={1}
          />
        ))}
        {/* foods */}
        {foods.map(([x, y], i) => (
          <circle
            key={`f${i}`}
            cx={x * cell + cell / 2}
            cy={y * cell + cell / 2}
            r={cell / 2 - 3}
            fill="#ff3b3b"
          />
        ))}
        {/* P1 green */}
        {p1.map(([x, y], i) => (
          <rect
            key={`p1${i}`}
            x={x * cell + 2}
            y={y * cell + 2}
            width={cell - 4}
            height={cell - 4}
            rx={4}
            fill={i === p1.length - 1 ? '#7CFFB2' : '#22c55e'}
          />
        ))}
        {/* P2 blue */}
        {p2.map(([x, y], i) => (
          <rect
            key={`p2${i}`}
            x={x * cell + 2}
            y={y * cell + 2}
            width={cell - 4}
            height={cell - 4}
            rx={4}
            fill={i === 0 ? '#7CC7FF' : '#3b82f6'}
          />
        ))}
      </svg>
      <div className={styles.mockupCaption}>
        800×600 · grid 20px · tick 150ms · 권위 서버(GameDO)
      </div>
    </div>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--dark', styles.heroBanner)}>
      <div className={clsx('container', styles.heroInner)}>
        <div className={styles.heroText}>
          <p className={styles.heroEyebrow}>MWD 케이스 스터디</p>
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroTagline}>
            중간 규모의 실전 프로젝트(실시간 온라인 멀티플레이 게임)를 AI
            오케스트레이션 + MWD(Multi-package Workspace Development)로
            설계·구현·배포한 개발 케이스 스터디.
          </p>
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              href="https://snake.microwiseai.com"
              target="_blank"
              rel="noopener noreferrer">
              🎮 게임하러 가기
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/docs/">
              개발기 보기
            </Link>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <GameMockup />
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="중간 규모 실전 프로젝트를 AI 오케스트레이션 + MWD로 설계·구현·배포한 케이스 스터디. 실시간 온라인 멀티플레이 스네이크를 소재로 14개 독립 저장소의 레이어 격리·도구 체계·자동화 프롬프트를 공개한다.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
