// Generated from locales/en/common.json and locales/ar/common.json. Do not edit by hand.
export const en = {
  "meta": {
    "title": "Promptstore | 1,200 prompts that actually work",
    "description": "A searchable library of tested prompts for writing, coding, research and design, each with the model it was tested on and what it does badly."
  },
  "brand": "Promptstore",
  "nav": {
    "skip": "Skip to content",
    "library": "Library",
    "collections": "Collections",
    "pricing": "Pricing",
    "search": "Search prompts",
    "language": "Language"
  },
  "hero": {
    "kicker": "1,214 prompts · 9 models tested",
    "title1": "Prompts that",
    "title2": "survive contact",
    "title3": "with a model.",
    "lead": "Every prompt here was run against the model it claims to work on, with the output saved. If it needs a specific version, a temperature or a follow-up turn, the card says so before you copy it.",
    "cta": "Open the library",
    "secondary": "How prompts are tested",
    "note": "Free to browse. No account for the first 40."
  },
  "search": {
    "placeholder": "Search: rewrite an email, unit tests, interview questions…",
    "filters": [
      "All",
      "Writing",
      "Code",
      "Research",
      "Design"
    ],
    "label": "Results",
    "count": "3 of 1,214",
    "copy": "Copy",
    "copied": "Copied",
    "cards": [
      {
        "cat": "Writing",
        "title": "Turn bullet points into a paragraph",
        "meta": "Tested on GPT-5 · Claude · 2 turns",
        "text": "Rewrite the notes below as one paragraph of at most 90 words. Keep every fact. Do not add adjectives the notes do not support. Notes: …"
      },
      {
        "cat": "Code",
        "title": "Write the tests before the function",
        "meta": "Tested on Claude · temperature 0.2",
        "text": "Given the function signature below, write failing unit tests first, one per behaviour, using the existing test style in this file. Do not write the implementation. Signature: …"
      },
      {
        "cat": "Research",
        "title": "Find what a source does not say",
        "meta": "Tested on GPT-5 · Gemini",
        "text": "Read the document below and list the three questions it raises but does not answer, with the section where each gap appears. Quote at most six words per gap. Document: …"
      }
    ],
    "empty": "No prompt matches. Try a shorter phrase."
  },
  "stats": [
    {
      "v": "1,214",
      "k": "prompts, each with a saved run"
    },
    {
      "v": "9",
      "k": "models, versions noted"
    },
    {
      "v": "312",
      "k": "flagged as unreliable somewhere"
    },
    {
      "v": "0",
      "k": "affiliate links in results"
    }
  ],
  "cats": {
    "label": "Browse by job",
    "items": [
      {
        "name": "Writing and editing",
        "n": "318 prompts",
        "desc": "Rewrites, cuts, tone changes, translation with the meaning kept."
      },
      {
        "name": "Code and review",
        "n": "274 prompts",
        "desc": "Tests first, refactors, migrations, reading an unfamiliar repository."
      },
      {
        "name": "Research and reading",
        "n": "206 prompts",
        "desc": "Summarise without losing the caveat, compare sources, find the gap."
      },
      {
        "name": "Design and copy",
        "n": "163 prompts",
        "desc": "Naming, microcopy, empty states, alt text that is actually useful."
      },
      {
        "name": "Data and sheets",
        "n": "141 prompts",
        "desc": "Formulas explained, cleaning rules, a chart that says one thing."
      },
      {
        "name": "Teaching and study",
        "n": "112 prompts",
        "desc": "Explain at three levels, make the exam question, mark my answer."
      }
    ],
    "title": "Six jobs, one library."
  },
  "why": {
    "label": "Why this library",
    "title": "Most prompt lists are screenshots of someone's chat.",
    "body": "This one keeps the run: the model, the version, the temperature, the output, and a note on where it fell apart. A prompt that works on one model and quietly fails on another is labelled, not deleted.",
    "points": [
      {
        "name": "Tested, with the output saved",
        "desc": "Every card links to the run that produced it, so you can see the shape of the answer before you use it."
      },
      {
        "name": "Failure notes",
        "desc": "One in four prompts carries a line about where it breaks: too long an input, a date it gets wrong, a language it drifts in."
      },
      {
        "name": "Model differences marked",
        "desc": "Where two models need different wording, both versions are on the card instead of one averaged compromise."
      },
      {
        "name": "No prompt theatre",
        "desc": "No 'you are a world-class expert' preambles. The instructions are the ones that changed the output."
      }
    ]
  },
  "collections": {
    "label": "Collections",
    "title": "Sets people keep open.",
    "items": [
      {
        "name": "The Monday inbox",
        "n": "14 prompts",
        "desc": "Triage, reply, decline, and the follow-up you keep postponing."
      },
      {
        "name": "Reading a contract",
        "n": "9 prompts",
        "desc": "Obligations, dates, what is missing, and the questions to send back."
      },
      {
        "name": "Ship a side project",
        "n": "22 prompts",
        "desc": "Naming, landing copy, tests, and the changelog nobody writes."
      },
      {
        "name": "Teaching with AI",
        "n": "17 prompts",
        "desc": "Lesson plans, three reading levels, and marking without flattening a class."
      }
    ]
  },
  "pricing": {
    "label": "Pricing",
    "title": "Free to read. Pay for the working set.",
    "plans": [
      {
        "name": "Browse",
        "price": "0",
        "unit": "forever",
        "desc": "The first forty prompts in each category.",
        "features": [
          "Search and filters",
          "Saved runs visible",
          "Copy to clipboard"
        ],
        "cta": "Start browsing",
        "featured": false
      },
      {
        "name": "Library",
        "price": "260",
        "unit": "EGP / month",
        "desc": "The whole thing, updated weekly.",
        "features": [
          "All 1,214 prompts",
          "New prompts each week",
          "Your own private notes",
          "Collections export"
        ],
        "cta": "Open the library",
        "featured": true
      },
      {
        "name": "Team",
        "price": "900",
        "unit": "EGP / month",
        "desc": "For a team with one shared standard.",
        "features": [
          "Five seats",
          "Shared private prompts",
          "Review before publish",
          "Arabic and English"
        ],
        "cta": "Talk to us",
        "featured": false
      }
    ],
    "featured": "Most chosen"
  },
  "quote": {
    "quote": "The failure notes are the useful part. I stopped copying prompts that looked clever and started using four that hold up on the model I actually have.",
    "name": "Tarek M.",
    "role": "Backend developer, Alexandria"
  },
  "cta": {
    "title": "Copy one prompt and see if it holds.",
    "body": "Start with the three in the search box above. If they work on your model, the rest of the library probably will too.",
    "button": "Open the library",
    "secondary": "Read the testing notes"
  },
  "footer": {
    "tag": "A tested prompt library, with the failures left in.",
    "product": "Product",
    "legal": "Legal",
    "about": "About",
    "method": "How we test",
    "privacy": "Privacy",
    "terms": "Terms",
    "rights": "© 2026 Promptstore. All rights reserved.",
    "note": "A demonstration site. Promptstore is not a real product; the prompts, models, prices and review are invented."
  },
  "cookie": {
    "text": "One preference is stored on your device: the language you chose.",
    "accept": "Got it",
    "more": "Privacy"
  },
  "legal": {
    "close": "Close",
    "privacy": {
      "title": "Privacy",
      "body": [
        "This is a demonstration website. Nothing is searched for real and no prompt is stored.",
        "Your browser stores two values: the chosen language and whether you dismissed the notice at the bottom of the page.",
        "No analytics or advertising scripts are loaded. The only external request is to Google Fonts.",
        "A real version would keep your private notes private to your account."
      ]
    },
    "terms": {
      "title": "Terms",
      "body": [
        "The product, the prompts, the model names, the prices and the review are invented for demonstration.",
        "Nothing here is an offer of service or a chargeable price.",
        "The layout and code may be reused for demonstration."
      ]
    }
  }
}

