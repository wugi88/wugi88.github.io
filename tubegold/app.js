// ============================================================================
// TubeGold 4-Language Landing Page & Sample-Locked Lossless WebAudio A/B Deck
// ============================================================================

const I18N = {
  ko: {
    navAudition: "무손실 A/B 청음",
    navTech: "물리·AI 회로 기술",
    navPricing: "가격 & 다운로드",
    navFaq: "자주 묻는 질문",
    navDownload: "무료 다운로드",
    heroBadge: "macOS 14.4+ Apple Silicon 네이티브 · 가상 드라이버 설치 없는 48–192 kHz 직결",
    heroTitle: "맥의 모든 음악을 살아 숨 쉬는<br/>진공관 파워앰프로",
    heroSub: "타이달(TIDAL) · 코부즈 · 애플 뮤직 · 룬(Roon) · 유튜브까지.<br/>3극관 WDF 물리 회로, Jiles-Atherton 트랜스 철심 이력, LA-2A 실기 신경망, 그리고 스피커 우퍼 역기전력 결합이 차가운 디지털 오디오에 진공관 특유의 깊고 달콤한 온기를 불어넣습니다.",
    heroDownloadBtn: "7일 무료 체험 다운로드 (.dmg · 4.3 MB)",
    heroBuyBtn: "얼리버드 평생 라이선스 구매 — $29",
    trust1: "✓ 커널/가상 오디오 드라이버 0개 (재부팅 불필요)",
    trust2: "✓ 메뉴 막대 백그라운드 CPU 2.8% 초저전력",
    trust3: "✓ 월 구독 없음 · 1회 구매 영구 소장 (맥 2대)",
    abTitle: "웹 즉시 무손실 A/B 청음 데모 (실제 TubeGold 엔진 48kHz WAV 렌더링)",
    abSubtitle: "웹용 가짜 EQ 효과가 아닙니다. 실제 TubeGold C/Swift 물리·AI 엔진을 통과한 48kHz 무손실 음원을 샘플 단위로 즉시 전환해 비교해 보세요.",
    abLufsBadge: "⚖️ ±0.05 LU (0dB) 정밀 음량 매칭 완료",
    track1Name: "1. 그랜드 피아노 녹턴",
    track1Desc: "피아노 타건의 벨벳 어택과 짝수 2차 배음 여운 비교",
    track2Name: "2. 첼로 & 콘트라베이스 현악",
    track2Desc: "300B(2.65Ω) 탄력 저역 vs KT88(0.48Ω) 우퍼 제동력 체감",
    track3Name: "3. 심야 재즈 클럽 트리오",
    track3Desc: "EL34 빈티지 중역 살집과 브러시 심벌즈의 실키한 공기감",
    playerReady: "재생 버튼을 누르고 아래 진공관 모드를 클릭해 비교하세요",
    playerLoading: "48kHz 무손실 스템 불러오는 중…",
    modeOrig: "원음 (Original)",
    mode300b: "따뜻한 보컬 · 300B",
    modeEl34: "묵직한 울림 · EL34",
    modeKt88: "진한 빈티지 · KT88",
    modeDelta: "더해진 온기만 듣기",
    hint_orig: "🔵 <strong>원음 (Bypass):</strong> TubeGold와 동일한 라우드니스(-18.2 dBFS)로 정밀 매칭된 무착색 디지털 원본입니다.",
    hint_300b: "💡 <strong>300B SET 청음 포인트:</strong> 중역 현악·보컬의 포근한 2차 배음 윤기와 2.65Ω 출력 임피던스가 만드는 여유롭고 출렁이는 저역 탄력을 들어보세요.",
    hint_el34: "🔥 <strong>EL34 울트라리니어 청음 포인트:</strong> 빈티지 철심 트랜스(Jiles-Atherton 이력)의 쫀득한 중저역 펀치감과 시원하게 열린 고역 밸런스가 돋보입니다.",
    hint_kt88: "⚡ <strong>KT88 대편성 청음 포인트:</strong> 0.48Ω 낮은 출력 임피던스로 저역을 단단하게 제어하면서 고역 공기감과 홀 스케일을 넓게 펼쳐줍니다.",
    hint_delta: "🟣 <strong>더해진 온기만 듣기 (Δ):</strong> 원음 성분을 100% 제거하고, 진공관 회로가 새로 피워 올린 순수 배음·여운·우퍼 공진 성분만 단독으로 들려줍니다.",
    blindKeyHint: "키를 누르면 눈을 감고 원음 ↔ 진공관 블라인드 비교가 가능합니다",
    techTitle: "플라시보가 아닌 물리 회로 방정식과 실측 데이터",
    techSub: "음량을 몰래 키워 좋아 보이게 만드는 눈속임을 배제하고, 학술 논문급 물리 모델과 정직한 ±0.05 LU 음량 매칭으로 승부합니다.",
    m1Lbl: "4차 정밀 ADAA 고차 폴드백 억제",
    m2Lbl: "ITU-R BS.1770 K-가중 0dB 음량 매칭",
    m3Lbl: "위상 일치 3밴드 무대 확장 편차",
    m4Lbl: "메뉴 막대 상주 시 백그라운드 CPU",
    tc1Title: "1. 결합 WDF 3극관 물리 회로 + 4차 정밀 ADAA",
    tc1Desc: "Norman Koren 진공관 방정식과 캐소드 자기 바이어스(R_k ∥ C_k) 충·방전, 그리드 전류 포화를 Wave Digital Filter로 결합했습니다. 4차 역도함수 ADAA로 오버샘플링 위상 왜곡 없이 대편성 클래식 피날레에서도 부스러짐(IMD)이 전혀 없습니다.",
    tc2Title: "2. Jiles-Atherton 강자성 출력 트랜스 & LA-2A 신경망",
    tc2Desc: "패러데이 전자기 유도(dB/dt) 기반 Jiles-Atherton 자기 이력 루프(∮M·dH)로 빈티지 철심과 은선 퍼멀로이 코어의 질감 차이를 재현하고, 실기 Teletronix LA-2A(12AX7 → 12BH7A)를 학습한 네이티브 C/Accelerate GRU 신경망을 직렬 결합했습니다.",
    tc3Title: "3. 양방향 스피커 임피던스(Z_out) & 우퍼 역기전력 결합",
    tc3Desc: "단순 프리앰프 플러그인과 달리 뒷단 출력관의 실제 출력 임피던스(300B 2.65Ω · EL34 1.95Ω · KT88 0.48Ω)와 패시브 스피커(3.9Ω~23Ω) 우퍼 콘의 74Hz 역기전력(Back-EMF)·전원부 B+ 새그가 실시간 상호작용하여 진공관 파워앰프만의 탄력 있는 저역을 만듭니다.",
    tc4Title: "4. 헤드폰 271µs 크로스피드 · 야간 등청감 · 무드라이버 탭",
    tc4Desc: "보컬 모노 착색 0.0007dB의 정밀 271µs 헤드폰 스피커 정위, 외장 DAC 볼륨을 줄인 밤에도 포근한 저역과 배음을 살려주는 소음량 보정, 그리고 불안정한 가상 오디오 드라이버 없이 종료 즉시 원음 복귀되는 macOS 네이티브 코어오디오 탭으로 구동됩니다.",
    priceTitle: "케이블 값의 1/10도 안 되는 1회 구매, 평생 소장",
    priceSub: "본인 스피커와 헤드폰으로 7일간 모든 기능을 제한 없이 충분히 들어보신 뒤 결정하세요.",
    thFeature: "비교 항목",
    thConsumer: "일반 대중용 음장 앱 ($25)",
    thUtility: "시스템 라우팅 앱 ($45)",
    thDaw: "스튜디오 튜브 플러그인 ($149+)",
    row1: "타이달 · 애플뮤직 · 유튜브 즉시 적용",
    row1Cons: "○ (가상 드라이버 필요)",
    row1Daw: "✕ (DAW 전용)",
    row1Tg: "✓ 무드라이버 직결 (48–192kHz)",
    row2: "진공관 물리 회로 + 실기 AI 신경망",
    row2Cons: "✕ (단순 EQ/컴프레서)",
    row2Util: "✕ (내장 튜브 엔진 없음)",
    row2Daw: "△ (단일 프리앰프 위주)",
    row2Tg: "✓ WDF + ADAA + 트랜스 + LA-2A GRU",
    row3: "스피커 임피던스 · 우퍼 역기전력 결합",
    row3Tg: "✓ 출력관별 Z_out 양방향 결합",
    row4: "±0.05 LU 정밀 0dB 블라인드 매칭",
    row4Tg: "✓ ITU K-LUFS 실시간 자동 매칭",
    trialCardBadge: "FREE TRIAL · macOS 14.4+",
    trialCardTitle: "7일 전 기능 무료 체험",
    tl1: "7일간 모든 진공관 · 프리셋 · 192kHz 제한 없음",
    tl2: "화이트 노이즈 삽입 절대 없음 (만료 후에도 15분 무료 청음)",
    tl3: "가상 드라이버 미설치 — 앱 삭제 시 시스템 흔적 0%",
    tl4: "카드 등록이나 회원가입 없이 즉시 다운로드",
    trialCardBtn: "무료 체험판 다운로드 (.dmg)",
    proCardBadge: "LAUNCH EARLY-BIRD · 평생 소장",
    proCardTitle: "TubeGold PRO 영구 라이선스",
    pl1: "구독 없는 1회 결제로 평생 무제한 사용",
    pl2: "본인 소유 맥 최대 2대 동시 활성화 (앱 내 자유로운 기기 이전)",
    pl3: "인터넷 연결 없는 오프라인 하이파이 환경 100% 영구 작동",
    pl4: "v1.x 모든 향후 진공관 모델 및 기능 업데이트 무료 제공",
    proCardBtn: "얼리버드 라이선스 구매하기 ($29) →",
    faqTitle: "자주 묻는 질문",
    fq1: "Q. 맥에 가상 오디오 드라이버(HAL/kext)가 설치되나요?",
    fa1: "아니요. macOS 14.4 이상의 최신 공식 CoreAudio Process Tap 기술을 사용하여 시스템 오디오 드라이버를 전혀 건드리지 않으며 재부팅도 필요 없습니다. 앱을 끄면 0.01초 만에 순정 오디오 경로로 복귀합니다.",
    fq2: "Q. 외장 USB DAC(FiiO, Chord, RME, Topping 등)과 호환되나요?",
    fa2: "완벽히 호환됩니다. 연결된 외장 DAC의 하드웨어 마스터 클럭에 직접 동기화되어 44.1kHz부터 192kHz 고해상도까지 클럭 드리프트 없이 출력되며, DAC 전원을 껐다 켜도 자동으로 안전하게 재연결됩니다.",
    fq3: "Q. 스피커 사용자와 헤드폰 사용자 모두 효과가 있나요?",
    fa3: "네. 스피커 청취 시에는 기본 켜짐인 [진공관 저역(S)]이 파워앰프-우퍼 상호작용을 재현하고, 헤드폰·이어폰 청취 시에는 [헤드폰(H)] 모드가 머릿속에 갇힌 소리를 눈앞 스피커처럼 자연스럽게 펼쳐줍니다.",
    fq4: "Q. 새 맥으로 바꿀 때 라이선스를 옮길 수 있나요?",
    fa4: "네. 라이선스 1개로 맥 2대까지 동시 등록할 수 있으며, 앱 상단 [✓ PRO] 버튼을 눌러 [이 맥에서 라이선스 해제]를 클릭하면 언제든 새 맥으로 즉시 옮길 수 있습니다.",
    footerPrivacy: "개인정보처리방침 & 환불 약관",
    footerSupport: "고객 지원: wugi88@gmail.com"
  },

  en: {
    navAudition: "Lossless A/B Demo",
    navTech: "Circuit & AI Physics",
    navPricing: "Pricing & Download",
    navFaq: "FAQ",
    navDownload: "Free Download",
    heroBadge: "macOS 14.4+ Apple Silicon Native · Driverless 48–192 kHz System Audio Tap",
    heroTitle: "Turn All Mac Audio into a<br/>Living Vacuum-Tube Power Amp",
    heroSub: "For TIDAL, Qobuz, Apple Music, Roon, Spotify & YouTube.<br/>Coupled WDF triode circuits, Jiles-Atherton transformer core hysteresis, a trained Teletronix LA-2A neural GRU, and reactive loudspeaker Back-EMF bring genuine analog warmth to your DAC.",
    heroDownloadBtn: "Download 7-Day Free Trial (.dmg · 4.3 MB)",
    heroBuyBtn: "Buy Early-Bird Lifetime License — $29",
    trust1: "✓ Zero kernel/virtual audio drivers (no reboot)",
    trust2: "✓ Ultra-light 2.8% background menu-bar CPU",
    trust3: "✓ No subscription · One-time lifetime license (2 Macs)",
    abTitle: "Instant Lossless Web A/B Audition (Rendered by the Real TubeGold 48kHz Engine)",
    abSubtitle: "Not a browser EQ simulation. Audition sample-locked 48 kHz lossless WAV stems rendered directly through TubeGold's native C/Swift WDF + Neural engine.",
    abLufsBadge: "⚖️ ±0.05 LU (0dB) K-Weighted Loudness Matched",
    track1Name: "1. Grand Piano Nocturne",
    track1Desc: "Velvet hammer attack rounding & 2nd-harmonic decay bloom",
    track2Name: "2. Chamber Cello & Double Bass",
    track2Desc: "Feel 300B (2.65Ω) elastic woofer bounce vs KT88 (0.48Ω) grip",
    track3Name: "3. Late-Night Jazz Club Trio",
    track3Desc: "EL34 vintage iron midrange body & silky brushed cymbal air",
    playerReady: "Press Play and switch tubes below for zero-latency sample-synced comparison",
    playerLoading: "Loading lossless 48 kHz WAV stems…",
    modeOrig: "Original (Bypass)",
    mode300b: "Warm Vocal · 300B",
    modeEl34: "Rich Punch · EL34",
    modeKt88: "Grand Scale · KT88",
    modeDelta: "Warmth Solo (Δ)",
    hint_orig: "🔵 <strong>Original (Bypass):</strong> Bit-transparent digital reference matched within ±0.05 LU (-18.2 dBFS) to eliminate volume bias.",
    hint_300b: "💡 <strong>300B SET Listening Note:</strong> Notice the liquid 2nd-harmonic midrange glow and elastic bass bloom from its 2.65Ω output impedance coupling.",
    hint_el34: "🔥 <strong>EL34 Ultralinear Note:</strong> Marantz 8B-inspired vintage iron hysteresis delivers tactile low-mid punch with open, un-muffled treble clarity.",
    hint_kt88: "⚡ <strong>KT88 Push-Pull Note:</strong> Low 0.48Ω output impedance keeps bass tight and controlled while opening grand hall air.",
    hint_delta: "🟣 <strong>Warmth Solo (Δ):</strong> Removes 100% of the dry signal so you hear ONLY the pure even harmonics, decay sustain, and woofer resonance added by the tubes.",
    blindKeyHint: "key toggles Original ↔ Tube for eyes-closed blind A/B testing",
    techTitle: "Circuit Equations & Published Measurements — Zero Placebo",
    techSub: "No hidden volume boost tricks. Every stage is grounded in peer-reviewed audio physics and honest ±0.05 LU loudness matching.",
    m1Lbl: "Quartic ADAA Alias Suppression",
    m2Lbl: "ITU-R BS.1770 K-LUFS 0dB Match",
    m3Lbl: "Phase-Coherent 3-Band M/S Twist",
    m4Lbl: "Menu-Bar Resident Background CPU",
    tc1Title: "1. Coupled WDF Triode Circuit + Quartic 1st-Order ADAA",
    tc1Desc: "Solves Norman Koren triode equations coupled with dynamic cathode self-bias (R_k ∥ C_k) and positive-grid conduction. Exact quartic antiderivative ADAA prevents aliasing and orchestral intermodulation crumble without phase-smearing oversampling filters.",
    tc2Title: "2. Jiles-Atherton Ferromagnetic Core & LA-2A Neural GRU",
    tc2Desc: "Faraday dB/dt-coupled Jiles-Atherton magnetic hysteresis (∮M·dH) models vintage iron vs silver permalloy transformers, paired in series with a native Accelerate SIMD GRU trained on real Teletronix LA-2A (12AX7 → 12BH7A) hardware.",
    tc3Title: "3. Bidirectional Speaker Impedance (Z_out) & Woofer Back-EMF",
    tc3Desc: "Unlike preamp-only plugins, each power tube's physical output impedance (300B 2.65Ω · EL34 1.95Ω · KT88 0.48Ω) interacts dynamically with a 3.9Ω–23Ω loudspeaker load, 74 Hz cone Back-EMF resonator, and B+ rectifier sag.",
    tc4Title: "4. 271µs Headphone Crossfeed · Late-Night Glow · Driverless Tap",
    tc4Desc: "Includes 0.0007 dB zero-mono-coloration 271µs acoustic crossfeed for headphones, equal-loudness harmonic restoration for quiet late-night DAC listening, and Apple's native CoreAudio Process Tap.",
    priceTitle: "One-Time Purchase for Less Than a Tenth of an Audio Cable",
    priceSub: "Audition every tube and preset on your own speakers and headphones free for 7 full days.",
    thFeature: "Feature",
    thConsumer: "Consumer Enhancers ($25)",
    thUtility: "Audio Routers ($45)",
    thDaw: "DAW Tube Plugins ($149+)",
    row1: "Works with TIDAL, Apple Music & YouTube",
    row1Cons: "○ (Requires Virtual Driver)",
    row1Daw: "✕ (DAW Only)",
    row1Tg: "✓ Driverless Native (48–192kHz)",
    row2: "WDF Circuit Physics + Hardware Neural AI",
    row2Cons: "✕ (Generic EQ / Comp)",
    row2Util: "✕ (No Built-in Tube Engine)",
    row2Daw: "△ (Preamp Waveshaper Only)",
    row2Tg: "✓ WDF + ADAA + J-A Core + LA-2A GRU",
    row3: "Reactive Speaker Z_out & Woofer Back-EMF",
    row3Tg: "✓ Per-Tube Bidirectional Coupling",
    row4: "True ±0.05 LU 0dB Blind Loudness Match",
    row4Tg: "✓ Closed-Loop ITU K-LUFS Matcher",
    trialCardBadge: "FREE TRIAL · macOS 14.4+",
    trialCardTitle: "7-Day Full Free Trial",
    tl1: "All 6 amp styles, custom tubes & 192 kHz unlocked for 7 days",
    tl2: "Zero white-noise bursts (15-min free sessions even after trial)",
    tl3: "Zero virtual drivers — leaves 0% system trace if removed",
    tl4: "Instant download — no credit card or account required",
    trialCardBtn: "Download Free Trial (.dmg)",
    proCardBadge: "LAUNCH EARLY-BIRD · LIFETIME",
    proCardTitle: "TubeGold PRO Lifetime License",
    pl1: "One-time payment, lifetime ownership — zero subscriptions",
    pl2: "Activate on up to 2 Macs (1-click in-app seat transfer)",
    pl3: "Works 100% offline forever on dedicated Hi-Fi Mac servers",
    pl4: "Includes all v1.x future tube models & updates free",
    proCardBtn: "Buy Early-Bird License ($29) →",
    faqTitle: "Frequently Asked Questions",
    fq1: "Q. Does TubeGold install any virtual audio driver (HAL/kext)?",
    fa1: "No. TubeGold uses Apple's official CoreAudio Process Tap API (macOS 14.4+). Zero kernel extensions, zero virtual soundcards, no reboot, and quitting restores direct system audio instantaneously.",
    fq2: "Q. Is it compatible with external USB DACs (FiiO, Chord, RME, Topping)?",
    fa2: "Yes. TubeGold clocks directly to your external DAC's hardware master clock from 44.1 kHz up to 192 kHz with automatic hot-plug fallback, reconnect, and Mac sleep/wake recovery.",
    fq3: "Q. Does it work well on both speakers and headphones?",
    fa3: "Yes. For speakers, [Tube Bass (S)] (default ON) models real power-amp-to-woofer impedance coupling. For headphones, [Headphone (H)] projects trapped in-head sound naturally in front of you.",
    fq4: "Q. Can I move my license when I buy a new Mac?",
    fa4: "Yes. Each license covers 2 Macs simultaneously, and clicking [✓ PRO] → [Deactivate on This Mac] frees a seat in one click anytime.",
    footerPrivacy: "Privacy Policy & Refund Terms",
    footerSupport: "Support: wugi88@gmail.com"
  },

  ja: {
    navAudition: "無損失 A/B 試聴",
    navTech: "物理回路・AI技術",
    navPricing: "価格・ダウンロード",
    navFaq: "よくある質問",
    navDownload: "無料ダウンロード",
    heroBadge: "macOS 14.4+ Apple Silicon対応 · 仮想ドライバ不要の48–192 kHz直結タップ",
    heroTitle: "Macのすべての音楽を、息づく<br/>真空管パワーアンプの響きへ",
    heroSub: "TIDAL・Qobuz・Apple Music・Roon・YouTubeまで。<br/>三極管WDF物理回路、Jiles-Atherton出力トランス磁気ヒステリシス、LA-2A実機学習GRU神経網、そしてスピーカー逆起電力結合がデジタル音源に本物の真空管の温もりを宿します。",
    heroDownloadBtn: "7日間 無料体験版をダウンロード (.dmg · 4.3 MB)",
    heroBuyBtn: "発売記念 永久ライセンスを購入 — $29",
    trust1: "✓ 仮想オーディオドライバ不要（再起動なし）",
    trust2: "✓ メニューバー常駐時の背景CPU わずか2.8%",
    trust3: "✓ サブスクなし・1回買い切り永久所有（Mac 2台）",
    abTitle: "ブラウザ即時・無損失 A/B 試聴デモ（実機TubeGoldエンジン 48kHz WAV出力）",
    abSubtitle: "Web用の簡易EQではありません。実際のTubeGold C/Swift物理・AIエンジンを通過した48kHz無損失音源をサンプル同期で瞬時に聴き比べられます。",
    abLufsBadge: "⚖️ ±0.05 LU (0dB) 精密音量マッチ済み",
    track1Name: "1. グランドピアノ・ノクターン",
    track1Desc: "打鍵のベルベット感と美しい偶数次（2次）倍音の余韻",
    track2Name: "2. チェロ＆コントラバス弦楽",
    track2Desc: "300B(2.65Ω)の弾む低域 vs KT88(0.48Ω)の制動力を体感",
    track3Name: "3. 深夜のジャズクラブ・トリオ",
    track3Desc: "EL34ヴィンテージ鉄心の厚みとブラシシンバルの空気感",
    playerReady: "再生ボタンを押して下の真空管モードを切り替えて比較してください",
    playerLoading: "48kHz 無損失WAVを読み込み中…",
    modeOrig: "原音 (Original)",
    mode300b: "温かいボーカル · 300B",
    modeEl34: "濃厚な響き · EL34",
    modeKt88: "重厚スケール · KT88",
    modeDelta: "温もり成分のみ (Δ)",
    hint_orig: "🔵 <strong>原音 (Bypass):</strong> 音量差の錯覚を排除するため ±0.05 LU (-18.2 dBFS) に精密一致させたデジタル原音です。",
    hint_300b: "💡 <strong>300B SET 試聴ポイント:</strong> 中域の艶やかな2次倍音と、2.65Ω出力インピーダンスが生む豊かに弾む低域の余韻に注目してください。",
    hint_el34: "🔥 <strong>EL34 ウルトラリニア:</strong> ヴィンテージ鉄心トランスの粘りある中低域パンチと、曇りのない伸びやかな高域が両立します。",
    hint_kt88: "⚡ <strong>KT88 プッシュプル:</strong> 0.48Ωの低出力インピーダンスで低域をタイトに制動しつつ、広いホール音場を描き出します。",
    hint_delta: "🟣 <strong>温もり成分のみ (Δ):</strong> 原音を100%取り除き、真空管回路が新たに加えた倍音・余韻・ウーファー共振成分だけを単独再生します。",
    blindKeyHint: "キーで目を閉じたまま 原音 ↔ 真空管 ブラインド比較が可能です",
    techTitle: "プラシーボを排した物理回路方程式と実測データ",
    techSub: "音量を密かに上げて良く聴かせるトリックは一切不使用。論文水準の物理モデルと正直な±0.05 LU音量マッチで設計されています。",
    m1Lbl: "4次精密ADAA 折り返し雑音抑制",
    m2Lbl: "ITU-R BS.1770 K加重 0dBマッチ",
    m3Lbl: "位相一致3バンド音場拡大の誤差",
    m4Lbl: "メニューバー常駐時の背景CPU",
    tc1Title: "1. 結合WDF三極管回路 + 4次精密ADAA",
    tc1Desc: "Norman Koren真空管方程式とカソード自己バイアス(R_k ∥ C_k)、グリッド電流飽和をWave Digital Filterで結合。4次逆導関数ADAAにより大編成オーケストラでも混変調歪み（音の崩れ）が一切発生しません。",
    tc2Title: "2. Jiles-Atherton強磁性トランス ＆ LA-2A実機GRU神経網",
    tc2Desc: "ファラデー電磁誘導(dB/dt)に基づくJiles-Atherton磁気ヒステリシス(∮M·dH)と、名機Teletronix LA-2A(12AX7→12BH7A)を学習したネイティブAccelerate GRUを直列統合しました。",
    tc3Title: "3. 双方向スピーカーインピーダンス(Z_out)＆逆起電力結合",
    tc3Desc: "出力管ごとの実測Z_out（300B 2.65Ω・EL34 1.95Ω・KT88 0.48Ω）とスピーカー負荷（3.9Ω〜23Ω）、74Hzウーファー逆起電力(Back-EMF)・B+電源サグがリアルタイムに相互作用します。",
    tc4Title: "4. 271µsヘッドホン音場・夜間ラウドネス・ドライバレス",
    tc4Desc: "ボーカル着色0.0007dBの271µsヘッドホンクロスフィード、外付けDACを絞った夜間でも豊かな倍音を守る小音量補正、終了と同時に原音復帰するmacOS標準CoreAudioタップを搭載。",
    priceTitle: "オーディオケーブルの1/10以下の買い切り永久ライセンス",
    priceSub: "ご自身のスピーカーとヘッドホンで7日間すべての機能を無料でお試しいただけます。",
    thFeature: "比較項目",
    thConsumer: "一般向け音場アプリ ($25)",
    thUtility: "音声ルーティング ($45)",
    thDaw: "DAW用真空管プラグイン ($149+)",
    row1: "TIDAL・Apple Music・YouTube即適用",
    row1Cons: "○ (仮想ドライバ必要)",
    row1Daw: "✕ (DAW専用)",
    row1Tg: "✓ ドライバ不要直結 (48–192kHz)",
    row2: "真空管物理回路 + 実機AI神経網",
    row2Cons: "✕ (単純なEQ/コンプ)",
    row2Util: "✕ (真空管エンジンなし)",
    row2Daw: "△ (プリアンプ単体のみ)",
    row2Tg: "✓ WDF + ADAA + J-A鉄心 + LA-2A GRU",
    row3: "スピーカーZ_out・ウーファー逆起電力",
    row3Tg: "✓ 出力管別 双方向結合",
    row4: "±0.05 LU 精密0dBブラインド比較",
    row4Tg: "✓ ITU K-LUFS 自動一致",
    trialCardBadge: "FREE TRIAL · macOS 14.4+",
    trialCardTitle: "7日間 全機能無料体験",
    tl1: "7日間すべての真空管・プリセット・192kHz制限なし",
    tl2: "ホワイトノイズ挿入一切なし（期間終了後も15分試聴可能）",
    tl3: "仮想ドライバ不使用 — アンインストール時もシステム痕跡ゼロ",
    tl4: "カード登録・会員登録不要ですぐダウンロード",
    trialCardBtn: "無料体験版をダウンロード (.dmg)",
    proCardBadge: "LAUNCH EARLY-BIRD · 買い切り",
    proCardTitle: "TubeGold PRO 永久ライセンス",
    pl1: "サブスクなしの1回決済で永久に無制限利用",
    pl2: "Mac最大2台まで同時認証（アプリ内で簡単に別Macへ移行）",
    pl3: "オフラインの専用オーディオMacでも100%永久動作",
    pl4: "v1.xの今後の全アップデート・新規真空管を無償提供",
    proCardBtn: "アーリーバード購入 ($29) →",
    faqTitle: "よくある質問",
    fq1: "Q. Macに仮想オーディオドライバ(HAL/kext)は入りますか？",
    fa1: "いいえ。macOS 14.4以降の公式CoreAudio Process Tapを使用するため、システムドライバを一切変更せず再起動も不要です。",
    fq2: "Q. 外付けUSB DAC（FiiO, Chord, RME, Topping等）で使えますか？",
    fa2: "完全対応しています。外付けDACのハードウェアマスタークロックに直接同期し、44.1〜192kHzまでドリフトなしで出力。電源オン・オフ時も自動復帰します。",
    fq3: "Q. スピーカーでもヘッドホンでも効果がありますか？",
    fa3: "はい。スピーカーでは［真空管低域(S)］がパワーアンプとウーファーの結合を再現し、ヘッドホンでは［ヘッドホン(H)］が頭内定位を自然に前方へ広げます。",
    fq4: "Q. 新しいMacへ買い替えた時はライセンスを移せますか？",
    fa4: "はい。1ライセンスで2台まで同時利用でき、アプリ内の［このMacの認証を解除］から1クリックでいつでも移行できます。",
    footerPrivacy: "プライバシーポリシー・返金規約",
    footerSupport: "サポート: wugi88@gmail.com"
  },

  de: {
    navAudition: "Verlustfreier A/B-Test",
    navTech: "Röhrenphysik & KI",
    navPricing: "Preise & Download",
    navFaq: "FAQ",
    navDownload: "Gratis-Download",
    heroBadge: "macOS 14.4+ Apple Silicon Nativ · Treiberloser 48–192 kHz CoreAudio-Tap",
    heroTitle: "Verwandeln Sie jeden Mac-Ton in<br/>einen lebendigen Röhren-Endverstärker",
    heroSub: "Für TIDAL, Qobuz, Apple Music, Roon, Spotify & YouTube.<br/>Gekoppelte WDF-Triodenschaltungen, Jiles-Atherton-Übertragerhysterese, ein an echter LA-2A-Hardware trainiertes GRU-Netz und Lautsprecher-Gegen-EMK verleihen Ihrem DAC echte Röhrenwärme.",
    heroDownloadBtn: "7-Tage-Vollversion testen (.dmg · 4.3 MB)",
    heroBuyBtn: "Early-Bird-Dauerlizenz kaufen — $29",
    trust1: "✓ Keine virtuellen Audiotreiber (kein Neustart)",
    trust2: "✓ Nur 2,8 % Hintergrund-CPU in der Menüleiste",
    trust3: "✓ Kein Abo · Einmalkauf auf Lebenszeit (2 Macs)",
    abTitle: "Sofortiger verlustfreier Web-A/B-Vergleich (Echte TubeGold 48-kHz-WAV-Engine)",
    abSubtitle: "Keine Browser-EQ-Simulation: Hören Sie sample-synchrone 48-kHz-WAV-Stems, direkt berechnet von TubeGolds nativer C/Swift-Engine.",
    abLufsBadge: "⚖️ ±0,05 LU (0 dB) Lautheits-Abgleich",
    track1Name: "1. Konzertflügel-Nocturne",
    track1Desc: "Samtiger Anschlag & Ausklang geradzahliger Obertöne",
    track2Name: "2. Cello & Kontrabass",
    track2Desc: "300B (2,65 Ω) Röhrenbass-Elastizität vs. KT88 (0,48 Ω) Kontrolle",
    track3Name: "3. Late-Night Jazz-Trio",
    track3Desc: "EL34 Vintage-Eisen-Grundton & seidige Besen-Becken",
    playerReady: "Auf Play klicken und unten verzögerungsfrei zwischen Röhren umschalten",
    playerLoading: "Lade verlustfreie 48-kHz-WAV-Stems…",
    modeOrig: "Original (Bypass)",
    mode300b: "Warmer Gesang · 300B",
    modeEl34: "Voller Druck · EL34",
    modeKt88: "Große Bühne · KT88",
    modeDelta: "Nur Röhrenwärme (Δ)",
    hint_orig: "🔵 <strong>Original (Bypass):</strong> Bit-transparente Referenz, exakt auf ±0,05 LU (-18,2 dBFS) abgeglichen ohne Lautstärke-Trick.",
    hint_300b: "💡 <strong>300B SET Hörhinweis:</strong> Achten Sie auf den flüssigen Mitten-Schmelz und den federnden Tiefton durch 2,65 Ω Ausgangsimpedanz.",
    hint_el34: "🔥 <strong>EL34 Ultralinear:</strong> Jiles-Atherton-Eisenkern sorgt für griffigen Grundton bei offenen, klaren Höhen.",
    hint_kt88: "⚡ <strong>KT88 Push-Pull:</strong> Niedrige 0,48 Ω Ausgangsimpedanz hält den Bass straff und öffnet den Konzertsaal.",
    hint_delta: "🟣 <strong>Nur Röhrenwärme (Δ):</strong> Entfernt 100 % des Originalsignals – Sie hören ausschließlich die hinzugefügten Obertöne und Resonanzen.",
    blindKeyHint: "-Taste schaltet blind zwischen Original ↔ Röhre um",
    techTitle: "Physikalische Schaltungsmodelle & Messwerte statt Placebo",
    techSub: "Kein versteckter Lautstärke-Boost. Wissenschaftliche Schaltungsphysik mit ehrlichem ±0,05-LU-Lautheitsabgleich.",
    m1Lbl: "Quartische ADAA Alias-Dämpfung",
    m2Lbl: "ITU-R BS.1770 K-LUFS Abgleich",
    m3Lbl: "Phasenkohärente 3-Band-Bühne",
    m4Lbl: "Menüleisten-Hintergrund-CPU",
    tc1Title: "1. Gekoppelte WDF-Triode + Quartische ADAA",
    tc1Desc: "Norman-Koren-Röhrengleichungen gekoppelt mit Kathoden-RC-Bias und Gitterstrom. Exakte ADAA 1. Ordnung verhindert Intermodulations-Aufbrechen selbst bei Orchester-Tutti.",
    tc2Title: "2. Jiles-Atherton-Übertrager & LA-2A Neural-GRU",
    tc2Desc: "Faraday-gekoppelte magnetische Hysterese (∮M·dH) für Vintage-Eisen und Permalloy, kombiniert mit einem nativen Accelerate-GRU-Modell echter Teletronix-LA-2A-Hardware.",
    tc3Title: "3. Bidirektionale Lautsprecher-Impedanz (Z_out) & Gegen-EMK",
    tc3Desc: "Die Ausgangsimpedanz jeder Endröhre (300B 2,65 Ω · EL34 1,95 Ω · KT88 0,48 Ω) interagiert live mit der 3,9–23-Ω-Lautsprecherlast, 74-Hz-Tieftöner-Resonanz und Netzteil-Sag.",
    tc4Title: "4. 271µs Kopfhörer-Crossfeed · Leise-Modus · Treiberlos",
    tc4Desc: "Verfärbungsfreies 271µs-Crossfeed (0,0007 dB Mono), gehörrichtige Wärme für leises Hören am DAC und Apples nativer CoreAudio Process Tap.",
    priceTitle: "Einmalkauf für weniger als ein Zehntel eines Audiokabels",
    priceSub: "Testen Sie alle Röhren 7 Tage lang uneingeschränkt an Ihrer eigenen Anlage.",
    thFeature: "Merkmal",
    thConsumer: "Consumer-EQ-Apps ($25)",
    thUtility: "Audio-Router ($45)",
    thDaw: "DAW-Röhren-Plugins ($149+)",
    row1: "Sofort für TIDAL, Apple Music & YouTube",
    row1Cons: "○ (Virtueller Treiber nötig)",
    row1Daw: "✕ (Nur DAW)",
    row1Tg: "✓ Treiberlos Nativ (48–192 kHz)",
    row2: "WDF-Schaltungsphysik + Hardware-KI",
    row2Cons: "✕ (Einfacher EQ/Komp.)",
    row2Util: "✕ (Keine Röhren-Engine)",
    row2Daw: "△ (Nur Vorstufen-Sättigung)",
    row2Tg: "✓ WDF + ADAA + J-A + LA-2A GRU",
    row3: "Lautsprecher-Z_out & Tieftöner-Gegen-EMK",
    row3Tg: "✓ Bidirektionale Endstufen-Kopplung",
    row4: "Ehrlicher ±0,05 LU 0dB-Blindvergleich",
    row4Tg: "✓ Automatischer ITU K-LUFS-Abgleich",
    trialCardBadge: "GRATIS-TEST · macOS 14.4+",
    trialCardTitle: "7 Tage Vollversion kostenlos",
    tl1: "Alle 6 Verstärker, Röhren & 192 kHz für 7 Tage frei",
    tl2: "Kein Störrauschen (auch danach 15 Min. Hörzeit pro Start)",
    tl3: "Keine virtuellen Treiber — 0 % Systemrückstände",
    tl4: "Sofort-Download ohne Kreditkarte oder Konto",
    trialCardBtn: "Testversion laden (.dmg)",
    proCardBadge: "EARLY-BIRD · DAUERLIZENZ",
    proCardTitle: "TubeGold PRO Dauerlizenz",
    pl1: "Einmal zahlen, dauerhaft nutzen — kein Abo",
    pl2: "Auf bis zu 2 eigenen Macs aktivierbar (1-Klick-Umzug)",
    pl3: "Funktioniert dauerhaft 100 % offline",
    pl4: "Alle künftigen v1.x-Updates inklusive",
    proCardBtn: "Early-Bird-Lizenz kaufen ($29) →",
    faqTitle: "Häufige Fragen",
    fq1: "Q. Installiert TubeGold virtuelle Audiotreiber (HAL/kext)?",
    fa1: "Nein. TubeGold nutzt Apples offiziellen CoreAudio Process Tap (ab macOS 14.4) ohne Kerneleingriffe oder Neustart.",
    fq2: "Q. Funktioniert es mit externen USB-DACs (FiiO, Chord, RME, Topping)?",
    fa2: "Ja, synchronisiert direkt auf die Hardware-Clock Ihres DACs (44,1–192 kHz) inklusive Hot-Plug- und Ruhezustands-Automatik.",
    fq3: "Q. Ist TubeGold für Lautsprecher und Kopfhörer geeignet?",
    fa3: "Ja. [Röhrenbass (S)] modelliert die Endstufen-Lautsprecher-Kopplung, während [Kopfhörer (H)] die Im-Kopf-Lokalisation natürlich nach vorn öffnet.",
    fq4: "Q. Kann ich die Lizenz auf einen neuen Mac übertragen?",
    fa4: "Ja. Jede Lizenz gilt für 2 Macs und lässt sich per Klick direkt in der App deaktivieren und übertragen.",
    footerPrivacy: "Datenschutz & Rückgaberecht",
    footerSupport: "Support: wugi88@gmail.com"
  }
};

