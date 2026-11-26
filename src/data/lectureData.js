export const ACADEMY_PAGES = [
  {
    pageNumber: 1,
    subtitle: "الشرائح 1 – 4 · التصنيف الحديث ومسار المرض",
    titleAr: "مقدمة أمراض ما حول الزرعة وتصنيف ورشة عمل 2017",
    titleEn: "Peri-implant Diseases Overview & Caton et al. 2017 Classification",
    topics: [
      {
        id: "p1-t1",
        indexLabel: "الموضوع 1 · الشرائح 1 – 3",
        titleEn: "Peri-implant Diseases Spectrum & Progression Timeline",
        titleAr: "طيف أمراض ما حول الزرعات السنية ومسار تطور المرض",
        simId: "p1-spectrum-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تحول الأنسجة من الصحة إلى الالتهاب وفقدان العظم",
        segments: [
          {
            enHtml: `<h4>Slide 1: Title</h4>
              <p><mark class="hl-def" data-pair="1">Peri-implant diseases classification, cases definition and treatment</mark></p>
              <h4>Slide 2: Comparative Clinical States (Visual Diagram)</h4>
              <ul>
                <li><mark class="hl-class" data-pair="2">Stage 1 (Left): Healthy peri-implant tissues with tight pink gingiva and intact alveolar bone crest around the implant threads.</mark></li>
                <li><mark class="hl-warn" data-pair="3">Stage 2 (Middle): Peri-implant mucositis showing plaque accumulation on the crown margin and bright red inflamed gingiva while bone crest remains intact.</mark></li>
                <li><mark class="hl-exam" data-pair="4">Stage 3 (Right): Peri-implantitis showing plaque accumulation, mucosal inflammation, deep pocket formation, and vertical saucer-shaped bone loss exposing upper implant threads.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">أستاذ العيادة يفتح أول شرائح المحاضرة ويشرح لك الصورة الكاملة:</span>
              <p>شوف دكتور موضوعنا اليوم كلش عملي ومهم بالعيادة وبامتحانات البورد وهو <mark class="hl-def" data-pair="1">تصنيف أمراض ما حول الزرعات السنية وتعريف كل حالة سريرية وطرق علاجها</mark>.</p>
              <p>بالشريحة الثانية عدنا رسمة مقارنة لثلاث زرعات يم بعض حتى تلقط الفرق من أول نظرة: <mark class="hl-class" data-pair="2">أول زرعة على اليسار حالتها سليمة واللثة وردية شادة حول التاج والعظم واصل لفوك بدون أي ذوبان</mark>.</p>
              <p>بينما <mark class="hl-warn" data-pair="3">الزرعة اللي بالنص بيها التهاب غشاء مخاطي (Peri-implant mucositis) يعني تشوف بلاك وتكلس على حافة التاج واللثة صايرة حمرة وملتهبة لكن العظم جوة بعده سليم ما نازل</mark>.</p>
              <p>أما <mark class="hl-exam" data-pair="4">الزرعة الثالثة على اليمين فهاي دخلت بمرحلة التهاب ما حول الزرعة (Peri-implantitis) يعني البلاك والالتهاب نزلوا جوة وصار جيب عميق والعظم ذاب بشكل مائل وكشف الحلقات العلوية للزرعة</mark>.</p>`
          },
          {
            enHtml: `<h4>Slide 3: Disease Timeline Diagram</h4>
              <ul>
                <li><mark class="hl-func" data-pair="5">PRIOR to DISEASE ONSET: Healthy peri-implant tissues.</mark></li>
                <li><mark class="hl-cause" data-pair="6">Transition at DISEASE ONSET: Peri-implant disease onset (e.g., peri-implant mucositis).</mark></li>
                <li><mark class="hl-warn" data-pair="7">AFTER DISEASE ONSET: Peri-implant disease progression (e.g., peri-implantitis).</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">وهسه شوف خط الزمن مال المرض بالشريحة الثالثة:</span>
              <p>اكو شريط أخضر يتحول إلى أحمر يوضحلك شلون يصير التدرج المرضي: <mark class="hl-func" data-pair="5">قبل بداية المرض (Prior to disease onset) عدنا أنسجة سليمة حول الزرعة بدون أي التهاب</mark>.</p>
              <p>من يتجمع البلاك ويبدأ الخلل <mark class="hl-cause" data-pair="6">هنا تبدي نقطة انطلاق المرض (Peri-implant disease onset) واللي تتمثل بالتهاب المخاطية حول الزرعة</mark>.</p>
              <p>وإذا المريض أهمل العلاج وبقى الالتهاب <mark class="hl-warn" data-pair="7">بعدها يتطور المرض (Peri-implant disease progression) ويتحول إلى التهاب ما حول الزرعة مع تآكل العظم</mark>.</p>`
          }
        ],
        helperNote: "ملاحظة سريرية سريعة: الفرق الذهبي بين المرحلتين في الشريحة 2 و 3 هو إن الـ Mucositis يضرب اللثة فقط بدون ذوبان عظمي بينما الـ Peri-implantitis يمتد للعظم الساند ويكشف الـ threads.",
        review: {
          simpleWay: "تخيل طريق بـ 3 محطات: <mark class=\"hl-func\">Healthy</mark> لثة وردية وعظم كامل بعدين <mark class=\"hl-cause\">Disease onset (Mucositis)</mark> لثة حمرة وبلاك بس العظم سليم وإذا انترك يتحول إلى <mark class=\"hl-warn\">Disease progression (Peri-implantitis)</mark> وياكل العظم",
          focusPoints: [
            "<mark class=\"hl-func\">Prior to disease onset</mark>: تمثل حالة الـ Healthy peri-implant tissues",
            "<mark class=\"hl-cause\">Disease onset</mark>: تبدأ بـ Peri-implant mucositis (التهاب سطحي بدون فقدان عظم)",
            "<mark class=\"hl-warn\">Disease progression</mark>: تتطور إلى Peri-implantitis مع ذوبان عظمي وكشف حلقات الزرعة"
          ],
          terms: [
            { en: "Prior to disease onset", iq: "المرحلة اللي تسبق حدوث المرض وتمثلها الأنسجة السليمة حول الزرعة" },
            { en: "Disease onset", iq: "بداية المرض السطحي المتمثلة بالتهاب الغشاء المخاطي حول الزرعة" },
            { en: "Disease progression", iq: "تفاقم المرض بعد بدئه وتحوله إلى التهاب ما حول الزرعة وفقدان العظم" }
          ],
          compare: {
            title: "مقارنة بداية المرض وتطوره",
            aLabel: "Disease Onset (Mucositis)",
            aText: "التهاب لثوي فقط مع <mark class=\"hl-func\">بقاء العظم سليماً</mark> وقابل للرجوع بالعلاج",
            bLabel: "Disease Progression (Peri-implantitis)",
            bText: "التهاب ممتد للعمق مع <mark class=\"hl-warn\">فقدان عظمي واضح</mark> وكشف الحلقات"
          }
        }
      },
      {
        id: "p1-t2",
        indexLabel: "الموضوع 2 · الشريحة 4",
        titleEn: "2017 Caton et al. Workshop Classification",
        titleAr: "التصنيف العالمي الجديد لأمراض ما حول الزرعات (Caton et al 2017)",
        simId: "p1-caton-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الفئات الثلاث في تصنيف كاتون 2017",
        segments: [
          {
            enHtml: `<h4>Slide 4: Classification</h4>
              <ul>
                <li><mark class="hl-def" data-pair="1">A new classification for peri-implant diseases was developed by the workshop J. G. Caton et al 2017.</mark></li>
                <li><strong>The peri-implant condition was classified into</strong>
                  <ol>
                    <li><mark class="hl-class" data-pair="2">peri-implant health</mark></li>
                    <li><mark class="hl-class" data-pair="3">peri-implant mucositis</mark></li>
                    <li><mark class="hl-class" data-pair="4">peri-implantitis.</mark></li>
                  </ol>
                </li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">نجي هسه للتصنيف الرسمي اللي لازم تحفظ اسمه وسنته:</span>
              <p>شوف دكتور بالامتحان كلش يركزون على المصدر والتاريخ: <mark class="hl-def" data-pair="1">تم وضع تصنيف جديد لأمراض ما حول الزرعات بواسطة ورشة عمل العالم J. G. Caton وزملائه بسنة 2017</mark>.</p>
              <p>هذا التصنيف قسّم حالة الأنسجة حول الزرعة إلى ثلاث حالات رئيسية:</p>
              <p>أولاً <mark class="hl-class" data-pair="2">صحة ما حول الزرعة (Peri-implant health)</mark> وثانياً <mark class="hl-class" data-pair="3">التهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis)</mark> وثالثاً <mark class="hl-class" data-pair="4">التهاب الأنسجة الداعمة ما حول الزرعة (Peri-implantitis)</mark>.</p>`
          }
        ],
        helperNote: "تنبيه امتحاني: في التصنيف القديم قبل 2017 لم تكن هناك معايير حالة موحدة ودقيقة للزرعات بينما تصنيف Caton et al 2017 هو المعتمد عالمياً لثلاث حالات فقط.",
        review: {
          simpleWay: "التصنيف المعتمد انوضع بورشة <mark class=\"hl-num\">2017</mark> بقيادة <mark class=\"hl-exam\">J. G. Caton et al</mark> ويقسم حالة الزرعة إلى <mark class=\"hl-class\">3 حالات بس</mark>: Health و Mucositis و Peri-implantitis",
          focusPoints: [
            "المؤلف والسنة: <mark class=\"hl-exam\">J. G. Caton et al 2017</mark>",
            "الفئة الأولى: <mark class=\"hl-class\">Peri-implant health</mark>",
            "الفئة الثانية: <mark class=\"hl-class\">Peri-implant mucositis</mark>",
            "الفئة الثالثة: <mark class=\"hl-class\">Peri-implantitis</mark>"
          ],
          terms: [
            { en: "J. G. Caton et al 2017", iq: "ورشة العمل العالمية بسنة 2017 التي وضعت التصنيف الحديث لأمراض اللثة وما حول الزرعات" },
            { en: "Peri-implant condition", iq: "الحالة السريرية والنسيجية للأنسجة المحيطة بالزرعة السنية وتنقسم إلى 3 فئات" }
          ],
          compare: {
            title: "مقارنة سريعة بين الحالات المرضية في تصنيف 2017",
            aLabel: "Peri-implant Health",
            aText: "<mark class=\"hl-func\">أنسجة سليمة</mark> خالية من علامات الالتهاب بدون فقدان عظمي",
            bLabel: "Mucositis vs Peri-implantitis",
            bText: "الالتهاب السطحي يقابله التهاب عميق <mark class=\"hl-warn\">يشمل العظم الساند</mark>"
          }
        }
      }
    ]
  },
  {
    pageNumber: 2,
    subtitle: "الشرائح 5 – 7 · صحة ما حول الزرعة (الصفات السريرية)",
    titleAr: "الصفات السريرية لصحة ما حول الزرعة والفروقات مع السن الطبيعي",
    titleEn: "Peri-implant Health: Clinical Characteristics, Papilla & Examination",
    topics: [
      {
        id: "p2-t1",
        indexLabel: "الموضوع 3 · الشرائح 5 – 6",
        titleEn: "Clinical Definition & Differences from Periodontal Tissues",
        titleAr: "التعريف السريري لصحة الزرعة وفروقاتها السريرية عن السن الطبيعي",
        simId: "p2-clinical-diff-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة سريرية بين الزرعة والسن الطبيعي",
        segments: [
          {
            enHtml: `<h4>Slide 5: Peri-implant health — Clinical Characteristics</h4>
              <ul>
                <li><mark class="hl-def" data-pair="1">Peri-implant health: defined both clinically and histologically.</mark></li>
                <li><strong>The following characteristics should be considered:</strong></li>
                <li><strong>1-</strong> <mark class="hl-func" data-pair="2">The clinical characteristics of a healthy peri-implant site: include absence of erythema, BOP, swelling, suppuration.</mark></li>
              </ul>
              <h4>Slide 6: Main Clinical Differences</h4>
              <ul>
                <li><strong>2- The main clinical differences between healthy peri-implant and periodontal tissues:</strong></li>
                <li><strong>In health</strong>
                  <ul>
                    <li><mark class="hl-diff" data-pair="3">there are no visual differences between peri-implant and periodontal tissues.</mark></li>
                    <li><mark class="hl-diff" data-pair="4">the PD are usually greater</mark></li>
                    <li><mark class="hl-diff" data-pair="5">interproximal papillae are shorter at implant</mark></li>
                  </ul>
                </li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">ركزلي هنا زين لأن الدكاترة يموتون على هاي الفروقات بالامتحان:</span>
              <p>أول شيء لازم تعرفه إن <mark class="hl-def" data-pair="1">صحة ما حول الزرعة (Peri-implant health) تتعرّف بطريقتين: سريرياً بالعيادة (clinically) ونسيجياً تحت المجهر (histologically)</mark>.</p>
              <p>بالنسبة للصفات السريرية للمكان السليم <mark class="hl-func" data-pair="2">لازم يكون اكو غياب تام لأربع شغلات: ماكو احمرار (absence of erythema) وماكو نزف عند السبر (BOP) وماكو تورم (swelling) وماكو قيح أو صديد (suppuration)</mark>.</p>
              <p>زين شنو الفرق السريري بين اللثة السليمة حول الزرعة واللثة السليمة حول السن الطبيعي؟</p>
              <p>• بالنظر العادي <mark class="hl-diff" data-pair="3">ماكو أي فرق بصري بين أنسجة الزرعة وأنسجة السن بحالة الصحة</mark>.</p>
              <p>• لكن من تجي تقيس بالمسبار <mark class="hl-diff" data-pair="4">عمق السبر (PD) بالزرعة السليمة يكون عادة أكبر من السن الطبيعي</mark>.</p>
              <p>• وكذلك <mark class="hl-diff" data-pair="5">الحليمة اللثوية بين الأسنان (interproximal papillae) تكون أقصر يم الزرعة</mark>.</p>`
          }
        ],
        helperNote: "ليش الـ PD أكبر بالزرعة السليمة؟ لأن المسبار يخترق الارتباط الظهاري بسهولة لعدم وجود ألياف ضامة مغروسة بالسطح مثل السن الطبيعي.",
        review: {
          simpleWay: "الزرعة السليمة تتعرّف <mark class=\"hl-def\">clinically & histologically</mark>. سريرياً ما بيها لا <mark class=\"hl-func\">erythema ولا BOP ولا swelling ولا suppuration</mark>. وبالمظهر تشبه السن بس <mark class=\"hl-diff\">الـ PD يكون أكبر والـ papilla أقصر</mark>",
          focusPoints: [
            "التعريف المزدوج: <mark class=\"hl-def\">defined both clinically and histologically</mark>",
            "العلامات السريرية الأربع المفقودة بالصحة: <mark class=\"hl-func\">erythema / BOP / swelling / suppuration</mark>",
            "بالنظر: <mark class=\"hl-diff\">no visual differences</mark> بين الزرعة والسن بحالة الصحة",
            "بالقياس: <mark class=\"hl-exam\">PD usually greater</mark> والـ <mark class=\"hl-diff\">interproximal papillae shorter</mark> بالزرعة"
          ],
          terms: [
            { en: "BOP (Bleeding on Probing)", iq: "النزف عند الفحص اللطيف بالمسبار اللثوي وغيابه شرط أساسي للصحة" },
            { en: "Suppuration", iq: "خروج القيح أو الصديد من الجيب حول الزرعة وغيابه علامة صحة" },
            { en: "Interproximal papillae", iq: "المثلث اللثوي بين الأسنان أو الزرعات ويكون أقصر حول الزرعة" }
          ],
          compare: {
            title: "مقارنة سريرية في حالة الصحة التامة",
            aLabel: "Periodontal Tissues (السن الطبيعي)",
            aText: "نفس اللون والشكل البصري لكن <mark class=\"hl-func\">عمق سبر أقل وحليمة أطول</mark>",
            bLabel: "Peri-implant Tissues (الزرعة)",
            bText: "نفس المظهر البصري لكن <mark class=\"hl-diff\">عمق سبر (PD) أكبر وحليمة أقصر</mark>"
          }
        }
      },
      {
        id: "p2-t2",
        indexLabel: "الموضوع 4 · الشريحة 7",
        titleEn: "Papilla Height Determinants & Clinical Inflammation Detection",
        titleAr: "محددات ارتفاع الحليمة اللثوية وطرق كشف الالتهاب السريرية",
        simId: "p2-papilla-probe-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): محددات ارتفاع الحليمة والفحص بالمسبار",
        segments: [
          {
            enHtml: `<h4>Slide 7: Papilla Height & Clinical Methods</h4>
              <ul>
                <li><strong>3-</strong> <mark class="hl-cause" data-pair="1">The papilla height between implants and teeth is affected by the level of the periodontal tissues on the teeth adjacent to the implants.</mark></li>
                <li><mark class="hl-exam" data-pair="2">The height of the papilla between implants is determined by the bone crest between the implants.</mark></li>
                <li><strong>4- The clinical methods to detect the presence of inflammation at an implant site include:</strong>
                  <ol type="a">
                    <li><mark class="hl-class" data-pair="3">visual inspection</mark></li>
                    <li><mark class="hl-exam" data-pair="4">probing with a periodontal probe (It is not possible to define a range of probing depths compatible with peri-implant health),</mark></li>
                    <li><mark class="hl-class" data-pair="5">digital palpation.</mark></li>
                  </ol>
                </li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">شوف هاي النقطة الثالثة والرابعة بيها كلش أسئلة امتحانية دقيقة:</span>
              <p>أولاً ارتفاع الحليمة اللثوية (Papilla height) شلون يتحدد؟ يعتمد على الجيران!</p>
              <p>• إذا زرعة وبصفها سن طبيعي <mark class="hl-cause" data-pair="1">فارتفاع الحليمة بين الزرعة والسن يتأثر بمستوى الأنسجة الداعمة (periodontal tissues) الموجودة على الأسنان المجاورة للزرعة</mark>.</p>
              <p>• أما إذا زرعة وبصفها زرعة ثانية <mark class="hl-exam" data-pair="2">فارتفاع الحليمة بين الزرعتين يتحدد بارتفاع العظم القمي (bone crest) الموجود بين الزرعتين</mark>.</p>
              <p>ثانياً شنو الطرق السريرية حتى نكشف وجود الالتهاب بموقع الزرعة؟ عدنا ثلاث طرق:</p>
              <p>أ) <mark class="hl-class" data-pair="3">الفحص البصري بالعين (visual inspection)</mark> نشوف اللون والتورم.</p>
              <p>ب) <mark class="hl-exam" data-pair="4">السبر بمسبار اللثة (probing with a periodontal probe) وهنا معلومة امتحان كلش مهمة: مو ممكن نحدد رقم أو مدى ثابت لعمق السبر يتوافق ويا صحة الزرعة</mark> يعني الصحة تعتمد على مقارنة القراءة ويا الفحوصات السابقة مو على رقم ثابت.</p>
              <p>ج) <mark class="hl-class" data-pair="5">الجس بالإصبع (digital palpation)</mark> نضغط برفق على اللثة حتى نشوف إذا اكو ألم أو يطلع قيح.</p>`
          }
        ],
        helperNote: "مصيدة امتحان مكررة: لا يوجد رقم سبر ثابت (مثلاً 3 ملم أو 4 ملم) يُعتبر معياراً وحيداً لصحة الزرعة لأن سمك المخاطية يختلف من مريض لآخر.",
        review: {
          simpleWay: "الحليمة بين <mark class=\"hl-cause\">implant و tooth</mark> يحددها العظم واللثة مال <mark class=\"hl-cause\">adjacent tooth</mark> بس الحليمة بين <mark class=\"hl-exam\">two implants</mark> يحددها الـ <mark class=\"hl-exam\">bone crest</mark> اللي بينهن. والكشف يصير بـ 3 طرق: بصر ومسبار وجس",
          focusPoints: [
            "الحليمة بين زرعة وسن: تتبع <mark class=\"hl-cause\">level of periodontal tissues on adjacent teeth</mark>",
            "الحليمة بين زرعتين: يحددها <mark class=\"hl-exam\">bone crest between the implants</mark>",
            "طرق كشف الالتهاب: <mark class=\"hl-class\">visual inspection + probing + digital palpation</mark>",
            "قاعدة المسبار: <mark class=\"hl-exam\">NOT possible to define a range of probing depths</mark> compatible with health"
          ],
          terms: [
            { en: "Bone crest", iq: "قمة العظم السنخي الفاصلة بين زرعتين وهي التي تحدد ارتفاع الحليمة بينهما" },
            { en: "Digital palpation", iq: "فحص وجس الأنسجة الرخوة بإصبع الطبيب للكشف عن التورم والألم والقيح" }
          ],
          compare: {
            title: "العامل المحدد لارتفاع الحليمة اللثوية",
            aLabel: "بين زرعة وسن طبيعي",
            aText: "يعتمد على <mark class=\"hl-cause\">مستوى الأنسجة الداعمة</mark> على السن الطبيعي المجاور",
            bLabel: "بين زرعتين متجاورتين",
            bText: "يعتمد حصراً على <mark class=\"hl-exam\">ارتفاع الـ bone crest</mark> بين الزرعتين"
          }
        }
      }
    ]
  },
  {
    pageNumber: 3,
    subtitle: "الشرائح 8 – 10 · صحة ما حول الزرعة (الخصائص النسيجية)",
    titleAr: "البنية النسيجية لصحة ما حول الزرعة ومقارنتها بأنسجة السن",
    titleEn: "Peri-implant Health: Histological Architecture & Periodontal Differences",
    topics: [
      {
        id: "p3-t1",
        indexLabel: "الموضوع 5 · الشرائح 8 – 9",
        titleEn: "Reduced Bone Support & Histological Architecture",
        titleAr: "صحة الأنسجة مع نقص العظم والتركيب النسيجي لمخاطية الزرعة",
        simId: "p3-histo-layers-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): طبقات مخاطية الزرعة والالتحام العظمي",
        segments: [
          {
            enHtml: `<h4>Slide 8: Reduced Bone Support & Histology Part 1</h4>
              <ul>
                <li><strong>5-</strong> <mark class="hl-exam" data-pair="1">Peri-implant tissue health can exist around implants with reduced bone support.</mark></li>
                <li><strong>6- The histological characteristics of a healthy peri-implant site:</strong></li>
                <li><mark class="hl-num" data-pair="2">The healthy peri-implant mucosa averages 3 to 4 mm in height</mark></li>
                <li><mark class="hl-class" data-pair="3">covered by either a keratinized or non-keratinized epithelium.</mark></li>
                <li><mark class="hl-def" data-pair="4">The portion of the peri-implant mucosa that is facing the implant/abutment contains a “coronal” portion that is lined by a sulcular epithelium and a thin junctional epithelium,</mark></li>
                <li><mark class="hl-func" data-pair="5">more “apical” the CT is in direct contact with the implant surface.</mark></li>
              </ul>
              <h4>Slide 9: Histology Part 2</h4>
              <ul>
                <li><mark class="hl-cause" data-pair="6">CT lateral to the sulcular epi. harbors a small infiltrate of inflamm. cells.</mark></li>
                <li><mark class="hl-func" data-pair="7">Most of the intrabony part of the implant is in contact with mineralized bone,</mark></li>
                <li><mark class="hl-class" data-pair="8">the remaining portion faces bone marrow, vascular structures, or fibrous tissue.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">تخيل حالياً دا نباوع تحت المجهر الإلكتروني على مقطع للزرعة:</span>
              <p>أول نقطة ذهبية ومهمة جداً بالعيادة: <mark class="hl-exam" data-pair="1">صحة الأنسجة حول الزرعة تكدر تكون موجودة حتى لو كان العظم الداعم ناقص (reduced bone support)</mark> يعني زرعة عظمها نازل شوية من زمان بس لثتها صافية وما بيها نزف أو زيادة عمق هاي نسميها سليمة!</p>
              <p>زين نسيجياً شنو نشوف بالمكان السليم؟</p>
              <p>• <mark class="hl-num" data-pair="2">معدل ارتفاع الغشاء المخاطي السليم حول الزرعة يتراوح من 3 إلى 4 ملم</mark>.</p>
              <p>• السطح الخارجي مالتها يكون <mark class="hl-class" data-pair="3">مغطى إما بظهارة متقرنة (keratinized) أو غير متقرنة (non-keratinized epithelium)</mark>.</p>
              <p>• أما الجزء اللي يواجه الزرعة أو الدعامة (abutment) فينقسم قسمين: <mark class="hl-def" data-pair="4">الجزء التاجي العلوي (coronal) يكون مبطن بـ sulcular epithelium وظهارة ارتباط رقيقة (thin junctional epithelium)</mark> بينما <mark class="hl-func" data-pair="5">للأسفل أكثر (more apical) يكون النسيج الضام (CT) بتماس مباشر ويا سطح الزرعة</mark>.</p>
              <p>• والنسيج الضام المجاور للظهارة الأخدودية <mark class="hl-cause" data-pair="6">يحتوي طبيعياً على ارتشاح بسيط وصغير من الخلايا الالتهابية (small infiltrate of inflammatory cells)</mark> كدفاع طبيعي.</p>
              <p>• وجوة بالعظم <mark class="hl-func" data-pair="7">معظم الجزء المغروس بالعظم من الزرعة يكون بتماس مباشر ويا العظم المتمعدن (mineralized bone)</mark> بينما <mark class="hl-class" data-pair="8">الجزء المتبقي يواجه نخاع العظم (bone marrow) أو التراكيب الوعائية (vascular structures) أو نسيج ليفي (fibrous tissue)</mark>.</p>`
          }
        ],
        helperNote: "لا تستغرب وجود ارتشاح خلايا التهابية بسيط تحت ظهارة الأخدود حتى في الزرعة السليمة 100% لأنه استجابة مناعية فسيولوجية طبيعية للبكتيريا الفموية.",
        review: {
          simpleWay: "ممكن تلقى <mark class=\"hl-exam\">health around reduced bone support</mark>. المخاطية ارتفاعها <mark class=\"hl-num\">3 to 4 mm</mark>. فوق اكو <mark class=\"hl-def\">sulcular & thin junctional epi</mark> وجوة <mark class=\"hl-func\">CT بتماس مباشر ويا الزرعة</mark> ومعظم الجزء العظمي ملاصق للـ <mark class=\"hl-func\">mineralized bone</mark>",
          focusPoints: [
            "حقيقة امتحان: الصحة ممكنة حتى مع <mark class=\"hl-exam\">reduced bone support</mark>",
            "ارتفاع المخاطية السليمة: <mark class=\"hl-num\">3 to 4 mm</mark> (keratinized or non-keratinized)",
            "التماس العلوي: <mark class=\"hl-def\">coronal sulcular + thin junctional epithelium</mark> والسفلي: <mark class=\"hl-func\">apical CT direct contact</mark>",
            "النسيج الضام الجانبي يحوي طبيعياً <mark class=\"hl-cause\">small infiltrate of inflammatory cells</mark>"
          ],
          terms: [
            { en: "Reduced bone support", iq: "انخفاض مستوى العظم حول الزرعة مع خلو الأنسجة الرخوة من الالتهاب النشط وثبات الحالة" },
            { en: "Mineralized bone", iq: "العظم المتمعدن الصلب اللي يلتصق بمعظم السطح الداخلي للزرعة السنية" }
          ],
          compare: {
            title: "توزيع الأنسجة على طول سطح الزرعة السليمة",
            aLabel: "الجزء التاجي (Coronal Mucosa)",
            aText: "مبطن بـ <mark class=\"hl-def\">sulcular epithelium</mark> و <mark class=\"hl-def\">thin junctional epithelium</mark>",
            bLabel: "الجزء الذروي (Apical Mucosa & Bone)",
            bText: "تماس مباشر مع <mark class=\"hl-func\">النسيج الضام CT</mark> ثم <mark class=\"hl-func\">mineralized bone</mark> ونخاع العظم"
          }
        }
      },
      {
        id: "p3-t2",
        indexLabel: "الموضوع 6 · الشريحة 10",
        titleEn: "Main Histological Differences vs Periodontal Tissues",
        titleAr: "الفروقات النسيجية الأربعة بين أنسجة الزرعة والسن الطبيعي",
        simId: "p3-histo-diff-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الفروقات النسيجية بين الزرعة والسن",
        segments: [
          {
            enHtml: `<h4>Slide 10: Histological Differences</h4>
              <ul>
                <li><strong>Peri-implant health</strong> — defined both clinically and histologically. The following characteristics should be considered:</li>
                <li><strong>7- The main histological differences between healthy peri-implant and periodontal tissues:</strong>
                  <p>Compared to the periodontium,</p>
                  <ol type="a">
                    <li><mark class="hl-diff" data-pair="1">the peri-implant tissues do not have cementum and PDL.</mark></li>
                    <li><mark class="hl-diff" data-pair="2">The peri-implant epithelium is often longer</mark></li>
                    <li><mark class="hl-exam" data-pair="3">the CT zone there are no inserting fibers into the implant surface.</mark></li>
                    <li><mark class="hl-warn" data-pair="4">The peri-implant tissues are less vascularized</mark></li>
                  </ol>
                </li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">نفس الشي هسه عدنا أربع فروقات نسيجية جوهرية بين الزرعة والسن الطبيعي:</span>
              <p>من نقارن الأنسجة حول الزرعة بأنسجة السن الطبيعي (periodontium) نلقى 4 اختلافات كلش مهمة:</p>
              <p>أ) <mark class="hl-diff" data-pair="1">أنسجة الزرعة ما بيها لا ملاط (cementum) ولا أربطة لثوية (PDL)</mark> لأن الزرعة تيتانيوم ملتحم بالعظم مباشرة.</p>
              <p>ب) <mark class="hl-diff" data-pair="2">ظهارة الزرعة (peri-implant epithelium) تكون غالباً أطول</mark> من ظهارة السن.</p>
              <p>ج) <mark class="hl-exam" data-pair="3">بمنطقة النسيج الضام (CT zone) ماكو أي ألياف ضامة مغروسة (no inserting fibers) بداخل سطح الزرعة</mark> يعني الألياف تمشي بموازاة الزرعة مو عمودية عليها مثل ألياف شاربي بالسن.</p>
              <p>د) <mark class="hl-warn" data-pair="4">أنسجة ما حول الزرعة تكون أقل تروية دموية (less vascularized)</mark> من اللثة حول السن الطبيعي ولهذا دفاعها وتغذيها أضعف بالالتهاب.</p>`
          }
        ],
        helperNote: "هذا السلايد من أكثر السلايدات المرشحة للامتحان كسؤال تعداد أو MCQ لأن غياب الـ PDL وضعف التروية يفسر لماذا ينتشر التهاب الزرعة أسرع من التهاب اللثة.",
        review: {
          simpleWay: "4 فروقات تحت المجهر مقارنة بالسن: ماكو <mark class=\"hl-diff\">cementum & PDL</mark> والـ <mark class=\"hl-diff\">epithelium longer</mark> وماكو <mark class=\"hl-exam\">inserting fibers</mark> بسطح الزرعة والمنطقة تكون <mark class=\"hl-warn\">less vascularized</mark>",
          focusPoints: [
            "الغياب التشريحي: لا يوجد <mark class=\"hl-diff\">cementum and PDL</mark>",
            "طول الظهارة: الـ <mark class=\"hl-diff\">peri-implant epithelium is often longer</mark>",
            "اتجاه الألياف: <mark class=\"hl-exam\">no inserting fibers into the implant surface</mark> في منطقة الـ CT",
            "التروية الدموية: <mark class=\"hl-warn\">less vascularized</mark> مقارنة بأنسجة السن"
          ],
          terms: [
            { en: "No inserting fibers", iq: "عدم انغراس ألياف الكولاجين بشكل عمودي في سطح التيتانيوم على عكس ملاط السن" },
            { en: "Less vascularized", iq: "قلة الأوعية الدموية في النسيج الضام حول الزرعة لقلة أوعية الـ PDL الغائبة" }
          ],
          compare: {
            title: "المقارنة المجهرية: أنسجة السن مقابل أنسجة الزرعة",
            aLabel: "أنسجة السن الطبيعي (Periodontium)",
            aText: "يوجد cementum و PDL مع <mark class=\"hl-func\">ألياف شاربي منغرسة</mark> وتروية دموية غنية",
            bLabel: "أنسجة الزرعة (Peri-implant)",
            bText: "بلا cementum ولا PDL مع <mark class=\"hl-exam\">ظهارة أطول وألياف موازية غير منغرسة</mark> وتروية أقل"
          }
        }
      }
    ]
  },
  {
    pageNumber: 4,
    subtitle: "الشرائح 11 – 13 · تشخيص الصحة والقياسات النسيجية والصيانة",
    titleAr: "معايير تشخيص صحة الزرعة والقياسات المجهرية وبرنامج الصيانة",
    titleEn: "Diagnosis of Peri-implant Health, Histometry & Maintenance Protocol",
    topics: [
      {
        id: "p4-t1",
        indexLabel: "الموضوع 7 · الشرائح 11 – 12",
        titleEn: "Diagnosis Criteria & Histometric Landmarks (IS, BC, fBic)",
        titleAr: "شروط تشخيص صحة ما حول الزرعة وشرح الصورة النسيجية والقياسات",
        simId: "p4-histometry-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): نقاط القياس النسيجي IS و BC و fBic",
        segments: [
          {
            enHtml: `<h4>Slide 11: Diagnosis of Peri-implant Health</h4>
              <ul>
                <li><strong>Diagnosis of peri-implant health requires:</strong></li>
                <li><mark class="hl-func" data-pair="1">Absence of clinical signs of inflammation.</mark></li>
                <li><mark class="hl-func" data-pair="2">Absence of BOP and/or suppuration on gentle probing.</mark></li>
                <li><mark class="hl-exam" data-pair="3">No increase in PD compared to previous examinations.</mark></li>
                <li><mark class="hl-exam" data-pair="4">Absence of bone loss beyond crestal bone level changes resulting from initial bone remodeling.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">حتى تكتب بتقرير العيادة إن الزرعة سليمة 100% لازم تتحقق 4 شروط كاملة:</span>
              <p>1) <mark class="hl-func" data-pair="1">غياب العلامات السريرية للالتهاب</mark> مثل الاحمرار والتورم.</p>
              <p>2) <mark class="hl-func" data-pair="2">غياب النزف عند السبر اللطيف (BOP) وغياب القيح (suppuration)</mark>.</p>
              <p>3) <mark class="hl-exam" data-pair="3">ماكو أي زيادة بعمق الجيب (PD) مقارنة بالفحوصات السابقة</mark>.</p>
              <p>4) <mark class="hl-exam" data-pair="4">ماكو أي فقدان عظمي إضافي يتجاوز التغيرات الطبيعية اللي صارت بمرحلة إعادة تشكيل العظم الأولية (initial bone remodeling)</mark> يعني بعد ما يثبت العظم أول فترة من تركيب الزرعة ما يصير ينزل أكثر.</p>`
          },
          {
            enHtml: `<h4>Slide 12: Histometric Reference Landmarks Diagram (a &amp; b)</h4>
              <ul>
                <li><mark class="hl-class" data-pair="5">Panel a (Reference Levels): IS (Implant Shoulder), BC (Bone Crest), fBic (First Bone-to-Implant Contact), L (Lingual), B (Buccal) with vertical distance arrows from IS to BC and IS to fBic.</mark></li>
                <li><mark class="hl-num" data-pair="6">Panel b (Histometric Percentages): IS reference line, %BL (Percentage of Bone Loss along coronal threads), fBic, %BIC (Percentage of Bone-to-Implant Contact along apical threads), L (Lingual), B (Buccal).</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">وبالشريحة 12 عدنا صورتين لمقاطع نسيجية حقيقية للزرعة (a و b) تعلمنا رموز القياس:</span>
              <p>بالصورة <mark class="hl-class" data-pair="5"><strong>(a)</strong> نشوف الخطوط المرجعية للقياس: <strong>IS</strong> هو كتف الزرعة العلوي (Implant Shoulder) و <strong>BC</strong> هي قمة العظم (Bone Crest) و <strong>fBic</strong> هي أول نقطة تماس بين العظم والزرعة (First Bone-to-Implant Contact) وعلى الجهتين نشوف <strong>L</strong> اللساني و <strong>B</strong> الشدقي</mark>.</p>
              <p>أما بالصورة <mark class="hl-num" data-pair="6"><strong>(b)</strong> فنحسب النسب المئوية: المنطقة الحمراء فوك الـ fBic تمثل <strong>%BL</strong> أي نسبة فقدان العظم (Bone Loss) والمنطقة الصفراء جوة الـ fBic تمثل <strong>%BIC</strong> أي نسبة الالتحام العظمي المباشر بالزرعة (Bone-to-Implant Contact)</mark>.</p>`
          }
        ],
        helperNote: "الرموز بالصورة (IS و BC و fBic و %BL و %BIC و L و B) مهمة لفهم تقارير البحوث السريرية لقياس ثبات العظم حول الزرعة.",
        review: {
          simpleWay: "تشخيص الـ <mark class=\"hl-func\">Health</mark> يحتاج 4 شروط: ماكو التهاب ولا <mark class=\"hl-func\">BOP/suppuration</mark> ولا <mark class=\"hl-exam\">زيادة PD</mark> ولا <mark class=\"hl-exam\">فقدان عظم بعد الـ initial bone remodeling</mark>. وبالهستومتري <mark class=\"hl-num\">IS</mark> للكتف و <mark class=\"hl-num\">fBic</mark> لأول تماس عظمي",
          focusPoints: [
            "غياب علامات الالتهاب وغياب <mark class=\"hl-func\">BOP and/or suppuration</mark> عند gentle probing",
            "ثبات القراءة: <mark class=\"hl-exam\">No increase in PD</mark> compared to previous examinations",
            "العظم: <mark class=\"hl-exam\">Absence of bone loss beyond initial bone remodeling</mark>",
            "رموز الشريحة 12: <mark class=\"hl-num\">IS · BC · fBic · %BL · %BIC · L · B</mark>"
          ],
          terms: [
            { en: "Initial bone remodeling", iq: "التكيف العظمي الأولي الطبيعي حول عنق الزرعة بعد التركيب ولا يُعد مرضاً" },
            { en: "fBic & %BIC", iq: "أول نقطة تماس عظمي بالزرعة ونسبة الالتحام العظمي بالزرعة" }
          ],
          compare: {
            title: "الفرق بين التغير العظمي الأولي والمرضي",
            aLabel: "Initial Bone Remodeling",
            aText: "تغير فسيولوجي محدود حول العنق بعد التركيب <mark class=\"hl-func\">يتوقف ويثبت</mark>",
            bLabel: "Pathologic Bone Loss",
            bText: "ذوبان عظمي مستمر يتجاوز مستوى إعادة التشكيل الأولية <mark class=\"hl-warn\">مع علامات التهاب</mark>"
          }
        }
      },
      {
        id: "p4-t2",
        indexLabel: "الموضوع 8 · الشريحة 13",
        titleEn: "Supportive & Maintenance Management Protocol",
        titleAr: "برنامج المتابعة والصيانة الدورية للحفاظ على صحة الزرعة",
        simId: "p4-maintenance-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): فحص المتابعة الدورية وإزالة البيوفيلم",
        segments: [
          {
            enHtml: `<h4>Slide 13: Management</h4>
              <ul>
                <li><mark class="hl-func" data-pair="1">Supportive and maintenance are essential for maintaining healthy peri-implant tissue.</mark></li>
                <li><strong>The frequency of maintenance visits is based on:</strong>
                  <ol type="a">
                    <li><mark class="hl-cause" data-pair="2">patient risk indicators (such as health status and smoking)</mark></li>
                    <li><mark class="hl-cause" data-pair="3">homecare compliance (such as brushing and flossing)</mark></li>
                    <li><mark class="hl-cause" data-pair="4">prosthetic design</mark></li>
                  </ol>
                </li>
                <li><mark class="hl-num" data-pair="5">Generally, a 6-month visit interval or shorter is preferred.</mark></li>
                <li><mark class="hl-class" data-pair="6">At these visits, peri-implant probing, assessment of bleeding on probing and, if warranted, a radiographic examination is performed.</mark></li>
                <li><mark class="hl-func" data-pair="7">An oral hygiene assessment and instruction of patient-administered plaque control is required.</mark></li>
                <li><mark class="hl-exam" data-pair="8">Mechanical instrumentation of implant sites to remove biofilm is mandatory.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">ركّبنا الزرعة وطلعت سليمة شلون نحافظ عليها؟ شوف خطة الصيانة بالشريحة 13:</span>
              <p><mark class="hl-func" data-pair="1">الرعاية الداعمة والصيانة (Supportive and maintenance) ضرورية جداً حتى نحافظ على صحة الأنسجة حول الزرعة</mark> طول العمر.</p>
              <p>زين كل شكد يراجع المريض؟ عدد مرات الزيارة يعتمد على 3 أشياء:</p>
              <p>أ) <mark class="hl-cause" data-pair="2">مؤشرات الخطر عند المريض (patient risk indicators) مثل حالته الصحية العامة والتدخين</mark>.</p>
              <p>ب) <mark class="hl-cause" data-pair="3">التزام المريض بالعناية المنزلية (homecare compliance) مثل التفريش واستعمال الخيط</mark>.</p>
              <p>ج) <mark class="hl-cause" data-pair="4">تصميم التركيبة التعويضية (prosthetic design)</mark> وهل تسهل التنظيف لو تحبس أكل.</p>
              <p>وبشكل عام <mark class="hl-num" data-pair="5">يُفضّل أن تكون فترة الزيارة كل 6 أشهر أو أقل</mark>.</p>
              <p>شنو نسوي للمريض بهاي الزيارة؟ <mark class="hl-class" data-pair="6">نسوي سبر حول الزرعة (peri-implant probing) وفحص النزف عند السبر (BOP) وإذا استدعت الحاجة ناخذ صورة أشعة (radiographic examination)</mark>.</p>
              <p>كذلك <mark class="hl-func" data-pair="7">لازم نقيم نظافة الفم ونعلم المريض شلون يسيطر على البلاك بالبيت</mark> وأهم شيء بالعيادة <mark class="hl-exam" data-pair="8">التنظيف الميكانيكي لمواقع الزرعة لإزالة البيوفيلم (biofilm) إجباري وضروري (mandatory)</mark>.</p>`
          }
        ],
        helperNote: "ركز على كلمة 6-month visit interval or shorter وعلى كلمة mandatory للتنظيف الميكانيكي لأنها تجي نصاً بخيارات الامتحان.",
        review: {
          simpleWay: "زيارات الصيانة عادة <mark class=\"hl-num\">6-month interval or shorter</mark> حسب 3 شغلات: <mark class=\"hl-cause\">risk indicators + homecare compliance + prosthetic design</mark>. وبكل زيارة نفحص probing و BOP ونسوي <mark class=\"hl-exam\">mechanical instrumentation (mandatory)</mark>",
          focusPoints: [
            "الفترة الزمنية المفضلة: <mark class=\"hl-num\">6-month visit interval or shorter</mark>",
            "محددات التكرار: <mark class=\"hl-cause\">risk indicators / homecare compliance / prosthetic design</mark>",
            "إجراءات الزيارة: <mark class=\"hl-class\">probing + BOP assessment + radiograph if warranted</mark>",
            "الإجراء الإجباري: <mark class=\"hl-exam\">Mechanical instrumentation to remove biofilm is mandatory</mark>"
          ],
          terms: [
            { en: "6-month visit interval or shorter", iq: "الفاصل الزمني الموصى به لزيارات متابعة الزرعة السليمة" },
            { en: "Prosthetic design", iq: "شكل التاج والجسر فوق الزرعة ومدى إتاحته مرور الفرشاة والخيط لتنظيف البلاك" }
          ],
          compare: {
            title: "عناية المنزل مقابل إجراء العيادة بالصيانة",
            aLabel: "Patient Homecare",
            aText: "تفريش وخيط الأسنان وتنفيذ <mark class=\"hl-func\">تعليمات السيطرة على البلاك</mark> يومياً",
            bLabel: "In-Office Maintenance",
            bText: "فحص probing و BOP مع <mark class=\"hl-exam\">إزالة البيوفيلم ميكانيكياً (mandatory)</mark>"
          }
        }
      }
    ]
  },
  {
    pageNumber: 5,
    subtitle: "الشرائح 14 – 16 · التهاب الغشاء المخاطي حول الزرعة",
    titleAr: "التهاب الغشاء المخاطي حول الزرعة: الأسباب والسلوك والنسيجية",
    titleEn: "Peri-implant Mucositis: Clinical Features, Etiology & Histology",
    topics: [
      {
        id: "p5-t1",
        indexLabel: "الموضوع 9 · الشرائح 14 – 15",
        titleEn: "Etiology, Reversibility, Probing Depth & Risk Indicators",
        titleAr: "دور البلاك وقابلية الشفاء وسبب زيادة عمق الجيب وعوامل الخطر",
        simId: "p5-mucositis-progression-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تجمع البلاك والتورم ونزول المسبار",
        segments: [
          {
            enHtml: `<h4>Slide 14: Peri-implant Mucositis — Clinical Features</h4>
              <ul>
                <li><mark class="hl-def" data-pair="1">While there is strong evidence that peri-implant mucositis is caused by plaque, there is very limited evidence for non-plaque induced peri-implant mucositis. Peri-implant mucositis can be reversed with measures aimed at eliminating the plaque.</mark></li>
                <li><strong>The following characteristics should be considered:</strong></li>
                <li><strong>1-</strong> <mark class="hl-warn" data-pair="2">The main clinical characteristic of peri-implant mucositis: is bleeding on gentle probing. Erythema, swelling and/or suppuration may also be present.</mark></li>
                <li><strong>2- How does PD relate to the detection of peri-implant mucositis?</strong></li>
                <li><mark class="hl-cause" data-pair="3">An increase in PD is often observed in the presence of peri-implant mucositis due to a) swelling b) decrease in probing resistance.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">خلصنا الصحة هسه نطب للمرض الأول وهو التهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis):</span>
              <p>أول حقيقة مهمة جداً: <mark class="hl-def" data-pair="1">اكو دليل علمي قوي إن الـ peri-implant mucositis سببه البلاك (plaque) بينما الأدلة على النوع غير الناتج عن البلاك محدودة جداً والأحلى إنه قابل للشفاء والرجوع للوضع الطبيعي (can be reversed) إذا شلنا البلاك</mark>.</p>
              <p>زين شنو أهم علامة سريرية إله؟ <mark class="hl-warn" data-pair="2">الميزة السريرية الرئيسية (main clinical characteristic) هي النزف عند السبر اللطيف (bleeding on gentle probing) وممكن هم نشوف احمرار وتورم و/أو قيح</mark>.</p>
              <p>سؤال ذكي: زين ماكو ذوبان عظم بالـ mucositis ليش لعد يزيد عمق الجيب (PD) أحياناً؟</p>
              <p><mark class="hl-cause" data-pair="3">الزيادة بالـ PD تصير لسببين: أ) التورم اللثوي (swelling) اللي يرفع حافة اللثة لفوك وب) انخفاض مقاومة الأنسجة للمسبار (decrease in probing resistance)</mark> لأن النسيج الملتهب يصير رخو فالمسبار يغوص أكثر بدون ما يكون العظم متآكل.</p>`
          },
          {
            enHtml: `<h4>Slide 15: Resolution, Etiology & Risk Indicators</h4>
              <ul>
                <li><strong>3-</strong> <mark class="hl-num" data-pair="4">Resolution of the clinical signs of inflammation may take more than 3 weeks following reinstitution of plaque/biofilm control.</mark></li>
                <li><strong>4- The main etiological factor for peri-implant mucositis:</strong> <mark class="hl-exam" data-pair="5">The major etiological factor is plaque accumulation.</mark></li>
                <li><strong>5- The environmental and patient-specific risk indicators for peri-implant mucositis:</strong>
                  <ol type="a">
                    <li><mark class="hl-cause" data-pair="6">Host response to the bacterial challenge may vary between patients.</mark></li>
                    <li><mark class="hl-warn" data-pair="7">Smoking, diabetes mellitus, radiation therapy may modify the condition (risk indicators).</mark></li>
                  </ol>
                </li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">ركز على رقم 3 أسابيع وعوامل الخطر بالشريحة 15:</span>
              <p>بعد ما ننظف البلاك ونرجع العناية الفموية <mark class="hl-num" data-pair="4">اختفاء علامات الالتهاب السريرية ممكن ياخذ أكثر من 3 أسابيع (more than 3 weeks)</mark> يعني مو ثاني يوم تطيب اللثة فلازم نصبر ونفهم المريض.</p>
              <p>وأكيد <mark class="hl-exam" data-pair="5">العامل المسبب الرئيسي (major etiological factor) للالتهاب هو تجمع البلاك (plaque accumulation)</mark>.</p>
              <p>أما عوامل الخطر البيئية والخاصة بالمريض فهي: <mark class="hl-cause" data-pair="6">استجابة جسم المريض (host response) للبكتيريا تختلف من شخص للثاني</mark> بالإضافة إلى <mark class="hl-warn" data-pair="7">التدخين (Smoking) وداء السكري (diabetes mellitus) والعلاج الإشعاعي (radiation therapy) اللي تعدل وتزيد شدة الحالة كعوامل خطر</mark>.</p>`
          }
        ],
        helperNote: "تذكر بالامتحان: مدة اختفاء التهاب الـ mucositis بعد السيطرة على البلاك هي أكثر من 3 أسابيع وليس أسبوعاً واحداً وزيادة الـ PD سببها التورم وضعف مقاومة السبر.",
        review: {
          simpleWay: "الـ <mark class=\"hl-def\">Mucositis</mark> سببه الرئيسي <mark class=\"hl-exam\">plaque accumulation</mark> وينعكس تماماً بعلاج البلاك وياخذ <mark class=\"hl-num\">> 3 weeks</mark> حتى يروح الالتهاب. أهم علامة بيه <mark class=\"hl-warn\">bleeding on gentle probing</mark> والـ PD يزيد بسبب <mark class=\"hl-cause\">swelling + decrease in probing resistance</mark>",
          focusPoints: [
            "قابلية الشفاء: <mark class=\"hl-def\">can be reversed</mark> بإزالة البلاك",
            "العلامة الرئيسية: <mark class=\"hl-warn\">bleeding on gentle probing</mark> (وقد يصاحبه erythema/swelling/suppuration)",
            "تفسير زيادة PD: بسبب <mark class=\"hl-cause\">swelling</mark> و <mark class=\"hl-cause\">decrease in probing resistance</mark>",
            "مدة الشفاء: <mark class=\"hl-num\">more than 3 weeks</mark> بعد إعادة السيطرة على البلاك",
            "عوامل الخطر المعدِّلة: <mark class=\"hl-warn\">Host response + Smoking + Diabetes mellitus + Radiation therapy</mark>"
          ],
          terms: [
            { en: "Decrease in probing resistance", iq: "رخاوة الأنسجة الملتهبة مما يسمح للمسبار بالدخول أعمق دون وجود فقدان عظمي حقيقي" },
            { en: "More than 3 weeks", iq: "المدة المتوقعة لزوال علامات الالتهاب السريرية بعد إعادة السيطرة على البلاك" }
          ],
          compare: {
            title: "لماذا يزداد عمق الجيب في الميوكوسايتس مقارنة بالتهاب ما حول الزرعة؟",
            aLabel: "زيادة PD في Mucositis",
            aText: "بسبب <mark class=\"hl-cause\">تورم اللثة وانخفاض مقاومة السبر</mark> بدون أي ذوبان عظمي",
            bLabel: "زيادة PD في Peri-implantitis",
            bText: "بسبب <mark class=\"hl-warn\">فقدان عظمي حقيقي</mark> وتعمق الجيب تحت مستوى العظم"
          }
        }
      },
      {
        id: "p5-t2",
        indexLabel: "الموضوع 10 · الشريحة 16",
        titleEn: "Histological Characteristics of Peri-implant Mucositis",
        titleAr: "الخصائص النسيجية لالتهاب الغشاء المخاطي وحدود انتشاره",
        simId: "p5-mucositis-histo-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تمركز الآفة الالتهابية وعدم امتدادها ذروياً",
        segments: [
          {
            enHtml: `<h4>Slide 16: Histological Characteristics</h4>
              <ul>
                <li><strong>6- The histological characteristics of peri-implant mucositis:</strong></li>
                <li><mark class="hl-def" data-pair="1">Peri-implant mucositis is characterized by a well-defined inflammatory lesion lateral to the junctional/pocket epithelium with</mark>
                  <ol type="a">
                    <li><mark class="hl-class" data-pair="2">an infiltrate rich in vascular structures</mark></li>
                    <li><mark class="hl-class" data-pair="3">plasma cells</mark></li>
                    <li><mark class="hl-class" data-pair="4">lymphocytes.</mark></li>
                  </ol>
                </li>
                <li><mark class="hl-exam" data-pair="5">The inflammatory infiltrate does not extend “apical” of the junctional/pocket epithelium into the supracrestal connective tissue zone.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">زين تحت المجهر شلون نميز التهاب المخاطية (Mucositis) عن التهاب العظم (Peri-implantitis)؟</span>
              <p>شوف الوصف الدقيق بالشريحة 16: <mark class="hl-def" data-pair="1">يتميز التهاب المخاطية بآفة التهابية محددة الحدود بوضوح (well-defined inflammatory lesion) تقع جانبياً بمحاذاة ظهارة الارتباط أو الجيب (lateral to the junctional/pocket epithelium)</mark>.</p>
              <p>شنو مكونات هذا الارتشاح الالتهابي؟ ثلاث مكونات رئيسية:</p>
              <p>أ) <mark class="hl-class" data-pair="2">ارتشاح غني بالتراكيب الوعائية الدموية (vascular structures)</mark>.</p>
              <p>ب) <mark class="hl-class" data-pair="3">خلايا البلازما (plasma cells)</mark>.</p>
              <p>ج) <mark class="hl-class" data-pair="4">الخلايا اللمفاوية (lymphocytes)</mark>.</p>
              <p>وأهم جملة امتحانية بالسلايد كله: <mark class="hl-exam" data-pair="5">هذا الارتشاح الالتهابي ما يمتد ذروياً لتحت (does not extend apical) من ظهارة الارتباط إلى داخل منطقة النسيج الضام فوق قمة العظم (supracrestal connective tissue zone)</mark> يعني محصور فوك ومحترم حدوده!</p>`
          }
        ],
        helperNote: "الفرق النسيجي الحاسم: في Mucositis الارتشاح جانبي ومحصور لا يعبر ذروياً إلى supracrestal CT بينما في Peri-implantitis يكسر الحد ويعبر ذروياً (apical).",
        review: {
          simpleWay: "تحت المجهر الـ <mark class=\"hl-def\">Mucositis</mark> عبارة عن آفة محصورة <mark class=\"hl-def\">lateral to junctional/pocket epi</mark> بيها <mark class=\"hl-class\">vascular structures + plasma cells + lymphocytes</mark> ومستحيل تعبر <mark class=\"hl-exam\">apical للـ supracrestal CT</mark>",
          focusPoints: [
            "الموقع: آفة محددة <mark class=\"hl-def\">well-defined lesion lateral to junctional/pocket epithelium</mark>",
            "الخلايا والأوعية: <mark class=\"hl-class\">vascular structures + plasma cells + lymphocytes</mark>",
            "الخط الأحمر: <mark class=\"hl-exam\">does NOT extend apical</mark> into the <mark class=\"hl-exam\">supracrestal connective tissue zone</mark>"
          ],
          terms: [
            { en: "Supracrestal connective tissue zone", iq: "منطقة النسيج الضام فوق قمة العظم مباشرة والتي تبقى سليمة في التهاب المخاطية" },
            { en: "Well-defined inflammatory lesion", iq: "تجمع التهابي واضح الحدود ومحصور جانبياً بمحاذاة ظهارة الجيب" }
          ],
          compare: {
            title: "حدود الامتداد النسيجي: Mucositis مقابل Peri-implantitis",
            aLabel: "Peri-implant Mucositis",
            aText: "محصور جانبياً <mark class=\"hl-exam\">ولا يمتد ذروياً</mark> إلى النسيج الضام فوق العظم",
            bLabel: "Peri-implantitis",
            bText: "يمتد ذروياً (<mark class=\"hl-warn\">extend apical</mark>) ويكون أكبر حجماً وأكثر كثافة بالخلايا"
          }
        }
      }
    ]
  },
  {
    pageNumber: 6,
    subtitle: "الشرائح 17 – 18 · تشخيص وعلاج التهاب الغشاء المخاطي",
    titleAr: "تشخيص التهاب الغشاء المخاطي والعلاج الميكانيكي غير الجراحي",
    titleEn: "Peri-implant Mucositis: Case Definition & Non-Surgical Therapy",
    topics: [
      {
        id: "p6-t1",
        indexLabel: "الموضوع 11 · الشريحة 17",
        titleEn: "Diagnostic Criteria for Peri-implant Mucositis",
        titleAr: "شروط ومتطلبات تشخيص التهاب الغشاء المخاطي حول الزرعة",
        simId: "p6-mucositis-dx-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الفحص والتشخيص التفريقي بالعيادة والأشعة",
        segments: [
          {
            enHtml: `<h4>Slide 17: Diagnosis of Peri-implant Mucositis</h4>
              <ul>
                <li><strong>Diagnosis of peri-implant mucositis requires:</strong></li>
                <li><mark class="hl-warn" data-pair="1">visual signs of inflammation (erythema and swelling)</mark></li>
                <li><mark class="hl-exam" data-pair="2">Presence of bleeding and/or suppuration on gentle probing with or without increased probing depth compared to previous examinations.</mark></li>
                <li><mark class="hl-func" data-pair="3">Absence of bone loss beyond crestal bone level changes resulting from initial bone remodeling.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">هسه بالعيادة شلون تكتب التشخيص النهائي إن هاي الحالة Peri-implant mucositis؟</span>
              <p>حسب تعريف الحالة (Case definition) لازم تتوفر 3 شروط مجتمعة:</p>
              <p>1) <mark class="hl-warn" data-pair="1">علامات بصرية للالتهاب تشوفها بعينك وهي الاحمرار والتورم (erythema and swelling)</mark>.</p>
              <p>2) <mark class="hl-exam" data-pair="2">وجود نزف و/أو قيح عند السبر اللطيف (bleeding and/or suppuration on gentle probing) سواء زاد عمق الجيب أو ما زاد (with or without increased probing depth)</mark> مقارنة بالفحوصات السابقة.</p>
              <p>3) <mark class="hl-func" data-pair="3">عدم وجود فقدان عظمي يتعدى تغيرات مستوى العظم القمي الناتجة عن إعادة التشكيل الأولي (absence of bone loss beyond initial bone remodeling)</mark> يعني بالأشعة العظم ثابت!</p>`
          }
        ],
        helperNote: "ركز على عبارة (with or without increased probing depth): يعني زيادة عمق السبر ليست شرطاً إلزامياً لتشخيص الـ mucositis بل الشرط الحاسم هو النزف مع عدم وجود فقدان عظمي.",
        review: {
          simpleWay: "حتى تشخص <mark class=\"hl-def\">Mucositis</mark> تحتاج: <mark class=\"hl-warn\">erythema & swelling</mark> زائد <mark class=\"hl-exam\">bleeding/suppuration</mark> (سواء زاد الـ PD أو لا <mark class=\"hl-exam\">with or without increased PD</mark>) وأهم شي <mark class=\"hl-func\">Absence of bone loss</mark>",
          focusPoints: [
            "بصرياً: <mark class=\"hl-warn\">visual signs of inflammation (erythema and swelling)</mark>",
            "بالسبر: <mark class=\"hl-exam\">bleeding and/or suppuration with or without increased probing depth</mark>",
            "شعاعياً: <mark class=\"hl-func\">Absence of bone loss</mark> beyond initial bone remodeling"
          ],
          terms: [
            { en: "With or without increased PD", iq: "قد يرتفع عمق السبر أو يبقى ثابتاً في التهاب المخاطية المهم وجود النزف وعدم ذوبان العظم" },
            { en: "Absence of bone loss", iq: "غياب الفقدان العظمي المرضي بالأشعة وهو الحد الفاصل عن التهاب ما حول الزرعة" }
          ],
          compare: {
            title: "جدول المقارنة السريري: Health مقابل Mucositis",
            aLabel: "Peri-implant Health",
            aText: "ماكو التهاب بصري وماكو <mark class=\"hl-func\">BOP أو قيح</mark> وماكو زيادة PD ولا فقدان عظم",
            bLabel: "Peri-implant Mucositis",
            bText: "اكو التهاب بصري و <mark class=\"hl-warn\">BOP/قيح</mark> (مع أو بدون زيادة PD) ولكن <mark class=\"hl-func\">ماكو فقدان عظم</mark>"
          }
        }
      },
      {
        id: "p6-t2",
        indexLabel: "الموضوع 12 · الشريحة 18",
        titleEn: "Non-Surgical Mechanical Therapy & Adjunctive Modalities",
        titleAr: "علاج التهاب المخاطية بالأدوات الميكانيكية والعلاجات المساعدة",
        simId: "p6-mucositis-tx-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تنظيف البيوفيلم بأدوات التيتانيوم والألتراسونيك",
        segments: [
          {
            enHtml: `<h4>Slide 18: Treatment</h4>
              <ul>
                <li><strong>1.</strong> <mark class="hl-func" data-pair="1">Non-surgical mechanical therapy and oral hygiene measures are useful in treating peri-implant mucositis.</mark></li>
                <li><mark class="hl-class" data-pair="2">The non-surgical mechanical therapy tools are metal (e.g. titanium) curettes, and ultrasonic curettes with the plastic sleeve, power-driven air-polishing devices.</mark></li>
                <li><mark class="hl-exam" data-pair="3">The additional use of adjunctive therapies (such as antiseptic, antibiotic, antimicrobial, laser-assisted and probiotic therapies) provides only minimal clinical improvements in bleeding tendency and pocket reduction.</mark></li>
                <li><strong>2.</strong> <mark class="hl-func" data-pair="4">Maintenance care</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">شخصنا التهاب المخاطية هسه شلون نعالجه بدون جراحة؟ شوف الشريحة 18:</span>
              <p>أولاً <mark class="hl-func" data-pair="1">العلاج الميكانيكي غير الجراحي (Non-surgical mechanical therapy) وإجراءات نظافة الفم (oral hygiene measures) مفيدة وفعالة بعلاج الـ peri-implant mucositis</mark>.</p>
              <p>زين يصير نستخدم كيريت ستيل عادي على الزرعة؟ لا حتى ما نخدش التيتانيوم! شنو الأدوات المعتمدة؟ ثلاث أدوات:</p>
              <p>• <mark class="hl-class" data-pair="2">أدوات الكشط المعدنية مثل كيريت التيتانيوم (metal e.g. titanium curettes) وأدوات الموجات فوق الصوتية المغلفة بغطاء بلاستيكي (ultrasonic curettes with the plastic sleeve) وأجهزة التلميع بالهواء والماء والمسحوق (power-driven air-polishing devices)</mark>.</p>
              <p>زين والمضادات الحيوية والمطهرات والليزر والبروبيوتيك تفيد؟ <mark class="hl-exam" data-pair="3">استخدام العلاجات المساعدة الإضافية (adjunctive therapies) مثل المطهرات والمضادات الحيوية ومضادات الميكروبات والليزر والبروبيوتيك ينطي تحسن سريري قليل جداً وطفيف (only minimal clinical improvements) بتقليل النزف وعمق الجيب</mark> يعني الأساس هو التنظيف الميكانيكي مو الأدوية!</p>
              <p>ثانياً بعد ما يطيب المريض نحوله إلى <mark class="hl-func" data-pair="4">برنامج الرعاية والصيانة الدورية (Maintenance care)</mark>.</p>`
          }
        ],
        helperNote: "الخلاصة الامتحانية: التنظيف الميكانيكي بأدوات التيتانيوم والألتراسونيك ذات الغلاف البلاستيكي والـ air-polishing هو حجر الأساس بينما المضادات والليزر تعطي minimal improvements فقط.",
        review: {
          simpleWay: "علاج الـ <mark class=\"hl-def\">Mucositis</mark> يعتمد على <mark class=\"hl-func\">Non-surgical mechanical therapy + Oral hygiene</mark>. أدواتنا 3: <mark class=\"hl-class\">titanium curettes + ultrasonic with plastic sleeve + air-polishing</mark>. وأي علاج إضافي مثل <mark class=\"hl-exam\">antibiotic/laser/antiseptic</mark> ينطي <mark class=\"hl-exam\">minimal improvements</mark> بس",
          focusPoints: [
            "الأساس العلاجي: <mark class=\"hl-func\">Non-surgical mechanical therapy + oral hygiene + Maintenance care</mark>",
            "الأدوات الثلاث: <mark class=\"hl-class\">metal (titanium) curettes / ultrasonic with plastic sleeve / power-driven air-polishing</mark>",
            "مصيدة الامتحان: العلاجات المساعدة (antiseptic/antibiotic/laser/probiotic) تنطي <mark class=\"hl-exam\">only minimal clinical improvements</mark>"
          ],
          terms: [
            { en: "Ultrasonic curettes with plastic sleeve", iq: "رأس التنظيف فوق الصوتي المغطى بغلاف بلاستيكي لمنع خدش سطح التيتانيوم" },
            { en: "Power-driven air-polishing devices", iq: "أجهزة التلميع الهوائي اللطيف لإزالة البيوفيلم من حول الزرعة بدون تجريح المعدن" }
          ],
          compare: {
            title: "فعالية العلاج الميكانيكي مقابل العلاجات المساعدة",
            aLabel: "Mechanical Therapy + Oral Hygiene",
            aText: "<mark class=\"hl-func\">الأساس الفعال</mark> لشفاء التهاب المخاطية وعكس الحالة للوضع الطبيعي",
            bLabel: "Adjunctive Therapies (Laser / Abx)",
            bText: "تعطي <mark class=\"hl-exam\">تحسناً سريرياً طفيفاً فقط (minimal)</mark> في النزف وعمق الجيب"
          }
        }
      }
    ]
  },
  {
    pageNumber: 7,
    subtitle: "الشرائح 19 – 24 · التهاب ما حول الزرعة (الخصائص وعوامل الخطر)",
    titleAr: "التهاب ما حول الزرعة: التعريف والنسيجية والتسارع وعوامل الخطر",
    titleEn: "Peri-implantitis: Definition, Histology, Progression & Risk Indicators",
    topics: [
      {
        id: "p7-t1",
        indexLabel: "الموضوع 13 · الشرائح 19 – 21",
        titleEn: "Definition, Histology & Non-Linear Accelerating Progression",
        titleAr: "تعريف التهاب ما حول الزرعة وخصائصه النسيجية ونمط تسارعه",
        simId: "p7-periimplantitis-prog-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): امتداد الالتهاب ذروياً وتسارع ذوبان العظم",
        segments: [
          {
            enHtml: `<h4>Slide 19: Peri-implantitis — Definition & Clinical Signs</h4>
              <ul>
                <li><mark class="hl-def" data-pair="1">Peri-implantitis was defined as a plaque-associated pathologic condition occurring in the tissue around dental implants.</mark></li>
                <li><mark class="hl-cause" data-pair="2">Peri-implant mucositis is assumed to precede peri-implantitis.</mark></li>
                <li><strong>The following characteristics should be considered:</strong></li>
                <li><strong>1- Peri-implantitis sites exhibit clinical signs of inflammation,</strong>
                  <ol type="a">
                    <li><mark class="hl-warn" data-pair="3">bleeding on probing and/or suppuration,</mark></li>
                    <li><mark class="hl-warn" data-pair="4">increased probing depths and/or recession of the mucosal margin</mark></li>
                    <li><mark class="hl-exam" data-pair="5">radiographic bone loss.</mark></li>
                  </ol>
                </li>
              </ul>
              <h4>Slide 20: Histological Characteristics</h4>
              <ul>
                <li><strong>2- The histological characteristics of peri-implantitis:</strong></li>
                <li><mark class="hl-exam" data-pair="6">Peri-implantitis lesions extend apical of the junctional/pocket epithelium and contain large numbers and densities of plasma cells, macrophages and neutrophils.</mark></li>
                <li><mark class="hl-diff" data-pair="7">In addition, peri-implantitis lesions are larger than those at peri-implant mucositis sites.</mark></li>
              </ul>
              <h4>Slide 21: Onset & Progression Pattern</h4>
              <ul>
                <li><strong>3- The onset and progression pattern of peri-implantitis:</strong></li>
                <li><mark class="hl-cause" data-pair="8">The onset of peri-implantitis may occur early during follow-up as indicated by radiographic data.</mark></li>
                <li><mark class="hl-exam" data-pair="9">Peri-implantitis, in the absence of treatment, seems to progress in a non-linear and accelerating pattern.</mark></li>
                <li><mark class="hl-diff" data-pair="10">Data suggest that the progression of peri-implantitis appears to be faster than that observed in periodontitis.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">هسه وصلنا للمرحلة الأخطر اللي تهدد بقاء الزرعة بالفم (Peri-implantitis):</span>
              <p>تعريفه الرسمي: <mark class="hl-def" data-pair="1">هو حالة مرضية مرتبطة بالبلاك (plaque-associated pathologic condition) تصير بالأنسجة حول الزرعات السنية</mark> و<mark class="hl-cause" data-pair="2">علمياً يُفترض إن التهاب المخاطية (peri-implant mucositis) يسبق دائماً التهاب ما حول الزرعة</mark>.</p>
              <p>المواقع المصابة بالـ peri-implantitis تبين علامات التهاب واضحة سريرياً وشعاعياً وهي:</p>
              <p>أ) <mark class="hl-warn" data-pair="3">نزف عند السبر و/أو قيح (BOP and/or suppuration)</mark>.</p>
              <p>ب) <mark class="hl-warn" data-pair="4">زيادة بعمق الجيوب و/أو انحسار بحافة الغشاء المخاطي (recession of the mucosal margin)</mark>.</p>
              <p>ج) <mark class="hl-exam" data-pair="5">فقدان عظمي واضح بالأشعة (radiographic bone loss)</mark>.</p>
              <p>وتحت المجهر شلون يختلف عن الـ mucositis؟ <mark class="hl-exam" data-pair="6">آفات الـ peri-implantitis تمتد ذروياً لتحت ظهارة الارتباط أو الجيب (extend apical of the junctional/pocket epithelium) وتحتوي أعداد وكثافات كبيرة من خلايا البلازما (plasma cells) والبالعات الكبيرة (macrophages) والعدلات (neutrophils)</mark> و<mark class="hl-diff" data-pair="7">حجم الآفة يكون أكبر بكثير من آفات الـ mucositis</mark>.</p>
              <p>زين شلون يبدي ويتطور؟ <mark class="hl-cause" data-pair="8">بدايته ممكن تصير مبكراً خلال المتابعة حسب بيانات الأشعة</mark> وإذا ما اتعالج <mark class="hl-exam" data-pair="9">يمشي بنمط غير خطي ومتسارع (non-linear and accelerating pattern)</mark> يعني مو يمشي شوية شوية ببطء لا كل ما يتقدم يتسارع أكثر و<mark class="hl-diff" data-pair="10">البيانات تشير إلى إنه أسرع من التهاب اللثة الداعم للأسنان (faster than periodontitis)</mark>!</p>`
          }
        ],
        helperNote: "احفظ الثلاث كلمات المفتاحية بالامتحان: (1) extend apical (2) macrophages + neutrophils + plasma cells (3) non-linear and accelerating pattern وأسرع من الـ periodontitis.",
        review: {
          simpleWay: "الـ <mark class=\"hl-def\">Peri-implantitis</mark> يسبقه Mucositis ويتميز بـ <mark class=\"hl-exam\">radiographic bone loss</mark>. نسيجياً <mark class=\"hl-exam\">extends apical</mark> وبيها <mark class=\"hl-class\">plasma cells + macrophages + neutrophils</mark>. ونمطه <mark class=\"hl-exam\">non-linear and accelerating</mark> و <mark class=\"hl-diff\">faster than periodontitis</mark>",
          focusPoints: [
            "التسلسل المرضي: <mark class=\"hl-cause\">Peri-implant mucositis precedes peri-implantitis</mark>",
            "العلامات الثلاث: <mark class=\"hl-warn\">BOP/suppuration + increased PD or recession</mark> + <mark class=\"hl-exam\">radiographic bone loss</mark>",
            "النسيجية: <mark class=\"hl-exam\">extend apical</mark> + كثافة عالية من <mark class=\"hl-class\">plasma cells & macrophages & neutrophils</mark> + حجم <mark class=\"hl-diff\">larger</mark>",
            "التطور: يبدأ <mark class=\"hl-cause\">early</mark> ويتطور بنمط <mark class=\"hl-exam\">non-linear and accelerating</mark> و <mark class=\"hl-diff\">faster than periodontitis</mark>"
          ],
          terms: [
            { en: "Non-linear and accelerating pattern", iq: "نمط تدهور العظم غير المنتظم والمتسارع مع مرور الوقت عند ترك المرض بلا علاج" },
            { en: "Macrophages and neutrophils", iq: "خلايا مناعية حادة ومزمنة تكثر بكثافة عالية في آفة التهاب ما حول الزرعة مقارنة بالميوكوسايتس" }
          ],
          compare: {
            title: "سرعة التطور وحجم الآفة: Peri-implantitis مقابل Periodontitis & Mucositis",
            aLabel: "Peri-implantitis vs Periodontitis",
            aText: "الـ Peri-implantitis يتطور <mark class=\"hl-diff\">بشكل أسرع (faster)</mark> وبنمط <mark class=\"hl-exam\">non-linear accelerating</mark>",
            bLabel: "Peri-implantitis vs Mucositis",
            bText: "أكبر حجماً ويمتد <mark class=\"hl-exam\">apical</mark> ويحوي <mark class=\"hl-class\">macrophages و neutrophils</mark> بكثافة"
          }
        }
      },
      {
        id: "p7-t2",
        indexLabel: "الموضوع 14 · الشرائح 22 – 24",
        titleEn: "Risk Indicators, Undetermined Factors & Iatrogenic Bone Loss",
        titleAr: "مؤشرات الخطر المؤكدة وغير الحاسمة وفقدان العظم العلاجي",
        simId: "p7-risk-factors-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الإسمنت تحت اللثوي وسوء التموضع وفقدان العظم",
        segments: [
          {
            enHtml: `<h4>Slide 22: Major Risk Indicators Part 1</h4>
              <ul>
                <li><strong>4- The major risk indicators for peri-implantitis:</strong>
                  <ol type="a">
                    <li><mark class="hl-exam" data-pair="1">history of severe periodontitis</mark></li>
                    <li><mark class="hl-exam" data-pair="2">poor plaque control</mark></li>
                    <li><mark class="hl-exam" data-pair="3">no regular maintenance care after implant therapy.</mark></li>
                  </ol>
                </li>
                <li><mark class="hl-diff" data-pair="4">Data identifying smoking and diabetes as potential risk indicators for peri-implantitis are inconclusive.</mark></li>
                <li><mark class="hl-cause" data-pair="5">There is some limited evidence linking peri-implantitis to factors such as post-restorative presence of submucosal cement and positioning of implants that does not facilitate oral hygiene and maintenance.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">هاي الشرائح 22 و 23 و 24 بيها أدق تصنيف لعوامل الخطر بالامتحان فركز وياي:</span>
              <p>شنو أقوى 3 مؤشرات خطر رئيسية ومثبتة لحدوث الـ peri-implantitis؟</p>
              <p>أ) <mark class="hl-exam" data-pair="1">تاريخ مرضي بالتهاب الأنسجة الداعمة الشديد (history of severe periodontitis)</mark>.</p>
              <p>ب) <mark class="hl-exam" data-pair="2">ضعف السيطرة على البلاك (poor plaque control)</mark>.</p>
              <p>ج) <mark class="hl-exam" data-pair="3">عدم وجود رعاية وصيانة دورية منتظمة بعد علاج الزرعة (no regular maintenance care)</mark>.</p>
              <p>زين والتدخين والسكري شخبارهم؟ هنا خدعة امتحان: <mark class="hl-diff" data-pair="4">البيانات اللي تحدد التدخين والسكري كمؤشرات خطر للـ peri-implantitis غير حاسمة (inconclusive)</mark> (على عكس الـ mucositis جانوا مذكورين كـ risk indicators معدِّلة!).</p>
              <p>وبعد اكو <mark class="hl-cause" data-pair="5">أدلة محدودة (limited evidence) تربط المرض بوجود إسمنت متبقي تحت اللثة بعد التركيب (submucosal cement) وبوضع الزرعة بتموضع ما يسهل التنظيف والصيانة</mark>.</p>`
          },
          {
            enHtml: `<h4>Slide 23: Factors Remaining to be Determined</h4>
              <ul>
                <li><strong>4- The major risk indicators for peri-implantitis: The role of</strong>
                  <ol type="a">
                    <li><mark class="hl-class" data-pair="6">peri-implant keratinized mucosa</mark></li>
                    <li><mark class="hl-class" data-pair="7">occlusal overload</mark></li>
                    <li><mark class="hl-class" data-pair="8">titanium particles</mark></li>
                    <li><mark class="hl-class" data-pair="9">bone compression necrosis</mark></li>
                    <li><mark class="hl-class" data-pair="10">micromotion and biocorrosion</mark></li>
                  </ol>
                  <strong>as risk indicators for peri-implantitis remains to be determined.</strong>
                </li>
              </ul>
              <h4>Slide 24: Inflammation vs Iatrogenic Bone Loss</h4>
              <ul>
                <li><strong>5-</strong> <mark class="hl-func" data-pair="11">Observational studies have indicated that crestal bone level changes at implants are typically associated with clinical signs of inflammation.</mark></li>
                <li><mark class="hl-warn" data-pair="12">However, there are situations in which peri-implant bone loss may occur due to iatrogenic factors, including malpositioning of the implant or surgical trauma.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">وبالشريحة 23 و 24 يذكرلنا عوامل بعد دورها قيد البحث بالإضافة للأسباب الطبية الخاطئة:</span>
              <p>خمس شغلات دورها كمؤشرات خطر للـ peri-implantitis <mark class="hl-class" data-pair="6">لا يزال قيد التحديد والدراسة (remains to be determined)</mark>: أ) <mark class="hl-class" data-pair="6">نقص المخاطية المتقرنة حول الزرعة (keratinized mucosa)</mark> ب) <mark class="hl-class" data-pair="7">الحمل الإطباقي الزائد (occlusal overload)</mark> ج) <mark class="hl-class" data-pair="8">جزيئات التيتانيوم (titanium particles)</mark> د) <mark class="hl-class" data-pair="9">نخر ضغط العظم (bone compression necrosis)</mark> هـ) <mark class="hl-class" data-pair="10">الحركة المجهرية والتآكل الحيوي (micromotion and biocorrosion)</mark>.</p>
              <p>وأخيراً بالشريحة 24: <mark class="hl-func" data-pair="11">الدراسات الرصدية تشير إن تغيرات مستوى العظم القمي بالزرعات ترتبط عادة بعلامات سريرية للالتهاب</mark>.</p>
              <p><mark class="hl-warn" data-pair="12">ومع ذلك اكو حالات يصير بيها فقدان عظم حول الزرعة بسبب أخطاء طبية (iatrogenic factors) تشمل سوء تموضع الزرعة (malpositioning) أو الرض الجراحي (surgical trauma)</mark> حتى لو ما كان السبب بكتيريا بالبداية.</p>`
          }
        ],
        helperNote: "ميز بدقة بين المجموعات الأربع في الشرائح 22-24: (1) عوامل رئيسية مؤكدة: severe periodontitis + poor plaque control + no regular maintenance (2) inconclusive: smoking & diabetes (3) limited evidence: submucosal cement + poor positioning (4) remains to be determined: 5 عوامل في الشريحة 23.",
        review: {
          simpleWay: "أهم 3 أسباب مؤكدة للـ <mark class=\"hl-exam\">Peri-implantitis</mark>: <mark class=\"hl-exam\">severe periodontitis + poor plaque control + no regular maintenance</mark>. الـ <mark class=\"hl-diff\">smoking & diabetes نتائجهم inconclusive</mark>. والـ <mark class=\"hl-cause\">submucosal cement</mark> إله limited evidence. والـ <mark class=\"hl-warn\">iatrogenic bone loss</mark> سببه malpositioning أو surgical trauma",
          focusPoints: [
            "العوامل الرئيسية الثلاثة: <mark class=\"hl-exam\">history of severe periodontitis / poor plaque control / no regular maintenance</mark>",
            "مصيدة امتحان: بيانات <mark class=\"hl-diff\">smoking and diabetes</mark> للـ peri-implantitis تعتبر <mark class=\"hl-diff\">inconclusive</mark>",
            "أدلة محدودة: <mark class=\"hl-cause\">submucosal cement</mark> و <mark class=\"hl-cause\">implant positioning</mark> الذي يعيق النظافة",
            "قيد التحديد (5 عوامل): <mark class=\"hl-class\">keratinized mucosa / occlusal overload / titanium particles / bone compression necrosis / micromotion & biocorrosion</mark>",
            "أسباب علاجية (Iatrogenic): <mark class=\"hl-warn\">malpositioning of implant or surgical trauma</mark>"
          ],
          terms: [
            { en: "Submucosal cement", iq: "بقايا إسمنت التاج المندفع تحت اللثة والذي يحبس البلاك ويسبب التهاباً" },
            { en: "Iatrogenic factors", iq: "أسباب ناتجة عن خطأ أثناء العملية أو التخطيط مثل سوء تموضع الزرعة أو الرض الجراحي" }
          ],
          compare: {
            title: "تصنيف الدليل العلمي لعوامل الخطر في Peri-implantitis",
            aLabel: "Major & Established Indicators",
            aText: "تاريخ severe periodontitis وضعف تنظيف البلاك <mark class=\"hl-exam\">وترك زيارات الصيانة</mark>",
            bLabel: "Inconclusive vs Undetermined",
            bText: "التدخين والسكري (<mark class=\"hl-diff\">inconclusive</mark>) والحمل الإطباقي والتيتانيوم والـ KM (<mark class=\"hl-class\">remains to be determined</mark>)"
          }
        }
      }
    ]
  },
  {
    pageNumber: 8,
    subtitle: "الشرائح 25 – 32 · التشخيص الدقيق والعلاج والحالات السريرية",
    titleAr: "تشخيص التهاب ما حول الزرعة والعلاج الجراحي والحالات السريرية",
    titleEn: "Peri-implantitis: Diagnosis, Surgical Treatments & Clinical Case Gallery",
    topics: [
      {
        id: "p8-t1",
        indexLabel: "الموضوع 15 · الشرائح 25 – 26",
        titleEn: "Diagnostic Criteria With & Without Previous Examination Data",
        titleAr: "تشخيص التهاب ما حول الزرعة بوجود فحوصات سابقة أو بغيابها",
        simId: "p8-periimplantitis-dx-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مسطرة الجيب ≥ 6 ملم وفقدان العظم ≥ 3 ملم",
        segments: [
          {
            enHtml: `<h4>Slide 25: Diagnosis WITH Previous Examination Data</h4>
              <ul>
                <li><strong>Diagnosis of peri-implantitis requires:</strong></li>
                <li><mark class="hl-warn" data-pair="1">Visual signs of inflammation.</mark></li>
                <li><mark class="hl-warn" data-pair="2">Presence of bleeding and/or suppuration on gentle probing.</mark></li>
                <li><mark class="hl-func" data-pair="3">Increased probing depth compared to previous examinations.</mark></li>
                <li><mark class="hl-exam" data-pair="4">Presence of bone loss beyond crestal bone level changes resulting from initial bone remodeling.</mark></li>
              </ul>
              <h4>Slide 26: Diagnosis in the ABSENCE of Previous Examination Data</h4>
              <ul>
                <li><strong>In the absence of previous examination data diagnosis of peri-implantitis can be based on the combination of:</strong></li>
                <li><mark class="hl-warn" data-pair="5">Presence of bleeding and/or suppuration on gentle probing.</mark></li>
                <li><mark class="hl-num" data-pair="6">Probing depths of ≥6 mm.</mark></li>
                <li><mark class="hl-num" data-pair="7">Bone levels ≥3 mm apical of the most coronal portion of the intraosseous part of the implant.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">وصلنا لأهم سؤال عملي بالامتحان السريري: شلون نشخص الـ Peri-implantitis بالحالتين؟</span>
              <p><strong>الحالة الأولى (عندك فحوصات وأشعة سابقة للمريض):</strong> التشخيص يتطلب 4 شغلات:</p>
              <p>1) <mark class="hl-warn" data-pair="1">علامات بصرية للالتهاب</mark>.</p>
              <p>2) <mark class="hl-warn" data-pair="2">وجود نزف و/أو قيح عند السبر اللطيف</mark>.</p>
              <p>3) <mark class="hl-func" data-pair="3">زيادة عمق السبر (increased probing depth) مقارنة بالفحوصات السابقة</mark>.</p>
              <p>4) <mark class="hl-exam" data-pair="4">وجود فقدان عظمي يتعدى التغيرات الناتجة عن إعادة تشكيل العظم الأولي</mark>.</p>
              <p><strong>الحالة الثانية (ما عندك أي فحوصات أو أشعة قديمة للمريض — جاك لأول مرة!):</strong> هنا نعتمد على اجتماع ثلاث قياسات وأرقام مهمة كلش للامتحان:</p>
              <p>• <mark class="hl-warn" data-pair="5">وجود نزف و/أو قيح عند السبر اللطيف</mark>.</p>
              <p>• <mark class="hl-num" data-pair="6">عمق السبر يكون أكبر أو يساوي 6 ملم (≥6 mm)</mark>.</p>
              <p>• <mark class="hl-num" data-pair="7">مستوى العظم يكون نازل بمسافة أكبر أو تساوي 3 ملم ذروياً (≥3 mm apical) من أكثر جزء تاجي للجزء المغروس بالعظم من الزرعة</mark>.</p>`
          }
        ],
        helperNote: "الرقمان الذهبيان في غياب البيانات السابقة: عمق السبر ≥ 6 mm ومستوى العظم ≥ 3 mm apical للجزء داخل العظم مع وجود BOP أو قيح.",
        review: {
          simpleWay: "لو عندك ملف قديم للزرعة تشخص بزيادة PD ونزول العظم بعد الـ remodeling. بس لو <mark class=\"hl-exam\">ماكو previous data</mark> لازم تجتمع 3 شروط: <mark class=\"hl-warn\">BOP/suppuration</mark> و <mark class=\"hl-num\">PD ≥ 6 mm</mark> و <mark class=\"hl-num\">bone level ≥ 3 mm apical</mark> للـ intraosseous part",
          focusPoints: [
            "مع وجود بيانات سابقة: التهاب + BOP/قيح + <mark class=\"hl-func\">increased PD</mark> + <mark class=\"hl-exam\">bone loss beyond initial remodeling</mark>",
            "في غياب البيانات السابقة: <mark class=\"hl-warn\">BOP and/or suppuration</mark> + <mark class=\"hl-num\">PD ≥ 6 mm</mark> + <mark class=\"hl-num\">bone levels ≥ 3 mm apical</mark>",
            "انتبه: يجب اجتماع المعايير الثلاثة (<mark class=\"hl-exam\">combination of</mark>) معاً عند غياب الأشعة السابقة"
          ],
          terms: [
            { en: "Probing depths of ≥6 mm", iq: "عتبة عمق السبر المطلوبة لتشخيص التهاب ما حول الزرعة في غياب قراءات سابقة" },
            { en: "Bone levels ≥3 mm apical", iq: "تراجع العظم بمقدار 3 ملم أو أكثر ذروياً عن أعلى نقطة في الجزء العظمي للزرعة" }
          ],
          compare: {
            title: "التشخيص بوجود السجلات السابقة مقابل غيابها",
            aLabel: "With Previous Data",
            aText: "يكفي إثبات <mark class=\"hl-func\">زيادة عمق الجيب</mark> وفقدان عظم إضافي مع الالتهاب",
            bLabel: "Without Previous Data",
            bText: "مطلوب اجتماع: BOP/قيح + <mark class=\"hl-num\">PD ≥ 6 mm</mark> + <mark class=\"hl-num\">عظم ≥ 3 mm</mark>"
          }
        }
      },
      {
        id: "p8-t2",
        indexLabel: "الموضوع 16 · الشرائح 27 – 32",
        titleEn: "Non-Surgical, Resective & Regenerative Treatments + Case Gallery",
        titleAr: "خطة العلاج غير الجراحي والجراحي الاستئصالي والتجديدي والصور السريرية",
        simId: "p8-surgical-tx-sim",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الجراحة الاستئصالية مقابل التجديد العظمي",
        segments: [
          {
            enHtml: `<h4>Slide 27: 1. Non-Surgical Therapy</h4>
              <ul>
                <li><strong>The treatment includes:</strong></li>
                <li><strong>1. Non-surgical therapy:</strong> <mark class="hl-warn" data-pair="1">it usually provides clinical improvements, but may not be sufficient to treat advanced cases.</mark></li>
                <li><mark class="hl-func" data-pair="2">It allows the clinician time to evaluate the healing response of the tissues and the patient’s ability to perform effective oral hygiene measures.</mark></li>
                <li><mark class="hl-class" data-pair="3">Mechanical therapy can be supplemented with locally delivered antibiotics and anti-septics.</mark></li>
              </ul>
              <h4>Slide 28: 2. Surgical Interventions — Resective Treatment</h4>
              <ul>
                <li><strong>2. Surgical interventions:</strong> <mark class="hl-class" data-pair="4">surgical approaches usually include either resective or regenerative procedures.</mark></li>
                <li><mark class="hl-def" data-pair="5">Resective treatment involves removing the infected tissue around the implant and smoothing the surface of the implant to remove any residual bacteria.</mark></li>
                <li><mark class="hl-diff" data-pair="6">This approach can be effective in stopping the progression of periimplantitis, but it does not typically result in new bone growth.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">شخصنا الـ Peri-implantitis هسه شلون نعالجه خطوة بخطوة؟</span>
              <p><strong>الخطوة 1: العلاج غير الجراحي (Non-surgical therapy):</strong> <mark class="hl-warn" data-pair="1">عادة ينطي تحسن سريري بس مو كافي لوحده لعلاج الحالات المتقدمة</mark>.</p>
              <p>ليش لعد نسويه بالأول؟ <mark class="hl-func" data-pair="2">لأنه ينطي الطبيب وقت يقيّم استجابة الأنسجة للشفاء ويقيّم قدرة المريض على تطبيق نظافة الفم بشكل فعال</mark> و<mark class="hl-class" data-pair="3">نكدر ندعم التنظيف الميكانيكي بمضادات حيوية ومطهرات موضعية (locally delivered antibiotics and anti-septics)</mark>.</p>
              <p><strong>الخطوة 2: التدخلات الجراحية (Surgical interventions):</strong> <mark class="hl-class" data-pair="4">تشمل نوعين: إما استئصالية (resective) أو تجديدية (regenerative)</mark>.</p>
              <p>• <mark class="hl-def" data-pair="5">العلاج الاستئصالي (Resective treatment) يتضمن إزالة الأنسجة المصابة حول الزرعة وتنعيم سطح الزرعة (smoothing the surface) حتى نشيل أي بكتيريا متبقية</mark>.</p>
              <p>شنو حدود هاي الطريقة؟ <mark class="hl-diff" data-pair="6">فعالة جداً بإيقاف تطور المرض لكنها عادة ما تنتج نمو عظم جديد (does not typically result in new bone growth)</mark>.</p>`
          },
          {
            enHtml: `<h4>Slide 29: Regenerative Treatment & Choice Criteria</h4>
              <ul>
                <li><mark class="hl-def" data-pair="7">Regenerative treatment, aims to restore the lost bone and soft tissue around the implant.</mark></li>
                <li><mark class="hl-class" data-pair="8">This may involve the use of bone grafts, membrane barriers, growth factors, or other techniques to promote the growth of new bone and tissue.</mark></li>
                <li><mark class="hl-diff" data-pair="9">While regenerative treatment can be more complex and costly than resective treatment, it may offer a more long-lasting solution by addressing the underlying bone loss.</mark></li>
                <li><strong>The choice of treatment approach will depend on</strong>
                  <ol type="a">
                    <li><mark class="hl-cause" data-pair="10">the severity of the periimplantitis</mark></li>
                    <li><mark class="hl-cause" data-pair="11">the amount of bone loss</mark></li>
                    <li><mark class="hl-cause" data-pair="12">other factors specific to the individual patient</mark></li>
                  </ol>
                </li>
              </ul>
              <h4>Slide 30: 3. Maintenance Care</h4>
              <ul>
                <li><strong>3.</strong> <mark class="hl-func" data-pair="13">Maintenance care</mark></li>
              </ul>
              <h4>Slides 31 – 32: Clinical &amp; Radiographic Case Photographs</h4>
              <ul>
                <li><mark class="hl-exam" data-pair="14">Slide 31 (1a &amp; 1b): Periapical radiographs showing peri-implant bone loss around splinted dental implants. (1c): Clinical view showing profuse bleeding and purulent suppuration at the mucosal margin. (1d): Deep periodontal probing ≥6 mm with mucosal recession exposing the metallic collar.</mark></li>
                <li><mark class="hl-exam" data-pair="15">Slide 32: Intraoperative open-flap surgical photograph revealing severe peri-implant bone defect and exposed titanium implant threads after flap reflection.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">أما إذا نريد نرجع العظم المفقود فهنا نجي للعلاج التجديدي والصور الحقيقية:</span>
              <p>• <mark class="hl-def" data-pair="7">العلاج التجديدي (Regenerative treatment) يهدف إلى استعادة العظم المفقود والأنسجة الرخوة حول الزرعة</mark>.</p>
              <p>شلون نسويه؟ <mark class="hl-class" data-pair="8">باستخدام طعوم عظمية (bone grafts) وأغشية حاجزة (membrane barriers) وعوامل نمو (growth factors) أو تقنيات ثانية تحفز نمو عظم ونسيج جديد</mark>.</p>
              <p><mark class="hl-diff" data-pair="9">رغم إنه أكثر تعقيداً وكلفة من الاستئصالي بس ينطي حل طويل الأمد أكثر لأنه يعالج السبب الأساسي وهو فقدان العظم</mark>.</p>
              <p>وشلون نختار الطريقة الأنسب؟ الاختيار يعتمد على: أ) <mark class="hl-cause" data-pair="10">شدة المرض (severity)</mark> ب) <mark class="hl-cause" data-pair="11">كمية فقدان العظم (amount of bone loss)</mark> ج) <mark class="hl-cause" data-pair="12">عوامل ثانية خاصة بكل مريض</mark>.</p>
              <p><strong>والخطوة 3 الأخيرة:</strong> <mark class="hl-func" data-pair="13">الرعاية والصيانة المستمرة (Maintenance care)</mark>.</p>
              <p>وأخيراً بالشرائح 31 و 32 تشوف صور سريرية حقيقية تطبق كل اللي تعلمناه: <mark class="hl-exam" data-pair="14">الصورتان 1a و 1b بالأشعة تبين فقدان العظم حول زرعتين و 1c تبين نزف وقيح واضح عند اللثة و 1d تبين المسبار داخل بعمق ≥6 ملم مع انكشاف العنق المعدني</mark> و<mark class="hl-exam" data-pair="15">الشريحة 32 تبين فتح اللثة جراحياً بالعملية مع انكشاف حلقات الزرعة وفجوة العظم العميقة</mark>.</p>`
          }
        ],
        helperNote: "مقارنة جوهرية للامتحان: الـ Resective treatment يوقف المرض بتنعيم السطح وإزالة النسيج الملتهب لكنه لا يبني عظماً جديداً بينما الـ Regenerative يعيد بناء العظم بـ bone grafts + membrane barriers + growth factors.",
        review: {
          simpleWay: "العلاج 3 مراحل: أول شي <mark class=\"hl-func\">Non-surgical</mark> (مو كافي للحالات المتقدمة بس يقيم الشفاء والنظافة) بعدين <mark class=\"hl-class\">Surgical</mark>: يا إما <mark class=\"hl-def\">Resective</mark> (ينعم السطح ويوقف المرض بس ما يبني عظم) أو <mark class=\"hl-def\">Regenerative</mark> (grafts + membranes + growth factors لبناء عظم جديد) وأخيراً <mark class=\"hl-func\">Maintenance</mark>",
          focusPoints: [
            "Non-surgical: <mark class=\"hl-warn\">may not be sufficient for advanced cases</mark> لكنه يقيم الشفاء والالتزام ويمكن دعمه بـ <mark class=\"hl-class\">locally delivered antibiotics & antiseptics</mark>",
            "Resective: إزالة النسيج المصاب وتنعيم السطح ← يوقف المرض <mark class=\"hl-diff\">but does NOT typically result in new bone growth</mark>",
            "Regenerative: <mark class=\"hl-class\">bone grafts + membrane barriers + growth factors</mark> ← أغلى وأعقد بس <mark class=\"hl-diff\">more long-lasting</mark>",
            "معايير الاختيار: <mark class=\"hl-cause\">severity + amount of bone loss + patient-specific factors</mark>"
          ],
          terms: [
            { en: "Resective treatment", iq: "علاج جراحي يزيل النسيج الملتهب وينعم سطح الزرعة لإيقاف المرض دون بناء عظم جديد" },
            { en: "Regenerative treatment", iq: "علاج جراحي يستخدم الطعوم العظمية والأغشية وعوامل النمو لاستعادة العظم المفقود" }
          ],
          compare: {
            title: "المقارنة الحاسمة بين الجراحة الاستئصالية والجراحة التجديدية",
            aLabel: "Resective Surgery",
            aText: "إزالة النسيج المصاب وتنعيم السطح وتوقف التطور <mark class=\"hl-diff\">بدون نمو عظم جديد</mark>",
            bLabel: "Regenerative Surgery",
            bText: "طعوم عظمية وأغشية وعوامل نمو <mark class=\"hl-func\">لاستعادة العظم المفقود</mark> وحل أطول أمداً"
          }
        }
      }
    ]
  }
];

