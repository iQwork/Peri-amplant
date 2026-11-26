function stepObliqueAxis(u, tNorm, cfg) {
  const cycles = cfg.cycles ?? 6;
  const phase = u * Math.PI * cycles;
  const microStep = (1 - u) * 0.002 * Math.sin(phase);
  const endY = cfg.startY + cfg.travelY;
  const posY = cfg.startY + u * cfg.travelY + microStep;
  const baseRot = cfg.baseRot ?? 0;
  const axisX = cfg.endTargetX - ((posY - endY) * Math.sin(baseRot)) / (16 / 9);
  const cOff = cfg.contactOffsetY ?? 0;
  const pos2Y = posY + cOff;
  const pos2X = axisX - (cOff * Math.sin(baseRot)) / (16 / 9);
  const tilt2 = baseRot + (u < 0.97 ? Math.sin(phase + tNorm * Math.PI * 2) * 0.016 : 0);
  return {
    phase,
    microStep,
    posY,
    axisX,
    pos2Y,
    pos2X,
    tilt2,
    baseRot,
    sheenPhase: u < 0.99 ? tNorm : -1
  };
}

function drawCavityDepthGrad() {
  // Base anatomy and X-ray images already include authentic sculpted pocket depth without dark boxes.
}

function renderSplitOrSingle(ctx, w, st, renderLayer) {
  if (st.splitActive) {
    renderLayer(false, 0, st.splitScreenX);
    renderLayer(true, st.splitScreenX, w);
  } else {
    renderLayer(st.xrayMode, void 0, void 0);
  }
}

