(() => {
  "use strict";

  const PRODUCTS = {
    "everyday-crewneck": {
      zh: "「日常」圆领羊毛衫",
      en: "The “Everyday” Crewneck",
      price: 280
    },
    "classic-turtleneck": {
      zh: "「复古」高领羊绒衫",
      en: "The “Classic” Turtleneck",
      price: 340
    },
    "put-another-layer-on-cardigan": {
      zh: "「再穿一件」厚针织开衫",
      en: "The “Put Another Layer On” Cardigan",
      price: 390
    },
    "no-tumble-dryer-tote": {
      zh: "「禁止烘干」帆布托特包",
      en: "“No Tumble Dryer” Canvas Tote",
      price: 45
    }
  };

  const I18N = {
    zh: {
      htmlLang: "zh-Hans",
      pageTitle: "YOUNG MORE SAY™（羊毛衫）— 针织编辑企划",
      skipLink: "跳至正文",
      ticker1: "秋冬首发系列",
      ticker2: "精纺美丽诺针织",
      ticker3: "天冷了，羊毛衫穿了吗？",
      ticker4: "严禁滚筒烘干",
      ticker5: "100% 精纺美丽诺羊毛",
      navHeritage: "品牌故事",
      navCapsule: "首发系列",
      navWarmth: "保暖指数",
      navCare: "护理说明",
      bagButtonLabel: "衣袋",
      heroRetroSeal: "★ 1986 优质名牌 · 敬请认准 ★",
      heroEyebrow: "ARCHIVE 01 / 秋冬针织企划",
      heroPhoneticSub: "精纺美丽诺羊毛针织",
      heroLead:
        "专为十月第一阵凉风打造的厚实美丽诺针织系列——在家人伸手摸你手腕之前，先把领口和温度都穿妥当。",
      pronounceBtn: "试听发音：“Young More Say”",
      pronounceStatusDefault: "点击朗读“Young More Say”谐音发音。",
      pronounceSpeaking: "正在朗读：“Young More Say”（羊毛衫）…",
      pronounceDone: "已播报 “Young More Say” — “羊毛衫”的趣味英文谐音。",
      pronounceUnavailable:
        "当前浏览器不支持语音合成 — 慢读“Young More Say”即可听出“羊毛衫”。",
      pronounceBlocked: "语音播报被拦截 — 可直接轻声念出 “Young More Say”（羊毛衫）。",
      heroCtaPrimary: "浏览首发系列",
      heroCtaSecondary: "测试保暖指数",
      plateMetaLeft: "PLATE 01 / 梭织领标",
      heritageEyebrow: "01 / 品牌故事与缘起",
      heritageHeading: "“羊毛衫穿了吗？”",
      heritageSub: "比起天气预报和室内恒温器，秋天的到来往往始于家里长辈那句准时的叮嘱。",
      heritageP1:
        "“Young More Say”源自“羊毛衫”的趣味谐音。每到换季降温，长辈们总会在你出门前看一眼领口、摸一下手腕，然后再三确认里面有没有多加一件针织打底。",
      heritageP2:
        "YOUNG MORE SAY™ 将这份日常里的细心叮嘱，转化为克制耐穿的针织设计：选用长纤维精纺美丽诺羊毛，采用手工对目套口工艺，肩线平整不紧绷，领口高度也经得起严苛的家族检视。",
      craftCardTitle: "工艺与材质档案",
      craftCardTag: "KNITWEAR SPEC",
      craft1Title: "精纺美丽诺",
      craft1Meta: "19.5µm 澳毛",
      craft1Desc: "精选 19.5 微米超细美丽诺羊毛，贴身穿着柔软不扎肤，兼顾保暖性与垂坠感。",
      craft2Title: "全成型织造",
      craft2Meta: "手工对目套口",
      craft2Desc: "衣片按版型逐针收放并手工对目缝合，消除肩部多余接缝厚度，久穿不易变形。",
      craft3Title: "日常护理",
      craft3Meta: "冷水手洗平铺晾干",
      craft3Desc: "遵循天然动物纤维护理准则，冷水轻柔手洗并平铺阴干，远离任何高温烘干设备。",
      spec1: "19.5µm 美丽诺",
      spec2: "全成型织片",
      spec3: "冷水手洗",
      capsuleEyebrow: "02 / 首发系列 — 04 件单品",
      capsuleHeading: "秋冬首发胶囊系列",
      capsuleSub: "四件编号针织日常单品与帆布防烘干提示袋。选择尺码并加入衣袋。",
      p1Code: "NO. 01 / 7 针圆领",
      p1Material: "100% 美丽诺",
      p1Name: "「日常」圆领羊毛衫",
      p1Desc: "燕麦混纺色调 7 针平纹织法，马鞍肩廓形搭配双层罗纹领口，单穿或内搭都利落得体。",
      p1SizeLabel: "选择「日常」圆领羊毛衫尺码",
      p2Code: "NO. 02 / 5 针坑条",
      p2Material: "羊毛羊绒混纺",
      p2Name: "「复古」高领羊绒衫",
      p2Desc: "立挺翻折高领有效挡住秋冬季冷风。炭灰美丽诺羊毛混纺 15% 山羊绒，细腻保暖。",
      p2SizeLabel: "选择「复古」高领羊绒衫尺码",
      p3Code: "NO. 03 / 3 针粗织",
      p3Material: "重磅美丽诺",
      p3Name: "「再穿一件」厚针织开衫",
      p3Desc: "3 针重磅青果领开衫，配漆红纽扣与深贴袋设计，方便随手装入暖手宝与门禁卡。",
      p3SizeLabel: "选择「再穿一件」厚针织开衫尺码",
      p4Code: "NO. 04 / 随身袋",
      p4Material: "16 安帆布",
      p4Name: "「禁止烘干」帆布托特包",
      p4Desc: "16 安未漂白原色帆布，漆红印制国际禁止烘干警示符号，容量恰好装下一件折叠好的开衫。",
      p4SizeLabel: "选择「禁止烘干」帆布托特包尺码",
      addToBag: "加入衣袋",
      addedLabel: "已加入 ✓",
      warmthEyebrow: "03 / 保暖自检工具",
      warmthHeading: "阿姨保暖审核指数",
      warmthSub: "滑动选择今日室外气温与你的叠穿方案，立即获取长辈级穿衣审核结果。",
      tempLabel: "室外气温",
      tempHintC: "拖动滑块（-10°C 至 30°C）",
      tempHintF: "拖动滑块（14°F 至 86°F）",
      layerLabel: "当前叠穿方案",
      layerOpt0: "单穿短袖 T 恤（“我不怕冷”）",
      layerOpt1: "牛津纺衬衫 + 「日常」圆领羊毛衫",
      layerOpt2: "保暖打底 + 「复古」高领羊绒衫",
      layerOpt3: "打底衣 + 圆领羊毛衫 + 「再穿一件」厚针织开衫",
      layerOpt4: "保暖内衣 + 双层美丽诺 + 羽绒外套 + 围巾",
      verdictRecPrefix: "穿衣建议：",
      careEyebrow: "04 / 材质与洗护准则",
      careHeading: "纤维规格与洗衣纪律",
      careSub: "天然动物纤维温润挺括，但前提是千万别让它走进高温滚筒。",
      careK1: "纤维成分",
      careV1: "19.5µm 澳洲超细美丽诺羊毛、优质山羊绒混纺，以及 16 安未漂白纯棉帆布。",
      careK2: "织造工艺",
      careV2: "全成型织片配合手工逐针对目套口，消除生硬的肩部厚接缝。",
      careK3: "洗涤方式",
      careV3: "使用中性羊毛洗剂冷水轻柔手洗（不超过 20°C / 68°F），洗后以干毛巾按压吸水，切勿拧绞。",
      careK4: "晾晒方式",
      careV4: "在阴凉通风处平铺整理版型自然晾干，远离暖气片与正午烈日直晒。",
      careIcon1: "冷水手洗",
      careIcon2: "平铺晾干",
      careIcon3: "低温蒸汽",
      careIcon4: "禁止烘干",
      warnEyebrow: "重要洗护警示",
      warnHeading: "小笼包烘干缩水警告",
      warnP1:
        "严禁在任何情况下将 YOUNG MORE SAY™ 羊毛针织放入滚筒烘干机。高温与持续翻滚会让羊毛纤维鳞片剧烈锁死毡化，直接把一件男款大码毛衣缩成一只紧实、带褶、弹牙的「小笼包」。",
      warnP2: "小笼包缩水了还能趁热吃掉，毡化的羊毛衫却再也穿不回身。请务必平铺阴干。",
      footerDomain: "youngmoresay.com · 针织服饰编辑展示站",
      footerColophon: "本站制作过程零烘干机参与。出门前请再加一件。",
      modalEyebrow: "已选单品",
      modalTitle: "衣袋 GARMENT BAG",
      closeBagAria: "关闭衣袋",
      bagEmptyTitle: "你的衣袋目前是空的。",
      bagEmptySub: "阿姨已经注意到你出门时还是没多带一件毛衣。",
      checkoutNoticeTitle: "静态展示页面提示 — 未生成真实订单",
      bagTotalLabel: "预估总计",
      clearBagBtn: "清空衣袋",
      checkoutBtn: "前往结算",
      eachLabel: "每件",
      removeBtn: "移除",
      sizeOptions: {
        S: "S 码",
        M: "M 码",
        L: "L 码",
        XL: "XL 码",
        OS: "均码"
      }
    },
    en: {
      htmlLang: "en",
      pageTitle: "YOUNG MORE SAY™ (羊毛衫) — Editorial Knitwear",
      skipLink: "Skip to content",
      ticker1: "AUTUMN / WINTER DEBUT CAPSULE",
      ticker2: "EXTRAFINE MERINO KNITWEAR",
      ticker3: "HAVE YOU PUT YOUR SWEATER ON?",
      ticker4: "STRICTLY NO TUMBLE DRYING",
      ticker5: "100% EXTRAFINE MERINO",
      navHeritage: "Heritage",
      navCapsule: "Debut Capsule",
      navWarmth: "Warmth Index",
      navCare: "Care",
      bagButtonLabel: "GARMENT BAG",
      heroRetroSeal: "★ EST. 1986 · CERTIFIED WOOL MILL ★",
      heroEyebrow: "ARCHIVE 01 / AUTUMN — WINTER KNITWEAR",
      heroPhoneticSub: "n. wool sweater",
      heroLead:
        "Heavy-gauge merino knitwear built around the first breeze of October, collarbone coverage, and a simple family truth: put your sweater on before anyone notices.",
      pronounceBtn: "Listen: “Young More Say”",
      pronounceStatusDefault: "Press to hear the phonetic read of “Young More Say.”",
      pronounceSpeaking: "Speaking: “Young More Say” (羊毛衫)…",
      pronounceDone: "Played “Young More Say” — phonetic twin of 羊毛衫 (wool sweater).",
      pronounceUnavailable:
        "Speech synthesis unavailable here — say “Young More Say” slowly to hear 羊毛衫 (wool sweater).",
      pronounceBlocked:
        "Audio playback blocked — read aloud: “Young More Say” (羊毛衫).",
      heroCtaPrimary: "Shop Debut Capsule",
      heroCtaSecondary: "Warmth Approval Index",
      plateMetaLeft: "PLATE 01 / WOVEN GARMENT TAG",
      heritageEyebrow: "01 / HERITAGE & ORIGIN",
      heritageHeading: "“Have you put your wool sweater on?”",
      heritageSub:
        "Long before weather apps or smart thermostats, autumn arrived the moment an elder pressed your wrist and asked the essential question.",
      heritageP1:
        "“Young More Say” is a playful phonetic echo of 羊毛衫 (yángmáo shān — wool sweater). Every October, parents and aunties inspect collars and cuffs at the front door to verify you actually added a knit layer.",
      heritageP2:
        "YOUNG MORE SAY™ turns that everyday gesture of care into architectural, unhurried knitwear: long-staple extra-fine merino, hand-linked seams that sit flat at the shoulder, and collars high enough to pass family inspection.",
      craftCardTitle: "CRAFT & MATERIAL NOTES",
      craftCardTag: "KNITWEAR SPEC",
      craft1Title: "Extrafine Merino",
      craft1Meta: "19.5µm Wool",
      craft1Desc: "Combed 19.5-micron merino yarn for soft next-to-skin comfort, clean drape, and steady warmth.",
      craft2Title: "Fully-Fashioned",
      craft2Meta: "Hand-Linked Seams",
      craft2Desc: "Panels are shaped stitch-by-stitch and hand-linked to eliminate bulky shoulder seams and preserve structure.",
      craft3Title: "Daily Discipline",
      craft3Meta: "Cold Hand-Wash",
      craft3Desc: "Respects natural animal fibers: wash gently in cold water, reshape flat on a towel, and keep far from heat.",
      spec1: "19.5µm Merino",
      spec2: "Fully-Fashioned",
      spec3: "Cold Hand-Wash",
      capsuleEyebrow: "02 / DEBUT CAPSULE — 04 PIECES",
      capsuleHeading: "First Autumn Drop",
      capsuleSub: "Numbered knitwear essentials and one canvas reminder. Select a size and add to your Garment Bag.",
      p1Code: "NO. 01 / 7GG CREW",
      p1Material: "100% MERINO",
      p1Name: "The “Everyday” Crewneck",
      p1Desc: "Dense 7-gauge jersey stitch in warm oatmeal heather with reinforced saddle shoulders and a double-rib collar.",
      p1SizeLabel: "Size for The Everyday Crewneck",
      p2Code: "NO. 02 / 5GG RIB",
      p2Material: "MERINO-CASHMERE",
      p2Name: "The “Classic” Turtleneck",
      p2Desc: "Architectural fold-over neck built to block crisp autumn gusts. Charcoal merino blended with 15% cashmere.",
      p2SizeLabel: "Size for The Classic Turtleneck",
      p3Code: "NO. 03 / 3GG CARDI",
      p3Material: "HEAVY MERINO",
      p3Name: "The “Put Another Layer On” Cardigan",
      p3Desc: "Chunky 3-gauge shawl cardigan with lacquer-red buttons and deep pockets sized for hand warmers.",
      p3SizeLabel: "Size for The Put Another Layer On Cardigan",
      p4Code: "NO. 04 / CARRYALL",
      p4Material: "16OZ CANVAS",
      p4Name: "“No Tumble Dryer” Canvas Tote",
      p4Desc: "16oz unbleached cotton duck printed in lacquer red with the anti-dryer decree. Fits one folded cardigan.",
      p4SizeLabel: "Size for No Tumble Dryer Canvas Tote",
      addToBag: "Add to Garment Bag",
      addedLabel: "Added ✓",
      warmthEyebrow: "03 / DIAGNOSTIC INSTRUMENT",
      warmthHeading: "Auntie Warmth Approval Index",
      warmthSub: "Dial in the outside temperature and your layering strategy for an immediate family-council audit.",
      tempLabel: "OUTSIDE TEMPERATURE",
      tempHintC: "Drag slider (-10°C to 30°C)",
      tempHintF: "Drag slider (14°F to 86°F)",
      layerLabel: "CURRENT LAYERING PROTOCOL",
      layerOpt0: "Just a T-shirt (“I don’t get cold”)",
      layerOpt1: "Oxford Shirt + The “Everyday” Crewneck",
      layerOpt2: "Thermal Base + The “Classic” Turtleneck",
      layerOpt3: "Base Layer + Crewneck + The “Put Another Layer On” Cardigan",
      layerOpt4: "Thermal + Double Merino + Down Coat + Scarf",
      verdictRecPrefix: "Recommended action:",
      careEyebrow: "04 / CARE & COMPOSITION",
      careHeading: "Material Ledger & Laundry Discipline",
      careSub: "Natural animal fibers behave with dignity until introduced to rotating heat.",
      careK1: "FIBERS",
      careV1: "19.5µm Australian extra-fine merino, Grade-A cashmere blend, and 16oz unbleached cotton canvas.",
      careK2: "CONSTRUCTION",
      careV2: "Fully-fashioned knit panels linked stitch-by-stitch by hand to eliminate bulky shoulder seams.",
      careK3: "WASHING",
      careV3: "Hand wash cold (max 20°C / 68°F) with neutral wool wash. Press water out gently in a towel—never wring.",
      careK4: "DRYING",
      careV4: "Reshape damp garment on a flat cotton towel away from radiators and direct noon sunlight.",
      careIcon1: "HAND WASH COLD",
      careIcon2: "DRY FLAT",
      careIcon3: "STEAM LOW",
      careIcon4: "NO TUMBLE DRY",
      warnEyebrow: "CRITICAL CARE ADVISORY",
      warnHeading: "The Xiaolongbao Dryer Shrink Warning",
      warnP1:
        "Do not, under any circumstances, put YOUNG MORE SAY™ knitwear in a tumble dryer. Mechanical heat agitation violently locks merino scales together, felting a Men’s Large crewneck down to the exact size, density, and pleated silhouette of a steamed xiaolongbao (小笼包).",
      warnP2: "Unlike a soup dumpling, a felted sweater cannot be served hot and forgiven. Always air-dry flat on a towel.",
      footerDomain: "youngmoresay.com · Editorial Knitwear Showcase",
      footerColophon: "Zero tumble dryers harmed in the making of this website. Dress warmly before stepping out.",
      modalEyebrow: "CAPSULE SELECTION",
      modalTitle: "GARMENT BAG",
      closeBagAria: "Close garment bag",
      bagEmptyTitle: "Your Garment Bag is currently empty.",
      bagEmptySub: "Your auntie notices you still aren’t carrying an extra layer.",
      checkoutNoticeTitle: "STATIC ARCHIVE NOTICE — NO ORDER PLACED",
      bagTotalLabel: "ESTIMATED TOTAL",
      clearBagBtn: "Clear Bag",
      checkoutBtn: "Proceed to Checkout",
      eachLabel: "each",
      removeBtn: "Remove",
      sizeOptions: {
        S: "Size S",
        M: "Size M",
        L: "Size L",
        XL: "Size XL",
        OS: "One Size"
      }
    }
  };

  let currentLang = "zh";
  try {
    const saved = window.localStorage.getItem("yms_lang");
    if (saved === "en" || saved === "zh") {
      currentLang = saved;
    }
  } catch (_err) {
    currentLang = "zh";
  }

  let bagController = null;
  let warmthController = null;

  document.addEventListener("DOMContentLoaded", () => {
    bagController = initGarmentBag();
    initPronunciation();
    warmthController = initWarmthIndex();
    initLanguageToggle();
    applyLanguage(currentLang);
  });

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || "";
  }

  function formatCurrency(amount) {
    return "$" + amount.toLocaleString("en-US");
  }

  function formatSize(sizeCode, lang) {
    const map = (I18N[lang] && I18N[lang].sizeOptions) || I18N.zh.sizeOptions;
    return map[sizeCode] || sizeCode;
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    try {
      window.localStorage.setItem("yms_lang", currentLang);
    } catch (_err) {
      // ignore storage errors
    }

    const dict = I18N[currentLang];
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;

    const langZhBtn = document.getElementById("lang-zh");
    const langEnBtn = document.getElementById("lang-en");
    if (langZhBtn && langEnBtn) {
      langZhBtn.classList.toggle("is-active", currentLang === "zh");
      langZhBtn.setAttribute("aria-pressed", String(currentLang === "zh"));
      langEnBtn.classList.toggle("is-active", currentLang === "en");
      langEnBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".size-select option").forEach((opt) => {
      opt.textContent = formatSize(opt.value, currentLang);
    });

    const closeBagBtn = document.getElementById("close-bag-btn");
    if (closeBagBtn) {
      closeBagBtn.setAttribute("aria-label", dict.closeBagAria);
    }

    const pronounceStatus = document.getElementById("pronounce-status");
    if (pronounceStatus) {
      pronounceStatus.textContent = dict.pronounceStatusDefault;
    }

    if (bagController) {
      bagController.render();
    }
    if (warmthController) {
      warmthController.render();
    }
  }

  function initLanguageToggle() {
    const langZhBtn = document.getElementById("lang-zh");
    const langEnBtn = document.getElementById("lang-en");
    if (!langZhBtn || !langEnBtn) return;

    langZhBtn.addEventListener("click", () => {
      if (currentLang !== "zh") applyLanguage("zh");
    });

    langEnBtn.addEventListener("click", () => {
      if (currentLang !== "en") applyLanguage("en");
    });
  }

  /* ----------------------------------------
   * 1. Garment Bag State & Modal Controls
   * -------------------------------------- */
  function initGarmentBag() {
    const bagItems = [];
    let lastFocusedElement = null;
    let checkoutNoticeVisible = false;

    const openBtn = document.getElementById("open-bag-btn");
    const closeBtn = document.getElementById("close-bag-btn");
    const modal = document.getElementById("bag-modal");
    const bagCountEl = document.getElementById("bag-count");
    const bagItemsEl = document.getElementById("bag-items");
    const bagEmptyEl = document.getElementById("bag-empty");
    const bagTotalEl = document.getElementById("bag-total");
    const clearBtn = document.getElementById("clear-bag-btn");
    const checkoutBtn = document.getElementById("checkout-btn");
    const checkoutNotice = document.getElementById("checkout-notice");
    const checkoutNoticeText = document.getElementById("checkout-notice-text");
    const addButtons = document.querySelectorAll(".add-to-bag-btn");

    if (!modal || !openBtn || !closeBtn) {
      return { render() {} };
    }

    function getTotals() {
      let count = 0;
      let total = 0;
      for (const item of bagItems) {
        count += item.qty;
        total += item.price * item.qty;
      }
      return { count, total };
    }

    function hideCheckoutNotice() {
      checkoutNoticeVisible = false;
      checkoutNotice.hidden = true;
      checkoutNoticeText.textContent = "";
    }

    function renderCheckoutNotice() {
      const { count, total } = getTotals();
      if (!checkoutNoticeVisible || count === 0) {
        hideCheckoutNotice();
        return;
      }

      if (currentLang === "zh") {
        checkoutNoticeText.textContent =
          `本页为 YOUNG MORE SAY™ 静态展示站点（已选 ${count} 件，合计 ${formatCurrency(total)}）。` +
          "不会产生任何实际扣款——出门前请记得再穿一件。";
      } else {
        const noun = count === 1 ? "piece" : "pieces";
        checkoutNoticeText.textContent =
          `This is a static GitHub Pages showcase for YOUNG MORE SAY™ (${count} ${noun}, ${formatCurrency(total)}). ` +
          "No payment was processed—please put another layer on before going outside.";
      }
      checkoutNotice.hidden = false;
    }

    function renderBag() {
      const { count, total } = getTotals();
      bagCountEl.textContent = String(count);
      bagTotalEl.textContent = formatCurrency(total);

      const isEmpty = bagItems.length === 0;
      bagEmptyEl.hidden = !isEmpty;
      checkoutBtn.disabled = isEmpty;
      clearBtn.disabled = isEmpty;

      bagItemsEl.textContent = "";

      for (const item of bagItems) {
        const product = PRODUCTS[item.id];
        const productName = product ? product[currentLang] : item.id;
        const sizeLabel = formatSize(item.size, currentLang);

        const li = document.createElement("li");
        li.className = "bag-item";

        const infoDiv = document.createElement("div");
        const titleP = document.createElement("p");
        titleP.className = "bag-item-title";
        titleP.textContent = productName;

        const metaP = document.createElement("p");
        metaP.className = "bag-item-meta";
        metaP.textContent = `${sizeLabel} · ${formatCurrency(item.price)} ${t("eachLabel")}`;

        infoDiv.appendChild(titleP);
        infoDiv.appendChild(metaP);

        const controlsDiv = document.createElement("div");
        controlsDiv.className = "bag-item-controls";

        const subtotalSpan = document.createElement("span");
        subtotalSpan.className = "bag-item-subtotal";
        subtotalSpan.textContent = formatCurrency(item.price * item.qty);

        const qtyRow = document.createElement("div");
        qtyRow.className = "qty-row";

        const decBtn = document.createElement("button");
        decBtn.type = "button";
        decBtn.className = "qty-btn";
        decBtn.setAttribute("aria-label", `-1 ${productName}`);
        decBtn.textContent = "−";
        decBtn.addEventListener("click", () => updateQuantity(item.key, -1));

        const qtyVal = document.createElement("span");
        qtyVal.className = "qty-value";
        qtyVal.textContent = String(item.qty);

        const incBtn = document.createElement("button");
        incBtn.type = "button";
        incBtn.className = "qty-btn";
        incBtn.setAttribute("aria-label", `+1 ${productName}`);
        incBtn.textContent = "+";
        incBtn.addEventListener("click", () => updateQuantity(item.key, 1));

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-btn";
        removeBtn.setAttribute("aria-label", `${t("removeBtn")} ${productName}`);
        removeBtn.textContent = t("removeBtn");
        removeBtn.addEventListener("click", () => removeItem(item.key));

        qtyRow.appendChild(decBtn);
        qtyRow.appendChild(qtyVal);
        qtyRow.appendChild(incBtn);
        qtyRow.appendChild(removeBtn);

        controlsDiv.appendChild(subtotalSpan);
        controlsDiv.appendChild(qtyRow);

        li.appendChild(infoDiv);
        li.appendChild(controlsDiv);
        bagItemsEl.appendChild(li);
      }

      renderCheckoutNotice();
    }

    function addItem(id, size, price) {
      const key = `${id}__${size}`;
      const existing = bagItems.find((item) => item.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        bagItems.push({ key, id, size, price, qty: 1 });
      }
      hideCheckoutNotice();
      renderBag();
    }

    function updateQuantity(key, delta) {
      const idx = bagItems.findIndex((item) => item.key === key);
      if (idx === -1) return;
      bagItems[idx].qty += delta;
      if (bagItems[idx].qty <= 0) {
        bagItems.splice(idx, 1);
      }
      hideCheckoutNotice();
      renderBag();
    }

    function removeItem(key) {
      const idx = bagItems.findIndex((item) => item.key === key);
      if (idx === -1) return;
      bagItems.splice(idx, 1);
      hideCheckoutNotice();
      renderBag();
    }

    function openModal() {
      lastFocusedElement = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      openBtn.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      openBtn.setAttribute("aria-expanded", "false");
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }

    addButtons.forEach((btn) => {
      let resetTimer = null;

      btn.addEventListener("click", () => {
        const card = btn.closest(".product-card");
        const sizeSelect = card ? card.querySelector(".size-select") : null;
        const size = sizeSelect ? sizeSelect.value : "OS";
        const id = btn.dataset.id;
        const price = Number(btn.dataset.price);

        addItem(id, size, price);

        btn.textContent = t("addedLabel");
        btn.classList.add("is-added");
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          btn.textContent = t("addToBag");
          btn.classList.remove("is-added");
        }, 1100);
      });
    });

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target instanceof HTMLElement && event.target.dataset.closeModal === "true") {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });

    clearBtn.addEventListener("click", () => {
      bagItems.length = 0;
      hideCheckoutNotice();
      renderBag();
    });

    checkoutBtn.addEventListener("click", () => {
      const { count } = getTotals();
      if (count === 0) return;
      checkoutNoticeVisible = true;
      renderCheckoutNotice();
    });

    return { render: renderBag };
  }

  /* ----------------------------------------
   * 2. Web Speech Pronunciation
   * -------------------------------------- */
  function initPronunciation() {
    const pronounceBtn = document.getElementById("pronounce-btn");
    const statusEl = document.getElementById("pronounce-status");
    if (!pronounceBtn || !statusEl) return;

    pronounceBtn.addEventListener("click", () => {
      if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
        statusEl.textContent = t("pronounceUnavailable");
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new window.SpeechSynthesisUtterance("Young More Say");
        utterance.lang = "en-US";
        utterance.rate = 0.86;
        utterance.pitch = 1.0;

        utterance.onstart = () => {
          statusEl.textContent = t("pronounceSpeaking");
        };
        utterance.onend = () => {
          statusEl.textContent = t("pronounceDone");
        };
        utterance.onerror = () => {
          statusEl.textContent = t("pronounceBlocked");
        };

        window.speechSynthesis.speak(utterance);
      } catch (_err) {
        statusEl.textContent = t("pronounceBlocked");
      }
    });
  }

  /* ----------------------------------------
   * 3. Warmth Approval Index
   * -------------------------------------- */
  function initWarmthIndex() {
    const unitCBtn = document.getElementById("unit-c");
    const unitFBtn = document.getElementById("unit-f");
    const tempDisplay = document.getElementById("temp-display");
    const tempHint = document.getElementById("temp-hint");
    const tempSlider = document.getElementById("temp-slider");
    const scaleMin = document.getElementById("scale-min");
    const scaleMid = document.getElementById("scale-mid");
    const scaleMax = document.getElementById("scale-max");
    const layerSelect = document.getElementById("layer-select");

    const verdictBadge = document.getElementById("verdict-badge");
    const verdictScore = document.getElementById("verdict-score");
    const verdictMeterFill = document.getElementById("verdict-meter-fill");
    const verdictTitle = document.getElementById("verdict-title");
    const verdictQuote = document.getElementById("verdict-quote");
    const verdictRec = document.getElementById("verdict-rec");

    if (!tempSlider || !layerSelect || !unitCBtn || !unitFBtn) {
      return { render() {} };
    }

    let unit = "C";
    let tempC = 12;

    function cToF(c) {
      return Math.round((c * 9) / 5 + 32);
    }

    function fToC(f) {
      return Math.round(((f - 32) * 5) / 9);
    }

    function clampTempC(c) {
      return Math.max(-10, Math.min(30, c));
    }

    function computeAuntieVerdict(c, layer, lang) {
      const layerWarmthBonus = [0, 22, 42, 66, 90][layer] ?? 0;

      if (c >= 25) {
        if (layer === 0) {
          return lang === "zh"
            ? {
                score: 84,
                status: "status-ok",
                badge: "警惕室内冷气",
                title: "室外刚好，室内空调需留意",
                quote: "“外面二十多度确实热，但办公室和商场冷气直吹肩膀，包里还是带件薄针织稳妥。”",
                rec: "可在「禁止烘干」帆布托特包里备一件「日常」圆领羊毛衫。"
              }
            : {
                score: 84,
                status: "status-ok",
                badge: "CAUTION: INDOOR A/C",
                title: "Acceptable Outdoors, Risky Indoors",
                quote: "“Outside is warm, yes, but office air-conditioning blows straight at your shoulders. Keep a knit in your tote.”",
                rec: "Pack The “Everyday” Crewneck inside the “No Tumble Dryer” Canvas Tote just in case."
              };
        }

        if (layer === 1) {
          return lang === "zh"
            ? {
                score: 76,
                status: "status-warn",
                badge: "略显厚实？",
                title: "非常有毅力的针织爱好者",
                quote: "“美丽诺版型是很体面，不过今天二十五度以上，你是准备整天待在低温冷气房吗？”",
                rec: "户外时可以把羊毛衫随意搭在肩上，进冷气房再穿妥。"
              }
            : {
                score: 76,
                status: "status-warn",
                badge: "OVER-INSULATED?",
                title: "Brave Knitwear Commitment",
                quote: "“Lovely merino drape, though even I admit it is above 25°C. Are you heading straight into arctic air-conditioning?”",
                rec: "Drape the crewneck over your shoulders outdoors and put it on indoors."
              };
        }

        return lang === "zh"
          ? {
              score: 38,
              status: "status-danger",
              badge: "中暑预警",
              title: "夏天叠穿严重超标",
              quote: "“快把高领和厚外套脱掉！我是叫你平时注意保暖，不是让你在大热天蒸桑拿！”",
              rec: "请改穿单层透气衣物，把重磅羊毛留给真正的降温天。"
            }
          : {
              score: 38,
              status: "status-danger",
              badge: "HEATSTROKE ALERT",
              title: "Too Many Layers for Summer",
              quote: "“Take that turtleneck off immediately! I asked you to dress warmly in autumn, not steam yourself in July!”",
              rec: "Switch to a single breathable layer and save heavy merino for October."
            };
      }

      const neededProtection = Math.max(0, (24 - c) * 2.8);
      const deficit = neededProtection - layerWarmthBonus;

      if (deficit <= -18) {
        return lang === "zh"
          ? {
              score: 98,
              status: "status-ok",
              badge: "长辈满分认证",
              title: "无懈可击的颈肩防御",
              quote: "“你看这领口包裹、袖口收束，全都是实打实的美丽诺羊毛。放心出门吧，今天挑不出毛病。”",
              rec: "无需增减衣物，已达成家族最高保暖共识。"
            }
          : {
              score: 98,
              status: "status-ok",
              badge: "AUNTIE GOLD STANDARD",
              title: "Impeccable Collarbone Defense",
              quote: "“Look at that neckline coverage, warm wrists, proper wool, and no bare ankles. Go ahead, enjoy your walk.”",
              rec: "No changes required. You have achieved generational knitwear peace."
            };
      }

      if (deficit <= 4) {
        const score = Math.round(Math.max(82, Math.min(95, 90 - deficit)));
        return lang === "zh"
          ? {
              score,
              status: "status-ok",
              badge: "审核通过",
              title: "顺利通过出门前检视",
              quote: "“不错，今天总算听劝了。傍晚要是降温起风，记得把外层拉链拉上。”",
              rec: "温度与穿搭匹配度很高；若夜间晚归，可随手加一条围巾。"
            }
          : {
              score,
              status: "status-ok",
              badge: "APPROVED",
              title: "Passes Family-Council Inspection",
              quote: "“Good, you actually listened this morning. Zip your outer layer up if the wind picks up after dinner.”",
              rec: "Well calibrated for the weather. Keep a scarf nearby if staying out late."
            };
      }

      if (deficit <= 24) {
        const score = Math.round(Math.max(52, Math.min(76, 76 - deficit * 0.8)));
        return lang === "zh"
          ? {
              score,
              status: "status-warn",
              badge: "有待观察",
              title: "领口保暖仍需加强",
              quote: `“才 ${c}°C 就穿这点？等太阳落山巷子里一起风，脖子灌风可别喊着凉。”`,
              rec:
                layer < 2
                  ? "建议升级为「复古」高领羊绒衫，把颈部风口先封严实。"
                  : "出门前请再扣上一件「再穿一件」厚针织开衫。"
            }
          : {
              score,
              status: "status-warn",
              badge: "SUSPICIOUS",
              title: "Collarbone Inspection Pending",
              quote: `“${c}°C and stopping there? Wait until the evening breeze picks up—your neck and wrists will regret this.”`,
              rec:
                layer < 2
                  ? "Step up to The “Classic” Turtleneck for full neck insulation."
                  : "Button on The “Put Another Layer On” Cardigan before leaving the hallway."
            };
      }

      const score = Math.round(Math.max(8, Math.min(44, 46 - deficit * 0.55)));
      return lang === "zh"
        ? {
            score,
            status: "status-danger",
            badge: "严重不通过",
            title: "立即启动加衣干预",
            quote: `“${c}°C 你跟我开玩笑呢？！手指头都要冻僵了，立刻回屋把羊毛衫穿上再出门！”`,
            rec:
              c <= 6
                ? "请立即叠穿保暖打底 + 「复古」高领羊绒衫 + 「再穿一件」厚针织开衫。"
                : "赶紧穿上「日常」圆领羊毛衫，别等家里人打电话追问。"
          }
        : {
            score,
            status: "status-danger",
            badge: "DISAPPROVED",
            title: "Immediate Sweater Intervention Required",
            quote: `“Are you joking with me at ${c}°C?! Your hands are going to be ice cubes! Go back inside and put on a wool sweater right now!”`,
            rec:
              c <= 6
                ? "Deploy Thermal base + The “Classic” Turtleneck + The “Put Another Layer On” Cardigan immediately."
                : "Put on The “Everyday” Crewneck before your family starts calling."
          };
    }

    function syncControlsAndRender() {
      const f = cToF(tempC);
      tempDisplay.textContent = unit === "C" ? `${tempC}°C / ${f}°F` : `${f}°F / ${tempC}°C`;
      if (tempHint) {
        tempHint.textContent = unit === "C" ? t("tempHintC") : t("tempHintF");
      }

      if (unit === "C") {
        tempSlider.min = "-10";
        tempSlider.max = "30";
        tempSlider.value = String(tempC);
        scaleMin.textContent = "-10°C";
        scaleMid.textContent = "10°C";
        scaleMax.textContent = "30°C";
      } else {
        tempSlider.min = "14";
        tempSlider.max = "86";
        tempSlider.value = String(f);
        scaleMin.textContent = "14°F";
        scaleMid.textContent = "50°F";
        scaleMax.textContent = "86°F";
      }

      const layer = Number(layerSelect.value);
      const verdict = computeAuntieVerdict(tempC, layer, currentLang);

      verdictBadge.textContent = verdict.badge;
      verdictBadge.className = `verdict-badge ${verdict.status}`;

      verdictScore.textContent = `${verdict.score} / 100`;
      verdictMeterFill.style.width = `${verdict.score}%`;
      verdictMeterFill.className = `verdict-meter-fill ${verdict.status}`;

      verdictTitle.textContent = verdict.title;
      verdictQuote.textContent = verdict.quote;
      verdictRec.textContent = verdict.rec;
    }

    unitCBtn.addEventListener("click", () => {
      if (unit === "C") return;
      unit = "C";
      unitCBtn.classList.add("is-active");
      unitCBtn.setAttribute("aria-pressed", "true");
      unitFBtn.classList.remove("is-active");
      unitFBtn.setAttribute("aria-pressed", "false");
      syncControlsAndRender();
    });

    unitFBtn.addEventListener("click", () => {
      if (unit === "F") return;
      unit = "F";
      unitFBtn.classList.add("is-active");
      unitFBtn.setAttribute("aria-pressed", "true");
      unitCBtn.classList.remove("is-active");
      unitCBtn.setAttribute("aria-pressed", "false");
      syncControlsAndRender();
    });

    tempSlider.addEventListener("input", () => {
      const val = Number(tempSlider.value);
      tempC = unit === "C" ? clampTempC(val) : clampTempC(fToC(val));
      syncControlsAndRender();
    });

    layerSelect.addEventListener("change", syncControlsAndRender);

    return { render: syncControlsAndRender };
  }
})();
