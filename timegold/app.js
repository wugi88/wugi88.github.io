(() => {
  const LEGAL_LINKS = {
    en: {
      support: "https://bronzed-leotard-c66.notion.site/TimeGold-Support-FAQ-435d1363d57280a681a1e7f7a4d09652",
      privacy: "https://bronzed-leotard-c66.notion.site/TimeGold-Privacy-Policy-435d1363d57280f6b900fee570fabce5",
    },
    ko: {
      support: "https://bronzed-leotard-c66.notion.site/TimeGold-FAQ-435d1363d57280199c7fcfe303f3975b",
      privacy: "https://bronzed-leotard-c66.notion.site/TimeGold-435d1363d57280e283f2e817a9e0ac1b",
    },
    ja: {
      support: "https://bronzed-leotard-c66.notion.site/TimeGold-435d1363d5728063aef4d2875e6054c5",
      privacy: "https://bronzed-leotard-c66.notion.site/TimeGold-435d1363d572803da23af1678bfbcbec",
    },
    de: {
      support: "https://bronzed-leotard-c66.notion.site/TimeGold-Support-FAQ-435d1363d57280fda8b1c9096a9ed1c5",
      privacy: "https://bronzed-leotard-c66.notion.site/TimeGold-Datenschutzerkl-rung-435d1363d57280b4b641ca4ab86622b3",
    },
    "zh-Hant": {
      support: "https://bronzed-leotard-c66.notion.site/TimeGold-435d1363d5728082a22cfea6a5c0c392",
      privacy: "https://bronzed-leotard-c66.notion.site/TimeGold-435d1363d57280269963ecf64b622f67",
    },
  };

  const TRANSLATIONS = {
    en: {
      metaTitle: "TimeGold — Turn Focus Into Guilt-Free Rewards for iPhone, iPad & Mac",
      metaDesc:
        "Turn daily focus into spendable TimeGold. Pomodoro, Goal & Stopwatch timers with custom activity multipliers, self-chosen rewards, heatmap streaks, QR & AirDrop transfer, and private iCloud Sync.",
      nav: {
        features: "Features",
        showcase: "Gallery",
        why: "Why TimeGold",
        pricing: "Pricing",
        faq: "FAQ",
        download: "Download",
      },
      hero: {
        badge: "iPhone · iPhone Duo · iPad · Mac",
        titleLine1: "Turn Focus",
        titleLine2: "Into TimeGold.",
        subtitle:
          "Focus with Pomodoro, Goal, or Stopwatch modes, earn TimeGold with custom activity multipliers, and redeem your balance for guilt-free rewards — synced privately across every Apple device.",
        ctaPrimary: "Download on the App Store",
        ctaSecondary: "See It in Action",
        trust1: "No Account Required",
        trust2: "Private iCloud Sync",
        trust3: "iPhone · Duo · iPad · Mac",
        trust4: "EN · KO · JA · DE · 繁中",
      },
      features: {
        kicker: "MOTIVATION THAT ACTUALLY STICKS",
        title: "Every focused minute becomes a reward you earned",
        desc: "Designed natively for Apple platforms so building daily discipline feels calm, rewarding, and effortless across every screen.",
        f1Title: "3 Flexible Timer Modes & Multipliers",
        f1Desc:
          "Switch between Pomodoro, Goal Countdown, and Stopwatch in one tap. Assign custom multipliers to each activity — like Study ×1.0, Chores ×1.2, or Exercise ×0.8 — so harder tasks earn more TimeGold.",
        f1Chip1: "Pomodoro · Goal · Stopwatch",
        f1Chip2: "Custom Multipliers",
        f1Chip3: "Mid-Session Switching",
        f2Title: "Guilt-Free Reward Bank",
        f2Desc:
          "Create your own rewards — snacks, game time, movies, or self-care — and redeem earned TimeGold anytime with celebratory coupons and full redemption history.",
        f3Title: "Immersive Zen Focus Mode",
        f3Desc:
          "Automatically enter distraction-free full-screen focus with minimal, matte theme, or custom photo backdrops — paired with rich synthesized stereo completion chimes.",
        f4Title: "Heatmap Streaks, Analytics & QR Transfer",
        f4Desc:
          "Visualize daily goals, 30-day trends, activity ratios, and milestone badges. Want to share focus records across devices? Transfer sessions directly via serverless QR code or AirDrop with duplicate protection.",
        f4Chip1: "Focus Heatmap",
        f4Chip2: "Milestone Badges",
        f4Chip3: "QR & AirDrop Transfer",
        f5Title: "Built for Mac, iPhone Duo & iPad",
        f5Desc:
          "Native macOS sidebar, Menu Bar live pie timer, always-on-top Liquid Glass Mini Timer, keyboard shortcuts, and adaptive wide layouts for unfolded iPhone Duo and iPad.",
        f6Title: "Live Activities, Widgets & Clock-Grade Alarms",
        f6Desc:
          "Track active sessions on the Lock Screen and Dynamic Island, glance at daily goal Home Screen widgets, and never miss a break with reliable Clock-grade AlarmKit alerts.",
      },
      showcase: {
        kicker: "APPLE ECOSYSTEM EXPERIENCE",
        title: "Tailored for Mac, iPhone, iPhone Duo, and iPad",
        desc: "Explore real screenshots in your selected language. Click any screen to inspect full resolution.",
        macTab1: "Focus Timer",
        macTab2: "Calendar & Heatmap",
        macTab3: "Reward Store",
        macTab4: "Analytics",
        macTab5: "Dark Focus & Mini Timer",
        macCaptions: {
          timer: {
            title: "Calm Native Focus Workspace on Mac",
            desc: "Sculpted countdown dial, instant presets, keyboard shortcuts (⌘↩, ⌘1–5), and live TimeGold balance right in your sidebar.",
          },
          calendar: {
            title: "Monthly Focus Heatmap & QR Sharing",
            desc: "Track daily goals, 14-day streaks, and activity summaries side by side — or share logs instantly via QR code or AirDrop.",
          },
          rewards: {
            title: "Guilt-Free Reward Store & Redemption History",
            desc: "Turn banked focus hours into self-chosen rewards with instant redemption and complete balance tracking.",
          },
          analytics: {
            title: "Native 30-Day Trends & Activity Breakdown",
            desc: "See exactly where your focus went with Swift Charts, active days, streak records, and earned vs. spent insights.",
          },
          dark_focus: {
            title: "Dark Focus Mode & Always-On-Top Mini Timer",
            desc: "Stay in deep flow with quiet dimmed chrome and a floating Liquid Glass Mini Timer (⇧⌘M) that sits cleanly beside your work.",
          },
        },
        mobileCaptions: [
          "Focus Timer — Pomodoro, Goal & Stopwatch",
          "Zen Focus Mode — Distraction-Free Dark Canvas",
          "Reward Bank — Spend TimeGold Guilt-Free",
          "Calendar — Heatmap, Streak & QR Transfer",
          "Analytics — Activity Ratios & 30-Day Trends",
          "Themes & Sound — 6 Curated Palettes & Synth Chimes",
        ],
      },
      why: {
        kicker: "PRIVACY & POSITIVE HABITS",
        title: "Motivation without guilt, tracking, or subscriptions.",
        desc: "Most habit and timer apps lock basic charts behind recurring monthly fees and store your daily routine on third-party servers. TimeGold keeps everything yours.",
        tgSub: "Private · Positive · No Subscription",
        tg1: "All core features free — Pomodoro, Goal, Stopwatch, Rewards, Calendar & Analytics",
        tg2: "Zero accounts or external servers — syncs privately via your own Apple iCloud",
        tg3: "Serverless QR & AirDrop session transfer between any devices",
        tg4: "6 curated themes, Light/Dark mode, Zen Focus Mode & stereo synth chimes included",
        tg5: "Native macOS app with Menu Bar & Mini Timer — completely ad-free",
        tg6: "Optional one-time $2.99 Remove Ads upgrade with Family Sharing",
        otherTitle: "Typical Focus Apps",
        otherSub: "Account-Gated · Monthly Subscriptions",
        o1: "Require account sign-up and store your routine on external servers",
        o2: "Lock basic analytics, themes, or iCloud sync behind $5–$10/month paywalls",
        o3: "Punish missed sessions instead of rewarding real effort",
        o4: "No native macOS companion or awkward stretched mobile UI on tablets",
        o5: "No easy offline way to share focus time across devices",
        o6: "Recurring subscription fatigue for a simple daily timer",
      },
      pricing: {
        kicker: "SIMPLE, HONEST PRICING",
        title: "Free to focus. One-time option to go ad-free.",
        desc: "Every timer mode, theme, chart, widget, and Mac feature is unlocked from day one. Love TimeGold? Remove mobile banner ads forever with a single small purchase.",
        freeName: "TimeGold Free",
        freePrice: "$0",
        freeUnit: "All features unlocked · No sign-up",
        freeDesc: "Full productivity suite across iPhone, iPhone Duo, iPad, and Mac.",
        freeF1: "Unlimited Pomodoro, Goal & Stopwatch sessions + custom multipliers",
        freeF2: "Full Reward Store, Calendar Heatmap, 30-Day Analytics & Milestone Badges",
        freeF3: "6 themes, Zen Focus Mode, Widgets, Live Activities & QR Transfer",
        freeF4: "Private iCloud Sync + native macOS app (100% ad-free on Mac)",
        freeCta: "Download Free on App Store",
        proBadge: "ONE-TIME LIFETIME · FAMILY SHARING",
        proName: "Remove Ads Forever",
        proPrice: "$2.99",
        proUnit: "One-time purchase · No subscription",
        proDesc: "A distraction-free experience for you and your whole family, forever.",
        proF1: "Permanently removes all banner ads on iPhone, iPhone Duo & iPad",
        proF2: "Even cleaner bottom canvas across Timer, Calendar, Rewards & Analytics",
        proF3: "Apple Family Sharing enabled — one purchase covers your family group",
        proF4: "Restore anytime on any new Apple device with your Apple Account",
        proF5: "Directly supports indie development & future TimeGold updates",
        proCta: "Get TimeGold on App Store",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "How does the TimeGold activity multiplier work?",
        a1: "Every activity can have its own earning rate — for example, Study at ×1.0, Chores at ×1.2, or Exercise at ×0.8. When you focus for 25 minutes on Chores (×1.2), you automatically bank +30 minutes of spendable TimeGold toward your personal rewards.",
        q2: "How does QR & AirDrop Session Transfer work?",
        a2: "From the Calendar tab, tap Send to select one or more focus sessions and generate an instant QR code or AirDrop link. When anyone scans the QR code or opens the link, TimeGold opens directly and adds the shared time to their Time Bank — completely serverless with built-in duplicate-claim protection.",
        q3: "Does TimeGold sync across iPhone, iPad, and Mac?",
        a3: "Yes! TimeGold automatically syncs your activities, focus logs, rewards, themes, and daily goals through your private Apple iCloud account. No separate account sign-up is ever required.",
        q4: "Are all features available for free, or is there a subscription?",
        a4: "There is zero subscription. Every feature — Pomodoro, Goal, Stopwatch, Zen Focus Mode, all 6 themes, Heatmap Analytics, Widgets, Live Activities, QR Transfer, and the native macOS app — is free to use. You can optionally remove banner ads on iOS/iPadOS forever with a one-time $2.99 purchase (Family Sharing included).",
        q5: "What makes the Mac and iPhone Duo versions special?",
        a5: "TimeGold for Mac is built natively for macOS with a full sidebar dashboard, live Menu Bar pie timer, always-on-top Liquid Glass Mini Timer, and keyboard shortcuts. On iPhone Duo and iPad, TimeGold adapts seamlessly to wide and unfolded displays with comfortable multi-column layouts.",
        q6: "Which languages does TimeGold support?",
        a6: "TimeGold is fully localized in 5 languages: English, Korean (한국어), Japanese (日本語), German (Deutsch), and Traditional Chinese (繁體中文).",
      },
      bottomCta: {
        title: "Turn every focused minute into guilt-free gold.",
        desc: "Download TimeGold free on iPhone, iPhone Duo, iPad, and Mac. No account, no subscription — just calm, rewarding focus.",
      },
      footer: {
        tagline: "Focus Timer & Guilt-Free Reward Bank for iPhone, iPhone Duo, iPad & Mac.",
        appStore: "App Store",
        support: "Support",
        privacy: "Privacy",
        eula: "Terms (EULA)",
        sibling: "VoiceGold",
        contact: "Contact",
      },
    },

    ko: {
      metaTitle: "TimeGold — 집중을 죄책감 없는 보상으로 바꾸는 시간 은행 (iPhone · iPad · Mac)",
      metaDesc:
        "뽀모도로·목표 타이머·스톱워치로 집중 시간을 타임골드로 적립하고, 내가 정한 보상으로 교환하세요. 집중 히트맵, QR·AirDrop 전송, iCloud 자동 동기화까지 iPhone·iPhone Duo·iPad·Mac을 완벽 지원합니다.",
      nav: {
        features: "주요 기능",
        showcase: "미리보기",
        why: "특장점",
        pricing: "가격",
        faq: "자주 묻는 질문",
        download: "다운로드",
      },
      hero: {
        badge: "iPhone · iPhone Duo · iPad · Mac",
        titleLine1: "오늘의 집중을",
        titleLine2: "타임골드로 저축하세요.",
        subtitle:
          "뽀모도로, 목표 타이머, 스톱워치로 집중하고 활동별 배율로 타임골드를 자동 적립하세요. 쌓인 시간으로 내가 정한 보상을 죄책감 없이 누릴 수 있습니다.",
        ctaPrimary: "App Store에서 다운로드",
        ctaSecondary: "화면 둘러보기",
        trust1: "회원가입 없음",
        trust2: "프라이빗 iCloud 동기화",
        trust3: "iPhone · Duo · iPad · Mac",
        trust4: "한국어 · EN · JA · DE · 繁中",
      },
      features: {
        kicker: "꾸준함이 즐거워지는 습관 설계",
        title: "집중한 1분 1초가 내가 누릴 보상이 됩니다",
        desc: "Apple 생태계에 최적화되어 어떤 기기에서도 차분하고 즐겁게 집중 루틴을 이어갈 수 있습니다.",
        f1Title: "3가지 타이머 모드 & 활동별 배율",
        f1Desc:
          "뽀모도로, 목표 카운트다운, 스톱워치를 한 번에 전환하세요. 공부 ×1.0, 집안일 ×1.2, 운동 ×0.8처럼 활동마다 배율을 설정해 더 힘든 일일수록 더 많은 타임골드를 적립할 수 있습니다.",
        f1Chip1: "뽀모도로 · 목표 · 스톱워치",
        f1Chip2: "활동별 커스텀 배율",
        f1Chip3: "세션 중 활동 변경",
        f2Title: "죄책감 없는 셀프 보상 은행",
        f2Desc:
          "특별한 간식, 게임 시간, 영화 감상, 셀프 쇼핑 등 나만의 보상을 등록하세요. 모아둔 타임골드로 언제든 당당하게 교환하고 쿠폰과 사용 내역을 기록할 수 있습니다.",
        f3Title: "몰입형 Zen 포커스 모드",
        f3Desc:
          "타이머 시작과 동시에 방해 요소 없는 전체화면 집중 모드로 전환됩니다. 미니멀·매트 테마·나만의 사진 배경과 고품격 스테레오 신스 완료 알람이 집중의 마무리를 빛내줍니다.",
        f4Title: "집중 히트맵, 통계 & QR 전송",
        f4Desc:
          "일일 목표 링, 30일 트렌드 차트, 활동별 비중과 마일스톤 배지를 한눈에 확인하세요. 집중 기록을 다른 기기나 상대방에게 나누고 싶을 때는 서버 없는 QR 코드·AirDrop으로 바로 보낼 수 있습니다.",
        f4Chip1: "월간 집중 히트맵",
        f4Chip2: "마일스톤 배지",
        f4Chip3: "QR · AirDrop 전송",
        f5Title: "Mac · iPhone Duo · iPad 전용 설계",
        f5Desc:
          "네이티브 macOS 사이드바, 메뉴바 실시간 파이 타이머, 항상 위에 떠 있는 Liquid Glass 미니 타이머, 그리고 펼친 iPhone Duo와 iPad의 대화면 2단 레이아웃을 완벽하게 지원합니다.",
        f6Title: "라이브 액티비티, 위젯 & 시계급 알람",
        f6Desc:
          "잠금 화면과 Dynamic Island에서 남은 시간을 바로 확인하고, 홈 화면 위젯과 AlarmKit 기반의 놓치지 않는 완료 알람으로 집중 리듬을 지켜줍니다.",
      },
      showcase: {
        kicker: "APPLE ECOSYSTEM EXPERIENCE",
        title: "Mac, iPhone, iPhone Duo, iPad 어디서나 자연스럽게",
        desc: "선택한 언어로 촬영된 실제 앱 화면을 확인해 보세요. 이미지를 클릭하면 고해상도로 크게 볼 수 있습니다.",
        macTab1: "집중 타이머",
        macTab2: "캘린더 & 히트맵",
        macTab3: "보상 스토어",
        macTab4: "기록 및 차트",
        macTab5: "다크 포커스 & 미니 타이머",
        macCaptions: {
          timer: {
            title: "Mac에 최적화된 차분한 집중 워크스페이스",
            desc: "선명한 카운트다운 링, 키보드 단축키(⌘↩, ⌘1–5), 사이드바에서 바로 확인하는 잔액과 오늘 목표까지.",
          },
          calendar: {
            title: "월간 히트맵과 QR 공유를 한 화면에서",
            desc: "14일 연속 달성 스트릭, 일일 목표, 시간대별 상세 기록을 쾌적한 2단 레이아웃으로 확인하세요.",
          },
          rewards: {
            title: "모은 시간으로 누리는 보상 스토어",
            desc: "적립된 타임골드 잔액과 보상을 깔끔하게 관리하고, 원클릭으로 사용 및 히스토리를 기록합니다.",
          },
          analytics: {
            title: "30일 집중 트렌드 & 활동별 분석 대시보드",
            desc: "총 투자 시간, 적립/사용 내역, 활동별 비중과 연속 달성 통계를 macOS 네이티브 차트로 살펴보세요.",
          },
          dark_focus: {
            title: "다크 집중 화면 & 항상 위 플로팅 미니 타이머",
            desc: "작업 흐름을 방해하지 않는 조용한 다크 포커스와 Liquid Glass 미니 타이머(⇧⌘M)로 몰입을 유지하세요.",
          },
        },
        mobileCaptions: [
          "집중 타이머 — 뽀모도로 · 목표 · 스톱워치",
          "Zen 포커스 모드 — 방해 없는 다크 몰입 화면",
          "보상 스토어 — 죄책감 없이 누리는 셀프 보상",
          "캘린더 — 월간 히트맵 · 14일 스트릭 · QR 전송",
          "기록 및 차트 — 활동별 비중 · 30일 집중 트렌드",
          "테마 & 사운드 — 6가지 감성 테마 · 입체 완료 알람",
        ],
      },
      why: {
        kicker: "프라이버시 & 긍정적 습관",
        title: "구독 부담도, 계정 수집도 없이 오직 집중에만.",
        desc: "기본 차트나 동기화까지 매달 구독료를 요구하는 앱들과 달리, TimeGold는 핵심 기능을 모두 무료로 열고 모든 기록을 내 기기와 iCloud에만 안전하게 보관합니다.",
        tgSub: "프라이빗 · 긍정적 동기부여 · 구독 없음",
        tg1: "뽀모도로·목표·스톱워치·보상·캘린더·통계 등 모든 핵심 기능 무료",
        tg2: "회원가입·외부 서버 전송 0% — 내 Apple iCloud로만 프라이빗 동기화",
        tg3: "어느 기기와도 바로 주고받는 서버리스 QR · AirDrop 전송",
        tg4: "6가지 감성 테마, 다크 모드, Zen 포커스, 스테레오 신스 사운드 기본 제공",
        tg5: "메뉴바·미니 타이머 탑재 네이티브 macOS 앱 (Mac 광고 완전 없음)",
        tg6: "선택형 평생 광고 제거 1회 결제($2.99 / ₩4,400 · 가족 공유 지원)",
        otherTitle: "일반 타이머 · 습관 앱",
        otherSub: "계정 필수 · 매월 정기 구독",
        o1: "회원가입을 요구하며 개인 루틴 데이터를 외부 서버에 저장",
        o2: "기본 통계, 테마, 기기 동기화까지 월 5,000~12,000원 정기 결제 필요",
        o3: "실패 시 패널티 중심 구조로 스트레스와 죄책감 유발",
        o4: "Mac 전용 앱이 없거나 태블릿·폴더블에서 어색하게 늘어난 UI",
        o5: "기기 간에 간편하게 집중 시간을 넘겨줄 오프라인 방법 부재",
        o6: "단순한 타이머 앱에 매달 빠져나가는 구독 피로감",
      },
      pricing: {
        kicker: "투명하고 합리적인 가격",
        title: "모든 기능은 무료. 광고 제거는 단 한 번만.",
        desc: "타이머, 테마, 차트, 위젯, Mac 앱까지 첫날부터 제한 없이 사용할 수 있습니다. 모바일 배너 광고만 없애고 싶다면 부담 없는 1회 결제로 평생 깔끔하게 이용해 보세요.",
        freeName: "TimeGold 무료",
        freePrice: "₩0",
        freeUnit: "모든 핵심 기능 포함 · 회원가입 없음",
        freeDesc: "iPhone, iPhone Duo, iPad, Mac 전 기기에서 제한 없이 시작하세요.",
        freeF1: "뽀모도로·목표·스톱워치 무제한 + 활동별 커스텀 배율",
        freeF2: "보상 스토어, 월간 히트맵, 30일 분석 차트 & 마일스톤 배지",
        freeF3: "6가지 테마, Zen 포커스, 위젯, 라이브 액티비티 & QR 전송",
        freeF4: "프라이빗 iCloud 동기화 + macOS 네이티브 앱 (Mac 광고 없음)",
        freeCta: "App Store에서 무료 다운로드",
        proBadge: "평생 1회 결제 · 가족 공유 지원",
        proName: "평생 광고 제거",
        proPrice: "$2.99",
        proUnit: "단 1회 결제 · 정기 구독 없음",
        proDesc: "나와 가족 모두를 위한 가장 깔끔하고 방해 없는 집중 환경.",
        proF1: "iPhone · iPhone Duo · iPad 하단 배너 광고 영구 제거",
        proF2: "타이머·캘린더·보상·통계 전 탭에서 더욱 넓고 쾌적한 화면",
        proF3: "Apple 가족 공유 지원 — 한 번 결제로 가족 구성원 모두 혜택",
        proF4: "새 기기에서도 동일한 Apple 계정으로 언제든 구매 복원",
        proF5: "인디 개발자의 지속적인 TimeGold 업데이트를 직접 응원",
        proCta: "App Store에서 TimeGold 받기",
      },
      faq: {
        title: "자주 묻는 질문",
        q1: "활동별 배율(타임골드 적립)은 어떻게 작동하나요?",
        a1: "각 활동마다 원하는 적립 배율을 자유롭게 설정할 수 있습니다. 예를 들어 공부 ×1.0, 집안일 ×1.2, 운동 ×0.8로 설정해 두면, 집안일에 25분 집중했을 때 자동으로 +30분의 사용 가능한 타임골드가 적립됩니다.",
        q2: "QR · AirDrop 시간 보내기 기능은 어떻게 사용하나요?",
        a2: "캘린더 탭에서 '보내기' 버튼을 눌러 하나 이상의 집중 기록을 선택하면 즉시 QR 코드나 AirDrop 링크가 생성됩니다. 상대방이 QR을 스캔하거나 링크를 열면 TimeGold 앱이 열리며 서버 없이 안전하게 시간이 적립됩니다(중복 수령 자동 방지).",
        q3: "iPhone, iPad, Mac 간에 데이터가 자동으로 동기화되나요?",
        a3: "네! 별도의 회원가입 없이 사용 중인 Apple 계정의 프라이빗 iCloud를 통해 활동, 집중 로그, 보상 목록, 테마, 일일 목표가 모든 기기에 자동 동기화됩니다.",
        q4: "정말 정기 구독 없이 모든 기능을 무료로 쓸 수 있나요?",
        a4: "네, 정기 구독은 전혀 없습니다. 모든 타이머 모드, Zen 포커스, 6가지 테마, 통계 차트, 위젯, QR 전송, Mac 앱까지 모두 무료입니다. iOS/iPadOS 하단 배너 광고만 없애고 싶을 때 선택적으로 $2.99(₩4,400) 1회 결제(가족 공유 포함)를 이용하실 수 있습니다.",
        q5: "Mac 앱과 iPhone Duo 지원의 장점은 무엇인가요?",
        a5: "Mac 앱은 네이티브 사이드바, 메뉴바 실시간 파이 타이머, 항상 위에 떠 있는 Liquid Glass 미니 타이머, 키보드 단축키를 지원합니다. iPhone Duo(펼침)와 iPad에서는 넓은 화면에 맞춘 2단 레이아웃으로 훨씬 쾌적하게 사용할 수 있습니다.",
        q6: "어떤 언어를 지원하나요?",
        a6: "한국어, 영어(English), 일본어(日本語), 독일어(Deutsch), 중국어 번체(繁體中文)까지 총 5개 언어를 완벽하게 지원합니다.",
      },
      bottomCta: {
        title: "오늘의 집중을 가치 있는 보상으로 채워보세요.",
        desc: "iPhone, iPhone Duo, iPad, Mac에서 무료로 시작하세요. 회원가입도, 구독도 없는 가장 기분 좋은 집중 타이머입니다.",
      },
      footer: {
        tagline: "iPhone · iPhone Duo · iPad · Mac을 위한 집중 타이머 & 시간 보상 은행.",
        appStore: "App Store",
        support: "지원",
        privacy: "개인정보 보호",
        eula: "이용약관 (EULA)",
        sibling: "VoiceGold",
        contact: "문의하기",
      },
    },

    ja: {
      metaTitle: "TimeGold — 毎日の集中をご褒美に変えるタイムバンク (iPhone · iPad · Mac)",
      metaDesc:
        "ポモドーロ・目標タイマー・ストップウォッチで集中時間をTimeGoldに貯蓄。活動別倍率、自分だけのご褒美交換、ヒートマップ、QR・AirDrop共有、iCloud自動同期をiPhone・iPhone Duo・iPad・Macで。",
      nav: {
        features: "主な機能",
        showcase: "ギャラリー",
        why: "選ばれる理由",
        pricing: "料金",
        faq: "よくある質問",
        download: "ダウンロード",
      },
      hero: {
        badge: "iPhone · iPhone Duo · iPad · Mac",
        titleLine1: "毎日の集中を、",
        titleLine2: "タイムゴールドに。",
        subtitle:
          "ポモドーロ・目標タイマー・ストップウォッチで集中し、活動ごとの倍率でTimeGoldを貯蓄。貯めた時間で自分だけの特別なご褒美を心置きなく楽しめます。",
        ctaPrimary: "App Storeでダウンロード",
        ctaSecondary: "アプリ画面を見る",
        trust1: "アカウント登録不要",
        trust2: "安全なiCloud同期",
        trust3: "iPhone · Duo · iPad · Mac",
        trust4: "日本語 · EN · KO · DE · 繁中",
      },
      features: {
        kicker: "自然と続けられるモチベーション設計",
        title: "積み上げた1分が、自分のためのご褒美になる",
        desc: "Appleエコシステムのためにネイティブ設計。どのデバイスでも静かで心地よい集中体験を届けます。",
        f1Title: "3つのタイマーモード & 活動別倍率",
        f1Desc:
          "ポモドーロ、目標カウントダウン、ストップウォッチをワンタップで切替。勉強 ×1.0、家事 ×1.2、運動 ×0.8のように倍率を設定し、頑張りに応じたTimeGoldを獲得できます。",
        f1Chip1: "ポモドーロ · 目標 · ストップウォッチ",
        f1Chip2: "カスタム倍率",
        f1Chip3: "セッション中の活動切替",
        f2Title: "罪悪感ゼロのご褒美バンク",
        f2Desc:
          "スイーツ、ゲーム、映画、ショッピングなど自分だけのご褒美を自由に登録。貯めたTimeGoldでいつでも交換でき、クーポン演出と利用履歴も残ります。",
        f3Title: "没入型Zenフォーカスモード",
        f3Desc:
          "スタートと同時にフルスクリーン集中モードへ自動切替。ミニマル・テーママット・お気に入り写真背景と、上質なステレオ合成アラーム音で深く集中できます。",
        f4Title: "ヒートマップ分析 & QRセッション共有",
        f4Desc:
          "日次目標リング、30日間トレンド、活動別比率、マイルストーンバッジを可視化。サーバー不要のQRコードやAirDropで、集中記録を他のデバイスへすぐ送れます。",
        f4Chip1: "月間ヒートマップ",
        f4Chip2: "マイルストーンバッジ",
        f4Chip3: "QR · AirDrop送信",
        f5Title: "Mac · iPhone Duo · iPadに最適化",
        f5Desc:
          "macOSネイティブサイドバー、メニューバーのライブタイマー、常に手前のLiquid Glassミニタイマー、展開したiPhone Duo・iPadの快適なマルチカラム表示に対応。",
        f6Title: "ライブアクティビティ・ウィジェット・確実なアラーム",
        f6Desc:
          "ロック画面とDynamic Islandで進行状況を確認。ホーム画面ウィジェットとAlarmKitによる時計アプリ並みの信頼性ある通知でリズムを保ちます。",
      },
      showcase: {
        kicker: "APPLE ECOSYSTEM EXPERIENCE",
        title: "Mac、iPhone、iPhone Duo、iPadでシームレスに",
        desc: "選択した言語の実際のスクリーンショットをご覧いただけます。画像をクリックすると高解像度で拡大できます。",
        macTab1: "集中タイマー",
        macTab2: "カレンダー & ヒートマップ",
        macTab3: "ご褒美ストア",
        macTab4: "統計・グラフ",
        macTab5: "ダーク集中 & ミニタイマー",
        macCaptions: {
          timer: {
            title: "Macのための静かで快適な集中ワークスペース",
            desc: "美しいタイマーダイヤル、キーボードショートカット(⌘↩, ⌘1–5)、サイドバーで残高と今日の目標を常時確認。",
          },
          calendar: {
            title: "月間ヒートマップとQR共有を大画面で",
            desc: "連続達成ストリークと1日の活動ログを見やすい2カラムレイアウトで一覧できます。",
          },
          rewards: {
            title: "貯めた時間で楽しむご褒美ストア",
            desc: "貯まったTimeGold残高を管理し、ワンクリックでご褒美へ交換・利用履歴を確認できます。",
          },
          analytics: {
            title: "30日間トレンドと活動別グラフ",
            desc: "総投資時間、獲得/消費バランス、活動別内訳をmacOSネイティブチャートで直感的に分析。",
          },
          dark_focus: {
            title: "ダーク集中表示 & フローティングミニタイマー",
            desc: "作業の邪魔をしない落ち着いたダーク集中画面と、常に手前に置けるLiquid Glassミニタイマー(⇧⌘M)。",
          },
        },
        mobileCaptions: [
          "集中タイマー — ポモドーロ · 目標 · ストップウォッチ",
          "Zenフォーカスモード — 没入型ダーク画面",
          "ご褒美バンク — 貯めた時間で心置きなく交換",
          "カレンダー — ヒートマップ · 連続記録 · QR送信",
          "統計 — 活動別比率 & 30日間トレンド",
          "テーマ & サウンド — 6つのテーマ · 上質な完了音",
        ],
      },
      why: {
        kicker: "プライバシー & ポジティブな習慣",
        title: "月額課金もアカウント登録もなし。純粋な集中体験。",
        desc: "基本的な統計や同期まで毎月課金を求めるアプリとは違い、TimeGoldは主要機能をすべて無料で開放し、記録はあなたのAppleデバイスとiCloudだけに安全に保存します。",
        tgSub: "プライベート · ポジティブ · サブスクなし",
        tg1: "ポモドーロ・目標・ストップウォッチ・ご褒美・カレンダー・統計がすべて無料",
        tg2: "アカウント登録・外部サーバー送信なし — 自分のApple iCloudだけで自動同期",
        tg3: "デバイス間でオフライン感覚で送り合えるサーバーレスQR・AirDrop共有",
        tg4: "6カラーテーマ、ダークモード、Zen集中、ステレオ合成アラーム音を標準搭載",
        tg5: "メニューバー & ミニタイマー搭載のネイティブMacアプリ（Macは完全広告なし）",
        tg6: "iOS/iPadOSのバナー広告を永久解除できる任意買い切り($2.99 · ファミリー共有対応)",
        otherTitle: "一般的な集中・習慣アプリ",
        otherSub: "アカウント必須 · 毎月のサブスク課金",
        o1: "会員登録が必要で、日々の行動ログを外部サーバーに保存",
        o2: "グラフやテーマ、クラウド同期に毎月数百〜千円以上の課金が必要",
        o3: "できなかった時のペナルティ中心でプレッシャーになりやすい",
        o4: "Mac版がない、またはタブレットや折りたたみ画面で引き伸ばされたUI",
        o5: "デバイス間で気軽に集中時間を共有する仕組みがない",
        o6: "シンプルなタイマーのために増え続けるサブスク疲れ",
      },
      pricing: {
        kicker: "シンプルで誠実な料金",
        title: "すべての機能が無料。広告非表示も1回買い切り。",
        desc: "タイマー、テーマ、分析グラフ、ウィジェット、Macアプリまで初日からフル機能で使えます。モバイルのバナー広告を消したい場合のみ、買い切り1回で永久に解除できます。",
        freeName: "TimeGold 無料版",
        freePrice: "¥0",
        freeUnit: "全機能利用可能 · 登録不要",
        freeDesc: "iPhone、iPhone Duo、iPad、Macのすべてで今すぐ始められます。",
        freeF1: "ポモドーロ・目標・ストップウォッチ無制限 + 活動別倍率",
        freeF2: "ご褒美ストア、月間ヒートマップ、30日間統計 & マイルストーンバッジ",
        freeF3: "6テーマ、Zenフォーカス、ウィジェット、ライブアクティビティ & QR共有",
        freeF4: "プライベートiCloud同期 + ネイティブMacアプリ（Macは広告なし）",
        freeCta: "App Storeで無料ダウンロード",
        proBadge: "1回買い切り · ファミリー共有対応",
        proName: "広告を永久に非表示",
        proPrice: "$2.99",
        proUnit: "1回のみの購入 · サブスクなし",
        proDesc: "あなたとご家族全員に、ずっとノイズのない集中空間を。",
        proF1: "iPhone・iPhone Duo・iPadのバナー広告を永久に非表示",
        proF2: "タイマー・カレンダー・ご褒美・統計すべての画面がさらに広々と",
        proF3: "Appleファミリー共有対応 — 1回の購入でご家族全員が利用可能",
        proF4: "新しいAppleデバイスでも同じApple Accountからいつでも復元",
        proF5: "個人開発と今後のTimeGoldアップデートを直接応援",
        proCta: "App StoreでTimeGoldを入手",
      },
      faq: {
        title: "よくある質問",
        q1: "活動ごとの倍率（TimeGold獲得）はどのように計算されますか？",
        a1: "活動ごとに自由な倍率を設定できます。たとえば勉強 ×1.0、家事 ×1.2、運動 ×0.8の場合、家事に25分集中すると+30分のTimeGoldが自動的に貯蓄されます。",
        q2: "QR・AirDropセッション送信はどのように使いますか？",
        a2: "カレンダータブの「送信」から1件以上の集中記録を選ぶと、即座にQRコードやAirDropリンクが生成されます。相手がQRコードを読み取るかリンクを開くだけでTimeGoldが開き、重複防止付きで安全に加算されます。",
        q3: "iPhone、iPad、Mac間でデータは自動同期されますか？",
        a3: "はい。アカウント登録は不要で、お使いのApple AccountのプライベートiCloudを通じて活動・記録・ご褒美・テーマ・目標が自動同期されます。",
        q4: "サブスクリプションはありますか？",
        a4: "サブスクリプションは一切ありません。すべての主要機能とMacアプリは無料でご利用いただけます。iOS/iPadOSのバナー広告を消したい場合のみ、買い切り$2.99（ファミリー共有対応）をご用意しています。",
        q5: "Mac版やiPhone Duo版の特徴は何ですか？",
        a5: "Mac版はサイドバー、メニューバーのライブタイマー、常に手前に表示できるLiquid Glassミニタイマー、キーボードショートカットを備えた完全ネイティブアプリです。iPhone Duo展開時やiPadでも大画面に最適化された快適なレイアウトで動作します。",
        q6: "対応言語を教えてください。",
        a6: "日本語、英語（English）、韓国語（한국어）、ドイツ語（Deutsch）、繁体字中国語（繁體中文）の5言語に対応しています。",
      },
      bottomCta: {
        title: "毎日の集中を、心から楽しめるご褒美へ。",
        desc: "iPhone・iPhone Duo・iPad・Macで無料スタート。アカウント不要、サブスクなし。",
      },
      footer: {
        tagline: "iPhone・iPhone Duo・iPad・Macのための集中タイマー＆ご褒美タイムバンク。",
        appStore: "App Store",
        support: "サポート",
        privacy: "プライバシー",
        eula: "利用規約 (EULA)",
        sibling: "VoiceGold",
        contact: "お問い合わせ",
      },
    },

    de: {
      metaTitle: "TimeGold — Fokus in echte Belohnungen verwandeln (iPhone · iPad · Mac)",
      metaDesc:
        "Verwandle fokussierte Minuten mit Pomodoro, Ziel-Timer & Stoppuhr in TimeGold. Mit Aktivitäts-Multiplikatoren, Belohnungsbank, Fokus-Heatmap, QR- & AirDrop-Übertragung und privatem iCloud-Sync.",
      nav: {
        features: "Funktionen",
        showcase: "Galerie",
        why: "Warum TimeGold",
        pricing: "Preise",
        faq: "FAQ",
        download: "Laden",
      },
      hero: {
        badge: "iPhone · iPhone Duo · iPad · Mac",
        titleLine1: "Verwandle Fokus",
        titleLine2: "in echtes TimeGold.",
        subtitle:
          "Fokussiere mit Pomodoro, Ziel-Timer oder Stoppuhr, sammle TimeGold mit eigenen Aktivitäts-Multiplikatoren und genieße selbstgewählte Belohnungen ganz ohne Schuldgefühle.",
        ctaPrimary: "Im App Store laden",
        ctaSecondary: "In Aktion sehen",
        trust1: "Kein Konto nötig",
        trust2: "Privater iCloud-Sync",
        trust3: "iPhone · Duo · iPad · Mac",
        trust4: "DE · EN · KO · JA · 繁中",
      },
      features: {
        kicker: "MOTIVATION, DIE WIRKLICH BLEIBT",
        title: "Jede fokussierte Minute wird zur verdienten Belohnung",
        desc: "Nativ für Apple-Plattformen entwickelt — damit tägliche Disziplin ruhig, positiv und auf jedem Bildschirm mühelos bleibt.",
        f1Title: "3 Timer-Modi & Aktivitäts-Multiplikatoren",
        f1Desc:
          "Wechsle per Tipp zwischen Pomodoro, Ziel-Countdown und Stoppuhr. Vergib eigene Faktoren wie Lernen ×1,0, Hausarbeit ×1,2 oder Sport ×0,8 — so zahlen sich anspruchsvolle Aufgaben besonders aus.",
        f1Chip1: "Pomodoro · Ziel · Stoppuhr",
        f1Chip2: "Eigene Multiplikatoren",
        f1Chip3: "Wechsel während der Session",
        f2Title: "Belohnungsbank ohne Schuldgefühle",
        f2Desc:
          "Lege persönliche Belohnungen fest — Snacks, Gaming, Filme oder Self-Care — und löse dein TimeGold-Guthaben jederzeit mit Gutscheinen und Verlauf ein.",
        f3Title: "Ruhiger Zen-Fokusmodus",
        f3Desc:
          "Wechsle beim Start automatisch in den ablenkungsfreien Vollbild-Fokusmodus mit Minimal-, Matt- oder Foto-Hintergrund und feinen Stereo-Abschlussklängen.",
        f4Title: "Fokus-Heatmap, Statistiken & QR-Übertragung",
        f4Desc:
          "Verfolge Tagesziele, 30-Tage-Trends, Aktivitätsanteile und Meilenstein-Abzeichen. Übertrage Fokus-Sessions ganz ohne Server per QR-Code oder AirDrop auf andere Geräte.",
        f4Chip1: "Fokus-Heatmap",
        f4Chip2: "Meilenstein-Abzeichen",
        f4Chip3: "QR & AirDrop-Übertragung",
        f5Title: "Optimiert für Mac, iPhone Duo & iPad",
        f5Desc:
          "Native macOS-Seitenleiste, Live-Menüleisten-Timer, schwebender Liquid-Glass-Mini-Timer, Tastaturkurzbefehle sowie adaptive Mehrspalten-Layouts für iPhone Duo und iPad.",
        f6Title: "Live-Aktivitäten, Widgets & zuverlässige Alarme",
        f6Desc:
          "Sieh laufende Timer auf Sperrbildschirm und Dynamic Island, nutze Home-Screen-Widgets und verpasse keine Pause dank zuverlässiger AlarmKit-Signale.",
      },
      showcase: {
        kicker: "APPLE ECOSYSTEM EXPERIENCE",
        title: "Perfekt abgestimmt auf Mac, iPhone, iPhone Duo & iPad",
        desc: "Entdecke echte Screenshots in deiner gewählten Sprache. Klicke auf jedes Bild für die volle Auflösung.",
        macTab1: "Fokus-Timer",
        macTab2: "Kalender & Heatmap",
        macTab3: "Belohnungen",
        macTab4: "Statistiken",
        macTab5: "Dunkelmodus & Mini-Timer",
        macCaptions: {
          timer: {
            title: "Ruhiger nativer Fokus-Arbeitsplatz am Mac",
            desc: "Präziser Timer-Ring, Kurzbefehle (⌘↩, ⌘1–5) sowie Guthaben und Tagesziel direkt in der Seitenleiste.",
          },
          calendar: {
            title: "Monats-Heatmap & QR-Übertragung",
            desc: "Tagesziele, 14-Tage-Serien und detaillierte Protokolle komfortabel nebeneinander.",
          },
          rewards: {
            title: "Persönliche Belohnungen & Einlöseverlauf",
            desc: "Verwalte dein TimeGold-Guthaben und löse verdiente Auszeiten mit einem Klick ein.",
          },
          analytics: {
            title: "30-Tage-Trends & Aktivitätsanalyse",
            desc: "Native macOS-Diagramme zeigen investierte Stunden, Serien und Aktivitätsanteile klar im Detail.",
          },
          dark_focus: {
            title: "Dunkler Fokusmodus & schwebender Mini-Timer",
            desc: "Bleib ungestört im Flow mit ruhigem Dunkeldesign und dem Liquid-Glass-Mini-Timer (⇧⌘M) immer im Blick.",
          },
        },
        mobileCaptions: [
          "Fokus-Timer — Pomodoro, Ziel & Stoppuhr",
          "Zen-Fokusmodus — Ablenkungsfrei im Dunkeldesign",
          "Belohnungsbank — Verdientes TimeGold genießen",
          "Kalender — Heatmap, Serie & QR-Übertragung",
          "Statistiken — Aktivitätsanteile & 30-Tage-Trend",
          "Themes & Klänge — 6 Farbthemen & Synth-Alarme",
        ],
      },
      why: {
        kicker: "DATENSCHUTZ & POSITIVE ROUTINEN",
        title: "Motivation ohne Schuldgefühle, Tracking oder Abo.",
        desc: "Viele Fokus-Apps verlangen monatliche Abos für einfache Diagramme und speichern deinen Alltag auf fremden Servern. Bei TimeGold gehört alles dir.",
        tgSub: "Privat · Positiv · Kein Abo",
        tg1: "Alle Kernfunktionen kostenlos — Pomodoro, Ziel, Stoppuhr, Belohnungen, Kalender & Analyse",
        tg2: "Kein Konto, keine fremden Server — privater Sync über deine eigene Apple iCloud",
        tg3: "Serverlose QR- & AirDrop-Übertragung zwischen Geräten",
        tg4: "6 Farbthemen, Hell-/Dunkelmodus, Zen-Fokusmodus & Stereo-Klänge inklusive",
        tg5: "Native macOS-App mit Menüleiste & Mini-Timer — komplett werbefrei",
        tg6: "Optionaler Einmalkauf ($2.99) zum dauerhaften Entfernen von Werbung (Familienfreigabe)",
        otherTitle: "Typische Fokus-Apps",
        otherSub: "Kontopflicht · Monatliche Abos",
        o1: "Verlangen Konto-Registrierung und speichern Routinen auf Drittservern",
        o2: "Sperren Statistiken, Themes oder Sync hinter 5–10 €/Monat Abos",
        o3: "Bestrafen verpasste Sessions statt echten Einsatz zu belohnen",
        o4: "Keine echte Mac-App oder unschön gestreckte Tablet-Oberflächen",
        o5: "Keine einfache Offline-Möglichkeit zum geräteübergreifenden Teilen von Fokuszeit",
        o6: "Laufende Abo-Kosten für einen täglichen Timer",
      },
      pricing: {
        kicker: "EINFACHE, EHRLICHE PREISE",
        title: "Kostenlos fokussieren. Einmalig werbefrei.",
        desc: "Alle Timer-Modi, Themes, Diagramme, Widgets und Mac-Funktionen sind ab Tag eins frei. Werbebanner auf iOS/iPadOS lassen sich optional einmalig und dauerhaft entfernen.",
        freeName: "TimeGold Kostenlos",
        freePrice: "0 €",
        freeUnit: "Alle Funktionen frei · Kein Konto",
        freeDesc: "Voller Funktionsumfang für iPhone, iPhone Duo, iPad und Mac.",
        freeF1: "Unbegrenzte Pomodoro-, Ziel- & Stoppuhr-Sessions + Multiplikatoren",
        freeF2: "Belohnungsbank, Kalender-Heatmap, 30-Tage-Statistik & Abzeichen",
        freeF3: "6 Themes, Zen-Fokusmodus, Widgets, Live-Aktivitäten & QR-Übertragung",
        freeF4: "Privater iCloud-Sync + native macOS-App (100 % werbefrei am Mac)",
        freeCta: "Kostenlos im App Store laden",
        proBadge: "EINMALKAUF · FAMILIENFREIGABE",
        proName: "Werbung dauerhaft entfernen",
        proPrice: "$2.99",
        proUnit: "Einmalige Zahlung · Kein Abo",
        proDesc: "Ein ruhiges, werbefreies Erlebnis für dich und deine ganze Familie.",
        proF1: "Entfernt alle Banner dauerhaft auf iPhone, iPhone Duo & iPad",
        proF2: "Noch mehr Platz in Timer, Kalender, Belohnungen & Statistiken",
        proF3: "Apple Familienfreigabe inklusive — ein Kauf für die ganze Familie",
        proF4: "Jederzeit über deinen Apple Account auf neuen Geräten wiederherstellbar",
        proF5: "Unterstützt direkt die unabhängige Weiterentwicklung von TimeGold",
        proCta: "TimeGold im App Store holen",
      },
      faq: {
        title: "Häufig gestellte Fragen",
        q1: "Wie funktioniert der Aktivitäts-Multiplikator?",
        a1: "Jede Aktivität kann einen eigenen Faktor erhalten — z. B. Lernen ×1,0, Hausarbeit ×1,2 oder Sport ×0,8. Fokussierst du 25 Minuten bei ×1,2, werden automatisch +30 Minuten TimeGold gutgeschrieben.",
        q2: "Wie funktioniert die QR- & AirDrop-Übertragung?",
        a2: "Tippe im Kalender auf Senden, wähle eine oder mehrere Fokus-Sessions und zeige den QR-Code oder sende ihn per AirDrop. Beim Scannen öffnet sich TimeGold direkt und verbucht die Zeit ganz ohne Server — mit automatischem Duplikatschutz.",
        q3: "Synchronisiert TimeGold zwischen iPhone, iPad und Mac?",
        a3: "Ja! Aktivitäten, Fokus-Logs, Belohnungen, Themes und Tagesziele synchronisieren sich automatisch über deine private Apple iCloud — ganz ohne separates Benutzerkonto.",
        q4: "Gibt es ein verstecktes Abo?",
        a4: "Nein, es gibt kein Abo. Alle Funktionen inklusive Mac-App sind kostenlos. Optional kannst du Banner auf iPhone und iPad mit einem Einmalkauf von $2.99 (inkl. Familienfreigabe) dauerhaft entfernen.",
        q5: "Was ist besonders an der Mac- und iPhone-Duo-Version?",
        a5: "Die Mac-App bietet native Seitenleiste, Live-Menüleisten-Timer, schwebenden Liquid-Glass-Mini-Timer und Kurzbefehle. Auf dem aufgeklappten iPhone Duo und dem iPad nutzt TimeGold den großen Bildschirm mit komfortablen Mehrspalten-Layouts.",
        q6: "Welche Sprachen unterstützt TimeGold?",
        a6: "TimeGold ist vollständig in 5 Sprachen lokalisiert: Deutsch, Englisch, Koreanisch (한국어), Japanisch (日本語) und Traditionelles Chinesisch (繁體中文).",
      },
      bottomCta: {
        title: "Mach jede fokussierte Minute zu wertvollem TimeGold.",
        desc: "Kostenlos für iPhone, iPhone Duo, iPad und Mac. Kein Konto, kein Abo — einfach entspannt fokussieren.",
      },
      footer: {
        tagline: "Fokus-Timer & Belohnungsbank für iPhone, iPhone Duo, iPad & Mac.",
        appStore: "App Store",
        support: "Support",
        privacy: "Datenschutz",
        eula: "Nutzungsbedingungen (EULA)",
        sibling: "VoiceGold",
        contact: "Kontakt",
      },
    },

    "zh-Hant": {
      metaTitle: "TimeGold — 把每日專注存成專屬獎勵的時間銀行 (iPhone · iPad · Mac)",
      metaDesc:
        "透過番茄鐘、目標計時與碼錶累積專注時間，搭配自訂活動倍率、無負擔獎勵銀行、專注熱圖、QR · AirDrop 傳送與私密 iCloud 同步，原生支援 iPhone、iPhone Duo、iPad 與 Mac。",
      nav: {
        features: "核心功能",
        showcase: "畫面預覽",
        why: "特色優勢",
        pricing: "方案價格",
        faq: "常見問題",
        download: "立即下載",
      },
      hero: {
        badge: "iPhone · iPhone Duo · iPad · Mac",
        titleLine1: "把每一分專注，",
        titleLine2: "存成黃金時間。",
        subtitle:
          "支援番茄鐘、目標計時與碼錶模式，依活動倍率自動累積 TimeGold，將累積的努力自在兌換成你喜愛的獎勵 — 全 Apple 裝置私密同步。",
        ctaPrimary: "在 App Store 下載",
        ctaSecondary: "瀏覽介面畫面",
        trust1: "免註冊帳號",
        trust2: "私密 iCloud 同步",
        trust3: "iPhone · Duo · iPad · Mac",
        trust4: "繁中 · EN · KO · JA · DE",
      },
      features: {
        kicker: "讓自律變得輕鬆持久",
        title: "每一分鐘專注，都是為自己存下的獎勵",
        desc: "專為 Apple 生態系原生打造，無論手機、摺疊螢幕、平板或 Mac，都能享受沉靜流暢的專注節奏。",
        f1Title: "3 種計時模式與活動倍率",
        f1Desc:
          "一鍵切換番茄鐘、目標倒數與碼錶。自由設定各項活動的累積倍率（如讀書 ×1.0、家事 ×1.2、運動 ×0.8），越有挑戰的任務賺取越多 TimeGold。",
        f1Chip1: "番茄鐘 · 目標 · 碼錶",
        f1Chip2: "自訂活動倍率",
        f1Chip3: "計時中即時切換活動",
        f2Title: "無負擔自我獎勵銀行",
        f2Desc:
          "建立專屬獎勵清單 — 點心、遊戲時間、電影或犒賞購物 — 隨時用親手存下的 TimeGold 兌換，附上專屬兌換券與完整使用紀錄。",
        f3Title: "全螢幕沉浸 Zen 專注模式",
        f3Desc:
          "開始計時自動切換至零干擾全螢幕專注介面，提供極簡、霧面主題與自訂照片背景，搭配立體合成完成提示音。",
        f4Title: "月曆熱圖、數據分析與 QR 傳送",
        f4Desc:
          "一眼掌握每日目標環、30 天專注趨勢、活動佔比與里程碑徽章。免伺服器直接透過 QR 碼或 AirDrop 傳送專注紀錄，內建防重複領取機制。",
        f4Chip1: "月曆專注熱圖",
        f4Chip2: "里程碑徽章",
        f4Chip3: "QR · AirDrop 傳送",
        f5Title: "專為 Mac、iPhone Duo 與 iPad 優化",
        f5Desc:
          "原生 macOS 側邊欄、選單列即時圓餅計時器、始終置頂的 Liquid Glass 迷你計時器與快捷鍵，並針對展開的 iPhone Duo 與 iPad 打造舒適多欄介面。",
        f6Title: "即時動態、小工具與時鐘級鬧鐘",
        f6Desc:
          "在鎖定畫面與動態島即時追蹤進度，透過主畫面目標小工具與 AlarmKit 系統級鬧鐘，不錯過任何一次專注完成與休息時刻。",
      },
      showcase: {
        kicker: "APPLE ECOSYSTEM EXPERIENCE",
        title: "橫跨 Mac、iPhone、iPhone Duo 與 iPad 的一致美學",
        desc: "即時檢視對應語言的實機截圖，點擊任一畫面即可放大檢視完整細節。",
        macTab1: "專注計時器",
        macTab2: "月曆與熱圖",
        macTab3: "獎勵商店",
        macTab4: "統計分析",
        macTab5: "深色專注與迷你計時器",
        macCaptions: {
          timer: {
            title: "為 Mac 原生打造的沉靜專注工作區",
            desc: "俐落倒數環、鍵盤快捷鍵（⌘↩、⌘1–5），側邊欄即時掌握可用餘額與今日目標。",
          },
          calendar: {
            title: "月曆熱圖與 QR 傳送一目了然",
            desc: "寬敞雙欄版面同時瀏覽 14 天連續紀錄、每日活動摘要與詳細明細。",
          },
          rewards: {
            title: "專屬獎勵商店與完整兌換紀錄",
            desc: "隨時查看可用 TimeGold 餘額，一鍵兌換心儀獎勵並保存歷史歷程。",
          },
          analytics: {
            title: "30 天趨勢圖表與活動時間分析",
            desc: "以原生 macOS 圖表清楚分析總投入時間、收支平衡與各類活動比例。",
          },
          dark_focus: {
            title: "深色專注介面與懸浮迷你計時器",
            desc: "靜謐深色專注模式搭配始終置頂的 Liquid Glass 迷你計時器（⇧⌘M），不打斷工作節奏。",
          },
        },
        mobileCaptions: [
          "專注計時器 — 番茄鐘 · 目標 · 碼錶",
          "Zen 專注模式 — 零干擾深色沉浸畫面",
          "獎勵銀行 — 毫無負擔享受自選獎勵",
          "月曆紀錄 — 專注熱圖 · 連續紀錄 · QR 傳送",
          "統計圖表 — 活動佔比與 30 天趨勢",
          "主題與音效 — 6 款精選主題與立體提示音",
        ],
      },
      why: {
        kicker: "隱私守護與正向習慣",
        title: "沒有訂閱壓力、沒有帳號追蹤，只留純粹專注。",
        desc: "有別於把基本圖表與同步鎖在月費牆後、又將日常資料上傳第三方伺服器的工具，TimeGold 免費開放完整功能，所有紀錄都只屬於你。",
        tgSub: "私密安全 · 正向激勵 · 免訂閱",
        tg1: "完整核心功能免費 — 番茄鐘、目標、碼錶、獎勵、月曆與分析圖表",
        tg2: "免註冊帳號、零外部伺服器 — 僅透過個人 Apple iCloud 私密同步",
        tg3: "免伺服器 QR 碼與 AirDrop 傳送，輕鬆在裝置間分享專注時間",
        tg4: "內建 6 款精選主題、深淺模式、Zen 專注模式與立體合成提示音",
        tg5: "原生 macOS 應用程式含選單列與迷你計時器（Mac 版完全無廣告）",
        tg6: "可選一次性 $2.99 永久移除行動版廣告，並支援家人共享",
        otherTitle: "一般專注與習慣 App",
        otherSub: "強制登入帳號 · 每月持續扣款",
        o1: "要求建立帳號，並將你的作息紀錄存放在外部伺服器",
        o2: "將統計圖表、主題或跨裝置同步鎖在每月付費訂閱中",
        o3: "以懲罰中斷為主，容易帶來焦慮與挫敗感",
        o4: "缺少原生 Mac 版，或在平板與摺疊機上介面生硬拉長",
        o5: "無法在無伺服器情況下於裝置間快速傳遞專注時間",
        o6: "為了日常計時器背負持續的訂閱疲勞",
      },
      pricing: {
        kicker: "簡單透明的定價",
        title: "完整功能免費使用，移除廣告只需一次買斷。",
        desc: "所有計時模式、主題、圖表、小工具與 Mac 功能從第一天起全面開放。若想獲得更純淨的行動版介面，一次小額買斷即可永久移除廣告。",
        freeName: "TimeGold 免費版",
        freePrice: "$0",
        freeUnit: "完整核心功能 · 免註冊",
        freeDesc: "橫跨 iPhone、iPhone Duo、iPad 與 Mac 立即免費開始。",
        freeF1: "無限制番茄鐘、目標計時與碼錶 + 自訂活動倍率",
        freeF2: "完整獎勵商店、月曆熱圖、30 天分析圖表與里程碑徽章",
        freeF3: "6 款主題、Zen 專注模式、小工具、即時動態與 QR 傳送",
        freeF4: "私密 iCloud 同步 + 原生 macOS 應用（Mac 版完全無廣告）",
        freeCta: "在 App Store 免費下載",
        proBadge: "一次買斷 · 支援家人共享",
        proName: "永久移除廣告",
        proPrice: "$2.99",
        proUnit: "單次購買 · 絕無訂閱",
        proDesc: "為你與全家人帶來永久零干擾的純淨專注體驗。",
        proF1: "永久移除 iPhone、iPhone Duo 與 iPad 上的橫幅廣告",
        proF2: "計時器、月曆、獎勵與統計頁面擁有更寬敞俐落的視覺空間",
        proF3: "支援 Apple 家人共享 — 一次購買全家皆享無廣告",
        proF4: "更換新 Apple 裝置時隨時透過 Apple 帳號免費回復購買",
        proF5: "直接支持獨立開發者持續打磨 TimeGold 未來更新",
        proCta: "在 App Store 取得 TimeGold",
      },
      faq: {
        title: "常見問題",
        q1: "活動倍率與 TimeGold 計算方式是什麼？",
        a1: "你可以為每項活動設定專屬倍率，例如讀書 ×1.0、家事 ×1.2、運動 ×0.8。當你專注家事 25 分鐘（×1.2）後，系統會自動存入 +30 分鐘的可用 TimeGold 供日後兌換獎勵。",
        q2: "QR · AirDrop 專注紀錄傳送如何使用？",
        a2: "在月曆頁面點擊「傳送」，勾選一筆或多筆專注紀錄即可產生 QR 碼或 AirDrop 連結。對方掃描或開啟連結後會直接開啟 TimeGold 並將時間匯入時間銀行，全程免伺服器且自動防止重複領取。",
        q3: "iPhone、iPad 與 Mac 之間會自動同步嗎？",
        a3: "會的！無需額外註冊帳號，TimeGold 會透過你的個人 Apple iCloud 自動同步活動、專注紀錄、獎勵清單、主題與每日目標。",
        q4: "需要付費訂閱嗎？所有功能都免費嗎？",
        a4: "完全沒有訂閱制。所有計時模式、Zen 專注、6 款主題、統計圖表、小工具、QR 傳送與 Mac 版皆可免費使用；僅在 iOS/iPadOS 提供可選的一次性 $2.99 永久移除廣告（含家人共享）。",
        q5: "Mac 版與 iPhone Duo 版有什麼特別之處？",
        a5: "Mac 版原生支援側邊欄儀表板、選單列即時圓餅計時器、始終置頂的 Liquid Glass 迷你計時器與快捷鍵；在展開的 iPhone Duo 與 iPad 上也提供舒適的多欄寬螢幕排版。",
        q6: "TimeGold 支援哪些語言？",
        a6: "完整支援 5 種語言：繁體中文、英文（English）、韓文（한국어）、日文（日本語）與德文（Deutsch）。",
      },
      bottomCta: {
        title: "把每一分鐘的努力，變成值得期待的獎勵。",
        desc: "在 iPhone、iPhone Duo、iPad 與 Mac 免費下載 TimeGold。無需帳號、絕無訂閱。",
      },
      footer: {
        tagline: "專為 iPhone、iPhone Duo、iPad 與 Mac 打造的專注計時器與時間獎勵銀行。",
        appStore: "App Store",
        support: "支援",
        privacy: "隱私權",
        eula: "使用條款 (EULA)",
        sibling: "VoiceGold",
        contact: "聯絡我們",
      },
    },
  };

  const SUPPORTED_LANGS = ["en", "ko", "ja", "de", "zh-Hant"];
  const MAC_KEYS = ["timer", "calendar", "rewards", "analytics", "dark_focus"];

  let currentLang = "en";
  let currentDevice = "mac";
  let currentMacKey = "timer";
  let lightboxItems = [];
  let lightboxIndex = 0;

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q) {
      if (SUPPORTED_LANGS.includes(q)) return q;
      if (q.toLowerCase().startsWith("zh")) return "zh-Hant";
    }
    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("ko")) return "ko";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("de")) return "de";
    if (nav.startsWith("zh")) return "zh-Hant";
    return "en";
  }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function macAssetPath(lang, key) {
    if (key === "dark_focus") {
      return `./assets/mac/${lang}_dark_focus_combo.webp`;
    }
    return `./assets/mac/${lang}_${key}.webp`;
  }

  function updateMacShowcase() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const cap = dict.showcase.macCaptions[currentMacKey] || dict.showcase.macCaptions.timer;
    const img = document.getElementById("macShowcaseImg");
    const titleEl = document.getElementById("macCaptionTitle");
    const descEl = document.getElementById("macCaptionDesc");

    if (titleEl) titleEl.textContent = cap.title;
    if (descEl) descEl.textContent = cap.desc;
    if (img) {
      img.src = macAssetPath(currentLang, currentMacKey);
      img.alt = cap.title;
    }

    document.querySelectorAll(".mac-tab").forEach((btn) => {
      const active = btn.dataset.macKey === currentMacKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function buildDeviceGrid(containerId, folder) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const captions = dict.showcase.mobileCaptions;

    container.innerHTML = "";
    for (let i = 1; i <= 6; i++) {
      const num = String(i).padStart(2, "0");
      const src = `./assets/${folder}/${currentLang}_${num}.webp`;
      const caption = captions[i - 1] || `Screen ${num}`;

      const card = document.createElement("figure");
      card.className = "shot-card";

      const img = document.createElement("img");
      img.src = src;
      img.alt = caption;
      img.loading = "lazy";
      img.decoding = "async";
      img.className = "clickable-zoom";
      img.addEventListener("click", () => {
        const items = Array.from({ length: 6 }, (_, idx) => {
          const n = String(idx + 1).padStart(2, "0");
          return {
            src: `./assets/${folder}/${currentLang}_${n}.webp`,
            caption: captions[idx] || "",
          };
        });
        openLightbox(items, i - 1);
      });

      const figcap = document.createElement("figcaption");
      figcap.textContent = caption;

      card.appendChild(img);
      card.appendChild(figcap);
      container.appendChild(card);
    }
  }

  function applyLanguage(lang, syncUrl = true) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = "en";
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = dict.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getNested(dict, el.dataset.i18n);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    // Update localized Notion legal links
    const links = LEGAL_LINKS[lang] || LEGAL_LINKS.en;
    const supportLink = document.getElementById("supportLink");
    const privacyLink = document.getElementById("privacyLink");
    if (supportLink) supportLink.href = links.support;
    if (privacyLink) privacyLink.href = links.privacy;

    // Update hero dual-device assets
    const heroMac = document.getElementById("heroMacImg");
    if (heroMac) heroMac.src = `./assets/mac/${lang}_timer.webp`;
    updateHeroDemoVideo(lang);

    updateMacShowcase();
    buildDeviceGrid("iphoneGallery", "iphone");
    buildDeviceGrid("duoGallery", "duo");
    buildDeviceGrid("ipadGallery", "ipad");

    if (syncUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    }
  }

  function switchDevice(device) {
    currentDevice = device;
    document.querySelectorAll(".device-tab").forEach((btn) => {
      const active = btn.dataset.device === device;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    ["mac", "iphone", "duo", "ipad"].forEach((d) => {
      const panel = document.getElementById(`panel-${d}`);
      if (!panel) return;
      const active = d === device;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  }

  // Hero Live Demo Video
  const heroVideo = document.getElementById("heroIphoneVideo");
  const heroVideoToggle = document.getElementById("heroVideoToggle");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let heroVideoUserPaused = prefersReducedMotion;
  let heroVideoInView = true;

  function heroDemoSrcForLang(lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    return `./assets/hero/${safeLang}_demo.mp4`;
  }

  function syncHeroToggleUI(isPlaying) {
    if (!heroVideoToggle) return;
    const pauseIcon = heroVideoToggle.querySelector(".icon-pause");
    const playIcon = heroVideoToggle.querySelector(".icon-play");
    if (pauseIcon) pauseIcon.hidden = !isPlaying;
    if (playIcon) playIcon.hidden = isPlaying;
    heroVideoToggle.setAttribute("aria-pressed", String(!isPlaying));
    heroVideoToggle.setAttribute("aria-label", isPlaying ? "Pause demo video" : "Play demo video");
  }

  function tryPlayHeroVideo() {
    if (!heroVideo || heroVideoUserPaused || !heroVideoInView) return;
    const p = heroVideo.play();
    if (p && typeof p.catch === "function") {
      p.then(() => syncHeroToggleUI(true)).catch(() => syncHeroToggleUI(false));
    } else {
      syncHeroToggleUI(!heroVideo.paused);
    }
  }

  function updateHeroDemoVideo(lang) {
    if (!heroVideo) return;
    heroVideo.poster = `./assets/hero/${lang}_iphone.webp`;
    const nextSrc = heroDemoSrcForLang(lang);
    if (heroVideo.dataset.demoSrc !== nextSrc) {
      heroVideo.dataset.demoSrc = nextSrc;
      heroVideo.src = nextSrc;
      heroVideo.load();
    }
    if (heroVideoUserPaused) {
      heroVideo.pause();
      syncHeroToggleUI(false);
    } else {
      tryPlayHeroVideo();
    }
  }

  if (heroVideo) {
    heroVideo.addEventListener("play", () => syncHeroToggleUI(true));
    heroVideo.addEventListener("pause", () => syncHeroToggleUI(false));
    if (prefersReducedMotion) {
      heroVideo.autoplay = false;
      heroVideo.pause();
      syncHeroToggleUI(false);
    }
    if ("IntersectionObserver" in window) {
      const heroIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            heroVideoInView = entry.isIntersecting;
            if (heroVideoInView) {
              tryPlayHeroVideo();
            } else if (!heroVideo.paused) {
              heroVideo.pause();
            }
          });
        },
        { threshold: 0.2 }
      );
      heroIO.observe(heroVideo);
    }
  }

  heroVideoToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!heroVideo) return;
    if (heroVideo.paused) {
      heroVideoUserPaused = false;
      tryPlayHeroVideo();
    } else {
      heroVideoUserPaused = true;
      heroVideo.pause();
      syncHeroToggleUI(false);
    }
  });

  // Lightbox (supports both images and demo video)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  function renderLightbox() {
    if (!lightboxItems.length) return;
    const item = lightboxItems[lightboxIndex];
    const isVideo = item.type === "video";
    if (lightboxImg) {
      lightboxImg.hidden = isVideo;
      if (!isVideo) {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
      }
    }
    if (lightboxVideo) {
      lightboxVideo.hidden = !isVideo;
      if (isVideo) {
        lightboxVideo.poster = item.poster || "";
        lightboxVideo.src = item.src;
        lightboxVideo.currentTime = item.startTime || 0;
        const p = lightboxVideo.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } else {
        lightboxVideo.pause();
        lightboxVideo.removeAttribute("src");
      }
    }
    if (lightboxPrev) lightboxPrev.hidden = lightboxItems.length <= 1;
    if (lightboxNext) lightboxNext.hidden = lightboxItems.length <= 1;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
  }

  function openLightbox(items, startIndex = 0) {
    lightboxItems = items;
    lightboxIndex = startIndex;
    renderLightbox();
    if (lightbox) {
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeLightbox() {
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute("src");
    }
    if (lightbox) {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }
    tryPlayHeroVideo();
  }

  function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }

  // Wire up events
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang, true);
      const mobileMenu = document.getElementById("mobileMenu");
      if (mobileMenu && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
        document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.querySelectorAll(".device-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchDevice(btn.dataset.device));
  });

  document.querySelectorAll(".mac-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMacKey = btn.dataset.macKey;
      updateMacShowcase();
    });
  });

  document.getElementById("macShowcaseImg")?.addEventListener("click", () => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const items = MAC_KEYS.map((k) => ({
      src: macAssetPath(currentLang, k),
      caption: dict.showcase.macCaptions[k]?.title || k,
    }));
    openLightbox(items, Math.max(0, MAC_KEYS.indexOf(currentMacKey)));
  });

  document.getElementById("heroMacImg")?.addEventListener("click", () => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    openLightbox([{ src: `./assets/mac/${currentLang}_timer.webp`, caption: dict.showcase.macCaptions.timer.title }], 0);
  });

  document.getElementById("heroIphoneVideo")?.addEventListener("click", () => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const startTime = heroVideo ? heroVideo.currentTime : 0;
    if (heroVideo && !heroVideo.paused) heroVideo.pause();
    openLightbox(
      [
        {
          type: "video",
          src: heroDemoSrcForLang(currentLang),
          poster: `./assets/hero/${currentLang}_iphone.webp`,
          startTime,
          caption: dict.showcase.mobileCaptions[0],
        },
      ],
      0
    );
  });

  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle?.addEventListener("click", () => {
    if (!mobileMenu) return;
    const isHidden = mobileMenu.hidden;
    mobileMenu.hidden = !isHidden;
    menuToggle.setAttribute("aria-expanded", String(isHidden));
  });
  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Init
  applyLanguage(resolveInitialLang(), false);
})();