// --- Language Management ---
let currentLang = "ko";

function detectInitialLang() {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang && I18N[urlLang]) return urlLang;
  const saved = localStorage.getItem("tubegold_lang");
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("ko")) return "ko";
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("de")) return "de";
  return "en";
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem("tubegold_lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });

  updateListeningHint();
}

// --- Sample-Locked Multi-Stem WebAudio Engine ---
const MODES = ["orig", "300b", "el34", "kt88", "delta"];
let currentTrack = "piano";
let currentMode = "300b";
let lastNonBypassMode = "300b";

let audioCtx = null;
let analyser = null;
let bufferCache = {}; // key: `${track}_${mode}` -> AudioBuffer
let activeSources = {};
let activeGains = {};
let isPlaying = false;
let playStartCtxTime = 0;
let pauseOffsetSec = 0;
let trackDurationSec = 7.5;
let loadingPromise = null;

const playBtn = document.getElementById("playPauseBtn");
const liveStateLabel = document.getElementById("liveStateLabel");
const timeCounter = document.getElementById("timeCounter");
const progressFill = document.getElementById("progressFill");
const filPre = document.getElementById("filPre");
const filPwr = document.getElementById("filPwr");
const tubePre = document.getElementById("tubePre");
const tubePwr = document.getElementById("tubePwr");
const canvas = document.getElementById("spectrumCanvas");
const ctx2d = canvas.getContext("2d");