export const PAGE_REVIEWS = {
  1: {
    title: "ملخص الصفحة 1 · الطيف المرضي وتصنيف 2017",
    simpleWay: "تصنيف <mark class=\"hl-exam\">J. G. Caton et al 2017</mark> قسّم الحالة حول الزرعة إلى 3 أقسام: <mark class=\"hl-func\">Health</mark> (قبل المرض) و <mark class=\"hl-cause\">Mucositis</mark> (بداية المرض على اللثة فقط) و <mark class=\"hl-warn\">Peri-implantitis</mark> (تطور المرض وذوبان العظم)",
    takeaways: [
      "قبل بدء المرض (<mark class=\"hl-func\">Prior to disease onset</mark>) تكون الأنسجة سليمة وعظمها كامل",
      "بداية المرض (<mark class=\"hl-cause\">Disease onset</mark>) تبدأ بالـ peri-implant mucositis بدون خسارة عظمية",
      "تطور المرض (<mark class=\"hl-warn\">Disease progression</mark>) يصل إلى peri-implantitis مع كشف الحلقات",
      "ورشة العمل الرسمية للتصنيف هي <mark class=\"hl-exam\">J. G. Caton et al 2017</mark>"
    ],
    traps: [
      "لا تخلط بين <mark class=\"hl-cause\">Disease onset</mark> (الـ mucositis) وبين <mark class=\"hl-warn\">Disease progression</mark> (الـ peri-implantitis)",
      "سنة التصنيف المعتمد هي <mark class=\"hl-num\">2017</mark> والمؤلف هو Caton et al"
    ]
  },
  2: {
    title: "ملخص الصفحة 2 · الصفات السريرية للصحة والحليمة والفحص",
    simpleWay: "الصحة تتعرف <mark class=\"hl-def\">clinically & histologically</mark> وبها غياب لـ 4 علامات (<mark class=\"hl-func\">erythema + BOP + swelling + suppuration</mark>). بالنظر تشبه السن بس <mark class=\"hl-diff\">الـ PD أكبر والحليمة أقصر</mark>. ولا يوجد مدى سبر ثابت للصحة",
    takeaways: [
      "علامات الصحة: غياب الـ erythema والـ BOP والـ swelling والـ suppuration",
      "الـ PD حول الزرعة السليمة <mark class=\"hl-diff\">usually greater</mark> والحليمة بين الأسنان <mark class=\"hl-diff\">shorter</mark>",
      "الحليمة بين زرعة وسن يحددها <mark class=\"hl-cause\">نسيج السن المجاور</mark> وبين زرعتين يحددها <mark class=\"hl-exam\">bone crest</mark>",
      "طرق كشف الالتهاب: <mark class=\"hl-class\">visual inspection + probing + digital palpation</mark>"
    ],
    traps: [
      "عبارة <mark class=\"hl-exam\">It is not possible to define a range of probing depths compatible with peri-implant health</mark> تجي بالـ MCQ دائماً",
      "انتبه للفرق بين محدد الحليمة بين زرعة وسن (أنسجة السن) وبين زرعتين (قمة العظم)"
    ]
  },
  3: {
    title: "ملخص الصفحة 3 · النسيجية والفروقات المجهرية عن السن",
    simpleWay: "ممكن تلقى صحة حول زرعة عظمها ناقص (<mark class=\"hl-exam\">reduced bone support</mark>). ارتفاع المخاطية <mark class=\"hl-num\">3 to 4 mm</mark>. ومقارنة بالسن ماكو <mark class=\"hl-diff\">cementum/PDL ولا inserting fibers</mark> والظهارة أطول والتروية أقل (<mark class=\"hl-warn\">less vascularized</mark>)",
    takeaways: [
      "ارتفاع الغشاء المخاطي السليم حول الزرعة بمعدل <mark class=\"hl-num\">3 to 4 mm</mark>",
      "الجزء التاجي مبطن بـ <mark class=\"hl-def\">sulcular & thin junctional epithelium</mark> والذروي تماس مباشر مع <mark class=\"hl-func\">CT</mark>",
      "معظم الجزء العظمي بتماس مع <mark class=\"hl-func\">mineralized bone</mark> والباقي مع نخاع العظم والأوعية أو نسيج ليفي",
      "4 فروقات عن السن: بلا cementum/PDL وبلا inserting fibers وظهارة أطول وتروية دموية أقل"
    ],
    traps: [
      "وجود <mark class=\"hl-cause\">small infiltrate of inflammatory cells</mark> جانبياً بالـ CT في الحالة السليمة أمر طبيعي ولا يعني مرضاً",
      "الصحة ممكنة حتى مع <mark class=\"hl-exam\">reduced bone support</mark> طالما لا يوجد التهاب ولا تدهور مستمر"
    ]
  },
  4: {
    title: "ملخص الصفحة 4 · تشخيص الصحة والقياسات IS/fBic والصيانة",
    simpleWay: "تشخيص الصحة يحتاج 4 غيابات (التهاب و BOP/قيح و زيادة PD و فقدان عظم بعد الـ <mark class=\"hl-exam\">initial bone remodeling</mark>). والصيانة كل <mark class=\"hl-num\">6 أشهر أو أقل</mark> والتنظيف الميكانيكي <mark class=\"hl-exam\">mandatory</mark>",
    takeaways: [
      "معايير تشخيص الصحة: لا التهاب + لا BOP/suppuration + لا زيادة PD + لا فقدان عظم بعد initial remodeling",
      "رموز القياس النسيجي بالشريحة 12: <mark class=\"hl-num\">IS</mark> الكتف و <mark class=\"hl-num\">BC</mark> قمة العظم و <mark class=\"hl-num\">fBic</mark> أول تماس و <mark class=\"hl-num\">%BL</mark> و <mark class=\"hl-num\">%BIC</mark>",
      "تكرار زيارات الصيانة يعتمد على <mark class=\"hl-cause\">risk indicators + homecare compliance + prosthetic design</mark>",
      "إزالة البيوفيلم ميكانيكياً (<mark class=\"hl-exam\">Mechanical instrumentation</mark>) إجراء إجباري بالزيارات"
    ],
    traps: [
      "الفترة المفضلة للمتابعة هي <mark class=\"hl-num\">6-month visit interval or shorter</mark> وليس كل سنة",
      "تغير العظم الناتج عن <mark class=\"hl-func\">initial bone remodeling</mark> لا يُحسب فقداناً مرضياً"
    ]
  },
  5: {
    title: "ملخص الصفحة 5 · التهاب الغشاء المخاطي (السبب والسلوك والنسيجية)",
    simpleWay: "الـ <mark class=\"hl-def\">Mucositis</mark> سببه <mark class=\"hl-exam\">plaque accumulation</mark> وينعكس بعلاج البلاك وياخذ <mark class=\"hl-num\">more than 3 weeks</mark> ليروح. والآفة بيها <mark class=\"hl-class\">vascular structures + plasma cells + lymphocytes</mark> ولا تعبر للـ <mark class=\"hl-exam\">supracrestal CT</mark>",
    takeaways: [
      "العلامة السريرية الأساسية للـ mucositis هي <mark class=\"hl-warn\">bleeding on gentle probing</mark>",
      "زيادة عمق السبر PD بالتهاب المخاطية سببها <mark class=\"hl-cause\">swelling + decrease in probing resistance</mark>",
      "عوامل الخطر المعدِّلة: اختلاف استجابة الجسم + <mark class=\"hl-warn\">smoking + diabetes + radiation therapy</mark>",
      "الآفة النسيجية لا تمتد ذروياً (<mark class=\"hl-exam\">does NOT extend apical</mark>) تحت الظهارة الارتباطية"
    ],
    traps: [
      "مدة الشفاء قد تطول إلى <mark class=\"hl-num\">more than 3 weeks</mark> بعد إعادة السيطرة على البلاك",
      "الأدلة على الـ non-plaque induced mucositis محدودة جداً (<mark class=\"hl-def\">very limited evidence</mark>)"
    ]
  },
  6: {
    title: "ملخص الصفحة 6 · تشخيص وعلاج التهاب الغشاء المخاطي",
    simpleWay: "التشخيص يحتاج التهاب بصري و <mark class=\"hl-exam\">BOP/قيح</mark> (سواء زاد PD أو لا) مع <mark class=\"hl-func\">عدم فقدان العظم</mark>. والعلاج الميكانيكي بـ <mark class=\"hl-class\">titanium curettes + ultrasonic plastic sleeve + air-polishing</mark> هو الأساس",
    takeaways: [
      "تشخيص التهاب المخاطية يكون <mark class=\"hl-exam\">with or without increased probing depth</mark> وبدون bone loss",
      "الأدوات الميكانيكية الآمنة: كيريت تيتانيوم وألتراسونيك بغلاف بلاستيكي وأجهزة air-polishing",
      "العلاجات المساعدة (المطهرات والمضادات والليزر والبروبيوتيك) تعطي <mark class=\"hl-exam\">only minimal clinical improvements</mark>",
      "يلي العلاج غير الجراحي برنامج <mark class=\"hl-func\">Maintenance care</mark>"
    ],
    traps: [
      "لا تختار الليزر أو المضادات الحيوية كعلاج رئيسي للـ mucositis لأن تحسنها <mark class=\"hl-exam\">minimal</mark> فقط",
      "وجود <mark class=\"hl-func\">bone loss</mark> ينقل التشخيص فوراً من mucositis إلى peri-implantitis"
    ]
  },
  7: {
    title: "ملخص الصفحة 7 · التهاب ما حول الزرعة وعوامل الخطر",
    simpleWay: "الـ <mark class=\"hl-def\">Peri-implantitis</mark> يتميز بفقدان عظمي ومجهرها يمتد <mark class=\"hl-exam\">apical</mark> مع <mark class=\"hl-class\">plasma cells + macrophages + neutrophils</mark> ويتسارع <mark class=\"hl-exam\">non-linear & faster than periodontitis</mark>. والتدخين والسكري هنا <mark class=\"hl-diff\">inconclusive</mark>",
    takeaways: [
      "العلامات السريرية: BOP/قيح + زيادة PD أو انحسار اللثة + <mark class=\"hl-exam\">radiographic bone loss</mark>",
      "تطور المرض غير خطي ومتسارع (<mark class=\"hl-exam\">non-linear and accelerating</mark>) وأسرع من التهاب اللثة الداعم",
      "عوامل الخطر الرئيسية المؤكدة: <mark class=\"hl-exam\">severe periodontitis + poor plaque control + no regular maintenance</mark>",
      "الإسمنت تحت اللثوي وسوء التموضع إلهما <mark class=\"hl-cause\">limited evidence</mark> و5 عوامل قيد التحديد والرض الجراحي سبب علاجي"
    ],
    traps: [
      "انتبه: <mark class=\"hl-diff\">Smoking and diabetes</mark> كعوامل خطر للـ peri-implantitis تعتبر بياناتها <mark class=\"hl-diff\">inconclusive</mark>",
      "الخلية المميزة التي تُذكر بكثافة في peri-implantitis مع البلازما هي <mark class=\"hl-class\">macrophages & neutrophils</mark>"
    ]
  },
  8: {
    title: "ملخص الصفحة 8 · تشخيص التهاب ما حول الزرعة والعلاج والحالات",
    simpleWay: "بدون فحوصات قديمة التشخيص يحتاج <mark class=\"hl-warn\">BOP/قيح</mark> + <mark class=\"hl-num\">PD ≥ 6 mm</mark> + <mark class=\"hl-num\">عظم ≥ 3 mm apical</mark>. وبالجراحة <mark class=\"hl-diff\">Resective يوقف المرض بلا عظم جديد</mark> بينما <mark class=\"hl-func\">Regenerative يبني عظم</mark> بالطعوم والأغشية",
    takeaways: [
      "أرقام التشخيص في غياب البيانات السابقة: <mark class=\"hl-num\">PD ≥ 6 mm</mark> و <mark class=\"hl-num\">bone levels ≥ 3 mm apical</mark> مع BOP/قيح",
      "العلاج غير الجراحي يفيد بتقييم الشفاء والنظافة وقد يُدعم بمضادات ومطهرات موضعية لكنه قد لا يكفي للحالات المتقدمة",
      "الجراحة الاستئصالية (<mark class=\"hl-def\">Resective</mark>): تزيل النسيج المصاب وتنعم سطح الزرعة ولكن لا تعطي نمو عظم جديد",
      "الجراحة التجديدية (<mark class=\"hl-def\">Regenerative</mark>): تستخدم <mark class=\"hl-class\">bone grafts + membrane barriers + growth factors</mark> وحلها أطول أمداً"
    ],
    traps: [
      "احفظ العتبتين بدقة: <mark class=\"hl-num\">≥ 6 mm</mark> لعمق السبر و <mark class=\"hl-num\">≥ 3 mm</mark> لمستوى العظم وليس العكس",
      "الـ <mark class=\"hl-diff\">Resective treatment</mark> يوقف التطور فقط ولا يعوض العظم المفقود"
    ]
  }
};