export const TOPIC_STUDIOS = {
  // =========================================================================
  // p1-t1 : Peri-implant Diseases Spectrum & Progression Timeline
  // =========================================================================
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-spectrum-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_three_stages_implant_1795720852744.jpg",
    xrayImageUrl: "/src/assets/xray/three_stages_xray.jpg",
    imageAlt: "Three stages of peri-implant health mucositis and peri-implantitis",
    hudTitleAr: "المراحل الثلاث: الصحة والالتهاب السطحي وذوبان العظم",
    hudBadgeEn: "DISEASE SPECTRUM & TIMELINE",
    extraImages: {
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png",
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "شريط التدرج الزمني للمرض (من الصحة إلى تآكل العظم)",
      minLabel: "Prior to Onset",
      maxLabel: "Progression",
      defaultVal: 50,
      formatReadout(val) {
        if (val < 34) return { text: "Healthy · أنسجة سليمة وعظم كامل", tone: "ok" };
        if (val < 68) return { text: "Mucositis · التهاب مخاطي بلا ذوبان عظم", tone: "warn" };
        return { text: "Peri-implantitis · جيب عميق وفقدان عظم", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.91 },
      p1: { x: 0.82, y: 0.91 },
      handleLabel: "اسحب لمتابعة خط الزمن"
    },
    targets: [
      {
        id: "t-health",
        titleEn: "Prior to Disease Onset (Health)",
        labelAr: "قبل بداية المرض: أنسجة سليمة",
        posPct: { x: 18, y: 40 },
        syncKeywords: ["Healthy peri-implant tissues", "Prior to disease onset"],
        descIq: "الزرعة اليسرى تمثل مرحلة Prior to disease onset حيث اللثة وردية مشدودة والعظم القمي كامل حول الحلقات"
      },
      {
        id: "t-mucositis",
        titleEn: "Disease Onset (Mucositis)",
        labelAr: "بداية المرض: التهاب المخاطية",
        posPct: { x: 50, y: 36 },
        syncKeywords: ["Peri-implant mucositis", "Peri-implant disease onset"],
        descIq: "الزرعة الوسطى تمثل بداية المرض بتراكم البلاك واحمرار اللثة بينما العظم الساند باقي سليم بمكانه"
      },
      {
        id: "t-peri",
        titleEn: "Disease Progression (Peri-implantitis)",
        labelAr: "تفاقم المرض: ذوبان العظم",
        posPct: { x: 82, y: 46 },
        syncKeywords: ["Peri-implantitis", "vertical saucer-shaped bone loss"],
        descIq: "الزرعة اليمنى تمثل التطور المتقدم للمرض مع جيب عميق وفقدان عظمي مائل يكشف الحلقات العلوية للزرعة"
      }
    ],
    scenarios: [
      {
        labelAr: "نظرة عامة للمراحل الثلاث",
        badgeEn: "3-STAGE SPECTRUM OVERVIEW",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.0 },
        highlightTargetId: "t-health",
        xraySuggested: false,
        defaultParam: 50,
        seeIq: "شوف الزرعات الثلاث من اليسار لليمين: سليمة وردية ثم لثة ملتهبة بلا فقدان عظم ثم جيب عظمي مائل يكشف الحلقات",
        whyIq: "البلاك يبدي المرض بالتهاب سطحي وإذا انترك بدون علاج يتحول إلى تآكل عظمي يهدد ثبات الزرعة",
        tipIq: "الفاصل بين المرحلتين هو العظم: Mucositis يضرب اللثة فقط و Peri-implantitis يذوب العظم",
        tipEn: "Onset = Mucositis (no bone loss) -> Progression = Peri-implantitis (bone loss)"
      },
      {
        labelAr: "تركيز على التهاب المخاطية",
        badgeEn: "STAGE 2 · MUCOSITIS FOCUS",
        duration: 8,
        focus: { cx: 0.5, cy: 0.42, scale: 1.65 },
        highlightTargetId: "t-mucositis",
        xraySuggested: false,
        defaultParam: 52,
        seeIq: "تكبير على الزرعة الوسطى يوضح احمرار وتورم اللثة حول التاج مع بقاء قمة العظم كاملة",
        whyIq: "في بداية المرض يبقى الالتهاب محصوراً فوق العظم ويمكن إرجاعه للحالة السليمة بإزالة البلاك",
        tipIq: "في الشريحة 3: مرحلة بداية المرض هي Disease onset وتمثلها حالة Peri-implant mucositis",
        tipEn: "Disease onset = Mucositis confined to peri-implant mucosa"
      },
      {
        labelAr: "أشعة ذوبان العظم المتقدم",
        badgeEn: "STAGE 3 · RADIOGRAPHIC BONE LOSS",
        duration: 8,
        focus: { cx: 0.78, cy: 0.48, scale: 1.55 },
        highlightTargetId: "t-peri",
        xraySuggested: true,
        defaultParam: 88,
        seeIq: "بالأشعة تشوف الحفرة العظمية المظلمة حول الحلقات العلوية للزرعة اليمنى مقارنة ببقاء العظم باليسرى",
        whyIq: "الأشعة تكشف الفرق الحقيقي بين Mucositis والـ Peri-implantitis لأن فقدان العظم يظهر كفراغ إشعاعي حول العنق",
        tipIq: "كشف الحلقات العلوية في الأشعة مع علامات الالتهاب يعني انتقالنا إلى Disease progression",
        tipEn: "Saucer-shaped crestal radiolucency confirms progression to Peri-implantitis"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const stageX = u < 0.34 ? 0.181 : (u < 0.68 ? 0.5 : 0.819);
      const neckX = stageX + 0.045;
      const localU = u < 0.34 ? u / 0.34 : (u < 0.68 ? (u - 0.34) / 0.34 : (u - 0.68) / 0.32);
      const travelDepth = u < 0.34 ? 0.05 : (u < 0.68 ? 0.095 : 0.155);
      const kin = stepObliqueAxis(localU, tNorm, {
        endTargetX: neckX,
        startY: 0.31,
        travelY: travelDepth,
        baseRot: -0.13,
        contactOffsetY: -0.025,
        cycles: 5
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, neckX - 0.014, 0.33, neckX + 0.02, 0.35 + travelDepth + 0.02, isXray ? "6, 12, 22" : "40, 12, 16", 0.5);
        h2.drawFlowTrack(ctx, [toPx(0.18, 0.88), toPx(0.5, 0.88), toPx(0.82, 0.88)], tNorm, u > 0.67 ? "#EF4444" : (u > 0.33 ? "#F59E0B" : "#10B981"), {
          width: 3,
          pulseCount: 2,
          showTip: true
        });
        if (u >= 0.34) {
          const plaqueH = u > 0.67 ? 0.115 : 0.088;
          h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", neckX - 0.008, 0.345, plaqueH, {
            anchorX: 0.5,
            anchorY: 0,
            alpha: Math.min(0.92, 0.38 + localU * 0.54),
            rotationRad: -0.08,
            sheenPhase: kin.sheenPhase,
            sheenAlpha: 0.22,
            minScreenX: minX,
            maxScreenX: maxX
          });
        }
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.56, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          alpha: 0.96,
          sheenPhase: kin.sheenPhase,
          sheenAlpha: 0.25,
          clipRect: { x: neckX - 0.09, y: -1.0, w: 0.18, h: 1.54 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const c = toPx(0.819, 0.46);
          h2.drawShockRings(ctx, c.x, c.y, tNorm, 32, "#F87171");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p1-t2 : 2017 Caton et al. Workshop Classification
  // =========================================================================
  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-caton-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_three_stages_implant_1795720852744.jpg",
    xrayImageUrl: "/src/assets/xray/three_stages_xray.jpg",
    imageAlt: "2017 Caton et al. three diagnostic classes around implants",
    hudTitleAr: "تصنيف Caton et al 2017: الفئات الثلاث المعتمدة عالمياً",
    hudBadgeEn: "CATON ET AL. 2017 CLASSIFICATION",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png",
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png"
    },
    interactiveParam: {
      labelAr: "اختيار الفئة التصنيفية في ورشة عمل 2017",
      minLabel: "1. Health",
      maxLabel: "3. Peri-implantitis",
      defaultVal: 15,
      formatReadout(val) {
        if (val < 34) return { text: "Class 1: Peri-implant Health", tone: "ok" };
        if (val < 68) return { text: "Class 2: Peri-implant Mucositis", tone: "warn" };
        return { text: "Class 3: Peri-implantitis", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.89 },
      p1: { x: 0.82, y: 0.89 },
      handleLabel: "اسحب للتبديل بين الفئات الـ 3"
    },
    targets: [
      {
        id: "t-c1",
        titleEn: "1. Peri-implant Health",
        labelAr: "الفئة 1: صحة ما حول الزرعة",
        posPct: { x: 18, y: 36 },
        syncKeywords: ["peri-implant health", "Caton et al 2017"],
        descIq: "الفئة الأولى في تصنيف 2017 خالية من الالتهاب والنزف وبدون فقدان عظمي مرضي"
      },
      {
        id: "t-c2",
        titleEn: "2. Peri-implant Mucositis",
        labelAr: "الفئة 2: التهاب المخاطية حول الزرعة",
        posPct: { x: 50, y: 36 },
        syncKeywords: ["peri-implant mucositis"],
        descIq: "الفئة الثانية تشمل التهاب الأنسجة الرخوة القابل للشفاء دون تآكل العظم الساند"
      },
      {
        id: "t-c3",
        titleEn: "3. Peri-implantitis",
        labelAr: "الفئة 3: التهاب ما حول الزرعة",
        posPct: { x: 82, y: 46 },
        syncKeywords: ["peri-implantitis."],
        descIq: "الفئة الثالثة تشمل التهاب المخاطية مع فقدان عظمي مترقي وكشف لحلقات الزرعة"
      }
    ],
    scenarios: [
      {
        labelAr: "الفئات الثلاث في تصنيف 2017",
        badgeEn: "ALL 3 WORKSHOP CLASSES",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1.0 },
        highlightTargetId: "t-c1",
        xraySuggested: false,
        defaultParam: 15,
        seeIq: "العدسة تتحرك على ثلاث حالات تشريحية مطابقة للفئات الثلاث في ورشة Caton et al 2017",
        whyIq: "قبل 2017 ما كان اكو تعريف موحد للحالات الثلاث فتم اعتماد هذا التصنيف ليكون مرجعاً سريرياً وبحثياً موحداً",
        tipIq: "احفظ الاسم والسنة والفئات: J. G. Caton et al 2017 ثلاث فئات بدون رابعة",
        tipEn: "Workshop J. G. Caton et al. 2017: 1) Health 2) Mucositis 3) Peri-implantitis"
      },
      {
        labelAr: "فئة 2 مقابل فئة 3 بالأشعة",
        badgeEn: "CLASS 2 VS CLASS 3 X-RAY",
        duration: 8,
        focus: { cx: 0.66, cy: 0.48, scale: 1.35 },
        highlightTargetId: "t-c3",
        xraySuggested: true,
        defaultParam: 85,
        seeIq: "مقارنة أشعة مباشرة بين ثبات مستوى العظم في الفئة 2 وتآكل العظم الظاهر في الفئة 3",
        whyIq: "الفحص السريري وحده لا يكفي للتمييز الدقيق بل نحتاج الأشعة للتأكد من بقاء العظم أو فقدانه",
        tipIq: "سؤال امتحان كلاسيكي: أي حالة لا تنتمي لتصنيف كاتون 2017؟ الجواب أي خيار رابع غير هذه الثلاثة",
        tipEn: "Only 3 categories exist in the 2017 peri-implant classification"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const cx = u < 0.34 ? 0.181 : (u < 0.68 ? 0.5 : 0.819);
      const col = u < 0.34 ? "#10B981" : (u < 0.68 ? "#F59E0B" : "#EF4444");
      const targetWallX = cx - 0.044;
      const travelY = u < 0.34 ? 0.055 : (u < 0.68 ? 0.1 : 0.16);
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: targetWallX,
        startY: 0.3,
        travelY,
        baseRot: 0.11,
        contactOffsetY: 0.01,
        cycles: 5
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, targetWallX - 0.015, 0.32, targetWallX + 0.02, 0.34 + travelY, "8, 14, 28", 0.45);
        h2.drawFocusAperture(ctx, { x: cx, y: 0.45 }, 0.15, 0.38);
        const centerPt = toPx(cx, 0.43);
        h2.drawOrbitPath(ctx, centerPt.x, centerPt.y, 44, 58, tNorm, {
          color: col,
          startAngle: -Math.PI * 0.9,
          spanAngle: Math.PI * 1.8
        });
        if (u >= 0.34) {
          h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", cx + 0.04, 0.35, 0.095, {
            anchorX: 0.5,
            anchorY: 0,
            alpha: Math.min(0.88, (u - 0.3) * 1.4),
            sheenPhase: kin.sheenPhase,
            minScreenX: minX,
            maxScreenX: maxX
          });
        }
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.56, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          alpha: 0.94,
          sheenPhase: kin.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          h2.drawShockRings(ctx, centerPt.x, centerPt.y, tNorm, 30, col);
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p2-t1 : Clinical Definition & Differences from Periodontal Tissues
  // =========================================================================
  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-clinical-diff-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_healthy_implant_tooth_1795720853080.jpg",
    xrayImageUrl: "/src/assets/xray/healthy_vs_tooth_xray.jpg",
    imageAlt: "Healthy natural tooth compared to healthy dental implant",
    hudTitleAr: "السن الطبيعي مقابل الزرعة السليمة: التشابه البصري وفارق السبر",
    hudBadgeEn: "HEALTHY TOOTH VS IMPLANT",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "قوة السبر ومقارنة الاختراق بين السن والزرعة",
      minLabel: "فحص خفيف 0.2 N",
      maxLabel: "اختراق كامل للميزاب",
      defaultVal: 60,
      formatReadout(val) {
        if (val < 40) return { text: "Tooth PD أقل · ألياف توقف المسبار", tone: "ok" };
        if (val < 78) return { text: "Implant PD أكبر · غياب ألياف منغرسة", tone: "warn" };
        return { text: "سبر لطيف مطلوب دائماً بدون نزف (BOP-)", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.793, y: 0.28 },
      p1: { x: 0.793, y: 0.49 },
      handleLabel: "اسحب لإنزال المسبار بالميزاب"
    },
    targets: [
      {
        id: "t-tooth-pd",
        titleEn: "Natural Tooth Sulcus (Shallower PD)",
        labelAr: "ميزاب السن الطبيعي (أقل عمقاً)",
        posPct: { x: 17, y: 36 },
        syncKeywords: ["no visual differences", "PD are usually greater"],
        descIq: "بالسن الطبيعي تتشابه اللثة بصرياً لكن الألياف الضامة تغرز بالجذر وتوقف المسبار عند عمق أقل"
      },
      {
        id: "t-imp-pd",
        titleEn: "Healthy Implant Sulcus (Greater PD)",
        labelAr: "ميزاب الزرعة السليمة (عمق سبر أكبر)",
        posPct: { x: 79, y: 39 },
        syncKeywords: ["PD are usually greater", "absence of erythema"],
        descIq: "حول الزرعة السليمة لا توجد ألياف منغرسة لذلك يدخل المسبار بعمق أكبر مع غياب تام للنزف والاحمرار والتورم والقيح"
      },
      {
        id: "t-papilla-short",
        titleEn: "Shorter Interproximal Papilla",
        labelAr: "حليمة لثوية أقصر يم الزرعة",
        posPct: { x: 65, y: 35 },
        syncKeywords: ["interproximal papillae are shorter at implant"],
        descIq: "من العلامات المميزة في حالة الصحة إن الحليمة بين السنية حول الزرعة تكون أقصر من السن الطبيعي"
      }
    ],
    scenarios: [
      {
        labelAr: "مقارنة السبر (السن vs الزرعة)",
        badgeEn: "PROBING DEPTH COMPARISON",
        duration: 8,
        focus: { cx: 0.5, cy: 0.45, scale: 1.0 },
        highlightTargetId: "t-imp-pd",
        xraySuggested: false,
        defaultParam: 65,
        seeIq: "مسبارين يدخلون بالتوازي: الأيمن بالزرعة ينزل أعمق من الأيسر بالسن الطبيعي رغم ان الاثنين أصحاء",
        whyIq: "اللثة حول الزرعة تفتقر لألياف شاربي المغروسة لذلك تكون مقاومة السبر أقل وعمق PD أكبر طبيعياً",
        tipIq: "ركز بالامتحان: بحالة الصحة لا فرق بصري بس بالزرعة PD أكبر والـ papilla أقصر",
        tipEn: "In health: No visual difference | Implant PD greater | Papillae shorter"
      },
      {
        labelAr: "أشعة البنية الساندة",
        badgeEn: "RADIOGRAPHIC HEALTH CHECK",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.15 },
        highlightTargetId: "t-tooth-pd",
        xraySuggested: true,
        defaultParam: 70,
        seeIq: "شوف بالأشعة: السن الأيسر يحيط بيه رباط PDL وملاط بينما الزرعة اليمنى ملتحمة مباشرة بالعظم",
        whyIq: "هذا الفرق البنيوي هو السبب الحقيقي وراء اختلاف السبر وغياب الحاجز الوعائي الكثيف حول الزرعة",
        tipIq: "الرباعي الغائب بالصحة: Absence of erythema / BOP / swelling / suppuration",
        tipEn: "Healthy site lacks erythema / BOP / swelling / suppuration"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const kinTooth = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.168,
        startY: 0.31,
        travelY: 0.068,
        baseRot: 0.1,
        cycles: 6
      });
      const kinImp = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.788,
        startY: 0.32,
        travelY: 0.125,
        baseRot: 0.25,
        cycles: 6
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.772, 0.33, 0.818, 0.455, "16, 185, 129", 0.35);
        h2.drawFlowTrack(ctx, [toPx(0.81, 0.31), toPx(kinImp.axisX, kinImp.posY)], tNorm, "#10B981", { width: 2.3 });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kinTooth.axisX, kinTooth.posY, 0.66, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kinTooth.tilt2,
          alpha: 0.93,
          sheenPhase: kinTooth.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kinImp.axisX, kinImp.posY, 0.66, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kinImp.tilt2,
          alpha: 0.96,
          sheenPhase: kinImp.sheenPhase,
          clipRect: { x: 0.72, y: -1.0, w: 0.22, h: 1.48 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawFixedGuide(ctx, toPx(0.165, 0.31), toPx(kinTooth.axisX, kinTooth.posY), "Tooth PD", "#2DD4BF", true);
        h2.drawFixedGuide(ctx, toPx(0.795, 0.32), toPx(kinImp.axisX, kinImp.posY), "Greater PD", "#FBBF24", false);
        if (u >= 0.78) {
          const p = toPx(kinImp.axisX, kinImp.posY);
          h2.drawShockRings(ctx, p.x, p.y, tNorm, 28, "#10B981");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p2-t2 : Papilla Height Determinants & Clinical Inflammation Detection
  // =========================================================================
  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-papilla-probe-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_healthy_implant_tooth_1795720853080.jpg",
    xrayImageUrl: "/src/assets/xray/healthy_vs_tooth_xray.jpg",
    imageAlt: "Papilla height determinants and clinical inflammation inspection methods",
    hudTitleAr: "محددات ارتفاع الحليمة اللثوية وطرق كشف الالتهاب السريرية",
    hudBadgeEn: "PAPILLA & PROBING RULE",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "مقارنة ارتفاع العظم القمي وتأثيره على الحليمة",
      minLabel: "عظم مرتفع سليم",
      maxLabel: "انخفاض قمة العظم",
      defaultVal: 28,
      formatReadout(val) {
        if (val < 40) return { text: "قمة عظم عالية · حليمة ممتلئة بلا فراغ", tone: "ok" };
        if (val < 75) return { text: "ثبات بالزرعة · الحليمة تتبع مستوى السن المجاور", tone: "warn" };
        return { text: "فقدان Bone crest يسبب تقصر الحليمة فوراً", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.65, y: 0.33 },
      p1: { x: 0.65, y: 0.52 },
      handleLabel: "اسحب لتغيير مستوى قمة العظم"
    },
    targets: [
      {
        id: "t-adj-tooth",
        titleEn: "Implant–Tooth Papilla Rule",
        labelAr: "الحليمة بين زرعة وسن طبيعي",
        posPct: { x: 35, y: 36 },
        syncKeywords: ["between implants and teeth", "teeth adjacent"],
        descIq: "ارتفاع الحليمة بين الزرعة والسن يتبع مستوى الأنسجة الداعمة على السن الطبيعي المجاور"
      },
      {
        id: "t-imp-crest",
        titleEn: "Implant–Implant Papilla Rule",
        labelAr: "الحليمة بين زرعتين (Bone Crest)",
        posPct: { x: 66, y: 45 },
        syncKeywords: ["bone crest between the implants"],
        descIq: "أما بين زرعتين فيتحكم بارتفاع الحليمة مستوى العظم القمي (Bone crest) الموجود بينهما حصراً"
      },
      {
        id: "t-three-methods",
        titleEn: "3 Clinical Detection Methods",
        labelAr: "الطرق السريرية الثلاث لكشف الالتهاب",
        posPct: { x: 79, y: 38 },
        syncKeywords: ["visual inspection", "probing with a periodontal probe", "digital palpation"],
        descIq: "فحص بصري بالعين + سبر بمسبار اللثة (بلا مدى PD ثابت للصحة) + جس بالإصبع لكشف القيح والتورم"
      }
    ],
    scenarios: [
      {
        labelAr: "قانون الحليمة بين السن والزرعة",
        badgeEn: "PAPILLA DETERMINANTS",
        duration: 8,
        focus: { cx: 0.5, cy: 0.44, scale: 1.1 },
        highlightTargetId: "t-adj-tooth",
        xraySuggested: true,
        defaultParam: 28,
        seeIq: "الخط الإرشادي الأصفر يربط ارتفاع الحليمة بمستوى العظم والأنسجة الساندة للسن الطبيعي أو قمة العظم بين الزرعتين",
        whyIq: "الزرعة لا تملك رباطاً لثوياً يرفع الحليمة لوحدها لذلك تعتمد على العظم المجاور",
        tipIq: "ميز بينهم: Implant-Tooth = أنسجة السن المجاور | Implant-Implant = Bone crest بين الزرعتين",
        tipEn: "Implant-Tooth -> adjacent tooth PDL level | Implant-Implant -> interimplant bone crest"
      },
      {
        labelAr: "طرق كشف الالتهاب السريرية",
        badgeEn: "VISUAL · PROBING · PALPATION",
        duration: 8,
        focus: { cx: 0.74, cy: 0.43, scale: 1.5 },
        highlightTargetId: "t-three-methods",
        xraySuggested: false,
        defaultParam: 50,
        seeIq: "فحص منطقة الميزاب بالمسبار ومراقبة الأنسجة الرخوة أثناء الجس السريري",
        whyIq: "الجمع بين البصر والسبر والجس يكشف الاحمرار والنزف والقيح حتى لو كانت قراءة الـ PD طبيعية ظاهرياً",
        tipIq: "مصيدة امتحان: لا يمكن تحديد مدى ثابت لأرقام عمق السبر يوافق صحة الزرعة",
        tipEn: "NOT possible to define a fixed PD range compatible with peri-implant health"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.788,
        startY: 0.34,
        travelY: 0.095,
        baseRot: 0.24,
        contactOffsetY: -0.02,
        cycles: 5
      });
      const crestY = 0.41 + u * 0.095;

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.77, 0.34, 0.808, 0.44, "14, 116, 144", 0.38);
        h2.drawFixedGuide(ctx, toPx(0.35, 0.34), toPx(0.35, 0.43), "Tooth Support", "#10B981", false);
        h2.drawFixedGuide(ctx, toPx(0.64, crestY - 0.085), toPx(0.64, crestY), "Bone Crest", "#FBBF24", true);
        h2.drawFlowTrack(ctx, [toPx(0.65, crestY), toPx(kin.axisX, kin.posY)], tNorm, "#38BDF8", { width: 2.3 });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.66, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const p = toPx(0.64, crestY);
          h2.drawShockRings(ctx, p.x, p.y, tNorm, 26, "#FBBF24");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p3-t1 : Reduced Bone Support & Histological Architecture
  // =========================================================================
  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-histo-layers-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_implant_histology_1795720853459.jpg",
    xrayImageUrl: "/src/assets/xray/implant_histology_xray.jpg",
    imageAlt: "Histological layers of peri-implant mucosa and osseointegration",
    hudTitleAr: "المقطع النسيجي للزرعة: 3-4 ملم مخاطية والالتحام العظمي",
    hudBadgeEn: "HISTOLOGICAL ARCHITECTURE",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "العمق التشريحي من التاج إلى العظم (Coronal -> Apical)",
      minLabel: "Sulcular Epi",
      maxLabel: "Mineralized Bone",
      defaultVal: 45,
      formatReadout(val) {
        if (val < 34) return { text: "Coronal: Sulcular + Thin Junctional Epi", tone: "ok" };
        if (val < 68) return { text: "Apical Zone: Connective Tissue Direct Contact", tone: "warn" };
        return { text: "Intrabony: Mineralized Bone + Marrow/Vessels", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.27 },
      p1: { x: 0.34, y: 0.56 },
      handleLabel: "اسحب للمرور على الطبقات النسيجية"
    },
    targets: [
      {
        id: "t-mucosa-34",
        titleEn: "3–4 mm Healthy Mucosa Height",
        labelAr: "مخاطية الزرعة بمتوسط 3 – 4 ملم",
        posPct: { x: 10, y: 27 },
        syncKeywords: ["averages 3 to 4 mm in height", "keratinized or non-keratinized"],
        descIq: "ارتفاع المخاطية السليمة حول الزرعة يبلغ بالمتوسط 3 إلى 4 ملم وتغطيها ظهارة متقرنة أو غير متقرنة"
      },
      {
        id: "t-sulcular-je",
        titleEn: "Coronal Sulcular & Thin Junctional Epi",
        labelAr: "الظهارة الميزابية والارتباطية بالأعلى",
        posPct: { x: 32, y: 20 },
        syncKeywords: ["sulcular epithelium", "thin junctional epithelium"],
        descIq: "الجزء العلوي المواجه للدعامة مبطن بـ Sulcular epithelium و thin Junctional epithelium وبجانبه ارتشاح مناعي خفيف"
      },
      {
        id: "t-ct-direct",
        titleEn: "Apical CT Direct Contact & Intrabony Bone",
        labelAr: "تماس النسيج الضام المباشر والعظم",
        posPct: { x: 32, y: 40 },
        syncKeywords: ["CT is in direct contact", "mineralized bone"],
        descIq: "للاسفل يلامس النسيج الضام سطح الزرعة مباشرة وفي العظم يواجه معظمه عظماً متمعدناً والباقي نخاعاً وأوعية وأليافاً"
      }
    ],
    scenarios: [
      {
        labelAr: "ترتيب الطبقات من الأعلى للأسفل",
        badgeEn: "CORONAL TO APICAL LAYERS",
        duration: 8,
        focus: { cx: 0.32, cy: 0.42, scale: 1.2 },
        highlightTargetId: "t-mucosa-34",
        xraySuggested: false,
        defaultParam: 25,
        seeIq: "تتبع مؤشر العمق من الظهارة الميزابية بالأعلى مروراً بالارتباطية الرقيقة وصولاً لتماس النسيج الضام والعظم",
        whyIq: "ارتفاع الختم المخاطي البيولوجي 3–4 ملم يحمي العظم تحته حتى في الحالات ذات الدعم العظمي المنخفض السليمة",
        tipIq: "لا تنس: الصحة ممكنة حتى حول زرعة بـ Reduced bone support طالما غاب الالتهاب",
        tipEn: "Health can exist with reduced bone support | Mucosa averages 3–4 mm"
      },
      {
        labelAr: "مكونات الجزء داخل العظم",
        badgeEn: "INTRABONY CONTACT ZONES",
        duration: 8,
        focus: { cx: 0.34, cy: 0.68, scale: 1.35 },
        highlightTargetId: "t-ct-direct",
        xraySuggested: true,
        defaultParam: 80,
        seeIq: "تكبير على الجزء المغروس بالعظم يبين التحام معظمه بالعظم المتمعدن مع مواجهة النخاع والأوعية بين الفراغات",
        whyIq: "ليس 100% من سطح الزرعة عظم صلب بل الجزء الباقي يواجه Bone marrow وأوعية وأنسجة ليفية",
        tipIq: "أغلب الجزء العظمي يلامس Mineralized bone والباقي يواجه Marrow أو أوعية أو نسيج ليفي",
        tipEn: "Most intrabony implant touches mineralized bone remaining faces marrow/vessels/fibrous tissue"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.342,
        startY: 0.27,
        travelY: 0.25,
        baseRot: 0.08,
        cycles: 6
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.31, 0.16, 0.37, 0.52, "45, 212, 191", 0.32);
        const bandP = toPx(0.32, kin.posY);
        const grad = ctx.createLinearGradient(0, bandP.y - 16, 0, bandP.y + 16);
        grad.addColorStop(0, "rgba(45, 212, 191, 0)");
        grad.addColorStop(0.5, "rgba(45, 212, 191, 0.28)");
        grad.addColorStop(1, "rgba(45, 212, 191, 0)");
        ctx.fillStyle = grad;
        const lx = toPx(0.06, kin.posY).x;
        const rx = toPx(0.49, kin.posY).x;
        ctx.fillRect(lx, bandP.y - 15, rx - lx, 30);

        h2.drawFlowTrack(ctx, [toPx(0.34, 0.16), toPx(0.34, 0.36), toPx(0.34, 0.56)], tNorm, "#2DD4BF", {
          width: 2.5,
          showTip: true
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.62, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          alpha: 0.92,
          sheenPhase: kin.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const bp = toPx(kin.axisX, kin.posY);
          h2.drawShockRings(ctx, bp.x, bp.y, tNorm, 28, "#2DD4BF");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p3-t2 : Main Histological Differences vs Periodontal Tissues
  // =========================================================================
  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-histo-diff-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_implant_histology_1795720853459.jpg",
    xrayImageUrl: "/src/assets/xray/implant_histology_xray.jpg",
    imageAlt: "Histological differences between peri-implant tissue left and natural periodontium right",
    hudTitleAr: "الفروقات النسيجية الجوهرية بين الزرعة والسن الطبيعي",
    hudBadgeEn: "HISTOLOGY: IMPLANT VS TOOTH",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "مؤشر المقارنة النسيجية (يمين السن مقابل يسار الزرعة)",
      minLabel: "Implant Left",
      maxLabel: "Natural Tooth Right",
      defaultVal: 50,
      formatReadout(val) {
        if (val < 38) return { text: "Implant: بلا Cementum/PDL ولا ألياف منغرسة", tone: "warn" };
        if (val < 68) return { text: "مقارنة: تروية أقل وظهارة أطول بالزرعة", tone: "ok" };
        return { text: "Tooth: يوجد Cementum و PDL وألياف عمودية", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.22, y: 0.88 },
      p1: { x: 0.78, y: 0.88 },
      handleLabel: "اسحب للمقارنة بين الجهتين"
    },
    targets: [
      {
        id: "t-no-pdl",
        titleEn: "Absence of Cementum & PDL",
        labelAr: "انعدام الملاط والرباط اللثوي بالزرعة",
        posPct: { x: 42, y: 58 },
        syncKeywords: ["do not have cementum and PDL"],
        descIq: "على اليسار يلتحم التيتانيوم مباشرة بالعظم بينما على اليمين يحيط بالجذر طبقة ملاط ورباط لثوي PDL"
      },
      {
        id: "t-no-fibers",
        titleEn: "Longer Epithelium & No Inserting Fibers",
        labelAr: "ظهارة أطول وبدون ألياف منغرسة",
        posPct: { x: 28, y: 31 },
        syncKeywords: ["epithelium is often longer", "no inserting fibers"],
        descIq: "ألياف النسيج الضام بالزرعة توازي السطح ولا تنغرس فيه عكس ألياف السن المنغرسة بالملاط"
      },
      {
        id: "t-less-vasc",
        titleEn: "Less Vascularized Peri-implant Zone",
        labelAr: "تروية دموية أقل حول الزرعة",
        posPct: { x: 82, y: 55 },
        syncKeywords: ["less vascularized"],
        descIq: "السن يملك شبكة أوعية غزيرة من الـ PDL والعظم واللثة بينما أنسجة الزرعة أقل تروية دموية"
      }
    ],
    scenarios: [
      {
        labelAr: "مقارنة الجهتين (مجهرياً)",
        badgeEn: "HISTOLOGICAL COMPARISON",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1.0 },
        highlightTargetId: "t-no-pdl",
        xraySuggested: false,
        defaultParam: 50,
        seeIq: "الجهة اليسرى تظهر أليافاً موازية وعظم مباشر والجهة اليمنى تظهر ألياف شاربي منغرسة وشبكة وعائية كثيفة",
        whyIq: "فقدان الـ PDL والملاط وقلة الأوعية تجعل الزرعة أضعف في كبح تسارع الالتهاب البكتيري",
        tipIq: "أربع نقاط نسيجية للزرعة: بلا Cementum ولا PDL / ظهارة أطول / بلا ألياف منغرسة / تروية أقل",
        tipEn: "No cementum/PDL | Longer epi | No inserting fibers | Less vascularized"
      },
      {
        labelAr: "فحص منطقة الألياف والتروية",
        badgeEn: "FIBERS & VASCULARITY",
        duration: 8,
        focus: { cx: 0.72, cy: 0.45, scale: 1.4 },
        highlightTargetId: "t-less-vasc",
        xraySuggested: true,
        defaultParam: 80,
        seeIq: "تكبير على الضفيرة الوعائية بالـ PDL وألياف اللثة المنغرسة في الجانب الطبيعي",
        whyIq: "السن يمتلك تغذية دموية ثلاثية المصادر بينما الزرعة تعتمد على أوعية السمحاق والنسيج الضام فقط",
        tipIq: "تذكر بالامتحان: جملة No inserting fibers into the implant surface تفسر سرعة نزول الالتهاب",
        tipEn: "Parallel CT fibers without insertion weaken mechanical barrier"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const fx = 0.25 + u * 0.52;
      const kinLeft = stepObliqueAxis(1 - u, tNorm, {
        endTargetX: 0.34,
        startY: 0.25,
        travelY: 0.08,
        baseRot: 0.08,
        cycles: 5
      });
      const kinRight = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.73,
        startY: 0.24,
        travelY: 0.055,
        baseRot: -0.09,
        cycles: 5
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        h2.drawFocusAperture(ctx, { x: fx, y: 0.48 }, 0.2, 0.35);
        h2.drawFixedGuide(ctx, toPx(0.32, 0.3), toPx(0.18, 0.3), "Parallel Fibers", "#F59E0B", true);
        h2.drawFixedGuide(ctx, toPx(0.71, 0.45), toPx(0.84, 0.45), "Inserting PDL", "#10B981", false);
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kinLeft.axisX, kinLeft.posY, 0.58, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kinLeft.tilt2,
          alpha: u < 0.65 ? 0.92 : 0.45,
          sheenPhase: kinLeft.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kinRight.axisX, kinRight.posY, 0.58, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kinRight.tilt2,
          alpha: u >= 0.4 ? 0.94 : 0.45,
          sheenPhase: kinRight.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const pImp = toPx(0.73, 0.3);
          h2.drawShockRings(ctx, pImp.x, pImp.y, tNorm, 26, "#10B981");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p4-t1 : Diagnosis Criteria & Histometric Landmarks (IS, BC, fBic)
  // =========================================================================
  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-histometry-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_histometry_clean.jpg",
    xrayImageUrl: "/src/assets/xray/histometry_xray.jpg",
    imageAlt: "Histometric landmarks IS BC fBic %BL and %BIC around implant",
    hudTitleAr: "المعالم النسيجية القياسية: IS و BC و fBic وحساب %BL و %BIC",
    hudBadgeEn: "HISTOMETRIC LANDMARKS",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "محاذاة مستوى أول تماس عظمي (fBic) ونسب العظم",
      minLabel: "عظم مثالي (BIC% مرتفع)",
      maxLabel: "تراجع (BL% مرتفع)",
      defaultVal: 22,
      formatReadout(val) {
        const bl = Math.round(val * 0.45);
        const bic = 100 - bl;
        return {
          text: `%BL=${bl}% · %BIC=${bic}%`,
          tone: bl < 15 ? "ok" : (bl < 30 ? "warn" : "bad")
        };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.62, y: 0.35 },
      p1: { x: 0.62, y: 0.66 },
      handleLabel: "اسحب لتحريك مستوى fBic"
    },
    targets: [
      {
        id: "t-is",
        titleEn: "IS (Implant Shoulder)",
        labelAr: "خط الأساس العلوي: كتف الزرعة IS",
        posPct: { x: 50, y: 34 },
        syncKeywords: ["IS (Implant Shoulder)"],
        descIq: "كتف الزرعة هو خط المرجع الأعلى الثابت الذي تقاس منه كل المسافات العمودية نحو الأسفل"
      },
      {
        id: "t-bc",
        titleEn: "BC (Bone Crest)",
        labelAr: "قمة العظم السنخي BC",
        posPct: { x: 63, y: 37 },
        syncKeywords: ["BC (Bone Crest)"],
        descIq: "أعلى نقطة في قمة العظم المجاور للزرعة وتقاس المسافة العمودية من IS إلى BC"
      },
      {
        id: "t-fbic",
        titleEn: "fBic & %BL / %BIC",
        labelAr: "أول تماس عظمي fBic ونسب BL و BIC",
        posPct: { x: 57, y: 44 },
        syncKeywords: ["fBic (First Bone-to-Implant Contact)", "%BL", "%BIC"],
        descIq: "fBic هي أول نقطة يلامس بيها العظم الزرعة. فوقها نقيس نسبة فقدان العظم %BL وتحتها نقيس %BIC"
      }
    ],
    scenarios: [
      {
        labelAr: "خطوط IS و BC و fBic (لوحة a)",
        badgeEn: "PANEL A · REFERENCE LEVELS",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1.1 },
        highlightTargetId: "t-is",
        xraySuggested: false,
        defaultParam: 20,
        seeIq: "الخطوط الأفقية التفاعلية تثبت مواقع IS عند الكتف و BC عند قمة العظم و fBic عند أول تماس عظمي",
        whyIq: "قياس التغير بين فحصين يعتمد على مقارنة المسافات الثابتة من خط IS الثابت في الأشعة والهيستوميتري",
        tipIq: "تشخيص الصحة: غياب الالتهاب + غياب BOP + لا زيادة بـ PD + لا فقدان عظم بعد الـ Initial remodeling",
        tipEn: "IS = Shoulder | BC = Bone Crest | fBic = First Bone-to-Implant Contact"
      },
      {
        labelAr: "نسب %BL و %BIC بالأشعة (لوحة b)",
        badgeEn: "PANEL B · %BL & %BIC X-RAY",
        duration: 8,
        focus: { cx: 0.5, cy: 0.54, scale: 1.35 },
        highlightTargetId: "t-fbic",
        xraySuggested: true,
        defaultParam: 35,
        seeIq: "شوف الخط الأحمر التاجي (%BL) مقابل الخط الأخضر القمي (%BIC) في صورة الأشعة",
        whyIq: "تقييم الالتحام الفعلي يعتمد على النسبة التي تمثل تماساً عظمياً حقيقياً مقارنة بالجزء المفقود بالأعلى",
        tipIq: "بالامتحان: %BL في الجزء التاجي فوق fBic و %BIC على الحلقات السفلية",
        tipEn: "%BL = Bone Loss coronally | %BIC = Bone-to-Implant Contact apically"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const isY = 0.345;
      const bcY = 0.37;
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.562,
        startY: 0.38,
        travelY: 0.24,
        baseRot: -0.05,
        cycles: 6
      });
      const fBicY = kin.posY;

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.548, isY, 0.58, fBicY, "239, 68, 68", 0.32);
        h2.drawFixedGuide(ctx, toPx(0.36, isY), toPx(0.65, isY), "IS Line", "#38BDF8", true);
        h2.drawFixedGuide(ctx, toPx(0.58, bcY), toPx(0.71, bcY), "BC", "#FBBF24", true);
        h2.drawFixedGuide(ctx, toPx(0.41, fBicY), toPx(0.62, fBicY), "fBic", "#10B981", false);
        h2.drawFlowTrack(ctx, [toPx(0.57, isY), toPx(0.57, fBicY)], tNorm, "#EF4444", { width: 3.2 });
        h2.drawFlowTrack(ctx, [toPx(0.57, fBicY), toPx(0.57, 0.88)], tNorm, "#10B981", { width: 3.2 });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, fBicY, 0.68, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.48, y: -1.0, w: 0.20, h: 1.72 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const p = toPx(0.57, fBicY);
          h2.drawShockRings(ctx, p.x, p.y, tNorm, 28, "#EF4444");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p4-t2 : Supportive & Maintenance Management Protocol
  // =========================================================================
  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-maintenance-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_histometry_clean.jpg",
    xrayImageUrl: "/src/assets/xray/histometry_xray.jpg",
    imageAlt: "Supportive maintenance probing and mandatory mechanical biofilm instrumentation",
    hudTitleAr: "بروتوكول الصيانة الدورية (كل 6 أشهر أو أقل) والتنظيف الميكانيكي",
    hudBadgeEn: "MAINTENANCE CARE PROTOCOL",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png",
      curette: "/src/assets/sprites/curette.png",
      curetteXray: "/src/assets/sprites/curetteXray.png",
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png"
    },
    interactiveParam: {
      labelAr: "الفاصل الزمني بين زيارات المتابعة وإزالة البيوفيلم",
      minLabel: "12 شهر (مهمل)",
      maxLabel: "<= 6 أشهر (صيانة كاملة)",
      defaultVal: 72,
      formatReadout(val) {
        if (val >= 58) return { text: "<= 6 Months · صيانة مثالية وإزالة تامة للبيوفيلم", tone: "ok" };
        if (val >= 30) return { text: "تراكم جزئي · التنظيف الميكانيكي إجباري", tone: "warn" };
        return { text: "إهمال الصيانة يضاعف خطر التهاب المخاطية", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.585, y: 0.29 },
      p1: { x: 0.562, y: 0.43 },
      handleLabel: "اسحب لإتمام إزالة البيوفيلم بالكورت"
    },
    targets: [
      {
        id: "t-interval",
        titleEn: "6-Month Visit Interval or Shorter",
        labelAr: "الزيارة الدورية كل 6 أشهر أو أقصر",
        posPct: { x: 35, y: 28 },
        syncKeywords: ["6-month visit interval or shorter", "patient risk indicators"],
        descIq: "الفاصل يعتمد على عوامل خطورة المريض والتزامه بالمنزل وتصميم التعويض وبشكل عام 6 أشهر أو أقصر"
      },
      {
        id: "t-eval",
        titleEn: "Probing + BOP & Warranted X-Ray",
        labelAr: "فحص السبر والنزف والأشعة عند الحاجة",
        posPct: { x: 58, y: 34 },
        syncKeywords: ["peri-implant probing", "assessment of bleeding", "radiographic examination"],
        descIq: "بكل زيارة صيانة نقيس PD ونفحص النزف BOP وناخذ أشعة إذا احتجنا مع تقييم وتوجيه التفريش"
      },
      {
        id: "t-mandatory",
        titleEn: "Mandatory Mechanical Instrumentation",
        labelAr: "التنظيف الميكانيكي الإجباري (Mandatory)",
        posPct: { x: 56, y: 39 },
        syncKeywords: ["Mechanical instrumentation", "mandatory"],
        descIq: "الإجراء الميكانيكي لإزالة البيوفيلم حول الزرعة إلزامي في كل زيارة صيانة بدون استثناء"
      }
    ],
    scenarios: [
      {
        labelAr: "إزالة البيوفيلم الإلزامية بالصيانة",
        badgeEn: "MANDATORY INSTRUMENTATION",
        duration: 8,
        focus: { cx: 0.52, cy: 0.4, scale: 1.25 },
        highlightTargetId: "t-mandatory",
        xraySuggested: false,
        defaultParam: 75,
        seeIq: "شوف حركة أداة التنظيف اللطيفة حول عنق الزرعة مع انحسار البلاك وتقييم السبر بجهة السليمة",
        whyIq: "حتى مع تفريش المريض الممتاز تتكون لويحة مجهرية في الميزاب تحتاج إزالة ميكانيكية دورية",
        tipIq: "كلمة امتحان في الشريحة 13: Mechanical instrumentation ... is MANDATORY والفاصل <= 6 أشهر",
        tipEn: "6-month interval or shorter | Mechanical biofilm removal is MANDATORY"
      },
      {
        labelAr: "الفحص الشعاعي الدوري عند اللزوم",
        badgeEn: "MAINTENANCE RADIOGRAPH",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1.15 },
        highlightTargetId: "t-eval",
        xraySuggested: true,
        defaultParam: 85,
        seeIq: "الأشعة الدورية عند وجود شك سريري تثبت بقاء مستوى العظم مستقراً عند الكتف الأول",
        whyIq: "لا نكتفي بالعين بل نتابع ثبات العظم القمي مقارنة بأول صورة بعد التركيب",
        tipIq: "3 محددات لعدد الزيارات: Risk indicators و Homecare compliance و Prosthetic design",
        tipEn: "Frequency depends on: 1) Risk indicators 2) Homecare 3) Prosthetic design"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const plaqueAlpha = Math.max(0.04, 1 - u * 0.96);
      const kinCurette = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.562,
        startY: 0.295,
        travelY: 0.115,
        baseRot: -0.22,
        contactOffsetY: -0.015,
        cycles: 6
      });
      const kinProbe = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.432,
        startY: 0.295,
        travelY: 0.085,
        baseRot: 0.15,
        cycles: 6
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.548, 0.31, 0.585, 0.425, "16, 185, 129", 0.35);
        h2.drawFlowTrack(ctx, [toPx(0.585, 0.29), toPx(0.562, 0.42)], tNorm, "#10B981", { width: 2.3 });
        h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", 0.562, 0.325, 0.08, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: plaqueAlpha,
          sheenPhase: kinCurette.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "curetteXray" : "curette", kinCurette.axisX, kinCurette.posY, 0.62, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kinCurette.tilt2,
          sheenPhase: kinCurette.sheenPhase,
          clipRect: { x: 0.45, y: -1.0, w: 0.24, h: 1.48 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kinProbe.axisX, kinProbe.posY, 0.64, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kinProbe.tilt2,
          alpha: 0.88,
          sheenPhase: kinProbe.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const c = toPx(0.562, 0.38);
          h2.drawShockRings(ctx, c.x, c.y, tNorm, 28, "#10B981");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p5-t1 : Peri-implant Mucositis Etiology, Reversibility, PD & Risk Indicators
  // =========================================================================
  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-mucositis-progression-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_mucositis_therapy_clean.jpg",
    xrayImageUrl: "/src/assets/xray/mucositis_therapy_xray.jpg",
    imageAlt: "Peri-implant mucositis plaque accumulation swelling and reversibility",
    hudTitleAr: "التهاب الغشاء المخاطي: البلاك هو السبب الرئيسي وقابليته للشفاء",
    hudBadgeEn: "MUCOSITIS ETIOLOGY & PD",
    extraImages: {
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png",
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "السيطرة على البلاك وزمن التعافي السريري (> 3 أسابيع)",
      minLabel: "تراكم بلاك نشط",
      maxLabel: "تعافي > 3 أسابيع",
      defaultVal: 30,
      formatReadout(val) {
        if (val < 40) return { text: "Plaque + Swelling + BOP · مقاومة سبر منخفضة", tone: "bad" };
        if (val < 75) return { text: "أثناء السيطرة على البلاك (< 3 أسابيع)", tone: "warn" };
        return { text: "> 3 Weeks Resolution · عودة كاملة للصحة", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.562, y: 0.33 },
      p1: { x: 0.545, y: 0.52 },
      handleLabel: "اسحب لقياس التعافي وتقليل التورم"
    },
    targets: [
      {
        id: "t-muco-bop",
        titleEn: "Main Clinical Sign: BOP",
        labelAr: "الصفة الرئيسية: النزف عند السبر اللطيف",
        posPct: { x: 55, y: 42 },
        syncKeywords: ["bleeding on gentle probing", "Erythema, swelling"],
        descIq: "العلامة الأهم هي النزف عند السبر اللطيف (BOP) وقد يصاحبها احمرار وتورم وقيح مع بقاء العظم سليماً"
      },
      {
        id: "t-pd-reason",
        titleEn: "Why PD Increases (Swelling + Less Resistance)",
        labelAr: "سبب زيادة PD: التورم وقلة مقاومة السبر",
        posPct: { x: 58, y: 36 },
        syncKeywords: ["swelling", "decrease in probing resistance"],
        descIq: "يزداد عمق السبر ظاهرياً لسببين: تورم اللثة للأعلى وانخفاض مقاومة النسيج الملتهب لطرف المسبار"
      },
      {
        id: "t-res-3w",
        titleEn: "Plaque Cause & >3 Weeks Resolution",
        labelAr: "البلاك والشفاء خلال أكثر من 3 أسابيع",
        posPct: { x: 54, y: 50 },
        syncKeywords: ["plaque accumulation", "more than 3 weeks", "Smoking, diabetes"],
        descIq: "المسبب الأساسي هو البلاك وقد يستغرق الشفاء أكثر من 3 أسابيع وتتعدل الحالة بالتدخين والسكري والإشعاع"
      }
    ],
    scenarios: [
      {
        labelAr: "زيادة PD بدون فقدان عظمي",
        badgeEn: "FALSE POCKET VIA SWELLING",
        duration: 8,
        focus: { cx: 0.52, cy: 0.44, scale: 1.2 },
        highlightTargetId: "t-pd-reason",
        xraySuggested: false,
        defaultParam: 25,
        seeIq: "المسبار يدخل أعمق في الميزاب الأحمر المتورم لكن ركز على العظم تحت اللثة فهو ما زال سليماً",
        whyIq: "اللثة المتورمة ارتفعت وأضعفت مقاومتها للمسبار لذلك ازدادت القراءة بدون ذوبان عظمي",
        tipIq: "سؤال مكرر: زوال الالتهاب بعد إزالة البلاك يأخذ أكثر من 3 أسابيع (> 3 weeks)",
        tipEn: "Resolution may take > 3 weeks | Smoking / diabetes / radiation modify mucositis"
      },
      {
        labelAr: "التحقق بالأشعة من سلامة العظم",
        badgeEn: "X-RAY BONE PRESERVATION",
        duration: 8,
        focus: { cx: 0.52, cy: 0.48, scale: 1.25 },
        highlightTargetId: "t-muco-bop",
        xraySuggested: true,
        defaultParam: 60,
        seeIq: "صورة الأشعة تثبت عدم وجود فقدان عظمي تحت التاج رغم وجود التهاب لثوي واضح",
        whyIq: "ما لم ينزل العظم تبقى الحالة Mucositis وقابلة للانعكاس الكامل بالسيطرة على البلاك",
        tipIq: "الـ Mucositis قابل للشفاء: Can be reversed with measures eliminating plaque",
        tipEn: "Plaque-induced mucositis is REVERSIBLE with plaque elimination"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const plaqueAlpha = Math.max(0.03, 1 - u * 0.97);
      // As inflammation resolves (u 0->1), probing penetration decreases safely along measured sulcus slope (baseRot = 0.20)
      const kin = stepObliqueAxis(1 - u, tNorm, {
        endTargetX: 0.545,
        startY: 0.365,
        travelY: 0.145,
        baseRot: 0.204,
        contactOffsetY: -0.02,
        cycles: 6
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.532, 0.35, 0.57, 0.525, isXray ? "8, 14, 26" : "80, 14, 20", 0.52);
        h2.drawFlowTrack(ctx, [toPx(0.562, 0.35), toPx(0.545, 0.51)], tNorm, u > 0.72 ? "#10B981" : "#EF4444", { width: 2.3 });
        h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", 0.546, 0.355, 0.145, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: plaqueAlpha,
          rotationRad: 0.18,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.522, y: 0.34, w: 0.06, h: 0.2 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.68, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.48, y: -1.0, w: 0.16, h: 1.53 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const cp = toPx(0.555, 0.39);
          h2.drawShockRings(ctx, cp.x, cp.y, tNorm, 30, "#10B981");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p5-t2 : Histological Characteristics of Peri-implant Mucositis
  // =========================================================================
  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-mucositis-histo-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_mucositis_lesion_1795720855542.jpg",
    xrayImageUrl: "/src/assets/xray/mucositis_lesion_xray.jpg",
    imageAlt: "Histological lesion of peri-implant mucositis confined lateral to junctional epithelium",
    hudTitleAr: "الآفة النسيجية للـ Mucositis: محصورة جانبياً ولا تعبر نحو العظم",
    hudBadgeEn: "MUCOSITIS HISTOLOGY",
    extraImages: {
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png",
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "الحد الفاصل لامتداد الخلايا الالتهابية نسبةً للظهارة",
      minLabel: "محصورة جانبياً (Mucositis)",
      maxLabel: "نحو خط الأمان فوق العظم",
      defaultVal: 35,
      formatReadout(val) {
        if (val < 65) return { text: "Lateral to Junctional Epi · لا تمتد Apical", tone: "ok" };
        return { text: "تحذير: عبور الحاجز يعني تحولها لـ Peri-implantitis", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.59, y: 0.35 },
      p1: { x: 0.59, y: 0.66 },
      handleLabel: "اسحب لاختبار الحاجز القمي"
    },
    targets: [
      {
        id: "t-lat-lesion",
        titleEn: "Well-Defined Lateral Lesion",
        labelAr: "آفة محددة بجانب ظهارة الجيب والارتباط",
        posPct: { x: 58, y: 46 },
        syncKeywords: ["well-defined inflammatory lesion lateral"],
        descIq: "تظهر الآفة الالتهابية واضحة ومحصورة جانبياً بجانب الـ Junctional / pocket epithelium"
      },
      {
        id: "t-cells-muco",
        titleEn: "Vessels + Plasma Cells & Lymphocytes",
        labelAr: "أوعية وخلايا بلازمية ولمفاوية",
        posPct: { x: 61, y: 54 },
        syncKeywords: ["vascular structures", "plasma cells", "lymphocytes"],
        descIq: "الارتشاح الخلوي غني بالتراكيب الوعائية المتوسعة والخلايا البلازمية واللمفاوية"
      },
      {
        id: "t-no-apical",
        titleEn: "No Extension Apical to Junctional Epi",
        labelAr: "عدم الامتداد للاسفل نحو المنطقة فوق العظمية",
        posPct: { x: 58, y: 71 },
        syncKeywords: ["does not extend", "supracrestal connective tissue"],
        descIq: "أهم ميزة نسيجية إن الالتهاب لا يعبر أسفل الظهارة الارتباطية نحو النسيج الضام فوق العظم"
      }
    ],
    scenarios: [
      {
        labelAr: "حدود الآفة والخلايا (تكبير الوسط)",
        badgeEn: "HISTOPATHOLOGY ZOOM",
        duration: 8,
        focus: { cx: 0.58, cy: 0.48, scale: 1.35 },
        highlightTargetId: "t-lat-lesion",
        xraySuggested: false,
        defaultParam: 35,
        seeIq: "النافذة المكبرة تظهر تجمع الخلايا البلازمية واللمفاوية والأوعية بجانب الظهارة وفوق خط الأمان العظمي",
        whyIq: "عدم نزول الخلايا الالتهابية أسفل الظهارة هو السبب وراء بقاء قمة العظم سليمة تماماً في الـ Mucositis",
        tipIq: "سؤال مهم: الارتشاح لا يمتد Apical of the junctional epithelium into supracrestal CT zone",
        tipEn: "Infiltrate does NOT extend apical of junctional/pocket epi into supracrestal CT"
      },
      {
        labelAr: "مقارنة الآفة بالمظهر الشعاعي",
        badgeEn: "CLINICAL & RADIOGRAPHIC",
        duration: 8,
        focus: { cx: 0.45, cy: 0.48, scale: 1.0 },
        highlightTargetId: "t-no-apical",
        xraySuggested: true,
        defaultParam: 45,
        seeIq: "على اليسار اللثة الحمراء المتورمة وعلى اليمين الترجمة المجهرية لتجمع الأوعية والخلايا فوق العظم",
        whyIq: "توسع الأوعية الدموية في الصفيحة المخصوصة يعطي اللثة اللون الأحمر والنزف السريع عند السبر",
        tipIq: "الخلايا الغالبة بالـ Mucositis: Vascular structures + Plasma cells + Lymphocytes",
        tipEn: "Rich in vascular structures + plasma cells + lymphocytes"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const limitY = 0.65;
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.305,
        startY: 0.295,
        travelY: 0.16,
        baseRot: -0.05,
        cycles: 6
      });
      const testY = 0.42 + u * 0.21;

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.51, 0.38, 0.66, limitY, "245, 158, 11", 0.25);
        h2.drawFixedGuide(ctx, toPx(0.45, limitY), toPx(0.71, limitY), "Apical Boundary (Stop)", "#10B981", false);
        h2.drawFixedGuide(ctx, toPx(0.52, testY), toPx(0.66, testY), "Infiltrate Depth", u > 0.7 ? "#EF4444" : "#FBBF24", true);
        h2.drawOrbitPath(ctx, toPx(0.585, 0.47).x, toPx(0.585, 0.47).y, 44, 60, tNorm, {
          color: u > 0.7 ? "#EF4444" : "#F59E0B"
        });
        h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", 0.308, 0.31, 0.085, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: 0.75,
          sheenPhase: kin.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.58, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const p = toPx(0.585, limitY);
          h2.drawShockRings(ctx, p.x, p.y, tNorm, 28, "#EF4444");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p6-t1 : Diagnostic Criteria for Peri-implant Mucositis
  // =========================================================================
  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-mucositis-dx-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_mucositis_therapy_clean.jpg",
    xrayImageUrl: "/src/assets/xray/mucositis_therapy_xray.jpg",
    imageAlt: "Diagnostic criteria for peri-implant mucositis visual inflammation BOP and intact bone",
    hudTitleAr: "معايير تشخيص التهاب المخاطية: التهاب مرئي + BOP + ثبات العظم",
    hudBadgeEn: "MUCOSITIS CASE DEFINITION",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png",
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png"
    },
    interactiveParam: {
      labelAr: "فحص قائمة التشخيص السريري والشعاعي",
      minLabel: "التهاب مرئي + BOP",
      maxLabel: "تأكيد ثبات العظم",
      defaultVal: 55,
      formatReadout(val) {
        if (val < 50) return { text: "Visual Signs + BOP (مع أو بدون زيادة PD)", tone: "warn" };
        return { text: "No Bone Loss Beyond Initial Remodeling -> Mucositis", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.562, y: 0.34 },
      p1: { x: 0.545, y: 0.51 },
      handleLabel: "اسحب للتحقق من معايير التشخيص"
    },
    targets: [
      {
        id: "t-dx-visual",
        titleEn: "Visual Signs (Erythema & Swelling)",
        labelAr: "علامات الالتهاب المرئية (احمرار وتورم)",
        posPct: { x: 60, y: 38 },
        syncKeywords: ["visual signs of inflammation", "erythema and swelling"],
        descIq: "أول شرط في تشخيص الـ Mucositis هو وجود احمرار وتورم واضحين بالنظر السريري"
      },
      {
        id: "t-dx-bop",
        titleEn: "BOP / Suppuration (+/- Increased PD)",
        labelAr: "نزف أو قيح عند السبر مع أو بدون زيادة PD",
        posPct: { x: 55, y: 46 },
        syncKeywords: ["bleeding and/or suppuration", "with or without increased probing depth"],
        descIq: "الشرط الثاني نزف أو قيح عند السبر اللطيف وسواء زاد عمق السبر أو بقي ثابتاً يشمل التشخيص"
      },
      {
        id: "t-dx-nobone",
        titleEn: "Absence of Bone Loss",
        labelAr: "عدم فقدان عظم بعد إعادة التشكيل الأولي",
        posPct: { x: 54, y: 51 },
        syncKeywords: ["Absence of bone loss beyond", "initial bone remodeling"],
        descIq: "الشرط الثالث والفاصل هو خلو الأشعة من أي تآكل عظمي يتعدى التغير الأولي الطبيعي"
      }
    ],
    scenarios: [
      {
        labelAr: "الفحص السريري بالعيادة",
        badgeEn: "CLINICAL CHECKLIST",
        duration: 8,
        focus: { cx: 0.52, cy: 0.44, scale: 1.25 },
        highlightTargetId: "t-dx-bop",
        xraySuggested: false,
        defaultParam: 45,
        seeIq: "المسبار يكشف النزف في منطقة الاحمرار والتورم عند عنق الزرعة",
        whyIq: "زيادة الـ PD مساعدة لكنها ليست شرطاً إجبارياً بعكس تشخيص الـ Peri-implantitis",
        tipIq: "احفظ عبارة: WITH or WITHOUT increased probing depth compared to previous exams",
        tipEn: "Mucositis = Inflammation + BOP/suppuration (+/- PD) + NO bone loss beyond initial remodeling"
      },
      {
        labelAr: "شطر التشريح والأشعة للتأكيد",
        badgeEn: "ANATOMY & X-RAY PROOF",
        duration: 8,
        focus: { cx: 0.52, cy: 0.48, scale: 1.2 },
        highlightTargetId: "t-dx-nobone",
        xraySuggested: true,
        defaultParam: 85,
        seeIq: "في الأشعة نلاحظ ثبات مستوى العظم حول العنق بلا فوهة عمودية عميقة",
        whyIq: "الأشعة هي الحكم النهائي الذي يستبعد وجود Peri-implantitis",
        tipIq: "تغير العظم الأولي بعد التركيب طبيعي ولا يُحسب كمرض إذا توقف عند حده",
        tipEn: "Initial physiological bone remodeling is NOT pathological bone loss"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.545,
        startY: 0.365,
        travelY: 0.14,
        baseRot: 0.204,
        cycles: 6
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.532, 0.35, 0.57, 0.52, "16, 185, 129", 0.35);
        h2.drawFlowTrack(ctx, [toPx(0.562, 0.35), toPx(0.545, 0.51)], tNorm, "#10B981", { width: 2.3 });
        h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", 0.546, 0.355, 0.135, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: 0.8,
          rotationRad: 0.18,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.525, y: 0.34, w: 0.055, h: 0.19 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.68, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.48, y: -1.0, w: 0.16, h: 1.53 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawFixedGuide(ctx, toPx(0.41, 0.51), toPx(0.61, 0.51), "Intact Bone Level", "#10B981", true);
        if (u >= 0.78) {
          const p = toPx(0.545, 0.51);
          h2.drawShockRings(ctx, p.x, p.y, tNorm, 28, "#10B981");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p6-t2 : Non-Surgical Mechanical Therapy & Adjunctive Modalities
  // =========================================================================
  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-mucositis-tx-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_mucositis_therapy_clean.jpg",
    xrayImageUrl: "/src/assets/xray/mucositis_therapy_xray.jpg",
    imageAlt: "Non-surgical mechanical debridement of mucositis with titanium curette and plastic-sleeved ultrasonic tip",
    hudTitleAr: "العلاج غير الجراحي: كورت التيتانيوم والألتراسونيك المغلف بالبلاستيك",
    hudBadgeEn: "NON-SURGICAL MUCOSITIS TX",
    extraImages: {
      curette: "/src/assets/sprites/curette.png",
      curetteXray: "/src/assets/sprites/curetteXray.png",
      ultrasonic: "/src/assets/sprites/ultrasonic.png",
      ultrasonicXray: "/src/assets/sprites/ultrasonicXray.png",
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png"
    },
    interactiveParam: {
      labelAr: "تقدم التنظيف الميكانيكي وإزالة البلاك بدون خدش التيتانيوم",
      minLabel: "0% قبل التنظيف",
      maxLabel: "100% سطح نظيف",
      defaultVal: 45,
      formatReadout(val) {
        if (val < 35) return { text: "بلاك متجمع · بداية التنظيف الميكانيكي", tone: "bad" };
        if (val < 82) return { text: "تنظيف بـ Titanium / Plastic Ultrasonic", tone: "warn" };
        return { text: "100% Debridement + Air-Polishing + Maintenance", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.562, y: 0.34 },
      p1: { x: 0.545, y: 0.51 },
      handleLabel: "اسحب لتحريك أداة التنظيف"
    },
    targets: [
      {
        id: "t-ti-curette",
        titleEn: "Titanium Curettes",
        labelAr: "كورتات التيتانيوم غير الخادشة",
        posPct: { x: 55, y: 40 },
        syncKeywords: ["titanium) curettes"],
        descIq: "نستخدم كورتات مصنوعة من التيتانيوم بدلاً من الستيل حتى نزيل البلاك والتكلس بلا خدش لسطح الزرعة"
      },
      {
        id: "t-us-plastic",
        titleEn: "Ultrasonic with Plastic Sleeve & Air-Polishing",
        labelAr: "ألتراسونيك بغلاف بلاستيكي + Air-Polishing",
        posPct: { x: 56, y: 49 },
        syncKeywords: ["plastic sleeve", "air-polishing devices"],
        descIq: "الألتراسونيك بغلاف بلاستيكي وأجهزة التلميع الهوائي تنظف الميزاب بلطف وأمان حول التاج والدعامة"
      },
      {
        id: "t-adjunctive",
        titleEn: "Adjunctive Therapies & Maintenance",
        labelAr: "العلاجات المساعدة (تحسن طفيف) + الصيانة",
        posPct: { x: 61, y: 38 },
        syncKeywords: ["adjunctive therapies", "minimal clinical improvements", "Maintenance care"],
        descIq: "المطهرات والمضادات والليزر والبروبيوتيك تعطي تحسناً طفيفاً فقط والعمدة على الميكانيكي ثم الصيانة"
      }
    ],
    scenarios: [
      {
        labelAr: "تنظيف بـ Titanium & Plastic Ultrasonic",
        badgeEn: "MECHANICAL BIOFILM REMOVAL",
        duration: 8,
        focus: { cx: 0.52, cy: 0.43, scale: 1.25 },
        highlightTargetId: "t-ti-curette",
        xraySuggested: false,
        defaultParam: 45,
        seeIq: "شوف الأداة المغلفة تدخل بحذر إلى جيب الميزاب مع تيار الرذاذ الهوائي لإزالة البلاك الأصفر تدريجياً",
        whyIq: "الأدوات الحديدية العادية تخدش التيتانيوم وتخلق أخاديد مجهرية يتجمع بيها البلاك أسرع بالمستقبل",
        tipIq: "أدوات الشريحة 18: 1) Titanium curettes 2) Ultrasonic plastic sleeve 3) Power-driven air-polishing",
        tipEn: "Titanium curettes + Ultrasonic w/ plastic sleeve + Air-polishing -> Adjunctive = minimal gain"
      },
      {
        labelAr: "متابعة السبر والأشعة بعد العلاج",
        badgeEn: "POST-DEBRIDEMENT CHECK",
        duration: 8,
        focus: { cx: 0.52, cy: 0.46, scale: 1.25 },
        highlightTargetId: "t-adjunctive",
        xraySuggested: true,
        defaultParam: 92,
        seeIq: "بعد إزالة البلاك يصفو المحيط حول التاج بالأشعة وتبدأ مرحلة العناية الصيانية المنتظمة",
        whyIq: "المضادات والليزر والبروبيوتيك لوحدها لا تكفي ولا تعوض عن الإزالة الميكانيكية والتفريش",
        tipIq: "امتحاني: العلاجات المساعدة (Antiseptic / Antibiotic / Laser / Probiotic) تعطي Minimal clinical improvements فقط",
        tipEn: "Adjunctive therapies give only minimal clinical improvements"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const plaqueAlpha = Math.max(0.03, 1 - u * 0.97);
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.545,
        startY: 0.365,
        travelY: 0.145,
        baseRot: 0.204,
        contactOffsetY: -0.02,
        cycles: 7
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.532, 0.35, 0.57, 0.525, isXray ? "6, 18, 28" : "70, 14, 18", 0.5);
        h2.drawFlowTrack(ctx, [toPx(0.562, 0.35), toPx(0.545, 0.51)], tNorm, "#2DD4BF", { width: 2.3 });
        h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", 0.546, 0.355, 0.145, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: plaqueAlpha,
          rotationRad: 0.18,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.525, y: 0.34, w: 0.055, h: 0.19 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u < 0.55) {
          h2.drawPngSprite(ctx, isXray ? "ultrasonicXray" : "ultrasonic", kin.axisX, kin.posY, 0.52, {
            anchorX: 0.5,
            anchorY: 1,
            rotationRad: kin.tilt2,
            sheenPhase: kin.sheenPhase,
            clipRect: { x: 0.48, y: -1.0, w: 0.18, h: 1.53 },
            minScreenX: minX,
            maxScreenX: maxX
          });
          h2.drawSprayStream(ctx, toPx(kin.axisX, kin.posY), Math.PI * 0.65, 0.45, 34, tNorm, "#67E8F9");
        } else {
          h2.drawPngSprite(ctx, isXray ? "curetteXray" : "curette", kin.axisX, kin.posY, 0.62, {
            anchorX: 0.5,
            anchorY: 1,
            rotationRad: kin.tilt2,
            sheenPhase: kin.sheenPhase,
            clipRect: { x: 0.48, y: -1.0, w: 0.18, h: 1.53 },
            minScreenX: minX,
            maxScreenX: maxX
          });
        }
        if (u >= 0.78) {
          const okPt = toPx(0.548, 0.44);
          h2.drawShockRings(ctx, okPt.x, okPt.y, tNorm, 30, "#2DD4BF");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p7-t1 : Definition, Histology & Non-Linear Accelerating Progression
  // =========================================================================
  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-periimplantitis-prog-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_periimplantitis_defect_clean.jpg",
    xrayImageUrl: "/src/assets/xray/periimplantitis_defect_xray.jpg",
    imageAlt: "Peri-implantitis deep saucer defect with granulation tissue plaque and vertical bone loss",
    hudTitleAr: "التهاب ما حول الزرعة: غزو عميق وتآكل عظمي غير خطي متسارع",
    hudBadgeEn: "PERI-IMPLANTITIS PROGRESSION",
    extraImages: {
      granulation: "/src/assets/sprites/granulation.png",
      granulationXray: "/src/assets/sprites/granulationXray.png",
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png",
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png"
    },
    interactiveParam: {
      labelAr: "تسارع تآكل العظم غير الخطي بغياب العلاج",
      minLabel: "بداية مبكرة",
      maxLabel: "تسارع متقدم",
      defaultVal: 72,
      formatReadout(val) {
        if (val < 38) return { text: "بداية مبكرة بالمتابعة (Early onset)", tone: "warn" };
        if (val < 72) return { text: "اختراق Apical + Plasma/Macrophages/PMNs", tone: "bad" };
        return { text: "Non-linear Accelerating · أسرع من Periodontitis", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.60, y: 0.28 },
      p1: { x: 0.62, y: 0.72 },
      handleLabel: "اسحب لقياس عمق الجيب العظمي"
    },
    targets: [
      {
        id: "t-peri-signs",
        titleEn: "Clinical Signs + Recession + Bone Loss",
        labelAr: "التهاب + نزف/قيح + انحسار + ذوبان عظم",
        posPct: { x: 58, y: 31 },
        syncKeywords: ["plaque-associated pathologic condition", "recession of the mucosal margin"],
        descIq: "تشمل العلامات التهاباً لثوياً ونزفاً وقيحاً مع زيادة عمق السبر أو انحسار الحافة اللثوية وفقداناً عظمياً شعاعياً"
      },
      {
        id: "t-peri-histo",
        titleEn: "Apical Extension + Macrophages & Neutrophils",
        labelAr: "اختراق قمي مع الماكروفيج والنيوتروفيل",
        posPct: { x: 63, y: 54 },
        syncKeywords: ["extend apical of the junctional", "macrophages and neutrophils"],
        descIq: "النسيج الالتهابي هنا أكبر من الـ Mucositis ويمتد أسفل الظهارة بمحتوى كثيف من Plasma cells و Macrophages و Neutrophils"
      },
      {
        id: "t-nonlinear",
        titleEn: "Non-Linear Accelerating Pattern",
        labelAr: "نمط التآكل غير الخطي المتسارع",
        posPct: { x: 40, y: 45 },
        syncKeywords: ["non-linear and accelerating pattern", "faster than that observed in periodontitis"],
        descIq: "بغياب العلاج يبدأ مبكراً ويتطور بنمط غير خطي متسارع أسرع من التهاب دواعم السن الطبيعي"
      }
    ],
    scenarios: [
      {
        labelAr: "النسيج الحبيبي وتدمير العظم",
        badgeEn: "GRANULATION & APICAL SPREAD",
        duration: 8,
        focus: { cx: 0.52, cy: 0.48, scale: 1.15 },
        highlightTargetId: "t-peri-histo",
        xraySuggested: false,
        defaultParam: 75,
        seeIq: "شوف امتداد النسيج الحبيبي الأحمر العميق داخل الحفرة العظمية وتجمع البلاك على الحلقات الخشنة المكشوفة",
        whyIq: "عدم وجود ألياف ضامة مغروسة بالزرعة يخلي الالتهاب يندفع مباشرة نحو نخاع العظم بشكل متسارع",
        tipIq: "ركز على اسم الخليتين المضافتين بالـ Peri-implantitis: Macrophages و Neutrophils مع امتداد Apical",
        tipEn: "Apical extension + Plasma cells + Macrophages + Neutrophils | Non-linear accelerating"
      },
      {
        labelAr: "الأشعة: العظم المائل (Saucer Defect)",
        badgeEn: "ACCELERATED BONE LOSS X-RAY",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1.2 },
        highlightTargetId: "t-nonlinear",
        xraySuggested: true,
        defaultParam: 85,
        seeIq: "فراغ شعاعي عمودي على جانبي العنق يكشف أكثر من 4 حلقات معدنية في ظل عدم المعالجة",
        whyIq: "التقدم غير خطي يعني الخسارة بالبداية بطيئة وبعدين تقفز بسرعة كبيرة جداً",
        tipIq: "بالمقارنة: Peri-implantitis progresses FASTER than Periodontitis",
        tipEn: "Progression of peri-implantitis appears FASTER than periodontitis"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const uAccel = Math.pow(u, 1.35);
      // Measured defect pocket slope: C=0.5974@0.30 -> C=0.6203@0.72 => baseRot = -0.097 rad
      const kin = stepObliqueAxis(uAccel, tNorm, {
        endTargetX: 0.620,
        startY: 0.30,
        travelY: 0.41,
        baseRot: -0.097,
        contactOffsetY: -0.025,
        cycles: 6
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.575, 0.27, 0.695, 0.74, isXray ? "5, 10, 18" : "24, 8, 12", 0.55);
        h2.drawPngSprite(ctx, isXray ? "granulationXray" : "granulation", 0.635, 0.47, 0.265, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: 0.35 + u * 0.63,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.568, y: 0.40, w: 0.14, h: 0.35 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", 0.596, 0.28, 0.20, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: 0.35 + u * 0.60,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.565, y: 0.27, w: 0.085, h: 0.25 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawFlowTrack(ctx, [toPx(0.597, 0.28), toPx(kin.axisX, kin.posY)], tNorm, "#EF4444", {
          width: 3,
          speed: 1.4,
          showTip: true
        });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.86, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.52, y: -1.0, w: 0.22, h: 1.74 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const p = toPx(0.625, 0.60);
          h2.drawShockRings(ctx, p.x, p.y, tNorm, 36, "#EF4444");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p7-t2 : Risk Indicators, Undetermined Factors & Iatrogenic Bone Loss
  // =========================================================================
  "p7-t2": {
    topicId: "p7-t2",
    simId: "p7-risk-factors-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_periimplantitis_defect_clean.jpg",
    xrayImageUrl: "/src/assets/xray/periimplantitis_defect_xray.jpg",
    imageAlt: "Submucosal cement plaque retention and risk indicators in peri-implantitis",
    hudTitleAr: "عوامل الخطورة: بقايا الأسمنت والالتهاب مقابل الفقدان العلاجي",
    hudBadgeEn: "RISK FACTORS & IATROGENIC",
    extraImages: {
      cement: "/src/assets/sprites/cement.png",
      cementXray: "/src/assets/sprites/cementXray.png",
      plaque: "/src/assets/sprites/plaque.png",
      plaqueXray: "/src/assets/sprites/plaqueXray.png"
    },
    interactiveParam: {
      labelAr: "تأثير بقايا الأسمنت تحت اللثوي وسوء التموضع",
      minLabel: "عناية منتظمة",
      maxLabel: "أسمنت محصور + إهمال",
      defaultVal: 70,
      formatReadout(val) {
        if (val < 38) return { text: "صيانة منتظمة وإزالة تامة للأسمنت", tone: "ok" };
        if (val < 72) return { text: "دليل محدود: Submucosal Cement + سوء تصميم", tone: "warn" };
        return { text: "ثلاثي الخطورة المؤكد + فقدان عظمي سريع", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.595, y: 0.27 },
      p1: { x: 0.618, y: 0.56 },
      handleLabel: "اسحب لكشف بقايا الأسمنت والبيوفيلم"
    },
    targets: [
      {
        id: "t-major-3",
        titleEn: "3 Major Proven Risk Indicators",
        labelAr: "ثلاثي الخطورة الرئيسي المؤكد",
        posPct: { x: 40, y: 36 },
        syncKeywords: ["history of severe periodontitis", "poor plaque control", "no regular maintenance care"],
        descIq: "الأقوى دليلاً: تاريخ Severe periodontitis + ضعف تنظيف البلاك + انعدام الصيانة المنتظمة"
      },
      {
        id: "t-cement",
        titleEn: "Submucosal Cement & Poor Positioning",
        labelAr: "الأسمنت تحت اللثوي وسوء التموضع",
        posPct: { x: 60, y: 32 },
        syncKeywords: ["submucosal cement", "positioning of implants", "inconclusive"],
        descIq: "دليل محدود يربط بقايا الأسمنت وسوء التموضع المانع للتنظيف بينما التدخين والسكري بياناتهما بعد غير حاسمة هنا"
      },
      {
        id: "t-iatrogenic",
        titleEn: "Iatrogenic Bone Loss (Non-Inflammatory)",
        labelAr: "الفقدان العلاجي (سوء تموضع أو صدمة جراحية)",
        posPct: { x: 40, y: 53 },
        syncKeywords: ["iatrogenic factors", "malpositioning", "surgical trauma", "remains to be determined"],
        descIq: "أحياناً يذوب العظم بدون التهاب بسبب خطأ علاجي كتموضع خاطئ أو رض جراحي وهناك 5 عوامل غير محسومة"
      }
    ],
    scenarios: [
      {
        labelAr: "كشف الأسمنت تحت اللثوي (Cement)",
        badgeEn: "SUBMUCOSAL CEMENT RETENTION",
        duration: 8,
        focus: { cx: 0.54, cy: 0.4, scale: 1.35 },
        highlightTargetId: "t-cement",
        xraySuggested: false,
        defaultParam: 75,
        seeIq: "شوف كتلة الأسمنت العالقة تحت حافة التاج تجذب البلاك وتمنع التنظيف",
        whyIq: "الأسمنت المتبقي يخلق بيئة خشنة تحت اللثة تسرّع تجمع البيوفيلم وتحفز التدمير العظمي",
        tipIq: "تذكر: 3 عوامل رئيسية مؤكدة | التدخين والسكري هنا Inconclusive | و 5 عوامل Remains to be determined",
        tipEn: "KM / occlusal overload / Ti particles / compression necrosis / micromotion-biocorrosion = TBD"
      },
      {
        labelAr: "الأسمنت في الأشعة السينية",
        badgeEn: "RADIOPAQUE CEMENT CHECK",
        duration: 8,
        focus: { cx: 0.54, cy: 0.42, scale: 1.35 },
        highlightTargetId: "t-major-3",
        xraySuggested: true,
        defaultParam: 80,
        seeIq: "الأسمنت الزائد يظهر كبقعة بيضاء مشعة Radiopaque ملتصقة بعنق الزرعة فوق الحفرة العظمية",
        whyIq: "الأشعة تكشف بقايا الأسمنت غير المرئية بالعين المجردة وتفسر سبب الذوبان الموضعي",
        tipIq: "الذوبان بدون علامات التهاب سببه Iatrogenic مثل Malpositioning أو Surgical trauma",
        tipEn: "Bone loss without inflammation = Iatrogenic (malpositioning or surgical trauma)"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.614,
        startY: 0.275,
        travelY: 0.085,
        baseRot: -0.097,
        contactOffsetY: 0.068,
        cycles: 5
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.575, 0.27, 0.675, 0.58, "42, 18, 14", 0.5);
        h2.drawFlowTrack(ctx, [toPx(kin.axisX, kin.posY + 0.04), toPx(kin.pos2X, kin.pos2Y + 0.14)], tNorm, "#F59E0B", {
          width: 2.6,
          showTip: true
        });
        h2.drawPngSprite(ctx, isXray ? "cementXray" : "cement", kin.axisX, kin.posY, 0.098, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: Math.min(1, 0.25 + u * 0.75),
          rotationRad: kin.baseRot,
          sheenPhase: kin.sheenPhase,
          sheenAlpha: 0.26,
          clipRect: { x: 0.568, y: 0.26, w: 0.085, h: 0.2 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawPngSprite(ctx, isXray ? "plaqueXray" : "plaque", kin.pos2X, kin.pos2Y, 0.18, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: Math.min(0.92, 0.15 + u * 0.8),
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.568, y: 0.27, w: 0.11, h: 0.36 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const cp = toPx(kin.axisX, kin.posY + 0.05);
          h2.drawShockRings(ctx, cp.x, cp.y, tNorm, 30, "#F59E0B");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p8-t1 : Diagnostic Criteria With & Without Previous Examination Data
  // =========================================================================
  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-periimplantitis-dx-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_periimplantitis_defect_clean.jpg",
    xrayImageUrl: "/src/assets/xray/periimplantitis_defect_xray.jpg",
    imageAlt: "Peri-implantitis diagnostic measurements probing depth >=6mm and bone loss >=3mm",
    hudTitleAr: "تشخيص الـ Peri-implantitis: >= 6 ملم سبر و >= 3 ملم عظم بغياب السجل",
    hudBadgeEn: "DIAGNOSIS: >=6MM PD & >=3MM BONE",
    extraImages: {
      probe: "/src/assets/sprites/probe.png",
      probeXray: "/src/assets/sprites/probeXray.png",
      granulation: "/src/assets/sprites/granulation.png",
      granulationXray: "/src/assets/sprites/granulationXray.png"
    },
    interactiveParam: {
      labelAr: "عتبة التشخيص بدون فحوصات سابقة (عمق السبر والعظم)",
      minLabel: "أقل من العتبة",
      maxLabel: "PD >= 6 mm & Bone >= 3 mm",
      defaultVal: 78,
      formatReadout(val) {
        const pd = (3 + val * 0.05).toFixed(1);
        const bone = (1 + val * 0.035).toFixed(1);
        const hit = Number(pd) >= 6 && Number(bone) >= 3;
        return {
          text: `PD ${pd} mm · Bone ${bone} mm ${hit ? "-> Peri-implantitis" : ""}`,
          tone: hit ? "bad" : "warn"
        };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.60, y: 0.28 },
      p1: { x: 0.62, y: 0.70 },
      handleLabel: "اسحب المسبار لقياس >= 6 ملم"
    },
    targets: [
      {
        id: "t-dx-with",
        titleEn: "With Previous Examination Data",
        labelAr: "التشخيص مع وجود سجل سابق",
        posPct: { x: 40, y: 31 },
        syncKeywords: ["WITH Previous Examination Data", "Increased probing depth compared"],
        descIq: "إذا عندك فحص وأشعة قديمة: علامات التهاب + BOP/قيح + زيادة PD عن السابق + فقدان عظمي جديد"
      },
      {
        id: "t-dx-pd6",
        titleEn: "Absence of Data: PD >= 6 mm",
        labelAr: "بغياب السجل: عمق سبر >= 6 ملم",
        posPct: { x: 61, y: 45 },
        syncKeywords: ["Probing depths of >=6 mm", "Probing depths of"],
        descIq: "إذا ما عندك أي فحوصات قديمة فلازم يجتمع: نزف/قيح + عمق سبر PD >= 6 mm"
      },
      {
        id: "t-dx-bone3",
        titleEn: "Absence of Data: Bone >= 3 mm Apical",
        labelAr: "بغياب السجل: مستوى العظم >= 3 ملم",
        posPct: { x: 62, y: 63 },
        syncKeywords: ["Bone levels >=3 mm apical", "intraosseous part"],
        descIq: "مع نزول مستوى العظم بالأشعة 3 ملم أو أكثر أسفل أعلى نقطة تاجية للجزء داخل العظم"
      }
    ],
    scenarios: [
      {
        labelAr: "التشخيص بغياب الفحوصات السابقة",
        badgeEn: "ABSENCE OF BASELINE DATA",
        duration: 8,
        focus: { cx: 0.52, cy: 0.48, scale: 1.2 },
        highlightTargetId: "t-dx-pd6",
        xraySuggested: false,
        defaultParam: 80,
        seeIq: "شوف المسبار ينزل أعمق من 6 ملم مع قياس المسافة العظمية بالأبيض أكثر من 3 ملم تحت كتف الجزء العظمي",
        whyIq: "بغياب المقارنة القديمة نحتاج أرقاماً قاطعة (6 ملم و 3 ملم) حتى لا نشخص مريضاً بالخطأ",
        tipIq: "أهم رقمين بالملزمة كلها: بغياب البيانات السابقة PD >= 6 mm و Bone level >= 3 mm apical",
        tipEn: "NO baseline data: BOP/suppuration + PD >= 6 mm + Bone >= 3 mm apical"
      },
      {
        labelAr: "قياس خط الـ 3 ملم بالأشعة",
        badgeEn: "X-RAY >= 3 MM THRESHOLD",
        duration: 8,
        focus: { cx: 0.52, cy: 0.52, scale: 1.25 },
        highlightTargetId: "t-dx-bone3",
        xraySuggested: true,
        defaultParam: 85,
        seeIq: "المسطرة الشعاعية تقيس عمق الفجوة من بداية الجزء داخل العظم إلى قاع الحفرة العظمية (>= 3 ملم)",
        whyIq: "التأكد من عمق العظم الشعاعي يمنحنا دقة عالية قبل التخطيط للعلاج الجراحي",
        tipIq: "مع السجل السابق يكفي: علامات التهاب + BOP/قيح + أي زيادة بالـ PD + فقدان عظمي جديد",
        tipEn: "WITH baseline data: Inflammation + BOP/pus + Increased PD + New bone loss"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      const kin = stepObliqueAxis(u, tNorm, {
        endTargetX: 0.620,
        startY: 0.30,
        travelY: 0.39,
        baseRot: -0.097,
        cycles: 6
      });
      const boneY = 0.28 + u * 0.35;

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.575, 0.27, 0.695, 0.74, "28, 10, 14", 0.52);
        h2.drawPngSprite(ctx, isXray ? "granulationXray" : "granulation", 0.635, 0.45, 0.26, {
          anchorX: 0.5,
          anchorY: 0,
          alpha: 0.75,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.568, y: 0.38, w: 0.14, h: 0.36 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        h2.drawFixedGuide(ctx, toPx(0.41, 0.26), toPx(0.65, 0.26), "Coronal Intraosseous", "#38BDF8", true);
        h2.drawFixedGuide(ctx, toPx(0.41, boneY), toPx(0.67, boneY), u >= 0.6 ? "Bone >= 3 mm" : "Bone < 3 mm", u >= 0.6 ? "#EF4444" : "#FBBF24", false);
        h2.drawFlowTrack(ctx, [toPx(0.597, 0.28), toPx(kin.axisX, kin.posY)], tNorm, u >= 0.6 ? "#EF4444" : "#FBBF24", { width: 2.6 });
        h2.drawPngSprite(ctx, isXray ? "probeXray" : "probe", kin.axisX, kin.posY, 0.86, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: kin.tilt2,
          sheenPhase: kin.sheenPhase,
          clipRect: { x: 0.52, y: -1.0, w: 0.22, h: 1.73 },
          minScreenX: minX,
          maxScreenX: maxX
        });
        if (u >= 0.78) {
          const hp = toPx(kin.axisX, kin.posY);
          h2.drawShockRings(ctx, hp.x, hp.y, tNorm, 30, "#EF4444");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  },

  // =========================================================================
  // p8-t2 : Non-Surgical, Resective & Regenerative Treatments + Case Gallery
  // =========================================================================
  "p8-t2": {
    topicId: "p8-t2",
    simId: "p8-surgical-tx-sim",
    supportsXray: true,
    imageUrl: "/src/assets/images/anat_periimplantitis_surgery_1795720857771.jpg",
    xrayImageUrl: "/src/assets/xray/periimplantitis_surgery_xray.jpg",
    imageAlt: "Open flap peri-implantitis surgical defect with bone graft and barrier membrane regeneration",
    hudTitleAr: "الجراحة الاستئصالية والتجديدية: تنظيف الفوهة ووضع الطعم والغشاء",
    hudBadgeEn: "RESECTIVE VS REGENERATIVE SURGERY",
    extraImages: {
      granulation: "/src/assets/sprites/granulation.png",
      granulationXray: "/src/assets/sprites/granulationXray.png",
      curette: "/src/assets/sprites/curette.png",
      curetteXray: "/src/assets/sprites/curetteXray.png",
      graft: "/src/assets/sprites/graft.png",
      graftXray: "/src/assets/sprites/graftXray.png",
      membrane: "/src/assets/sprites/membrane.png",
      membraneXray: "/src/assets/sprites/membraneXray.png"
    },
    interactiveParam: {
      labelAr: "مراحل التدخل الجراحي من إزالة النسيج الحبيبي إلى التجديد العظمي",
      minLabel: "تنظيف وتنعيم (Resective)",
      maxLabel: "طعم وغشاء (Regenerative)",
      defaultVal: 78,
      formatReadout(val) {
        if (val < 36) return { text: "Phase 1 · تنظيف النسيج الحبيبي وكشف الفوهة", tone: "bad" };
        if (val < 68) return { text: "Resective · إيقاف المرض بلا نمو عظم جديد", tone: "warn" };
        return { text: "Regenerative · Bone Graft + Membrane + Growth Factors", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.506, y: 0.14 },
      p1: { x: 0.506, y: 0.40 },
      handleLabel: "اسحب لإكمال مراحل الجراحة"
    },
    targets: [
      {
        id: "t-nonsurg-prep",
        titleEn: "1. Non-Surgical Preparation",
        labelAr: "الخطوة 1: التهيئة غير الجراحية",
        posPct: { x: 50, y: 18 },
        syncKeywords: ["Non-surgical therapy", "locally delivered antibiotics"],
        descIq: "تحسن سريري أولي وتمنح الطبيب وقتاً لتقييم التئام الأنسجة ومهارة المريض بالعناية وقد تُدعم بمضادات موضعية"
      },
      {
        id: "t-resective",
        titleEn: "2A. Resective Surgical Treatment",
        labelAr: "الجراحة الاستئصالية (إيقاف التقدم بلا عظم جديد)",
        posPct: { x: 44, y: 30 },
        syncKeywords: ["Resective treatment", "smoothing the surface", "does not typically result in new bone"],
        descIq: "تزيل النسيج الملتهب وتنعم السطح لإزالة البكتيريا وتوقف تقدم المرض لكنها لا تعيد بناء عظم جديد"
      },
      {
        id: "t-regenerative",
        titleEn: "2B. Regenerative Treatment (GBR)",
        labelAr: "الجراحة التجديدية: طعم عظمي وغشاء وعوامل نمو",
        posPct: { x: 58, y: 31 },
        syncKeywords: ["Regenerative treatment", "bone grafts", "membrane barriers", "growth factors"],
        descIq: "تهدف لاستعادة العظم المفقود باستخدام الطعوم والأغشية الحاجزة وعوامل النمو وتوفر حلاً أطول أمداً رغم تكلفتها"
      }
    ],
    scenarios: [
      {
        labelAr: "مراحل التنظيف والطعم العظمي والغشاء",
        badgeEn: "REGENERATIVE GBR PROTOCOL",
        duration: 8,
        focus: { cx: 0.5, cy: 0.36, scale: 1.2 },
        highlightTargetId: "t-regenerative",
        xraySuggested: false,
        defaultParam: 85,
        seeIq: "بعد رفع الشريحة الجراحية (Slide 32) تشوف إزالة النسيج الحبيبي ثم تعبئة الفوهة بالطعم العظمي وتغطيتها بالغشاء",
        whyIq: "الهدف من الغشاء الحاجز هو منع خلايا اللثة السريعة من ملء الفجوة حتى يتمكن العظم الجديد من النمو",
        tipIq: "ركز: Resective توقف المرض بلا عظم جديد | Regenerative تبني عظماً بطعم وغشاء وعوامل نمو",
        tipEn: "Resective: stops progression NO new bone | Regenerative: grafts + membranes + growth factors"
      },
      {
        labelAr: "أشعة تعبئة العظم (GBR X-Ray)",
        badgeEn: "POST-GRAFT RADIOGRAPH",
        duration: 8,
        focus: { cx: 0.5, cy: 0.38, scale: 1.25 },
        highlightTargetId: "t-resective",
        xraySuggested: true,
        defaultParam: 92,
        seeIq: "حبيبات الطعم العظمي تظهر مشعة Radiopaque تملأ الفوهة العظمية حول الحلقات العلوية للزرعة",
        whyIq: "الأشعة تراقب ثبات الطعم واندماجه واستمرار العناية بالصيانة الدورية بعد العملية",
        tipIq: "الاختيار بين الجراحتين يعتمد على: Severity of peri-implantitis و Amount of bone loss وعوامل المريض",
        tipEn: "Choice depends on: severity + amount of bone loss + patient-specific factors"
      }
    ],
    drawOverlay(ctx, w, h, tNorm, st, toPx, h2) {
      const u = Math.max(0, Math.min(1, st.paramVal / 100));
      // Measured surgical central V-trough center = 0.5069, y = 0.20..0.41 (width = 0.124)
      const kinDebride = stepObliqueAxis(Math.min(1, u / 0.45), tNorm, {
        endTargetX: 0.507,
        startY: 0.25,
        travelY: 0.155,
        baseRot: -0.06,
        cycles: 6
      });
      const gbrU = Math.max(0, Math.min(1, (u - 0.30) / 0.55));
      const kinGraft = stepObliqueAxis(gbrU, tNorm, {
        endTargetX: 0.507,
        startY: 0.175,
        travelY: 0.038,
        baseRot: 0,
        contactOffsetY: -0.015,
        cycles: 5
      });

      const renderLayer = (isXray, minX, maxX) => {
        ctx.save();
        if (minX !== void 0 && maxX !== void 0) {
          ctx.beginPath();
          ctx.rect(minX, 0, Math.max(0, maxX - minX), h);
          ctx.clip();
        }
        drawCavityDepthGrad(ctx, toPx, 0.442, 0.18, 0.57, 0.42, "10, 14, 24", 0.48);
        h2.drawFlowTrack(ctx, [toPx(0.507, 0.12), toPx(0.507, 0.39)], tNorm, u < 0.45 ? "#EF4444" : "#10B981", {
          width: 2.4,
          showTip: true
        });
        if (u < 0.56) {
          const granAlpha = Math.max(0.05, 1 - u / 0.56);
          h2.drawPngSprite(ctx, isXray ? "granulationXray" : "granulation", 0.507, 0.21, 0.2, {
            anchorX: 0.5,
            anchorY: 0,
            alpha: granAlpha,
            clipRect: { x: 0.44, y: 0.18, w: 0.135, h: 0.24 },
            minScreenX: minX,
            maxScreenX: maxX
          });
          h2.drawPngSprite(ctx, isXray ? "curetteXray" : "curette", kinDebride.axisX, kinDebride.posY, 0.66, {
            anchorX: 0.5,
            anchorY: 1,
            rotationRad: kinDebride.tilt2,
            sheenPhase: kinDebride.sheenPhase,
            clipRect: { x: 0.40, y: -1.0, w: 0.22, h: 1.43 },
            minScreenX: minX,
            maxScreenX: maxX
          });
        }
        if (u >= 0.30) {
          const gAlpha = Math.min(0.96, 0.22 + gbrU * 0.78);
          h2.drawPngSprite(ctx, isXray ? "graftXray" : "graft", kinGraft.axisX, kinGraft.posY, 0.21, {
            anchorX: 0.5,
            anchorY: 0,
            alpha: gAlpha,
            sheenPhase: kinGraft.sheenPhase,
            clipRect: { x: 0.444, y: 0.18, w: 0.126, h: 0.24 },
            minScreenX: minX,
            maxScreenX: maxX
          });
        }
        if (u >= 0.58) {
          const mU = Math.min(1, (u - 0.58) / 0.42);
          const mAlpha = Math.min(0.88, 0.22 + mU * 0.70);
          const memY = 0.175 + mU * 0.04;
          h2.drawPngSprite(ctx, isXray ? "membraneXray" : "membrane", 0.507, memY, 0.175, {
            anchorX: 0.5,
            anchorY: 0.5,
            rotationRad: Math.PI * 0.5 + (u < 0.97 ? Math.sin(tNorm * Math.PI * 2) * 0.015 : 0),
            alpha: mAlpha,
            sheenPhase: kinGraft.sheenPhase,
            sheenAlpha: 0.28,
            minScreenX: minX,
            maxScreenX: maxX
          });
        }
        if (u >= 0.78) {
          const c = toPx(0.507, 0.26);
          h2.drawShockRings(ctx, c.x, c.y, tNorm, 36, "#10B981");
        }
        ctx.restore();
      };

      renderSplitOrSingle(ctx, w, st, renderLayer);
    }
  }
};