function ensureAudioContext() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AC();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.78;
    analyser.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

async function loadTrackBuffers(track) {
  ensureAudioContext();
  const missing = MODES.filter((m) => !bufferCache[`${track}_${m}`]);
  if (missing.length === 0) {
    trackDurationSec = bufferCache[`${track}_orig`].duration;
    return;
  }
  liveStateLabel.textContent = I18N[currentLang].playerLoading;
  await Promise.all(
    missing.map(async (mode) => {
      const resp = await fetch(`./audio/${track}_${mode}.wav`);
      const arr = await resp.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arr);
      bufferCache[`${track}_${mode}`] = decoded;
    })
  );
  trackDurationSec = bufferCache[`${track}_orig`].duration;
}

function stopActiveSources() {
  if (isPlaying && audioCtx) {
    const elapsed = audioCtx.currentTime - playStartCtxTime;
    pauseOffsetSec = (pauseOffsetSec + elapsed) % Math.max(0.1, trackDurationSec);
  }
  Object.values(activeSources).forEach((src) => {
    try { src.stop(); src.disconnect(); } catch (_) {}
  });
  Object.values(activeGains).forEach((g) => {
    try { g.disconnect(); } catch (_) {}
  });
  activeSources = {};
  activeGains = {};
}

async function startPlayback() {
  if (loadingPromise) await loadingPromise;
  loadingPromise = loadTrackBuffers(currentTrack);
  await loadingPromise;
  loadingPromise = null;

  stopActiveSources();
  const now = audioCtx.currentTime;

  MODES.forEach((mode) => {
    const buf = bufferCache[`${currentTrack}_${mode}`];
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(mode === currentMode ? 1.0 : 0.0, now);

    src.connect(gain);
    gain.connect(analyser);
    src.start(now, pauseOffsetSec % buf.duration);

    activeSources[mode] = src;
    activeGains[mode] = gain;
  });

  playStartCtxTime = now;
  isPlaying = true;
  playBtn.textContent = "❚❚";
  updateLiveBanner();
}

