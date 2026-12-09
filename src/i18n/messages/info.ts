// Texts of the About, Visit and Contact pages.
// Same { ar, zh } shape as common.ts. `sm` / `md` pairs are the phone and the md+ wording of
// the same sentence. `accent` is the small decorative word in the other language.

const ar = {
  /** Separator between parts of an address or a short list. */
  sep: "، ",
  newWindow: "(يفتح في نافذة جديدة)",
  storeAlt: (sign: string) => `واجهة المتجر ولافتته ${sign}`,

  about: {
    meta: {
      title: "من نحن",
      description: (name: string) =>
        `حكاية ${name}، معنى حرف «福» في شعارنا، وما يميّز تجربتك في متجرنا للسناك والمنتجات الصينية الأصلية.`,
    },
    logoAlt: (name: string) => `شعار ${name}، حرف فو 福`,
    eyebrow: { text: "من نحن", accent: "关于我们" },
    title: { line1: "بيتٌ صغير", line2: "بنكهات الصين الكبيرة" },
    intro: {
      sm: "متجر متخصص بالسناك والحلويات والمشروبات وزينة المناسبات الصينية، بمنتجات أصلية بتغليفها كما وصلت من الصين.",
      /** Shown right after the store name. */
      mdAfterName:
        " متجر متخصص بالسناك والحلويات والمشروبات وزينة المناسبات الصينية. نجمع لكم منتجات أصلية بتغليفها كما وصلت من الصين، لتجرّبوا ما يأكله الناس هناك فعلاً.",
    },
    fu: {
      tag: "fú",
      tagLang: "zh-Latn",
      title: "لماذا «福» في شعارنا؟",
      text: "«فو» حرف صيني يعني البركة والسعادة وحُسن الحظ. في رأس السنة الصينية يُعلَّق على الأبواب، وأحياناً مقلوباً كما ترونه هنا، لأن كلمة «مقلوب» بالصينية تُلفظ مثل «وصل»، فيصير المعنى: «الحظ وصل».",
      why: "ولهذا اخترناه: نريد أن يخرج كل زائر من عندنا بشيء من هذا الحظ الطيب.",
    },
    values: {
      eyebrow: { text: "ما نلتزم به", accent: "我们的承诺" },
      title: "ما يميّز تجربتك عندنا",
      items: [
        { glyph: "真", title: "أصالة", text: "منتجات صينية أصلية بتغليفها كما وصلت، بلا إعادة تعبئة." },
        { glyph: "选", title: "اختيار بعناية", text: "نختار التشكيلة صنفاً صنفاً، من الحلو إلى الحار." },
        { glyph: "新", title: "تشكيلة تتجدّد", text: "منتجات جديدة تصل باستمرار، فلكل زيارة مفاجأة." },
        { glyph: "笑", title: "خدمة ودودة", text: "نساعدك تختار النكهة المناسبة لذوقك أو لهديتك." },
      ],
    },
    story: {
      eyebrow: { text: "حكايتنا", accent: "我们的故事" },
      title: "من رفّ صغير إلى بيتٍ للنكهات",
      /** Text before and after the store name. */
      beforeName: "بدأت ",
      afterName: (year: number) => ` عام ${year} بفكرة بسيطة: أن تكون السناكات الصينية التي نحبّها في متناول الجميع.`,
      more: {
        sm: " بدأنا برفّ واحد، واليوم تضم رفوفنا عشرات الأصناف.",
        md: " بدأنا برفّ واحد من الموتشي والنودلز، واليوم تضم رفوفنا عشرات الأصناف بين الحلو والحار والمشروبات وزينة الحظ.",
      },
      cta: "زورونا في المتجر",
    },
    galleryLabel: "من رفوف المتجر",
  },

  visit: {
    meta: {
      title: "زورونا",
      description: (name: string, address: string, landmark: string) =>
        `عنوان ${name} وساعات العمل وطريقة الوصول: ${address}، ${landmark}.`,
    },
    title: "زورونا",
    accent: "欢迎光临",
    intro: {
      sm: "تعال وتذوّق بنفسك، ونحن بانتظارك.",
      md: "تعال وتذوّق بنفسك، الرفوف مليئة بالنكهات، ونحن بانتظارك لنساعدك في الاختيار.",
    },
    findUs: {
      title: "هكذا تجدنا",
      colon: ": ", // includes the space before the sentence that follows
      before: { sm: "الفوانيس الحمراء واللافتة ", md: "ابحث عن الفوانيس الحمراء واللافتة العمودية " },
      sign: (sign: string) => sign,
      after: { sm: "", md: " بجانب الباب الزجاجي." },
    },
    address: {
      title: "العنوان",
      landmark: "علامة مميزة: ",
      directions: "احصل على الاتجاهات",
      directionsNote: "(يفتح خرائط Google في نافذة جديدة)",
      copy: "نسخ العنوان",
      copied: "تم نسخ العنوان",
      copyFailed: "تعذّر النسخ",
    },
    hours: {
      title: "ساعات العمل",
      holidays: "العطل الرسمية",
      noteBefore: "قد تتغيّر الساعات في الأعياد، تابعونا على ",
      noteLink: "إنستغرام",
      noteAfter: ".",
      open: "مفتوح الآن",
      closed: "مغلق الآن",
    },
    phone: "الهاتف",
    parking: "المواقف",
    map: {
      label: (address: string, landmark: string) => `خريطة توضيحية: المتجر في ${address}، ${landmark}`,
      park: "حديقة الياسمين",
      open: "افتح في خرائط Google",
    },
    shelf: {
      eyebrow: { text: "داخل المتجر", accent: "店内" },
      title: "ماذا ستجد على رفوفنا",
      all: "كل الفئات",
    },
    cta: {
      title: "عندك سؤال قبل الزيارة؟",
      text: "اسألنا عن توفّر منتج أو احجزه قبل أن تأتي.",
    },
  },

  contact: {
    meta: {
      title: "تواصل معنا",
      description: (name: string) =>
        `راسلوا ${name} على واتساب أو اتصلوا بنا أو تابعونا على إنستغرام، للسؤال عن منتج أو طلب صنف غير متوفر.`,
    },
    title: "تواصل معنا",
    accent: "联系我们",
    intro: {
      sm: "سؤال عن منتج أو طلب صنف، نسعد بسماعك.",
      md: "سؤال عن منتج، طلب صنف غير موجود، أو ملاحظة، نسعد بسماعك.",
    },
    channelsLabel: "طرق التواصل",
    channels: {
      whatsapp: { title: "واتساب", note: "الأسرع للرد على الاستفسارات", cta: "راسلنا على واتساب" },
      phone: { title: "اتصل بنا", note: "خلال ساعات العمل", cta: "اتصل الآن" },
      instagram: { title: "إنستغرام", note: "جديد الرفوف والعروض أولاً بأول", cta: "تابعنا" },
    },
    faq: {
      eyebrow: { text: "أسئلة شائعة", accent: "常见问题" },
      title: "قبل أن تسأل",
      items: [
        { q: "هل المنتجات أصلية؟", a: "نعم، كل منتجاتنا صينية أصلية بتغليفها كما وصلت، دون إعادة تعبئة." },
        { q: "هل يمكن طلب منتج غير موجود؟", a: "راسلنا باسم المنتج أو صورته، وسنحاول توفيره لك قدر الإمكان." },
        { q: "هل الأسعار على الموقع نهائية؟", a: "الأسعار المعروضة للاطلاع وقد تتغيّر حسب التوفّر، السعر النهائي في المتجر." },
        { q: "هل يوجد توصيل؟", a: "نعم، نوصّل داخل المدينة خلال 24 ساعة، والاستلام من المتجر متاح دائماً." },
      ],
    },
    form: {
      title: "أرسل لنا رسالة",
      hint: "الحقول المعلّمة بـ * مطلوبة. عند الإرسال تُفتح محادثة واتساب مع المتجر وفيها رسالتك جاهزة.",
      name: "الاسم",
      namePlaceholder: "اسمك",
      phone: "رقم الهاتف",
      subject: "موضوع الرسالة",
      subjects: ["استفسار عن منتج", "طلب منتج غير متوفر", "طلب كمية / هدايا", "ملاحظة أو اقتراح"],
      message: "رسالتك",
      messagePlaceholder: "اكتب رسالتك هنا…",
      submit: "إرسال الرسالة",
      errors: {
        name: "يرجى كتابة اسمك.",
        phone: "يرجى كتابة رقم هاتفك.",
        phoneInvalid: "رقم الهاتف غير صحيح، اكتب الأرقام فقط مع رمز الدولة إن وُجد.",
        message: "يرجى كتابة رسالتك.",
      },
      success: {
        title: "وصلت رسالتك، شكراً!",
        before: "سنردّ عليك في أقرب وقت. ",
        accent: "谢谢",
        after: "، نتمنّى لك يوماً مليئاً بالبركة.",
        noWindow: "لم تُفتح نافذة واتساب؟",
        openHere: "افتحها من هنا",
        another: "إرسال رسالة أخرى",
      },
      /** The WhatsApp message composed from the form. */
      whatsapp: {
        greeting: (name: string) => `مرحباً ${name}،`,
        name: "الاسم: ",
        phone: "رقم الهاتف: ",
        subject: "الموضوع: ",
        message: "الرسالة:",
      },
    },
  },
};

