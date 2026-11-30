import { careerTotal } from './career.js'

const profile = {
  name: '이형화',
  role: 'WEB PUBLISHER · UX/UI DEVELOPER',
  stats: [
    { icon: 'mail', label: '이메일', value: 'leehx78@gmail.com', href: 'mailto:leehx78@gmail.com' },
  ],
  action: 'Contact',
  greetings: ['안녕하세요!'],
}

const contacts = [
  {
    type: 'email',
    icon: 'mail',
    label: 'Email',
    value: 'leehx78@gmail.com',
    href: 'mailto:leehx78@gmail.com',
  },
  {
    type: 'phone',
    icon: 'call',
    label: 'Phone',
    value: '010-8914-0203',
    href: 'tel:+821089140203',
  },
  {
    type: 'github',
    icon: 'code',
    label: 'GitHub',
    value: 'Kuhaland/kuhaland.github.io',
    href: 'https://github.com/Kuhaland/kuhaland.github.io',
    external: true,
  },
  {
    type: 'site',
    icon: 'language',
    label: 'Portfolio',
    value: 'kuhaland.github.io',
    href: 'https://kuhaland.github.io',
    external: true,
  },
  {
    type: 'location',
    icon: 'place',
    label: 'Location',
    value: 'Seoul, Korea',
  },
]

export const menu = [
  {
    id: 'about',
    label: '소개',
    labelEn: 'About',
    icon: 'person',
    headline: '디자인을 읽는 퍼블리셔, 구조를 짓는 UX·UI 개발자',
    summary:
      '보기 좋은 화면을 넘어, 오래 관리할 수 있는 화면을 만드는 웹퍼블리셔 이형화입니다.',
    badge: 'AI 활용 가능',
    keywords: ['웹표준·접근성', '반응형 웹', '컴포넌트 설계', '멀티 프레임워크 대응'],
    profile,
  },
  {
    id: 'profile',
    label: '프로필',
    labelEn: 'Profile',
    icon: 'badge',
    headline:
      '디자인과 퍼블리싱을 모두 해 본 덕분에, 디자이너가 그린 화면의 의도를 빠르게 알아챕니다. 화면을 만들 때는 누구나 불편 없이 쓸 수 있는지, 나중에 고치기 쉬운지를 먼저 생각합니다. 디자이너와 개발자 사이에서 서로의 이야기를 이어 주는 일을 좋아합니다.',
    name: '이형화',
    role: 'Web Publisher · UX/UI Developer',
    showBubble: false,
    greetings: [
      '반가워요, 이형화예요!',
      '디자인도 해 보고, 지금은 퍼블리싱을 하고 있어요.',
      '디자이너가 그린 화면, 의도까지 살려서 옮겨 볼게요.',
      '누구나 편하게 쓰는 화면이 제 목표예요.',
      '요즘은 AI랑 같이 일하는 재미에 빠져 있어요.',
      '궁금한 게 있으면 편하게 말 걸어 주세요!',
    ],
    availability: ['협업 가능', '원격·하이브리드 근무', '사이드 프로젝트 환영'],
    detail:
      '디자인에서 출발해 퍼블리싱까지, 화면이 만들어지는 전 과정을 직접 경험해 온 웹퍼블리셔 이형화입니다. 디자인에 대한 이해를 갖춘 퍼블리셔로서, 눈에 보이는 완성도와 눈에 보이지 않는 코드 품질을 함께 책임집니다.',
    highlights: [
      {
        label: '총 경력',
        value: `${careerTotal} · 2008.10 ~ 재직중 (주식회사 스마트스코어)`,
      },
      {
        label: '전문 분야',
        value: '반응형 웹 / 웹표준 / 웹접근성 / 크로스브라우징',
      },
      {
        label: '핵심 강점',
        value: '재사용 가능한 공통 컴포넌트 설계, 코드 표준화, AI 도구를 활용한 작업 효율화',
      },
      {
        label: '협업 역량',
        value: '디자인 의도 해석 및 개발 연계, 팀 리딩 및 퍼블리싱 품질 관리',
      },
    ],
    outro:
      '국내외 ERP 및 자사 서비스의 장기 운영 경험을 통해, 처음 만드는 완성도만큼 오래 관리하는 지속가능성까지 고려한 코드를 지향합니다.',
    strengths: [
      'GUI 설계',
      '반응형 웹',
      '웹표준/웹접근성',
      '컴포넌트 기반 퍼블리싱',
      'UI/UX 기획 이해',
      'AI 활용 퍼블리싱',
    ],
    skills: [
      { group: 'Markup & Style', items: ['HTML', 'HTML5', 'CSS', 'CSS3', 'SCSS', 'SASS', 'Bootstrap', 'Material', 'Tailwind CSS'] },
      { group: 'Frontend', items: ['JavaScript', 'jQuery', 'Vue.js', 'JSP', 'PHP'] },
      { group: 'Collaboration', items: ['Git', 'GitLab', 'GitHub', 'Jira'] },
      { group: 'Tools', items: ['VSCode', 'IntelliJ', 'MySQL Workbench'] },
      { group: 'Cloud', items: ['AWS', 'OCI'] },
      { group: 'AI', items: ['Claude Code', 'Figma MCP', 'Context Engineering'] },
    ],
  },
  {
    id: 'career',
    label: '경력',
    labelEn: 'Career',
    icon: 'work_history',
  },
  {
    id: 'work',
    label: '작업',
    labelEn: 'Work',
    icon: 'palette',
    detail:
      '반응형 웹, 디자인 시스템, 인터랙티브 랜딩 페이지 등 폭넓은 프로젝트를 진행했습니다. 컴포넌트 단위의 재사용 가능한 UI 설계와 성능 최적화에 강점이 있으며, 기획부터 배포까지 전 과정을 아우르는 경험을 쌓아왔습니다. 사용자의 목적을 빠르게 달성하도록 돕는 화면을 만드는 데 집중합니다.',
  },
  {
    id: 'contact',
    label: '연락처',
    labelEn: 'Contact',
    icon: 'mail',
    headlineEn: "Let's work together",
    headline: '함께 만들어요',
    intro:
      '새로운 프로젝트, 협업 제안, 가벼운 안부까지 모두 환영합니다. 편한 채널로 연락 주시면 확인하는 대로 답변드리겠습니다.',
    detail:
      '새로운 프로젝트, 협업, 혹은 그냥 안부 인사도 환영합니다. 이메일이나 소셜 채널을 통해 편하게 연락 주시면 빠르게 답변드리겠습니다. 좋은 아이디어는 대화에서 시작된다고 믿어요.',
    contacts,
  },
]