function pausePlayback() {
  stopActiveSources();
  isPlaying = false;
  playBtn.textContent = "▶";
  liveStateLabel.textContent = I18N[currentLang].playerReady;
}

function selectMode(newMode) {
  if (!MODES.includes(newMode)) return;
  currentMode = newMode;
  if (newMode !== "orig") lastNonBypassMode = newMode;

  document.querySelectorAll(".mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === newMode);
  });

  if (isPlaying && audioCtx) {
    const now = audioCtx.currentTime;
    MODES.forEach((m) => {
      const g = activeGains[m];
      if (g) {
        g.gain.cancelScheduledValues(now);
        g.gain.setTargetAtTime(m === newMode ? 1.0 : 0.0, now, 0.014);
      }
    });
  }
  updateListeningHint();
  updateLiveBanner();
}

function updateListeningHint() {
  const dict = I18N[currentLang];
  const hintEl = document.getElementById("modeListeningHint");
  const key = `hint_${currentMode}`;
  if (hintEl && dict[key]) {
    hintEl.innerHTML = dict[key];
  }
}

function updateLiveBanner() {
  if (!isPlaying) return;
  const activeBtn = document.querySelector(`.mode-btn[data-mode="${currentMode}"] .m-name`);
  const activeTrack = document.querySelector(`.track-tab[data-track="${currentTrack}"] .track-tab-name`);
  if (activeBtn && activeTrack) {
    liveStateLabel.textContent = `● ${activeTrack.textContent}  —  ${activeBtn.textContent}`;
  }
}