type Messages = typeof ar;

const zh: Messages = {
  sep: "，",
  newWindow: "（在新窗口打开）",
  storeAlt: (sign: string) => `门店外观和「${sign}」招牌`,

  about: {
    meta: {
      title: "关于我们",
      description: (name: string) => `了解 ${name} 的故事、店标上「福」字的寓意，以及我们这家中国零食小店的用心之处。`,
    },
    logoAlt: (name: string) => `${name} 店标：一个倒贴的「福」字`,
    eyebrow: { text: "关于我们", accent: "من نحن" },
    title: { line1: "小小一间店", line2: "装满地道中国味" },
    intro: {
      sm: "专营中国零食、甜点、饮料和节庆装饰，件件都是原装正品，包装和从国内运来时一模一样。",
      mdAfterName:
        " 是一家专营中国零食、甜点、饮料和节庆装饰的小店。我们只卖原装正品，包装原封不动，让你在这里也能吃到国内大家真正爱吃的那一口。",
    },
    fu: {
      tag: "بركة",
      tagLang: "ar",
      title: "店标为什么是一个「福」？",
      text: "「福」代表福气、幸福和好运。过年时家家户户把它贴在门上，还特意倒着贴，就像你在这里看到的一样，图的就是「福到了」这个好彩头。",
      why: "我们把这个习俗带到了这里，也常讲给店里的阿拉伯顾客听：希望每一位进店的客人，都能带一点福气回家。",
    },
    values: {
      eyebrow: { text: "我们的承诺", accent: "ما نلتزم به" },
      title: "为什么选择我们",
      items: [
        { glyph: "真", title: "正宗原装", text: "中国原装正品，包装原封不动，绝不拆包分装。" },
        { glyph: "选", title: "用心挑选", text: "从甜到辣，每一款都是我们亲自挑选上架。" },
        { glyph: "新", title: "常换常新", text: "新品源源不断到店，每次来都有新发现。" },
        { glyph: "笑", title: "热情服务", text: "帮你挑到合口味的零食，或最合适的伴手礼。" },
      ],
    },
    story: {
      eyebrow: { text: "我们的故事", accent: "حكايتنا" },
      title: "从一排小货架，到满屋好味道",
      beforeName: "",
      afterName: (year: number) => ` 创立于 ${year} 年，初衷很简单：让我们爱吃的中国零食，人人都能买得到。`,
      more: {
        sm: "最初只有一排货架，如今已有几十种商品。",
        md: "最初只有一排麻糬和方便面，如今货架上已有几十种商品，甜的、辣的、饮料和吉祥装饰应有尽有。",
      },
      cta: "欢迎到店逛逛",
    },
    galleryLabel: "店内货架一览",
  },

  visit: {
    meta: {
      title: "到店指南",
      description: (name: string, address: string, landmark: string) =>
        `${name} 的地址、营业时间和到店路线：${address}，${landmark}。`,
    },
    title: "欢迎光临",
    accent: "زورونا",
    intro: {
      sm: "欢迎来店里亲口尝尝，我们等你来。",
      md: "欢迎来店里亲口尝尝，满架都是好味道，店员随时帮你挑选。",
    },
    findUs: {
      title: "怎么找到我们",
      colon: "：",
      before: { sm: "认准红灯笼和招牌", md: "认准门口的红灯笼和竖排招牌" },
      sign: (sign: string) => `「${sign}」`,
      after: { sm: "", md: "，就在玻璃门旁边。" },
    },
    address: {
      title: "地址",
      landmark: "地标：",
      directions: "导航到店",
      directionsNote: "（在新窗口打开 Google 地图）",
      copy: "复制地址",
      copied: "地址已复制",
      copyFailed: "复制失败",
    },
    hours: {
      title: "营业时间",
      holidays: "法定节假日",
      noteBefore: "节假日营业时间可能调整，请关注我们的 ",
      noteLink: "Instagram",
      noteAfter: "。",
      open: "营业中",
      closed: "休息中",
    },
    phone: "电话",
    parking: "停车",
    map: {
      label: (address: string, landmark: string) => `示意地图：门店位于${address}，${landmark}`,
      park: "茉莉花公园",
      open: "在 Google 地图中打开",
    },
    shelf: {
      eyebrow: { text: "店内好物", accent: "داخل المتجر" },
      title: "货架上都有什么",
      all: "全部分类",
    },
    cta: {
      title: "到店前有疑问？",
      text: "可以先问问商品有没有货，也可以提前帮你留好。",
    },
  },

  contact: {
    meta: {
      title: "联系我们",
      description: (name: string) =>
        `通过 WhatsApp、电话或 Instagram 联系 ${name}，咨询商品或预订店里暂时没有的商品。`,
    },
    title: "联系我们",
    accent: "تواصل معنا",
    intro: {
      sm: "咨询商品或想找某样货品，都欢迎联系我们。",
      md: "无论是咨询商品、想要店里暂时没有的货品，还是意见建议，都欢迎告诉我们。",
    },
    channelsLabel: "联系方式",
    channels: {
      whatsapp: { title: "WhatsApp", note: "回复最快，咨询首选", cta: "WhatsApp 联系我们" },
      phone: { title: "电话", note: "营业时间内接听", cta: "立即拨打" },
      instagram: { title: "Instagram", note: "新品上架和优惠活动抢先看", cta: "关注我们" },
    },
    faq: {
      eyebrow: { text: "常见问题", accent: "أسئلة شائعة" },
      title: "你可能想问",
      items: [
        { q: "商品都是正品吗？", a: "是的，所有商品都是中国原装正品，保持原包装，绝不拆包分装。" },
        { q: "店里没有的商品可以预订吗？", a: "把商品名称或照片发给我们，我们会尽量帮你找货。" },
        { q: "网站上的价格是最终价格吗？", a: "网站价格仅供参考，可能随库存变化，以店内实际售价为准。" },
        { q: "可以送货上门吗？", a: "可以，市内24小时内送达，也随时欢迎到店自取。" },
      ],
    },
    form: {
      title: "给我们留言",
      hint: "带 * 的为必填项。点击发送后会打开与本店的 WhatsApp 对话，留言内容已自动填好。",
      name: "姓名",
      namePlaceholder: "你的名字",
      phone: "手机号码",
      subject: "留言主题",
      subjects: ["商品咨询", "预订缺货商品", "批量 / 礼品订购", "意见与建议"],
      message: "留言内容",
      messagePlaceholder: "请在这里输入留言…",
      submit: "发送留言",
      errors: {
        name: "请填写你的姓名。",
        phone: "请填写你的手机号码。",
        phoneInvalid: "手机号码格式不正确，请只填写数字，如有国家区号请一并填写。",
        message: "请填写留言内容。",
      },
      success: {
        title: "感谢你的留言！",
        before: "我们会尽快回复你。",
        accent: "شكراً",
        after: "，祝你福气满满！",
        noWindow: "WhatsApp 没有自动打开？",
        openHere: "点这里打开",
        another: "再发一条留言",
      },
      whatsapp: {
        greeting: (name: string) => `你好，${name}！`,
        name: "姓名：",
        phone: "手机号码：",
        subject: "主题：",
        message: "留言：",
      },
    },
  },
};

export const info = { ar, zh };
export type InfoMessages = Messages;
