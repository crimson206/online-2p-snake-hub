import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  emoji: string;
  title: string;
  description: ReactNode;
  to: string;
};

const FeatureList: FeatureItem[] = [
  {
    emoji: '🤖',
    title: 'AI 오케스트레이션 (TDA)',
    description: (
      <>
        매니저 세션 <code>snake-mgr</code> 가 설계·태스크 분해·배포를 맡고 워커
        세션에 구현을 위임. 커밋 작성 주체도 AI라, 커밋 히스토리 자체가 AI 개발의
        증거가 된다.
      </>
    ),
    to: '/docs/',
  },
  {
    emoji: '📦',
    title: 'MWD · 14 독립 저장소',
    description: (
      <>
        모노레포가 아니라 기능마다 독립 GitLab 저장소로 분리. publish 경계가 레이어
        격리를 물리적으로 강제한다. 저장소·버전·URL 전체를 지도로 정리했다.
      </>
    ),
    to: '/docs/repo-map',
  },
  {
    emoji: '🔬',
    title: '레이어 격리 증거',
    description: (
      <>
        <code>cscan</code> 으로 126 커밋 / 14 repo를 분석 —{' '}
        <b>core·engine이 온라인 재구축 전체를 커밋 0으로 통과</b>했다는 정량 증거를
        해시까지 인용해 공개.
      </>
    ),
    to: '/docs/layering-evidence',
  },
];

function Feature({emoji, title, description, to}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.card}>
        <div className={styles.cardEmoji} role="img" aria-label={title}>
          {emoji}
        </div>
        <div className="text--left padding-horiz--md">
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
          <Link to={to}>자세히 보기 →</Link>
        </div>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