function formatSec(sec) {
  const s = Math.floor(sec % 60);
  return `0:${s < 10 ? "0" + s : s}`;
}

// --- Real-Time Tube Filament Glow & 32-Band Spectrum Visualizer ---
const freqBins = new Uint8Array(128);

function renderLoop() {
  requestAnimationFrame(renderLoop);

  const w = canvas.width;
  const h = canvas.height;
  ctx2d.clearRect(0, 0, w, h);

  let energy = 0;
  if (isPlaying && analyser && audioCtx) {
    analyser.getByteFrequencyData(freqBins);
    const cur = (pauseOffsetSec + (audioCtx.currentTime - playStartCtxTime)) % Math.max(0.1, trackDurationSec);
    progressFill.style.width = `${Math.min(100, (cur / trackDurationSec) * 100)}%`;
    timeCounter.textContent = `${formatSec(cur)} / ${formatSec(trackDurationSec)}`;

    const bars = 36;
    const gap = 4;
    const barW = (w - gap * (bars - 1)) / bars;

    for (let i = 0; i < bars; i++) {
      const binIdx = Math.min(freqBins.length - 1, Math.floor(Math.pow(i / bars, 1.45) * 92) + 1);
      const val = freqBins[binIdx] / 255.0;
      energy += val;
      const barH = Math.max(3, val * (h - 6));
      const x = i * (barW + gap);
      const y = h - barH;

      if (currentMode === "orig") {
        ctx2d.fillStyle = `rgba(95, 214, 248, ${0.35 + val * 0.6})`;
      } else if (currentMode === "delta") {
        ctx2d.fillStyle = `rgba(200, 140, 255, ${0.40 + val * 0.6})`;
      } else {
        ctx2d.fillStyle = `rgba(248, ${Math.round(140 + val * 75)}, 56, ${0.42 + val * 0.58})`;
      }
      ctx2d.beginPath();
      ctx2d.roundRect(x, y, barW, barH, 3);
      ctx2d.fill();
    }
    energy /= bars;
  } else {
    for (let i = 0; i < 36; i++) {
      const gap = 4;
      const barW = (w - gap * 35) / 36;
      ctx2d.fillStyle = "rgba(255,255,255,0.08)";
      ctx2d.fillRect(i * (barW + gap), h - 3, barW, 3);
    }
  }

  // Reactive Vacuum-Tube Filament Brightness
  const tubesLit = isPlaying && currentMode !== "orig";
  const glow = tubesLit ? Math.min(1.0, 0.52 + energy * 1.15) : 0.14;
  filPre.style.opacity = glow.toFixed(2);
  filPwr.style.opacity = glow.toFixed(2);
  const halo = tubesLit ? `0 0 ${Math.round(18 + energy * 34)}px rgba(255, 136, 28, ${(0.25 + energy * 0.45).toFixed(2)})` : "none";
  tubePre.style.boxShadow = halo;
  tubePwr.style.boxShadow = halo;
}