export const ar: typeof en = {
  "meta": {
    "title": "برومبت ستور | ١٢٠٠ برومبت تعمل فعلاً",
    "description": "مكتبة قابلة للبحث من برومبتات مجرّبة للكتابة والبرمجة والبحث والتصميم، ولكل واحد النموذج الذي جُرّب عليه وأين يفشل."
  },
  "brand": "برومبت ستور",
  "nav": {
    "skip": "تجاوز إلى المحتوى",
    "library": "المكتبة",
    "collections": "المجموعات",
    "pricing": "الأسعار",
    "search": "ابحث في البرومبتات",
    "language": "اللغة"
  },
  "hero": {
    "kicker": "١٢١٤ برومبتاً · ٩ نماذج مجرّبة",
    "title1": "برومبتات",
    "title2": "تصمد أمام",
    "title3": "نموذج حقيقي.",
    "lead": "كل برومبت هنا جُرّب على النموذج الذي يقول إنه يعمل عليه، والمخرجات محفوظة. وإن كان يحتاج إصداراً معيناً أو حرارة معينة أو دوراً إضافياً، فالبطاقة تقول ذلك قبل أن تنسخه.",
    "cta": "افتح المكتبة",
    "secondary": "كيف نجرّب البرومبتات",
    "note": "التصفح مجاني. بلا حساب لأول ٤٠ برومبتاً."
  },
  "search": {
    "placeholder": "ابحث: إعادة صياغة بريد، اختبارات، أسئلة مقابلة…",
    "filters": [
      "الكل",
      "كتابة",
      "برمجة",
      "بحث",
      "تصميم"
    ],
    "label": "النتائج",
    "count": "٣ من ١٢١٤",
    "copy": "انسخ",
    "copied": "تم النسخ",
    "cards": [
      {
        "cat": "كتابة",
        "title": "حوّل النقاط إلى فقرة",
        "meta": "جُرّب على GPT-5 · Claude · دورين",
        "text": "أعد كتابة الملاحظات أدناه في فقرة واحدة لا تزيد على ٩٠ كلمة. احتفظ بكل حقيقة. لا تُضف صفات لا تدعمها الملاحظات. الملاحظات: …"
      },
      {
        "cat": "برمجة",
        "title": "اكتب الاختبارات قبل الدالة",
        "meta": "جُرّب على Claude · حرارة ٠٫٢",
        "text": "بناءً على توقيع الدالة أدناه، اكتب اختبارات وحدة فاشلة أولاً، واحداً لكل سلوك، بأسلوب الاختبار الموجود في هذا الملف. لا تكتب التنفيذ. التوقيع: …"
      },
      {
        "cat": "بحث",
        "title": "اعرف ما لا يقوله المصدر",
        "meta": "جُرّب على GPT-5 · Gemini",
        "text": "اقرأ المستند أدناه واذكر ثلاثة أسئلة يطرحها ولا يجيب عنها، مع القسم الذي يظهر فيه كل فراغ. اقتبس ست كلمات كحد أقصى لكل فراغ. المستند: …"
      }
    ],
    "empty": "لا يوجد برومبت مطابق. جرّب عبارة أقصر."
  },
  "stats": [
    {
      "v": "١٢١٤",
      "k": "برومبتاً بمخرجات محفوظة"
    },
    {
      "v": "٩",
      "k": "نماذج بإصداراتها"
    },
    {
      "v": "٣١٢",
      "k": "معلَّم بأنه غير موثوق في حال ما"
    },
    {
      "v": "صفر",
      "k": "روابط تسويقية في النتائج"
    }
  ],
  "cats": {
    "label": "تصفح حسب المهمة",
    "items": [
      {
        "name": "الكتابة والتحرير",
        "n": "٣١٨ برومبتاً",
        "desc": "إعادة صياغة، اختصار، تغيير نبرة، ترجمة تحفظ المعنى."
      },
      {
        "name": "البرمجة والمراجعة",
        "n": "٢٧٤ برومبتاً",
        "desc": "اختبارات أولاً، إعادة هيكلة، ترحيل، وقراءة مستودع لا تعرفه."
      },
      {
        "name": "البحث والقراءة",
        "n": "٢٠٦ برومبتاً",
        "desc": "تلخيص لا يُسقط التحفظ، مقارنة مصادر، والعثور على الفراغ."
      },
      {
        "name": "التصميم والنصوص",
        "n": "١٦٣ برومبتاً",
        "desc": "تسمية، نصوص دقيقة، حالات فارغة، ونص بديل مفيد فعلاً."
      },
      {
        "name": "البيانات والجداول",
        "n": "١٤١ برومبتاً",
        "desc": "معادلات مشروحة، قواعد تنظيف، ورسم يقول شيئاً واحداً."
      },
      {
        "name": "التعليم والدراسة",
        "n": "١١٢ برومبتاً",
        "desc": "اشرح بثلاثة مستويات، اكتب سؤال الامتحان، صحّح إجابتي."
      }
    ],
    "title": "ست مهام، مكتبة واحدة."
  },
  "why": {
    "label": "لماذا هذه المكتبة",
    "title": "معظم قوائم البرومبتات لقطات شاشة من محادثة شخص ما.",
    "body": "هذه تحفظ التجربة: النموذج والإصدار والحرارة والمخرجات، وملاحظة عن أين انكسر. والبرومبت الذي يعمل على نموذج ويفشل بهدوء على آخر يُعلَّم ولا يُحذف.",
    "points": [
      {
        "name": "مجرّب بمخرجاته",
        "desc": "كل بطاقة تحيل إلى التجربة التي أنتجتها، لترى شكل الإجابة قبل أن تستخدمه."
      },
      {
        "name": "ملاحظات الفشل",
        "desc": "واحد من كل أربعة برومبتات يحمل سطراً عن موضع انكساره: مدخل طويل، تاريخ يخطئ فيه، أو لغة ينزلق فيها."
      },
      {
        "name": "فروق النماذج معلَّمة",
        "desc": "حين تحتاج نماذج مختلفة صياغة مختلفة، تظهر النسختان على البطاقة لا حل وسط."
      },
      {
        "name": "بلا مسرح برومبتات",
        "desc": "بلا مقدمات من نوع «أنت خبير عالمي». التعليمات هي التي غيّرت المخرجات فعلاً."
      }
    ]
  },
  "collections": {
    "label": "المجموعات",
    "title": "مجموعات تُترك مفتوحة.",
    "items": [
      {
        "name": "بريد الاثنين",
        "n": "١٤ برومبتاً",
        "desc": "فرز، رد، اعتذار، والمتابعة التي تؤجلها دائماً."
      },
      {
        "name": "قراءة عقد",
        "n": "٩ برومبتات",
        "desc": "الالتزامات، التواريخ، ما هو ناقص، والأسئلة التي ترسلها."
      },
      {
        "name": "أطلق مشروعاً جانبياً",
        "n": "٢٢ برومبتاً",
        "desc": "تسمية، نصوص صفحة، اختبارات، وسجل التغييرات الذي لا يكتبه أحد."
      },
      {
        "name": "التعليم بالذكاء الاصطناعي",
        "n": "١٧ برومبتاً",
        "desc": "خطط دروس، ثلاثة مستويات قراءة، وتصحيح لا يسطّح الفصل."
      }
    ]
  },
  "pricing": {
    "label": "الأسعار",
    "title": "القراءة مجانية. وادفع للمجموعة العاملة.",
    "plans": [
      {
        "name": "تصفح",
        "price": "٠",
        "unit": "دائماً",
        "desc": "أول أربعين برومبتاً في كل قسم.",
        "features": [
          "بحث وفلاتر",
          "التجارب ظاهرة",
          "نسخ إلى الحافظة"
        ],
        "cta": "ابدأ التصفح",
        "featured": false
      },
      {
        "name": "المكتبة",
        "price": "٢٦٠",
        "unit": "جنيه / شهر",
        "desc": "كل شيء، ويتحدث أسبوعياً.",
        "features": [
          "كل الـ١٢١٤ برومبتاً",
          "جديد كل أسبوع",
          "ملاحظاتك الخاصة",
          "تصدير المجموعات"
        ],
        "cta": "افتح المكتبة",
        "featured": true
      },
      {
        "name": "فريق",
        "price": "٩٠٠",
        "unit": "جنيه / شهر",
        "desc": "لفريق له معيار واحد مشترك.",
        "features": [
          "خمسة مقاعد",
          "برومبتات خاصة مشتركة",
          "مراجعة قبل النشر",
          "العربية والإنجليزية"
        ],
        "cta": "تحدث معنا",
        "featured": false
      }
    ],
    "featured": "الأكثر اختياراً"
  },
  "quote": {
    "quote": "ملاحظات الفشل هي الجزء المفيد. توقفت عن نسخ برومبتات تبدو ذكية وبدأت أستخدم أربعة تصمد على النموذج الذي أملكه فعلاً.",
    "name": "طارق م.",
    "role": "مطور باك إند، الإسكندرية"
  },
  "cta": {
    "title": "انسخ برومبتاً واحداً وشاهد إن كان يصمد.",
    "body": "ابدأ بالثلاثة في مربع البحث أعلاه. إن عملت على نموذجك، فبقية المكتبة ستعمل على الأرجح.",
    "button": "افتح المكتبة",
    "secondary": "اقرأ ملاحظات التجربة"
  },
  "footer": {
    "tag": "مكتبة برومبتات مجرّبة، بإخفاقاتها.",
    "product": "المنتج",
    "legal": "قانوني",
    "about": "من نحن",
    "method": "كيف نجرّب",
    "privacy": "الخصوصية",
    "terms": "الشروط",
    "rights": "© ٢٠٢٦ برومبت ستور. جميع الحقوق محفوظة.",
    "note": "موقع تجريبي. برومبت ستور ليس منتجاً حقيقياً؛ البرومبتات والنماذج والأسعار والمراجعة مختلقة."
  },
  "cookie": {
    "text": "يُحفظ تفضيل واحد على جهازك: اللغة التي اخترتها.",
    "accept": "تمام",
    "more": "الخصوصية"
  },
  "legal": {
    "close": "إغلاق",
    "privacy": {
      "title": "الخصوصية",
      "body": [
        "هذا موقع تجريبي. لا بحث حقيقي ولا تخزين لبرومبتات.",
        "يحفظ متصفحك قيمتين: اللغة المختارة، وما إذا كنت أغلقت التنبيه أسفل الصفحة.",
        "لا تُحمَّل أدوات تحليل أو إعلانات. الطلب الخارجي الوحيد هو خطوط جوجل.",
        "في نسخة حقيقية تبقى ملاحظاتك الخاصة خاصة بحسابك."
      ]
    },
    "terms": {
      "title": "الشروط",
      "body": [
        "المنتج والبرومبتات وأسماء النماذج والأسعار والمراجعة مختلقة لأغراض العرض.",
        "لا شيء هنا عرض خدمة أو سعر يمكن محاسبتك به.",
        "يمكن إعادة استخدام التخطيط والشيفرة لأغراض العرض."
      ]
    }
  }
}
