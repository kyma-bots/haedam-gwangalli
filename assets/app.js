/* ==========================================================================
   Haedam Gwangalli — Official Website
   Language switch (EN / 繁體中文 / 한국어), gallery lightbox, scroll reveal
   ========================================================================== */

(function () {
  "use strict";

  var I18N = {
    /* ------------------------------------------------------------------ EN */
    en: {
      "meta.title": "Haedam Gwangalli — Private Ocean-View Duplex in Gwangalli, Busan",
      "meta.desc": "Haedam Gwangalli is a private 9th-floor duplex penthouse facing Gwangan Bridge, five minutes' walk from Gwangalli Beach. Free terrace BBQ, dogs welcome, up to 10 guests. Hostel-licensed legal accommodation.",

      "a11y.skip": "Skip to content",
      "nav.aria": "Main navigation",
      "nav.space": "The Space",
      "nav.highlights": "Highlights",
      "nav.gallery": "Gallery",
      "nav.amenities": "Amenities",
      "nav.location": "Location",
      "nav.book": "Book",
      "lang.aria": "Choose language",

      "hero.eyebrow": "Gwangalli, Busan · Private 9th-floor duplex",
      "hero.title": "Haedam Gwangalli",
      "hero.lede": "An ocean-view duplex penthouse facing Gwangan Bridge — five minutes on foot from Gwangalli Beach, and entirely yours.",
      "hero.ctaAirbnb": "Book on Airbnb",
      "hero.ctaAgoda": "Book on Agoda",
      "hero.ig": "Follow @haedam_gwangan on Instagram",
      "hero.cap": "Evening living room, facing Gwangan Bridge",

      "facts.f1v": "9F",
      "facts.f1l": "Whole private duplex · elevator",
      "facts.f2v": "4–10",
      "facts.f2l": "Guests · base 4, up to 10",
      "facts.f3v": "2 · 2 · 3",
      "facts.f3l": "Bedrooms · baths · queen beds",
      "facts.f4v": "5 min",
      "facts.f4l": "Walk to Gwangalli Beach",
      "facts.f5v": "Licensed",
      "facts.f5l": "Hostel-licensed legal accommodation",

      "hl.eyebrow": "Why Haedam",
      "hl.title": "Three reasons guests choose Haedam",
      "hl.01t": "Free terrace BBQ",
      "hl.01d": "A private outdoor terrace with a grill and burner ready for you — no extra charge.",
      "hl.02t": "Dogs are welcome",
      "hl.02d": "Bring your dog along for the trip. Just let us know when you book.",
      "hl.03t": "The whole home for up to 10",
      "hl.03d": "One party at a time: 2 bedrooms, 2 bathrooms, 3 queen beds and a table for eight, with extra bedding for six or more guests.",

      "space.eyebrow": "The Space",
      "space.title": "Ninth floor, ocean side — all yours",
      "space.p1": "Windows stretch across the living room, framing Gwangan Bridge and the open sea by day and by night. Upstairs, a white vaulted loft keeps the bedrooms calm and quiet under a triangular skylight.",
      "space.p2": "Step out to the terrace and settle into the spa bathtub as the bridge lights come on — or light the grill for dinner with the same view.",

      "gallery.eyebrow": "Gallery",
      "gallery.title": "A closer look",
      "gallery.hint": "Tap a photo to enlarge",
      "g.1cap": "Living & dining — full-width view of Gwangan Bridge",
      "g.2cap": "Terrace spa — sunset over the bridge",
      "g.3cap": "Loft bedroom — vaulted ceiling and skylight",
      "g.4cap": "Living at night — bridge lights",
      "g.5cap": "Terrace spa — after dark",
      "g.6cap": "Terrace BBQ — dinner with a view",

      "alt.1": "Living room and dining table of Haedam Gwangalli with wide windows facing Gwangan Bridge and the sea",
      "alt.2": "Terrace spa bathtub at Haedam Gwangalli with Gwangan Bridge at sunset",
      "alt.3": "Vaulted white loft bedroom with a queen bed and black railing at Haedam Gwangalli",
      "alt.4": "Living room of Haedam Gwangalli at night with the lights of Gwangan Bridge through the windows",
      "alt.5": "Terrace spa bathtub at night with illuminated Gwangan Bridge in the background",
      "alt.6": "Barbecue grill with meat and vegetables on the terrace of Haedam Gwangalli with a view of Gwangan Bridge",

      "am.eyebrow": "Amenities & Details",
      "am.title": "Everything you need to know",
      "am.g1t": "The home",
      "am.g1i1": "Entire 9th-floor duplex — private and self-contained",
      "am.g1i2": "2 bedrooms · 2 bathrooms · 3 queen beds",
      "am.g1i3": "Base 4 guests, up to 10",
      "am.g1i4": "Extra bedding for 6 or more guests",
      "am.g1i5": "Elevator in the building",
      "am.g2t": "Terrace & relaxation",
      "am.g2i1": "Private outdoor terrace",
      "am.g2i2": "Free BBQ — grill and burner included",
      "am.g2i3": "Spa bathtub / jacuzzi",
      "am.g2i4": "150-inch beam projector with Netflix & YouTube",
      "am.g3t": "Family & extras",
      "am.g3i1": "Dogs welcome — let us know when you book",
      "am.g3i2": "Crib and baby chair available on request",
      "am.g3i3": "Food service for stays of 3 nights or more",
      "am.g4t": "Good to know",
      "am.g4i1": "Check-in 16:00 · Check-out 11:00",
      "am.g4i2": "No smoking indoors or on the terrace",
      "am.g4i3": "Quiet hours after 22:00",
      "am.g4i4": "Paid public parking nearby",
      "am.g4i5": "CCTV at the building entrance and shared hallway",

      "loc.eyebrow": "Location",
      "loc.title": "Five minutes from Gwangalli Beach",
      "loc.text": "Haedam sits on the 9th floor of a building on the Gwangalli waterfront, looking straight across to Gwangan Bridge. Gwangalli Beach, cafés and restaurants are a short walk from the door.",
      "loc.addrLabel": "Address",
      "loc.addr": "9F, 17-5, Gwanganhaebyeon-ro 344beon-gil, Suyeong-gu, Busan, Republic of Korea",
      "loc.map": "Open in Google Maps",
      "loc.n1t": "Gwangalli Beach",
      "loc.n1d": "5 minutes on foot",
      "loc.n2t": "Gwangan Bridge",
      "loc.n2d": "Directly facing",
      "loc.n3t": "Cafés & restaurants",
      "loc.n3d": "Around the corner",

      "book.eyebrow": "Reservations",
      "book.title": "Reserve your stay",
      "book.text": "Reservations are handled through Airbnb, Agoda, Booking.com, and Naver. For anything else, send us a message on Instagram.",
      "book.airbnbT": "Airbnb",
      "book.airbnbD": "See photos, guest reviews and availability, and book your dates.",
      "book.airbnbB": "Book on Airbnb",
      "book.agodaT": "Agoda",
      "book.agodaD": "Reserve Haedam Gwangalli on Agoda.",
      "book.agodaB": "Book on Agoda",
      "book.bookingT": "Booking.com",
      "book.bookingD": "Check dates and reserve Haedam Gwangalli on Booking.com.",
      "book.bookingB": "Book on Booking.com",
      "book.naverT": "Naver Booking",
      "book.naverD": "Reserve directly on Naver (Korean reservation page).",
      "book.naverB": "Book on Naver",
      "book.igT": "Instagram",
      "book.igD": "Daily moments at Haedam and Gwangalli",
      "book.igB": "Follow @haedam_gwangan",

      "foot.tagline": "A private ocean-view duplex in Gwangalli, Busan.",
      "foot.bizTitle": "Business information",
      "foot.nameL": "Business name",
      "foot.nameV": "Haedam Gwangalli (광안리해담)",
      "foot.repL": "Representative",
      "foot.repV": "Sohyun Kim (김소현)",
      "foot.regL": "Business registration no.",
      "foot.regV": "669-03-03471",
      "foot.addrL": "Address",
      "foot.addrV": "9F, 17-5, Gwanganhaebyeon-ro 344beon-gil, Suyeong-gu, Busan, Republic of Korea",
      "foot.licL": "Registration",
      "foot.licV": "Hostel-licensed legal accommodation",
      "foot.licV2": "Hostel-licensed legal accommodation (hostel business)",
      "foot.linkTitle": "Book & follow",
      "foot.blurb": "Facing Gwangan Bridge on the 9th floor — whole-house privacy, a terrace above the sea, and room for ten.",
      "foot.rights": "© 2026 Haedam Gwangalli. All rights reserved.",
      "foot.note": "This website uses no cookies or tracking.",

      "lb.aria": "Photo viewer",
      "lb.close": "Close",
      "lb.prev": "Previous photo",
      "lb.next": "Next photo"
    },

    /* ------------------------------------------------------------ 繁體中文 */
    zh: {
      "meta.title": "廣安里 Haedam — 釜山廣安里海景複層私人度假屋",
      "meta.desc": "廣安里 Haedam 是正對廣安大橋的9樓複層私人度假屋，步行5分鐘即達廣安里海水浴場。露台 BBQ 免費、可攜帶寵物、最多10人入住，為韓國政府正式登記的合法住宿。",

      "a11y.skip": "跳至主要內容",
      "nav.aria": "主選單",
      "nav.space": "空間",
      "nav.highlights": "特色",
      "nav.gallery": "相簿",
      "nav.amenities": "設施",
      "nav.location": "位置",
      "nav.book": "預訂",
      "lang.aria": "選擇語言",

      "hero.eyebrow": "釜山廣安里 · 9樓複層私人度假屋",
      "hero.title": "廣安里 Haedam",
      "hero.lede": "正對廣安大橋的9樓複層私人度假屋，步行5分鐘即達廣安里海水浴場，整層空間最多10人，只屬於你們。",
      "hero.ctaAirbnb": "在 Airbnb 預訂",
      "hero.ctaAgoda": "在 Agoda 預訂",
      "hero.ig": "Instagram @haedam_gwangan",
      "hero.cap": "夜色中的客廳，正對廣安大橋",

      "facts.f1v": "9樓",
      "facts.f1l": "整戶複層 · 附電梯",
      "facts.f2v": "4–10人",
      "facts.f2l": "基本4人 · 最多10人",
      "facts.f3v": "2 · 2 · 3",
      "facts.f3l": "臥室 · 衛浴 · 皇后床",
      "facts.f4v": "步行5分",
      "facts.f4l": "至廣安里海水浴場",
      "facts.f5v": "合法登記",
      "facts.f5l": "韓國政府正式登記合法住宿（旅館業執照）",

      "hl.eyebrow": "為什麼是 Haedam",
      "hl.title": "旅客選擇 Haedam 的三個理由",
      "hl.01t": "免費露台 BBQ",
      "hl.01d": "私人戶外露台已備好烤爐與瓦斯爐，不另收費，隨時開烤。",
      "hl.02t": "歡迎攜帶寵物",
      "hl.02d": "可帶狗狗一起旅行，預訂時請事先告知我們即可。",
      "hl.03t": "最多10人的整戶空間",
      "hl.03d": "一次只接待一組旅客：2間臥室、2間衛浴、3張皇后床與8人餐桌，6人以上另提供加床。",

      "space.eyebrow": "空間",
      "space.title": "9樓，面海的一整層都是你們的",
      "space.p1": "整排大窗橫跨客廳，白天是開闊的海與廣安大橋，夜晚則是大橋的燈火。樓上白色斜頂閣樓在三角形天窗下，是安靜舒適的臥室。",
      "space.p2": "走到露台，在大橋燈光亮起時泡進海景浴缸；或點起烤爐，在同一片風景前準備晚餐。",

      "gallery.eyebrow": "相簿",
      "gallery.title": "再看仔細一些",
      "gallery.hint": "點擊照片可放大",
      "g.1cap": "客廳與餐廳 — 正對廣安大橋",
      "g.2cap": "露台 SPA — 大橋夕陽",
      "g.3cap": "閣樓臥室 — 斜頂與天窗",
      "g.4cap": "夜晚的客廳 — 大橋燈火",
      "g.5cap": "露台 SPA — 夜景",
      "g.6cap": "露台 BBQ — 佐著風景的晚餐",

      "alt.1": "廣安里 Haedam 的客廳與餐桌，大片窗戶正對廣安大橋與海面",
      "alt.2": "夕陽下正對廣安大橋的廣安里 Haedam 露台 SPA 浴缸",
      "alt.3": "廣安里 Haedam 白色斜頂閣樓臥室，備有皇后床與黑色欄杆",
      "alt.4": "夜晚的廣安里 Haedam 客廳，窗外是廣安大橋的燈火",
      "alt.5": "夜晚亮起燈光的廣安大橋與露台 SPA 浴缸",
      "alt.6": "在廣安里 Haedam 露台烤網上燒烤的肉與蔬菜，背景是廣安大橋",

      "am.eyebrow": "設施與須知",
      "am.title": "入住前需要知道的一切",
      "am.g1t": "住宿空間",
      "am.g1i1": "9樓複層整戶專屬，獨立而私密",
      "am.g1i2": "2間臥室 · 2間衛浴 · 3張皇后床",
      "am.g1i3": "基本4人，最多10人",
      "am.g1i4": "6人以上提供加床",
      "am.g1i5": "大樓附設電梯",
      "am.g2t": "露台與放鬆",
      "am.g2i1": "私人戶外露台",
      "am.g2i2": "免費 BBQ — 附烤爐與瓦斯爐",
      "am.g2i3": "SPA 浴缸（按摩浴缸）",
      "am.g2i4": "150吋投影機（Netflix、YouTube）",
      "am.g3t": "家庭與其他",
      "am.g3i1": "歡迎攜帶寵物 — 預訂時請事先告知",
      "am.g3i2": "可依需求提供嬰兒床與兒童餐椅",
      "am.g3i3": "入住3晚以上提供餐飲服務",
      "am.g4t": "入住須知",
      "am.g4i1": "入住 16:00 · 退房 11:00",
      "am.g4i2": "室內及露台全面禁菸",
      "am.g4i3": "晚上10點後請保持安靜",
      "am.g4i4": "附近設有收費公營停車場",
      "am.g4i5": "建築入口與公共走廊設有監視器",

      "loc.eyebrow": "位置",
      "loc.title": "步行5分鐘，就是廣安里海水浴場",
      "loc.text": "Haedam 位於廣安里海邊大樓的9樓，正對廣安大橋。廣安里海水浴場、咖啡廳與餐廳都在散步可及的範圍內。",
      "loc.addrLabel": "地址",
      "loc.addr": "釜山廣域市水營區廣安海邊路344號街 17-5, 9樓",
      "loc.map": "在 Google 地圖開啟",
      "loc.n1t": "廣安里海水浴場",
      "loc.n1d": "步行5分鐘",
      "loc.n2t": "廣安大橋",
      "loc.n2d": "正對海景",
      "loc.n3t": "咖啡廳・餐廳",
      "loc.n3d": "就在轉角",

      "book.eyebrow": "預訂",
      "book.title": "預訂您的住宿",
      "book.text": "訂房請透過 Airbnb、Agoda、Booking.com 或 Naver 完成。其他問題，歡迎在 Instagram 私訊我們。",
      "book.airbnbT": "Airbnb",
      "book.airbnbD": "查看照片、旅客評價與可訂日期，直接完成預訂。",
      "book.airbnbB": "在 Airbnb 預訂",
      "book.agodaT": "Agoda",
      "book.agodaD": "在 Agoda 預訂廣安里 Haedam。",
      "book.agodaB": "在 Agoda 預訂",
      "book.bookingT": "Booking.com",
      "book.bookingD": "在 Booking.com 查看空房日期並預訂。",
      "book.bookingB": "在 Booking.com 預訂",
      "book.naverT": "Naver 預訂",
      "book.naverD": "透過韓國 Naver 預訂頁面預訂。",
      "book.naverB": "在 Naver 預訂",
      "book.igT": "Instagram",
      "book.igD": "記錄 Haedam 與廣安里的日常",
      "book.igB": "追蹤 @haedam_gwangan",

      "foot.tagline": "釜山廣安里，正對廣安大橋的私人海景複層度假屋。",
      "foot.bizTitle": "營業登記資訊",
      "foot.nameL": "商號",
      "foot.nameV": "廣安里 Haedam（광안리해담）",
      "foot.repL": "代表人",
      "foot.repV": "김소현（Sohyun Kim）",
      "foot.regL": "商業登記號",
      "foot.regV": "669-03-03471",
      "foot.addrL": "地址",
      "foot.addrV": "釜山廣域市水營區廣安海邊路344號街 17-5, 9樓",
      "foot.licL": "登記",
      "foot.licV": "韓國政府正式登記合法住宿（旅館業執照）",
      "foot.licV2": "韓國政府正式登記合法住宿（旅館業執照）",
      "foot.linkTitle": "預訂與追蹤",
      "foot.blurb": "9樓正對廣安大橋——整戶的私密、海上的露台，以及可容納十人的空間。",
      "foot.rights": "© 2026 廣安里 Haedam. 版權所有。",
      "foot.note": "本網站不使用 Cookie 或任何追蹤工具。",

      "lb.aria": "照片檢視",
      "lb.close": "關閉",
      "lb.prev": "上一張",
      "lb.next": "下一張"
    },

    /* -------------------------------------------------------------- 한국어 */
    ko: {
      "meta.title": "광안리해담 — 부산 광안리 오션뷰 복층 독채",
      "meta.desc": "광안대교가 정면으로 보이는 9층 복층 독채, 광안리해담. 광안리해수욕장 도보 5분, 테라스 바비큐 무료, 반려견 동반, 최대 10인. 정식 호스텔업 등록 숙소.",

      "a11y.skip": "본문으로 바로가기",
      "nav.aria": "주요 메뉴",
      "nav.space": "공간",
      "nav.highlights": "강점",
      "nav.gallery": "갤러리",
      "nav.amenities": "편의시설",
      "nav.location": "위치",
      "nav.book": "예약",
      "lang.aria": "언어 선택",

      "hero.eyebrow": "부산 광안리 · 9층 복층 독채",
      "hero.title": "광안리해담",
      "hero.lede": "광안대교가 정면으로 펼쳐지는 9층 복층 독채. 광안리해수욕장까지 도보 5분, 최대 10인이 온전히 누리는 프라이빗 스테이.",
      "hero.ctaAirbnb": "에어비앤비에서 예약하기",
      "hero.ctaAgoda": "아고다에서 예약하기",
      "hero.ig": "인스타그램 @haedam_gwangan",
      "hero.cap": "밤의 거실, 정면의 광안대교",

      "facts.f1v": "9층",
      "facts.f1l": "복층 독채 전체 · 엘리베이터",
      "facts.f2v": "4~10인",
      "facts.f2l": "기본 4인 · 최대 10인",
      "facts.f3v": "2 · 2 · 3",
      "facts.f3l": "침실 · 욕실 · 퀸 침대",
      "facts.f4v": "도보 5분",
      "facts.f4l": "광안리해수욕장까지",
      "facts.f5v": "정식 등록",
      "facts.f5l": "호스텔업 등록 합법 숙소",

      "hl.eyebrow": "해담의 세 가지",
      "hl.title": "게스트가 해담을 찾는 세 가지 이유",
      "hl.01t": "테라스 바비큐 무료",
      "hl.01d": "그릴과 버너가 준비된 야외 테라스에서 추가요금 없이 바비큐를 즐기세요.",
      "hl.02t": "반려견 동반 가능",
      "hl.02d": "반려견과 함께 오세요. 예약 시 미리 알려 주시면 됩니다.",
      "hl.03t": "최대 10인 다인원 독채",
      "hl.03d": "한 팀만 쓰는 집 전체. 침실 2, 욕실 2, 퀸 침대 3, 8인 식탁을 갖췄고 6인 이상은 추가 매트리스를 드립니다.",

      "space.eyebrow": "공간",
      "space.title": "9층, 바다가 정면인 집 전체",
      "space.p1": "거실을 가로지르는 통창 너머로 낮에는 푸른 바다와 광안대교가, 밤에는 다리 불빛이 펼쳐집니다. 위층 다락방은 삼각형 천창 아래 조용하고 아늑한 침실입니다.",
      "space.p2": "테라스로 나가 광안대교 불빛을 바라보며 스파 욕조에 몸을 담그거나, 같은 풍경 앞에서 그릴에 불을 켜 저녁을 준비해 보세요.",

      "gallery.eyebrow": "갤러리",
      "gallery.title": "해담의 표정들",
      "gallery.hint": "사진을 눌러 크게 보기",
      "g.1cap": "거실과 다이닝 — 광안대교가 정면으로",
      "g.2cap": "테라스 스파 — 광안대교 노을",
      "g.3cap": "복층 침실 — 다락과 천창",
      "g.4cap": "밤의 거실 — 다리 불빛",
      "g.5cap": "테라스 스파 — 야경",
      "g.6cap": "테라스 바비큐 — 풍경과 함께하는 저녁",

      "alt.1": "광안대교와 바다가 정면으로 보이는 광안리해담의 거실과 다이닝",
      "alt.2": "노을 진 광안대교를 바라보는 광안리해담 테라스 스파 욕조",
      "alt.3": "퀸 침대와 검은 난간이 있는 광안리해담의 흰색 복층 다락 침실",
      "alt.4": "창밖으로 광안대교 불빛이 보이는 밤의 광안리해담 거실",
      "alt.5": "불 켜진 광안대교를 배경으로 한 밤의 테라스 스파 욕조",
      "alt.6": "광안대교가 보이는 테라스에서 고기와 채소를 굽고 있는 바비큐 그릴",

      "am.eyebrow": "편의시설 및 안내",
      "am.title": "숙박에 필요한 모든 것",
      "am.g1t": "숙소",
      "am.g1i1": "9층 복층 독채 전체 — 온전히 프라이빗하게",
      "am.g1i2": "침실 2 · 욕실 2 · 퀸 침대 3",
      "am.g1i3": "기본 4인 · 최대 10인",
      "am.g1i4": "6인 이상 추가 매트리스 제공",
      "am.g1i5": "건물 내 엘리베이터",
      "am.g2t": "테라스 & 휴식",
      "am.g2i1": "프라이빗 야외 테라스",
      "am.g2i2": "무료 바비큐 — 그릴과 버너 제공",
      "am.g2i3": "스파 욕조(자쿠지)",
      "am.g2i4": "150인치 빔프로젝터 (넷플릭스·유튜브)",
      "am.g3t": "가족 & 기타 혜택",
      "am.g3i1": "반려견 동반 가능 — 예약 시 미리 알려 주세요",
      "am.g3i2": "아기 침대·아기 의자 요청 시 제공",
      "am.g3i3": "3박 이상 투숙 시 푸드서비스 제공",
      "am.g4t": "알아 두실 점",
      "am.g4i1": "입실 16:00 · 퇴실 11:00",
      "am.g4i2": "실내와 테라스 금연",
      "am.g4i3": "밤 10시 이후 정숙",
      "am.g4i4": "인근 유료 공영주차장 이용",
      "am.g4i5": "건물 출입구와 공용 복도 CCTV 운영",

      "loc.eyebrow": "위치",
      "loc.title": "광안리해수욕장까지 도보 5분",
      "loc.text": "광안리 바닷가가 내려다보이는 건물의 9층, 광안대교가 정면으로 마주 보입니다. 광안리해수욕장과 카페, 식당이 모두 걸어서 닿는 곳에 있습니다.",
      "loc.addrLabel": "주소",
      "loc.addr": "부산광역시 수영구 광안해변로344번길 17-5, 9층",
      "loc.map": "구글 지도에서 보기",
      "loc.n1t": "광안리해수욕장",
      "loc.n1d": "도보 5분",
      "loc.n2t": "광안대교",
      "loc.n2d": "정면 뷰",
      "loc.n3t": "카페·식당",
      "loc.n3d": "바로 앞 골목",

      "book.eyebrow": "예약",
      "book.title": "예약 안내",
      "book.text": "예약은 에어비앤비, 아고다, 부킹닷컴, 네이버에서 진행합니다. 그 밖에 궁금한 점은 인스타그램으로 메시지 주세요.",
      "book.airbnbT": "에어비앤비",
      "book.airbnbD": "사진과 게스트 후기, 예약 가능한 날짜를 확인하고 예약하세요.",
      "book.airbnbB": "에어비앤비에서 예약하기",
      "book.agodaT": "아고다",
      "book.agodaD": "아고다에서 광안리해담을 예약하세요.",
      "book.agodaB": "아고다에서 예약하기",
      "book.bookingT": "부킹닷컴",
      "book.bookingD": "부킹닷컴에서 예약 가능한 날짜를 확인하고 예약하세요.",
      "book.bookingB": "부킹닷컴에서 예약하기",
      "book.naverT": "네이버 예약",
      "book.naverD": "네이버 예약 페이지에서 바로 예약하세요.",
      "book.naverB": "네이버에서 예약하기",
      "book.igT": "인스타그램",
      "book.igD": "해담과 광안리의 매일을 담아 둡니다",
      "book.igB": "@haedam_gwangan 팔로우",

      "foot.tagline": "부산 광안리, 광안대교가 정면으로 보이는 프라이빗 오션뷰 독채.",
      "foot.bizTitle": "사업자 정보",
      "foot.nameL": "상호",
      "foot.nameV": "광안리해담 (Haedam Gwangalli)",
      "foot.repL": "대표",
      "foot.repV": "김소현 (Sohyun Kim)",
      "foot.regL": "사업자등록번호",
      "foot.regV": "669-03-03471",
      "foot.addrL": "주소",
      "foot.addrV": "부산광역시 수영구 광안해변로344번길 17-5, 9층",
      "foot.licL": "신고",
      "foot.licV": "정식 호스텔업 등록 숙소",
      "foot.licV2": "정식 호스텔업 등록 숙소 (관광숙박업)",
      "foot.linkTitle": "예약 & 소식",
      "foot.blurb": "광안대교가 정면으로 보이는 9층 — 온전한 독채의 프라이버시, 바다 위 테라스, 그리고 열 명이 함께할 공간.",
      "foot.rights": "© 2026 광안리해담. All rights reserved.",
      "foot.note": "이 웹사이트는 쿠키나 추적 도구를 사용하지 않습니다.",

      "lb.aria": "사진 보기",
      "lb.close": "닫기",
      "lb.prev": "이전 사진",
      "lb.next": "다음 사진"
    }
  };

  var SUPPORTED = ["en", "zh", "ko"];
  var currentLang = "en";

  /* ---------------------------------------------------------------- utils */

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function detectLanguage() {
    try {
      var saved = window.localStorage.getItem("haedam-lang");
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {
      /* storage unavailable (private mode / file://) */
    }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    var l = String(nav).toLowerCase();
    if (l.indexOf("ko") === 0) return "ko";
    if (l.indexOf("zh") === 0) return "zh";
    return "en";
  }

  /* ------------------------------------------------------------ language */

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    var dict = I18N[lang];

    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-Hant" : lang);

    if (has(dict, "meta.title")) document.title = dict["meta.title"];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && has(dict, "meta.desc")) metaDesc.setAttribute("content", dict["meta.desc"]);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (has(dict, key)) nodes[i].textContent = dict[key];
    }
    nodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < nodes.length; j++) {
      var akey = nodes[j].getAttribute("data-i18n-aria");
      if (has(dict, akey)) nodes[j].setAttribute("aria-label", dict[akey]);
    }
    nodes = document.querySelectorAll("[data-i18n-alt]");
    for (var k = 0; k < nodes.length; k++) {
      var lkey = nodes[k].getAttribute("data-i18n-alt");
      if (has(dict, lkey)) nodes[k].setAttribute("alt", dict[lkey]);
    }

    var switches = document.querySelectorAll(".lang-switch button");
    for (var m = 0; m < switches.length; m++) {
      switches[m].setAttribute(
        "aria-pressed",
        switches[m].getAttribute("data-lang") === lang ? "true" : "false"
      );
    }

    if (lightbox && lightbox.open) renderLightbox();
  }

  /* ------------------------------------------------------------- lightbox */

  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll(".g-btn"));
  var lightbox = document.getElementById("lightbox");
  var lbImg = lightbox ? lightbox.querySelector(".lb-img") : null;
  var lbCap = lightbox ? lightbox.querySelector(".lb-cap") : null;
  var currentIndex = 0;

  function captionFor(btn) {
    var fig = btn.closest("figure");
    var span = fig ? fig.querySelector("figcaption [data-i18n]") : null;
    return span ? span.textContent : "";
  }

  function renderLightbox() {
    var btn = galleryButtons[currentIndex];
    if (!btn || !lbImg) return;
    var img = btn.querySelector("img");
    if (!img) return;
    lbImg.setAttribute("src", img.getAttribute("src"));
    lbImg.setAttribute("alt", img.getAttribute("alt") || "");
    if (lbCap) {
      lbCap.textContent =
        currentIndex + 1 + " / " + galleryButtons.length + "  ·  " + captionFor(btn);
    }
  }

  function stepLightbox(delta) {
    if (!galleryButtons.length) return;
    currentIndex = (currentIndex + delta + galleryButtons.length) % galleryButtons.length;
    renderLightbox();
  }

  function openLightbox(index) {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    currentIndex = index;
    renderLightbox();
    lightbox.showModal();
  }

  function closeLightbox() {
    if (lightbox && lightbox.open) lightbox.close();
  }

  function initLightbox() {
    if (!lightbox || !lbImg) return;

    galleryButtons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        openLightbox(index);
      });
    });

    var closeBtn = lightbox.querySelector(".lb-close");
    var prevBtn = lightbox.querySelector(".lb-prev");
    var nextBtn = lightbox.querySelector(".lb-next");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepLightbox(1); });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    });
  }

  /* --------------------------------------------------------- scroll reveal */

  function initReveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    var reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    els.forEach(function (el) { observer.observe(el); });
  }

  /* ----------------------------------------------------------------- init */

  function init() {
    var switches = document.querySelectorAll(".lang-switch button");
    for (var i = 0; i < switches.length; i++) {
      switches[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-lang");
        try {
          window.localStorage.setItem("haedam-lang", lang);
        } catch (e) {
          /* ignore */
        }
        applyLanguage(lang);
      });
    }

    initLightbox();
    initReveal();
    applyLanguage(detectLanguage());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