// --- Event Listeners ---
playBtn.addEventListener("click", () => {
  if (isPlaying) pausePlayback();
  else startPlayback();
});

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectMode(btn.dataset.mode);
    if (!isPlaying) startPlayback();
  });
});

document.querySelectorAll(".track-tab").forEach((tab) => {
  tab.addEventListener("click", async () => {
    const nextTrack = tab.dataset.track;
    if (nextTrack === currentTrack) return;
    currentTrack = nextTrack;
    pauseOffsetSec = 0;
    document.querySelectorAll(".track-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.track === nextTrack);
    });
    if (isPlaying) {
      await startPlayback();
    } else {
      progressFill.style.width = "0%";
      loadTrackBuffers(currentTrack);
    }
  });
});

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// Keyboard shortcut [B] for eyes-closed blind A/B test!
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "b" || e.key === "B") {
    e.preventDefault();
    if (currentMode === "orig") selectMode(lastNonBypassMode || "300b");
    else selectMode("orig");
  }
});

// Initialize
applyLanguage(detectInitialLang());
renderLoop();

// Auto-display exact DMG SHA-256 & version from ./releases/latest.json
fetch("./releases/latest.json")
  .then((r) => (r.ok ? r.json() : null))
  .then((meta) => {
    const el = document.getElementById("dmgShaLine");
    if (el && meta && meta.sha256) {
      el.textContent = `TubeGold-${meta.version}.dmg (macOS ${meta.minimum_macos}+) · SHA-256: ${meta.sha256}`;
    }
  })
  .catch(() => {});
