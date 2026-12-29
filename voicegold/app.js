(() => {
  const LEGAL_LINKS = {
    en: {
      support: "https://bronzed-leotard-c66.notion.site/VoiceGold-Support-427d1363d57280fca3bcd20033b97b3f",
      privacy: "https://bronzed-leotard-c66.notion.site/VoiceGold-Privacy-Policy-427d1363d57280d080b7dd83ecb1a6e4",
    },
    ko: {
      support: "https://bronzed-leotard-c66.notion.site/VoiceBank-427d1363d5728067934ed18c11c617e4",
      privacy: "https://bronzed-leotard-c66.notion.site/VoiceBank-427d1363d5728016b1f8e20f45b4c175",
    },
    ja: {
      support: "https://bronzed-leotard-c66.notion.site/VoiceGold-Support-427d1363d57280fca3bcd20033b97b3f",
      privacy: "https://bronzed-leotard-c66.notion.site/VoiceGold-Privacy-Policy-427d1363d57280d080b7dd83ecb1a6e4",
    },
    de: {
      support: "https://bronzed-leotard-c66.notion.site/VoiceGold-Support-427d1363d57280fca3bcd20033b97b3f",
      privacy: "https://bronzed-leotard-c66.notion.site/VoiceGold-Privacy-Policy-427d1363d57280d080b7dd83ecb1a6e4",
    },
  };

  const TRANSLATIONS = {
    en: {
      metaTitle: "VoiceGold — 100% On-Device AI Voice Recorder for iPhone, iPad & Mac",
      metaDesc:
        "Record privately with zero cloud uploads. 100% on-device AI transcription, speaker separation, smart summaries, and offline memory chat. Pay once, own forever.",
      nav: {
        demo: "Demo",
        features: "Features",
        showcase: "Gallery",
        privacy: "Privacy",
        pricing: "Pricing",
        faq: "FAQ",
        download: "Download",
      },
      hero: {
        badge: "100% On-Device AI · iPhone · iPad · Mac",
        titleLine1: "Record Privately.",
        titleLine2: "Remember Everything.",
        subtitle:
          "Instant offline transcription, automatic speaker separation, smart summaries, and private AI memory chat — processed 100% on your Apple device. Zero cloud uploads. No subscription.",
        ctaPrimary: "Download on the App Store",
        ctaSecondary: "Watch Live Demo",
        trust1: "0 Bytes Sent to Servers",
        trust2: "Pay Once, Own Forever",
        trust3: "iPhone · iPad · Mac",
        trust4: "EN · KO · JA · DE",
      },
      demo: {
        kicker: "LIVE OFFLINE DEMO",
        title: "See VoiceGold run 100% offline — in under 60 seconds",
        desc:
          "Real screen captures of 3-speaker recording, automatic speaker recognition, structured AI summaries, and local Gemma memory chat with 1-tap Apple Calendar & Reminders.",
        macBadge: "Mac · 100% Offline · 0:53",
        macTitle: "VoiceGold for Mac",
        macDesc:
          "System audio + mic capture, 3-speaker auto labeling, smart meeting summary, and offline AI memory chat.",
        iosBadge: "iPhone · Airplane Mode ON · 0:58",
        iosTitle: "VoiceGold for iPhone",
        iosDesc:
          "Live recording in Airplane Mode, instant speaker labels, Ask AI with audio citations, and 1-tap Calendar & Reminders.",
        audioNote:
          "Tip: Turn sound on to hear the real 3-speaker meeting audio and offline transcription.",
      },
      features: {
        kicker: "BUILT FOR REAL CONVERSATIONS",
        title: "Everything a modern AI recorder should be — without the cloud",
        desc:
          "Engineered natively for Apple Silicon so every word stays private, fast, and searchable even in Airplane Mode.",
        f1Title: "100% On-Device Transcription",
        f1Desc:
          "Powered by Apple’s on-device speech engine and Silero voice activity detection. Transcribe meetings, lectures, and voice memos in English, Korean, Japanese, and German — completely offline.",
        f1Chip1: "Works Offline",
        f1Chip2: "Zero Server Upload",
        f1Chip3: "EN · KO · JA · DE",
        f2Title: "Auto Speaker Separation",
        f2Desc:
          "Automatically detects who said what. Enroll your voice, teammates, or family members once so future conversations label speakers by name.",
        f3Title: "6 Situation-Aware Summaries",
        f3Desc:
          "Turn hour-long discussions into crisp agendas, decisions, and action items. Tap any timestamp to jump straight to the exact second of original audio.",
        f4Title: "Offline AI Memory Chat & 1-Tap Calendar",
        f4Desc:
          "Ask natural questions across all your past recordings using local Gemma AI. Get verified answers with clickable audio citations, then add promised meetings or tasks to Apple Calendar & Reminders in one tap.",
        f4Chip1: "Audio Citations",
        f4Chip2: "Apple Calendar",
        f4Chip3: "Apple Reminders",
        f5Title: "Mac System Audio Capture",
        f5Desc:
          "Record Zoom, Google Meet, Microsoft Teams, or online lectures directly on your Mac — no awkward meeting bots required. Everything syncs privately via your own iCloud.",
        f6Title: "Instant Capture & Markdown Export",
        f6Desc:
          "Start recording in 1 second via Action Button, Siri, Shortcuts, Widgets, or Live Activities. Send audio or video straight from the Share Sheet & Voice Memos, or export clean Markdown to Notion & Obsidian.",
      },
      showcase: {
        kicker: "APPLE ECOSYSTEM EXPERIENCE",
        title: "Seamless across Mac, iPhone, and iPad",
        desc:
          "Explore real screenshots in your selected language. Click any screen to inspect full resolution.",
        macTab1: "Smart Summary & Actions",
        macTab2: "Offline AI Chat",
        macTab3: "Speaker Transcript",
        macTab4: "System Audio Capture",
        macCaptions: {
          summary: {
            title: "Agenda, Decisions & Action Items — Ready in Seconds",
            desc: "Review structured meeting takeaways and send any deadline straight to Apple Calendar or Reminders with one click.",
          },
          askai: {
            title: "Ask AI Across Every Past Recording",
            desc: "Query your entire audio archive locally on Mac. Jump directly to cited moments and draft follow-up notes offline.",
          },
          transcript: {
            title: "Speaker-Labeled Full Transcript with Audio Sync",
            desc: "Every utterance is separated by speaker and timestamped so you can verify exact wording in a single click.",
          },
          record: {
            title: "Quiet System Audio + Mic Capture for Online Meetings",
            desc: "Capture Zoom, Meet, or Teams natively on your Mac with zero cloud bots and automatic private iCloud sync.",
          },
        },
        cardTitles: [
          "Record Privately — Zero Cloud Uploads",
          "Smart Summaries & Auto Speaker Labels",
          "Ask AI Anything & Jump to Exact Audio",
          "Find Any Word in Seconds",
          "Private iCloud Sync & Timeline",
          "Pay Once — Own VoiceGold Pro Forever",
        ],
      },
      privacy: {
        kicker: "PRIVACY BY ARCHITECTURE",
        title: "Your voice stays on your device. Period.",
        desc:
          "Most AI note-takers upload private meetings to remote servers and charge you every month to access your own words. VoiceGold flips the model completely.",
        vgSub: "100% On-Device · Pay Once",
        vg1: "Audio & AI models run 100% locally on your Apple device",
        vg2: "Zero external servers, zero accounts, zero AI training on your voice",
        vg3: "One-time lifetime purchase — no monthly subscription fatigue",
        vg4: "Unlimited transcription minutes & offline AI memory chat",
        vg5: "Quiet Mac system audio recording — no meeting bots joining your calls",
        vg6: "Optional sync strictly through your own private Apple iCloud",
        otherTitle: "Cloud AI Recorders",
        otherSub: "Server-Dependent · Monthly Fees",
        o1: "Uploads sensitive audio files to third-party cloud servers",
        o2: "Requires account login and constant internet connection",
        o3: "$15–$30 every single month ($180–$360/year)",
        o4: "Strict monthly minute caps or expensive enterprise tiers",
        o5: "Intrusive bots announce themselves in Zoom or Meet calls",
        o6: "Your recordings live on someone else’s infrastructure",
      },
      pricing: {
        kicker: "SIMPLE, HONEST PRICING",
        title: "Pay once. Own it forever.",
        desc:
          "Start free with zero sign-up. Upgrade once to unlock unlimited lifetime access across iPhone, iPad, and Mac — with Family Sharing included.",
        freeName: "Free Starter",
        freePrice: "$0",
        freeUnit: "No sign-up required",
        freeDesc: "Experience the full power of VoiceGold before deciding.",
        freeF1: "First 3 recordings completely unlimited in length (all Pro features)",
        freeF2: "Then 5 free AI transcriptions every month (up to 10 min each)",
        freeF3: "100% on-device privacy from day one",
        freeF4: "Available on iPhone, iPad, and Mac",
        freeCta: "Try Free on App Store",
        proBadge: "ONE-TIME LIFETIME · NO SUBSCRIPTION",
        proName: "VoiceGold Pro Lifetime",
        proPrice: "$19.99",
        proUnit: "One-time purchase · Family Sharing",
        proDesc: "Less than 1–2 months of a cloud subscription, yours forever.",
        proF1: "Unlimited on-device transcription (EN · KO · JA · DE) with no time caps",
        proF2: "Automatic speaker separation & custom voice profiles",
        proF3: "6 situation-based AI summaries & 1-second timestamp jump",
        proF4: "Unlimited offline AI Memory Chat + Apple Calendar & Reminders",
        proF5: "One-tap Notion & Obsidian Markdown export",
        proF6: "Universal iPhone, iPad & Mac access + private iCloud sync",
        proCta: "Get VoiceGold on App Store",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Does my audio ever leave my device?",
        a1: "Never. VoiceGold performs voice activity detection, transcription, speaker separation, summarization, and AI memory search 100% locally on your iPhone, iPad, or Mac. If you turn on iCloud Sync, data syncs exclusively through your private Apple iCloud account.",
        q2: "Is it really a one-time payment with no recurring subscription?",
        a2: "Yes. Because all AI inference runs on your own Apple Silicon device instead of expensive cloud APIs, we don’t need to charge monthly server fees. Pay once for VoiceGold Pro Lifetime and restore your purchase anytime on future Apple devices.",
        q3: "Does one purchase cover iPhone, iPad, and Mac?",
        a3: "Yes! VoiceGold is a universal Apple app. Purchasing VoiceGold Pro Lifetime unlocks Pro across your iPhone, iPad, and Mac signed into the same Apple Account — and Family Sharing is enabled too.",
        q4: "Can I record Zoom, Teams, or Google Meet calls on Mac?",
        a4: "Yes. VoiceGold for Mac includes native System Audio Capture, letting you record online meetings and lectures cleanly alongside your microphone without inviting any external bot into the call.",
        q5: "Which languages are supported?",
        a5: "VoiceGold supports on-device transcription, speaker separation, and AI summarization in English, Korean, Japanese, and German — and you can even choose your preferred summary output language independently.",
      },
      bottomCta: {
        title: "Turn every conversation into private, searchable gold.",
        desc: "Download VoiceGold free on iPhone, iPad, and Mac today.",
      },
      footer: {
        tagline: "100% On-Device AI Voice Recorder for iPhone, iPad & Mac.",
        appStore: "App Store",
        support: "Support",
        privacy: "Privacy Policy",
        eula: "Terms (EULA)",
        contact: "Contact",
      },
    },

    ko: {
      metaTitle: "VoiceGold — 서버 전송 0%, 100% 온디바이스 AI 음성 녹음 & 요약",
      metaDesc:
        "클라우드 업로드 없이 아이폰·아이패드·맥 안에서 즉시 텍스트 변환, 화자 자동 구분, 맞춤 요약, 오프라인 AI 기억 채팅까지. 구독 피로 없이 1회 결제 평생 소장.",
      nav: {
        demo: "데모 영상",
        features: "주요 기능",
        showcase: "화면 미리보기",
        privacy: "프라이버시",
        pricing: "가격",
        faq: "자주 묻는 질문",
        download: "다운로드",
      },
      hero: {
        badge: "100% 온디바이스 AI · iPhone · iPad · Mac",
        titleLine1: "서버 전송 없이,",
        titleLine2: "모든 대화를 내 기기 안에.",
        subtitle:
          "네트워크가 없어도 즉시 텍스트 변환, 화자 자동 구분, 6종 맞춤 요약, 오프라인 AI 기억 채팅까지. 모든 처리를 내 Apple 기기 안에서 끝내는 구독 없는 평생 소장 AI 녹음기.",
        ctaPrimary: "App Store에서 다운로드",
        ctaSecondary: "실제 데모 보기",
        trust1: "외부 서버 전송 0%",
        trust2: "구독료 0원 · 평생 소장",
        trust3: "iPhone · iPad · Mac 연동",
        trust4: "한 · 영 · 일 · 독 4개 국어",
      },
      demo: {
        kicker: "100% 오프라인 실제 구동 영상",
        title: "비행기 모드에서도 완벽하게 — 1분 안에 확인하는 실제 동작",
        desc:
          "3인 대화 녹음, 자동 화자 인식, 맞춤 AI 요약, 로컬 Gemma 기억 채팅과 1탭 Apple 캘린더·미리 알림 등록까지 실제 Apple 기기에서 구동한 영상입니다.",
        macBadge: "Mac · 100% 오프라인 · 0:53",
        macTitle: "VoiceGold for Mac",
        macDesc:
          "시스템 오디오·마이크 녹음, 3인 화자 자동 분리, 회의 요약, 오프라인 AI 기억 채팅 전체 흐름.",
        iosBadge: "iPhone · 비행기 모드 ON · 0:58",
        iosTitle: "VoiceGold for iPhone",
        iosDesc:
          "비행기 모드 실시간 녹음, 이름표 자동 인식, AI 질문 및 1탭 Apple 캘린더·미리 알림 등록.",
        audioNote:
          "팁: 소리를 켜시면 실제 3인 영어 회의 음성과 오프라인 변환 과정을 함께 확인하실 수 있습니다.",
      },
      features: {
        kicker: "실제 대화를 위해 설계된 온디바이스 AI",
        title: "클라우드 없이도 가장 똑똑한 AI 음성 기록",
        desc:
          "Apple Silicon에 최적화된 로컬 AI 파이프라인으로 비행기 모드에서도 빠르고 완벽하게 대화를 정리하고 검색할 수 있습니다.",
        f1Title: "100% 기기 내 무제한 텍스트 변환",
        f1Desc:
          "Apple 온디바이스 음성 인식 엔진과 Silero 음성 구간 감지(VAD)로 회의·강의·일상 대화를 한국어·영어·일본어·독일어로 오프라인에서도 즉시 변환합니다.",
        f1Chip1: "완전 오프라인",
        f1Chip2: "서버 업로드 0%",
        f1Chip3: "한 · 영 · 일 · 독",
        f2Title: "화자 자동 구분 & 목소리 기억",
        f2Desc:
          "누가 말했는지 AI가 자동으로 분리합니다. 나와 가족·팀원의 목소리를 한 번 등록해 두면 다음 대화부터 이름표가 자동으로 붙습니다.",
        f3Title: "6종 상황별 맞춤 요약 & 1초 원음 점프",
        f3Desc:
          "회의·강의·일상 등 상황에 맞춰 핵심 안건, 결정 사항, 할 일을 깔끔하게 정리합니다. 문장을 탭하면 해당 1초 구간 원음이 바로 재생됩니다.",
        f4Title: "오프라인 AI 기억 채팅 & 1탭 캘린더 등록",
        f4Desc:
          "온디바이스 Gemma AI에게 과거 모든 녹음을 대상으로 질문하세요. 원음 근거와 함께 정확한 답을 찾아주고, 대화 속 약속과 할 일은 1탭으로 Apple 캘린더·미리 알림에 바로 등록합니다.",
        f4Chip1: "원음 근거 링크",
        f4Chip2: "Apple 캘린더",
        f4Chip3: "미리 알림 연동",
        f5Title: "Mac 시스템 오디오 회의 녹음",
        f5Desc:
          "Zoom, Google Meet, Microsoft Teams 같은 온라인 회의를 봇 입장 없이 Mac에서 깔끔하게 직접 녹음하세요. 내 개인 iCloud로 iPhone·iPad와 안전하게 자동 동기화됩니다.",
        f6Title: "1초 빠른 녹음 & Markdown 원클릭 내보내기",
        f6Desc:
          "동작 버튼, Siri, 단축어, 위젯, 실시간 현황(Live Activity)으로 즉시 녹음을 시작하고, iOS 공유 시트·Apple 음성 메모에서 바로 보내기 및 Notion·Obsidian Markdown 내보내기를 지원합니다.",
      },
      showcase: {
        kicker: "APPLE 생태계 완벽 지원",
        title: "Mac, iPhone, iPad 어디서나 자연스럽게",
        desc:
          "실제 한국어 앱 화면을 기기별로 둘러보세요. 이미지를 클릭하면 고해상도로 크게 볼 수 있습니다.",
        macTab1: "맞춤 요약 & 일정 등록",
        macTab2: "오프라인 AI 대화",
        macTab3: "화자별 전체 대화록",
        macTab4: "시스템 오디오 녹음",
        macCaptions: {
          summary: {
            title: "안건 요약 · 결정 사항 · 할 일을 한눈에",
            desc: "회의 핵심과 담당자별 할 일을 자동 정리하고, 오른쪽 버튼 한 번으로 Apple 캘린더와 미리 알림에 즉시 등록합니다.",
          },
          askai: {
            title: "쌓인 녹음 전체를 대상으로 질문하는 AI 대화",
            desc: "기억나지 않는 지난 회의 일정이나 약속을 물어보면 로컬 AI가 근거 녹음을 찾아 답하고 일정 초안까지 만들어 줍니다.",
          },
          transcript: {
            title: "화자별로 깔끔하게 분리된 타임라인 대화록",
            desc: "누가 언제 어떤 말을 했는지 색상 배지로 한눈에 구분하고, 원하는 발언을 클릭해 바로 해당 지점을 들어볼 수 있습니다.",
          },
          record: {
            title: "온라인 회의도 봇 없이 깔끔하게 Mac에서 녹음",
            desc: "마이크와 시스템 오디오를 동시에 캡처하여 Zoom·Meet·강의를 조용하고 안전하게 기기 안에서 바로 기록합니다.",
          },
        },
        cardTitles: [
          "서버 전송 없이 아이폰 안에서 AI 녹음",
          "화자 자동 분리 · 핵심 요약과 결정 사항 정리",
          "내 모든 녹음에 질문하고 원음 재생·일정 등록까지",
          "기억나지 않는 약속도 키워드 하나로 1초 검색",
          "모든 대화 기록을 타임라인과 개인 iCloud로 안전하게",
          "구독 피로 없이 단 한 번 결제로 평생 무제한",
        ],
      },
      privacy: {
        kicker: "설계부터 다른 프라이버시",
        title: "내 목소리는 기기 밖으로 나가지 않습니다",
        desc:
          "대부분의 AI 녹음 앱은 민감한 대화를 외부 서버로 전송하고 매달 구독료를 청구합니다. VoiceGold는 처음부터 100% 온디바이스로 설계했습니다.",
        vgSub: "100% 온디바이스 · 1회 결제",
        vg1: "음성 인식·화자 분리·요약·AI 채팅 전부 기기 내부에서만 실행",
        vg2: "외부 서버 전송 0%, 회원가입 불필요, AI 학습 데이터 활용 0%",
        vg3: "타사 월정액 1~2개월 비용으로 단 한 번 결제, 평생 소유",
        vg4: "월간 시간 제한 없는 무제한 변환과 오프라인 AI 기억 채팅",
        vg5: "회의에 불청객 봇을 초대하지 않는 깔끔한 Mac 시스템 오디오 녹음",
        vg6: "기기 간 동기화도 오직 내 개인 Apple iCloud만 사용",
        otherTitle: "기존 클라우드 AI 녹음 앱",
        otherSub: "외부 서버 업로드 · 매월 정기 구독",
        o1: "민감한 회의·개인 대화 음성을 외부 클라우드 서버로 전송",
        o2: "계정 로그인 필수, 인터넷이 끊기면 변환·검색 불가",
        o3: "매달 2만~4만 원 정기 결제 (연간 24만~48만 원 부담)",
        o4: "월간 녹음 분수 제한 또는 고가 요금제 업그레이드 유도",
        o5: "Zoom·Meet 회의방에 녹음 봇이 입장해 상대방에게 부담",
        o6: "내 대화 기록이 타사 서버 인프라에 보관됨",
      },
      pricing: {
        kicker: "투명하고 합리적인 가격",
        title: "구독 피로 없이, 단 한 번 결제로 평생 소유",
        desc:
          "회원가입 없이 바로 무료로 시작해 보세요. Pro 평생 소장 1회 결제로 iPhone · iPad · Mac 전체와 가족 공유까지 영구 잠금 해제됩니다.",
        freeName: "무료 시작",
        freePrice: "₩0",
        freeUnit: "회원가입 불필요",
        freeDesc: "결제 전에 VoiceGold의 모든 핵심 기능을 직접 체험해 보세요.",
        freeF1: "최초 3건은 길이 제한 없이 Pro 전체 기능(화자 분리·AI 요약·원음 점프) 체험",
        freeF2: "체험 이후에도 매월 5건(1회 최대 10분) 무료 변환 지속 제공",
        freeF3: "첫날부터 100% 기기 내 오프라인 프라이버시 보장",
        freeF4: "iPhone · iPad · Mac 모두 무료 다운로드",
        freeCta: "App Store에서 무료 시작",
        proBadge: "1회 결제 평생 소장 · 정기 구독 없음",
        proName: "VoiceGold Pro 평생 소장",
        proPrice: "₩29,000",
        proUnit: "단 1회 결제 · 가족 공유 지원",
        proDesc: "타사 월 구독 1~2개월 비용으로 추가 과금 없이 평생 이용하세요.",
        proF1: "시간·횟수 제한 없는 100% 기기 내 무제한 텍스트 변환 (한·영·일·독)",
        proF2: "화자 자동 구분 및 가족·팀원 목소리 프로필 기억",
        proF3: "6종 상황별 맞춤 AI 요약 및 1초 구간 원음 재생",
        proF4: "무제한 오프라인 AI 기억 채팅 + Apple 캘린더·미리 알림 1탭 연동",
        proF5: "Notion · Obsidian Markdown 원클릭 내보내기",
        proF6: "iPhone · iPad · Mac 통합 이용 및 개인 iCloud 자동 동기화",
        proCta: "App Store에서 VoiceGold 받기",
      },
      faq: {
        title: "자주 묻는 질문",
        q1: "녹음 파일이나 텍스트가 외부 서버로 전송되나요?",
        a1: "절대 전송되지 않습니다. 음성 구간 감지, 텍스트 변환, 화자 분리, 요약, AI 기억 채팅 모두 내 iPhone·iPad·Mac 내부에서만 동작합니다. iCloud 동기화를 켠 경우에도 오직 본인의 개인 Apple iCloud 계정으로만 안전하게 동기화됩니다.",
        q2: "정말 매월 결제되는 구독이 아닌 평생 소장인가요?",
        a2: "네, 맞습니다. 비싼 클라우드 서버 API 대신 사용자 기기의 Apple Silicon에서 직접 AI를 실행하기 때문에 월 구독료를 받을 필요가 없습니다. 단 한 번만 결제하면 기기를 바꿔도 같은 Apple 계정으로 언제든 복원할 수 있습니다.",
        q3: "한 번 구매하면 iPhone, iPad, Mac 모두에서 쓸 수 있나요?",
        a3: "네! VoiceGold는 유니버설 앱으로, 같은 Apple 계정으로 로그인된 iPhone, iPad, Mac에서 모두 Pro 혜택이 자동 적용되며 Apple 가족 공유도 지원합니다.",
        q4: "Mac에서 Zoom, Teams, Google Meet 회의도 녹음할 수 있나요?",
        a4: "네. Mac 버전은 네이티브 시스템 오디오 캡처를 지원해, 회의방에 별도 봇을 입장시키지 않고도 상대방 음성과 내 마이크를 함께 선명하게 녹음하고 텍스트로 정리할 수 있습니다.",
        q5: "어떤 언어를 지원하나요?",
        a5: "한국어, 영어, 일본어, 독일어 4개 국어의 온디바이스 텍스트 변환과 화자 분리, AI 요약을 지원하며, 요약 출력 언어도 원하는 언어로 따로 설정할 수 있습니다.",
      },
      bottomCta: {
        title: "흘러가는 모든 대화를 나만의 안전한 지식으로.",
        desc: "지금 iPhone, iPad, Mac에서 VoiceGold를 무료로 시작해 보세요.",
      },
      footer: {
        tagline: "iPhone · iPad · Mac을 위한 100% 온디바이스 AI 음성 녹음기",
        appStore: "App Store",
        support: "고객 지원",
        privacy: "개인정보 처리방침",
        eula: "이용약관 (EULA)",
        contact: "이메일 문의",
      },
    },

    ja: {
      metaTitle: "VoiceGold — クラウド送信ゼロ、100%オンデバイスAI音声録音＆要約",
      metaDesc:
        "外部サーバー送信なしでiPhone・iPad・Mac完結のオフラインAI文字起こし、自動話者分離、カスタム要約、AI記憶チャット。サブスク不要の買い切りでずっと無制限。",
      nav: {
        demo: "デモ動画",
        features: "主な機能",
        showcase: "画面プレビュー",
        privacy: "プライバシー",
        pricing: "料金",
        faq: "よくある質問",
        download: "ダウンロード",
      },
      hero: {
        badge: "100% オンデバイスAI · iPhone · iPad · Mac",
        titleLine1: "クラウド送信ゼロ。",
        titleLine2: "すべての会話を、自分の端末に。",
        subtitle:
          "オフラインのまま高速文字起こし、自動話者分離、6種類の目的別要約、AI記憶チャットまで。すべての処理をAppleデバイス内で完結する、サブスク不要の買い切りAIレコーダー。",
        ctaPrimary: "App Storeでダウンロード",
        ctaSecondary: "デモ動画を見る",
        trust1: "外部サーバー送信 0%",
        trust2: "月額課金なし・買い切り",
        trust3: "iPhone · iPad · Mac 対応",
        trust4: "日 · 英 · 韓 · 独 4言語対応",
      },
      demo: {
        kicker: "完全オフライン実機デモ",
        title: "機内モードでもここまで動く — 60秒でわかる実機デモ",
        desc:
          "3人会話の録音、自動話者認識、構造化AI要約、ローカルGemma記憶チャットとワンタップのカレンダー・リマインダー登録まで、Apple実機で撮影したデモ映像です。",
        macBadge: "Mac · 完全オフライン · 0:53",
        macTitle: "VoiceGold for Mac",
        macDesc:
          "システム音声＋マイク録音、3人の自動話者分離、会議要約、オフラインAI記憶チャットの一連の流れ。",
        iosBadge: "iPhone · 機内モード ON · 0:58",
        iosTitle: "VoiceGold for iPhone",
        iosDesc:
          "機内モードでのリアルタイム録音、話者名自動認識、AI質問とワンタップのカレンダー・リマインダー登録。",
        audioNote:
          "ヒント：音声をオンにすると、実際の3人英語会議の音声とオフライン処理をあわせてご確認いただけます。",
      },
      features: {
        kicker: "リアルな会話のために設計されたローカルAI",
        title: "クラウドに頼らず、ここまで賢く記録できる",
        desc:
          "Apple Silicon向けにネイティブ最適化。機内モードでも高速・安全に録音・文字起こし・検索が完結します。",
        f1Title: "100% オンデバイス文字起こし",
        f1Desc:
          "Appleのオンデバイス音声認識とSilero VADを採用。会議・講義・音声メモを日本語・英語・韓国語・ドイツ語で完全オフラインのままテキスト化します。",
        f1Chip1: "完全オフライン",
        f1Chip2: "サーバー送信ゼロ",
        f1Chip3: "日 · 英 · 韓 · 独",
        f2Title: "自動話者分離 ＆ 声の記憶",
        f2Desc:
          "誰の発言かをAIが自動で判別。自分や家族・チームメンバーの声を一度登録すれば、次回から名前付きで整理されます。",
        f3Title: "6種類の目的別AI要約 ＆ ワンタップ再生",
        f3Desc:
          "会議・講義・日常会話に合わせて要点・決定事項・タスクを整理。タイムスタンプをタップすると該当箇所の音声をすぐ聞き直せます。",
        f4Title: "オフラインAI記憶チャット ＆ カレンダー連携",
        f4Desc:
          "過去の全録音を対象にローカルGemma AIへ質問可能。根拠となる音声リンク付きで回答し、約束や締切は1タップでAppleカレンダーやリマインダーへ登録できます。",
        f4Chip1: "音声根拠リンク",
        f4Chip2: "Appleカレンダー",
        f4Chip3: "リマインダー連携",
        f5Title: "Macシステム音声キャプチャ",
        f5Desc:
          "Zoom・Google Meet・Microsoft Teamsなどのオンライン会議を、ボット参加なしでMacから直接録音。個人のiCloud経由でiPhone・iPadとも自動同期されます。",
        f6Title: "1秒録音開始 ＆ Markdown書き出し",
        f6Desc:
          "アクションボタン・Siri・ショートカット・ウィジェット・ライブアクティビティから即録音。iOS共有シートやボイスメモからの直接取り込み、Notion・Obsidian向けMarkdown書き出しにも対応。",
      },
      showcase: {
        kicker: "APPLEエコシステムでシームレスに",
        title: "Mac、iPhone、iPadのすべてで快適に",
        desc:
          "日本語の実際のアプリ画面をご覧いただけます。画像をクリックすると高解像度で拡大表示されます。",
        macTab1: "目的別要約・予定登録",
        macTab2: "オフラインAI質問",
        macTab3: "話者別文字起こし",
        macTab4: "システム音声録音",
        macCaptions: {
          summary: {
            title: "議題の要約・決定事項・タスクを一瞬で整理",
            desc: "会議の要点を自動で構造化し、決定事項や締切はワンクリックでAppleカレンダーやリマインダーに追加できます。",
          },
          askai: {
            title: "蓄積した全録音からAIが根拠付きで回答",
            desc: "過去の会議で決まった日程や依頼内容を聞くだけで、ローカルAIが該当箇所を引用して回答・予定の下書きを作成します。",
          },
          transcript: {
            title: "誰の発言か一目でわかる全文文字起こし",
            desc: "話者ごとに色分けされたタイムラインで正確に確認。クリックひとつでその瞬間の原音を再生できます。",
          },
          record: {
            title: "ボット不要でオンライン会議を静かに録音",
            desc: "Macのシステム音声とマイクを同時に録音。外部サーバーへ一切送信せず、端末内だけで安全に記録します。",
          },
        },
        cardTitles: [
          "クラウド送信なしでiPhone完結のAI録音",
          "自動話者分離・目的別AI要約で要点と決定事項を一瞬で",
          "すべての録音にAIへ質問、根拠再生・予定登録まで完結",
          "忘れた約束や予約もキーワードひとつで1秒検索",
          "すべての会話記録をタイムラインと個人iCloudで安全管理",
          "サブスク疲れゼロ・1回の買い切りでずっと無制限",
        ],
      },
      privacy: {
        kicker: "設計段階からのプライバシー保護",
        title: "あなたの声は、端末の外へ一切出ません",
        desc:
          "一般的なAI録音アプリは機密性の高い会話を外部サーバーへアップロードし、毎月サブスク料金を請求します。VoiceGoldは根本から違います。",
        vgSub: "100% オンデバイス · 買い切り",
        vg1: "音声認識・話者分離・要約・AIチャットをすべて端末内で実行",
        vg2: "外部サーバー送信ゼロ、アカウント登録不要、AI学習への利用なし",
        vg3: "月額課金なしの買い切りで、ずっと安心して使い続けられる",
        vg4: "録音時間の上限なし・オフラインAI記憶チャットも無制限",
        vg5: "ZoomやMeetにボットを入れない静かなMacシステム音声録音",
        vg6: "同期する場合もご自身のプライベートなApple iCloudのみ使用",
        otherTitle: "従来のクラウドAI録音アプリ",
        otherSub: "外部サーバー依存 · 毎月サブスク課金",
        o1: "大切な会議やプライベートな音声を第三者サーバーへ送信",
        o2: "アカウント登録が必須、オフライン環境では文字起こし不可",
        o3: "毎月2,000〜4,500円の継続課金（年間2.4万〜5万円以上）",
        o4: "月間の文字起こし分数制限や高額プランへのアップグレード誘導",
        o5: "オンライン会議に録音ボットが入室し、参加者に違和感を与える",
        o6: "自分の録音データが他社インフラ上に保存され続ける",
      },
      pricing: {
        kicker: "シンプルで誠実な料金体系",
        title: "1回の買い切りで、ずっと無制限。",
        desc:
          "アカウント登録なしで今すぐ無料体験。Pro買い切りプランを一度購入すれば、iPhone・iPad・Macのすべてとファミリー共有で永久にご利用いただけます。",
        freeName: "無料プラン",
        freePrice: "¥0",
        freeUnit: "アカウント登録不要",
        freeDesc: "購入前にVoiceGoldの実力をじっくりお試しいただけます。",
        freeF1: "最初の3件は時間制限なしでPro全機能（話者分離・AI要約・音声ジャンプ）を体験",
        freeF2: "体験後も毎月5件（1回最大10分）まで無料でAI変換を継続利用可能",
        freeF3: "初日から100%オンデバイスの完全プライバシー保護",
        freeF4: "iPhone · iPad · Mac すべてで無料ダウンロード",
        freeCta: "App Storeで無料で始める",
        proBadge: "買い切り永久利用 · サブスクなし",
        proName: "VoiceGold Pro 買い切り",
        proPrice: "¥3,000",
        proUnit: "1回のみの買い切り · ファミリー共有対応",
        proDesc: "他社サブスク1〜2ヶ月分の料金で、追加課金なくずっと使えます。",
        proF1: "時間・回数無制限の100%オンデバイス文字起こし（日・英・韓・独）",
        proF2: "自動話者分離 ＆ 家族・チームメンバーの声プロフィール登録",
        proF3: "6種類の目的別AI要約 ＆ ワンタップ1秒音声ジャンプ",
        proF4: "無制限のオフラインAI記憶チャット ＋ カレンダー・リマインダー連携",
        proF5: "Notion · Obsidian向けMarkdownワンタップ書き出し",
        proF6: "iPhone · iPad · Mac ユニバーサル対応 ＋ 個人iCloud同期",
        proCta: "App StoreでVoiceGoldを入手",
      },
      faq: {
        title: "よくある質問",
        q1: "録音データやテキストが外部サーバーに送信されることはありますか？",
        a1: "一切ありません。音声区間検出、文字起こし、話者分離、要約、AI記憶検索はすべてiPhone・iPad・Macの端末内でローカル処理されます。iCloud同期を有効にした場合も、ご自身のプライベートなApple iCloud経由でのみ同期されます。",
        q2: "本当にサブスクリプションではなく買い切りですか？",
        a2: "はい。高額なクラウドAI APIではなく端末上のApple Siliconで直接推論するため、毎月のサーバー維持費がかかりません。一度VoiceGold Proをご購入いただければ、機種変更後も同じApple Accountでいつでも復元できます。",
        q3: "1回の購入でiPhone・iPad・Macのすべてで使えますか？",
        a3: "はい！VoiceGoldはユニバーサルアプリです。同じApple AccountでサインインしたiPhone・iPad・MacすべてでPro機能が解放され、ファミリー共有にも対応しています。",
        q4: "MacでZoomやTeams、Google Meetの会議も録音できますか？",
        a4: "はい。Mac版はネイティブのシステム音声キャプチャを搭載しており、会議に外部ボットを参加させることなく相手の音声と自分のマイクをクリアに録音・文字起こしできます。",
        q5: "対応している言語は何ですか？",
        a5: "日本語・英語・韓国語・ドイツ語の4言語でオンデバイス文字起こし・話者分離・AI要約に対応しています。要約の出力言語を個別に指定することも可能です。",
      },
      bottomCta: {
        title: "すべての会話を、安全で検索できる資産に。",
        desc: "iPhone、iPad、Macで今すぐVoiceGoldを無料体験してください。",
      },
      footer: {
        tagline: "iPhone · iPad · Mac対応 100%オンデバイスAI音声レコーダー",
        appStore: "App Store",
        support: "サポート",
        privacy: "プライバシーポリシー",
        eula: "利用規約 (EULA)",
        contact: "お問い合わせ",
      },
    },
    de: {
      metaTitle: "VoiceGold — 100 % On-Device KI-Sprachrekorder für iPhone, iPad & Mac",
      metaDesc:
        "Privat aufnehmen ohne Cloud-Upload. VoiceGold bietet 100 % lokale KI-Transkription, automatische Sprechertrennung, smarte Zusammenfassungen und Offline-Gedächtnis-Chat auf iPhone, iPad & Mac. Einmal zahlen, für immer nutzen.",
      nav: {
        demo: "Demo",
        features: "Funktionen",
        showcase: "Galerie",
        privacy: "Datenschutz",
        pricing: "Preise",
        faq: "FAQ",
        download: "Laden",
      },
      hero: {
        badge: "100 % On-Device KI · iPhone · iPad · Mac",
        titleLine1: "Privat aufnehmen.",
        titleLine2: "Alles behalten.",
        subtitle:
          "Sofortige Offline-Transkription, automatische Sprechertrennung, smarte Zusammenfassungen und privater KI-Gedächtnis-Chat – 100 % lokal auf deinem Apple-Gerät. Ohne Cloud-Upload. Ohne Abo.",
        ctaPrimary: "Im App Store laden",
        ctaSecondary: "Live-Demo ansehen",
        trust1: "0 Bytes an Server gesendet",
        trust2: "Einmalkauf, kein Abo",
        trust3: "iPhone · iPad · Mac",
        trust4: "EN · KO · JA · DE",
      },
      demo: {
        kicker: "LIVE-OFFLINE-DEMO",
        title: "Erlebe VoiceGold 100 % offline — in unter 60 Sekunden",
        desc:
          "Echte Bildschirmaufnahmen von 3-Sprecher-Aufnahme, automatischer Sprechererkennung, strukturierten KI-Zusammenfassungen und lokalem Gemma-Chat mit 1-Tipp-Kalender.",
        macBadge: "Mac · 100 % Offline · 0:53",
        macTitle: "VoiceGold für Mac",
        macDesc:
          "System-Audio- & Mikrofonaufnahme, automatische 3-Sprecher-Erkennung, Meeting-Zusammenfassung & Offline-KI-Chat.",
        iosBadge: "iPhone · Flugmodus EIN · 0:58",
        iosTitle: "VoiceGold für iPhone",
        iosDesc:
          "Live-Aufnahme im Flugmodus, automatische Sprechernamen, KI-Antworten & 1-Tipp-Kalender.",
        audioNote:
          "Tipp: Schalte den Ton ein, um das echte 3-Sprecher-Meeting-Audio mit der Offline-Verarbeitung zu hören.",
      },
      features: {
        kicker: "FÜR ECHTE GESPRÄCHE ENTWICKELT",
        title: "Alles, was ein moderner KI-Rekorder können sollte – ganz ohne Cloud",
        desc:
          "Nativ für Apple Silicon entwickelt, damit jedes Wort privat, schnell und selbst im Flugmodus durchsuchbar bleibt.",
        f1Title: "100 % lokale On-Device-Transkription",
        f1Desc:
          "Angetrieben von Apples On-Device-Sprach-Engine und Silero-Stimmerkennung. Transkribiere Meetings, Vorlesungen und Sprachnotizen auf Deutsch, Englisch, Koreanisch und Japanisch – komplett offline.",
        f1Chip1: "Komplett offline",
        f1Chip2: "Kein Server-Upload",
        f1Chip3: "EN · KO · JA · DE",
        f2Title: "Automatische Sprechertrennung",
        f2Desc:
          "Erkennt automatisch, wer was gesagt hat. Hinterlege einmalig deine Stimme sowie Kolleginnen, Kollegen oder Familie, damit künftige Gespräche direkt mit Namen beschriftet werden.",
        f3Title: "6 situationsbezogene Zusammenfassungen",
        f3Desc:
          "Verwandle lange Gespräche in klare Agenden, Beschlüsse und Aufgaben. Tippe auf einen Zeitstempel, um auf die Sekunde genau zum Originalton zu springen.",
        f4Title: "Offline KI-Gedächtnis-Chat & 1-Tipp-Kalender",
        f4Desc:
          "Stelle mit lokaler Gemma-KI natürliche Fragen über all deine Aufnahmen hinweg. Erhalte geprüfte Antworten mit anklickbaren Audio-Quellen und übernimm Termine mit einem Tipp in Apple Kalender & Erinnerungen.",
        f4Chip1: "Audio-Quellen",
        f4Chip2: "Apple Kalender",
        f4Chip3: "Apple Erinnerungen",
        f5Title: "Mac System-Audio-Aufnahme",
        f5Desc:
          "Zeichne Zoom, Google Meet, Microsoft Teams oder Online-Vorlesungen direkt auf dem Mac auf – ganz ohne störende Meeting-Bots. Synchronisation erfolgt privat über deine eigene iCloud.",
        f6Title: "Sofortstart & Markdown-Export",
        f6Desc:
          "Starte Aufnahmen in 1 Sekunde per Action Button, Siri, Kurzbefehlen, Widgets oder Live-Aktivitäten. Sende Audio & Video direkt über das Teilen-Menü oder Sprachmemos und exportiere sauberes Markdown nach Notion & Obsidian.",
      },
      showcase: {
        kicker: "APPLE-ÖKOSYSTEM-ERLEBNIS",
        title: "Nahtlos auf Mac, iPhone und iPad",
        desc:
          "Entdecke echte Screenshots in deiner gewählten Sprache. Klicke auf eine Ansicht für die volle Auflösung.",
        macTab1: "Smarte Zusammenfassung",
        macTab2: "Offline KI-Chat",
        macTab3: "Sprecher-Transkript",
        macTab4: "System-Audio-Aufnahme",
        macCaptions: {
          summary: {
            title: "Agenda, Beschlüsse & Aufgaben – in Sekunden bereit",
            desc: "Prüfe strukturierte Meeting-Ergebnisse und übernimm Fristen mit einem Klick direkt in Apple Kalender oder Erinnerungen.",
          },
          askai: {
            title: "Stelle der KI Fragen zu all deinen Aufnahmen",
            desc: "Durchsuche dein gesamtes Audioarchiv lokal auf dem Mac. Springe direkt zu zitierten Stellen und erstelle Notizen offline.",
          },
          transcript: {
            title: "Vollständiges Sprecher-Transkript mit Audio-Sync",
            desc: "Jede Aussage ist nach Sprecher getrennt und mit Zeitstempeln versehen – prüfe den genauen Wortlaut mit einem Klick.",
          },
          record: {
            title: "Stille System-Audio- & Mikrofonaufnahme für Meetings",
            desc: "Nimm Zoom, Meet oder Teams nativ auf dem Mac ohne Cloud-Bots auf – inklusive automatischem privatem iCloud-Sync.",
          },
        },
        cardTitles: [
          "Privat aufnehmen — Ohne Cloud-Upload",
          "Smarte Zusammenfassungen & Sprechertrennung",
          "KI fragen & direkt zum Originalton springen",
          "Jedes Wort in Sekunden finden",
          "Privater iCloud-Sync & Timeline",
          "Einmal zahlen — VoiceGold Pro für immer nutzen",
        ],
      },
      privacy: {
        kicker: "DATENSCHUTZ DURCH ARCHITEKTUR",
        title: "Deine Stimme bleibt auf deinem Gerät. Punkt.",
        desc:
          "Die meisten KI-Rekorder laden vertrauliche Gespräche auf fremde Server hoch und verlangen jeden Monat Gebühren für deine eigenen Worte. VoiceGold dreht das Modell komplett um.",
        vgSub: "100 % On-Device · Einmalkauf",
        vg1: "Audio & KI-Modelle laufen zu 100 % lokal auf deinem Apple-Gerät",
        vg2: "Keine externen Server, kein Konto, kein KI-Training mit deiner Stimme",
        vg3: "Einmaliger Lebenslang-Kauf — keine monatliche Abo-Müdigkeit",
        vg4: "Unbegrenzte Transkriptionsminuten & Offline KI-Gedächtnis-Chat",
        vg5: "Leise Mac System-Audio-Aufnahme — keine Bots in deinen Meetings",
        vg6: "Optionale Synchronisation ausschließlich über deine private Apple iCloud",
        otherTitle: "Cloud-KI-Rekorder",
        otherSub: "Serverabhängig · Monatliche Gebühren",
        o1: "Laden sensible Audiodateien auf fremde Cloud-Server hoch",
        o2: "Erzwingen Konto-Login und dauerhafte Internetverbindung",
        o3: "15–30 € jeden einzelnen Monat (180–360 € pro Jahr)",
        o4: "Strenge Minutenlimits oder teure Enterprise-Tarife",
        o5: "Aufdringliche Bots melden sich in Zoom- oder Meet-Calls an",
        o6: "Deine Aufnahmen liegen auf fremder Server-Infrastruktur",
      },
      pricing: {
        kicker: "EINFACHE, EHRLICHE PREISE",
        title: "Einmal zahlen. Für immer nutzen.",
        desc:
          "Starte kostenlos und ohne Registrierung. Schalte mit einem einzigen Einmalkauf unbegrenzten Zugang auf iPhone, iPad und Mac frei — inklusive Familienfreigabe.",
        freeName: "Kostenloser Start",
        freePrice: "0 €",
        freeUnit: "Keine Registrierung nötig",
        freeDesc: "Erlebe die volle Leistung von VoiceGold, bevor du dich entscheidest.",
        freeF1: "Die ersten 3 Aufnahmen ohne Zeitlimit (alle Pro-Funktionen)",
        freeF2: "Danach 5 kostenlose KI-Transkriptionen pro Monat (bis 10 Min.)",
        freeF3: "100 % On-Device-Datenschutz ab der ersten Sekunde",
        freeF4: "Verfügbar auf iPhone, iPad und Mac",
        freeCta: "Kostenlos im App Store testen",
        proBadge: "EINMALKAUF · KEIN ABO",
        proName: "VoiceGold Pro Lebenslang",
        proPrice: "22,99 €",
        proUnit: "Einmalkauf · Familienfreigabe",
        proDesc: "Weniger als 1–2 Monate Cloud-Abo – dauerhaft deins.",
        proF1: "Unbegrenzte On-Device-Transkription (EN · KO · JA · DE) ohne Zeitlimit",
        proF2: "Automatische Sprechertrennung & eigene Stimmprofile",
        proF3: "6 situationsbezogene KI-Zusammenfassungen & 1-Sek.-Zeitsprung",
        proF4: "Unbegrenzter Offline KI-Chat + Apple Kalender & Erinnerungen",
        proF5: "1-Tipp-Markdown-Export für Notion & Obsidian",
        proF6: "Universeller Zugang für iPhone, iPad & Mac + privater iCloud-Sync",
        proCta: "VoiceGold im App Store laden",
      },
      faq: {
        title: "Häufig gestellte Fragen",
        q1: "Verlassen meine Audioaufnahmen jemals mein Gerät?",
        a1: "Niemals. VoiceGold führt Stimmerkennung, Transkription, Sprechertrennung, Zusammenfassung und KI-Suche zu 100 % lokal auf deinem iPhone, iPad oder Mac aus. Wenn du iCloud-Sync aktivierst, werden Daten ausschließlich über dein privates Apple iCloud-Konto synchronisiert.",
        q2: "Ist es wirklich ein Einmalkauf ohne laufendes Abo?",
        a2: "Ja. Da die gesamte KI-Verarbeitung direkt auf deinem Apple-Silicon-Gerät statt auf teuren Cloud-APIs läuft, fallen keine monatlichen Serverkosten an. Zahle einmal für VoiceGold Pro Lebenslang und stelle deinen Kauf jederzeit auf neuen Apple-Geräten wieder her.",
        q3: "Gilt ein Kauf für iPhone, iPad und Mac zusammen?",
        a3: "Ja! VoiceGold ist eine universelle Apple-App. Mit VoiceGold Pro Lebenslang schaltest du Pro auf deinem iPhone, iPad und Mac mit demselben Apple Account frei — die Apple-Familienfreigabe wird ebenfalls unterstützt.",
        q4: "Kann ich Zoom, Teams oder Google Meet auf dem Mac aufnehmen?",
        a4: "Ja. VoiceGold für Mac bietet eine native System-Audio-Aufnahme, mit der du Online-Meetings und Vorlesungen sauber zusammen mit deinem Mikrofon mitschneiden kannst — ganz ohne externen Meeting-Bot.",
        q5: "Welche Sprachen werden unterstützt?",
        a5: "VoiceGold unterstützt On-Device-Transkription, Sprechertrennung und KI-Zusammenfassungen auf Deutsch, Englisch, Koreanisch und Japanisch — die gewünschte Ausgabesprache der Zusammenfassung lässt sich sogar unabhängig wählen.",
      },
      bottomCta: {
        title: "Mach jedes Gespräch zu privatem, durchsuchbarem Wissen.",
        desc: "Lade VoiceGold noch heute kostenlos auf iPhone, iPad und Mac.",
      },
      footer: {
        tagline: "100 % On-Device KI-Sprachrekorder für iPhone, iPad & Mac.",
        appStore: "App Store",
        support: "Support",
        privacy: "Datenschutz",
        eula: "Nutzungsbedingungen (EULA)",
        contact: "Kontakt",
      },
    },
  };

  let currentLang = detectInitialLang();
  let currentDevice = "mac";
  let currentMacKey = "summary";
  let lightboxItems = [];
  let lightboxIndex = 0;

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase();
    if (["en", "ko", "ja", "de"].includes(paramLang)) return paramLang;

    const stored = localStorage.getItem("vg_lang");
    if (stored && ["en", "ko", "ja", "de"].includes(stored)) return stored;

    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("ko")) return "ko";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("de")) return "de";
    return "en";
  }

  function lookup(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function applyLanguage(lang, persist = true) {
    if (!TRANSLATIONS[lang]) lang = "en";
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem("vg_lang", lang);
      } catch (_) {}
    }

    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = dict.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    // Update all text bindings
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = lookup(dict, el.dataset.i18n);
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    // Update active language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    // Update localized Notion legal links
    const links = LEGAL_LINKS[lang] || LEGAL_LINKS.en;
    const supportLink = document.getElementById("supportLink");
    const privacyLink = document.getElementById("privacyLink");
    if (supportLink) supportLink.href = links.support;
    if (privacyLink) privacyLink.href = links.privacy;

    // Update Hero images
    const heroMacImg = document.getElementById("heroMacImg");
    const heroIphoneImg = document.getElementById("heroIphoneImg");
    if (heroMacImg) heroMacImg.src = `./assets/mac/${lang}_summary.webp`;
    if (heroIphoneImg) heroIphoneImg.src = `./assets/hero/${lang}_iphone.webp`;

    // Update Mac Showcase & iPhone/iPad Galleries
    renderMacStage();
    renderCardGallery("iphone");
    renderCardGallery("ipad");
  }

  function renderMacStage() {
    const dict = TRANSLATIONS[currentLang];
    const cap = dict.showcase.macCaptions[currentMacKey];
    const titleEl = document.getElementById("macCaptionTitle");
    const descEl = document.getElementById("macCaptionDesc");
    const imgEl = document.getElementById("macShowcaseImg");

    if (titleEl) titleEl.textContent = cap.title;
    if (descEl) descEl.textContent = cap.desc;
    if (imgEl) {
      imgEl.style.opacity = "0.55";
      imgEl.src = `./assets/mac/${currentLang}_${currentMacKey}.webp`;
      imgEl.alt = cap.title;
      imgEl.onload = () => {
        imgEl.style.opacity = "1";
      };
    }

    document.querySelectorAll(".mac-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.macKey === currentMacKey);
    });
  }

  function renderCardGallery(device) {
    const container = document.getElementById(device === "iphone" ? "iphoneGallery" : "ipadGallery");
    if (!container) return;

    const titles = TRANSLATIONS[currentLang].showcase.cardTitles;
    container.innerHTML = "";

    for (let i = 1; i <= 6; i++) {
      const idx = String(i).padStart(2, "0");
      const src = `./assets/${device}/${currentLang}_${idx}.webp`;
      const caption = titles[i - 1] || `VoiceGold ${device} ${i}`;

      const fig = document.createElement("figure");
      fig.className = "gallery-card";

      const img = document.createElement("img");
      img.src = src;
      img.alt = caption;
      img.loading = "lazy";
      img.decoding = "async";

      fig.appendChild(img);
      fig.addEventListener("click", () => {
        const items = titles.map((t, n) => ({
          src: `./assets/${device}/${currentLang}_${String(n + 1).padStart(2, "0")}.webp`,
          caption: t,
        }));
        openLightbox(items, i - 1);
      });

      container.appendChild(fig);
    }
  }

  function switchDevice(device) {
    currentDevice = device;
    document.querySelectorAll(".device-tab").forEach((btn) => {
      const isActive = btn.dataset.device === device;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    ["mac", "iphone", "ipad"].forEach((d) => {
      const panel = document.getElementById(`panel-${d}`);
      if (!panel) return;
      const show = d === device;
      panel.hidden = !show;
      panel.classList.toggle("active", show);
    });
  }

  /* Lightbox */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(items, startIndex = 0) {
    lightboxItems = items;
    lightboxIndex = startIndex;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "";
    lightboxCaption.textContent = item.caption || "";

    const multi = lightboxItems.length > 1;
    lightboxPrev.style.display = multi ? "" : "none";
    lightboxNext.style.display = multi ? "" : "none";
  }

  function stepLightbox(delta) {
    if (lightboxItems.length <= 1) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  }

  /* Event Bindings */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
  });

  document.querySelectorAll(".device-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchDevice(btn.dataset.device));
  });

  document.querySelectorAll(".mac-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMacKey = btn.dataset.macKey;
      renderMacStage();
    });
  });

  // Hero & Mac zoom clicks
  document.getElementById("heroMacImg")?.addEventListener("click", (e) => {
    openLightbox([{ src: e.currentTarget.src, caption: "VoiceGold for Mac" }], 0);
  });

  document.getElementById("heroIphoneImg")?.addEventListener("click", (e) => {
    openLightbox([{ src: e.currentTarget.src, caption: "VoiceGold for iPhone" }], 0);
  });

  document.getElementById("macShowcaseImg")?.addEventListener("click", () => {
    const keys = ["summary", "askai", "transcript", "record"];
    const caps = TRANSLATIONS[currentLang].showcase.macCaptions;
    const items = keys.map((k) => ({
      src: `./assets/mac/${currentLang}_${k}.webp`,
      caption: caps[k].title,
    }));
    openLightbox(items, Math.max(0, keys.indexOf(currentMacKey)));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.hidden = expanded;
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    });
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Ensure only one demo video plays at a time
  const demoVideos = document.querySelectorAll(".demo-video");
  demoVideos.forEach((video) => {
    video.addEventListener("play", () => {
      demoVideos.forEach((other) => {
        if (other !== video && !other.paused) {
          other.pause();
        }
      });
    });
  });

  // Initialize
  applyLanguage(currentLang, false);
})();
