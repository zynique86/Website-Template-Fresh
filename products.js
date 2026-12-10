// ========== Product catalogue, materials and detail pop-ups ==========
// Edit this list to add or change products. Each product shows up on the
// shop page automatically, and clicking it opens the detail pop-up.

const MATERIALS = {
  gel: {
    art: "./assets/mat-gel.svg",
    zh: {
      name: "医用级蜂窝生物粘胶",
      intro: "通过皮肤零刺激测试，中心预留无胶柔护区保护乳晕，遇水防汗稳固贴合，清水冲洗晾干即可重复佩戴 40+ 次。",
      points: ["蜂窝结构让皮肤透气，减少闷汗", "中心无胶，取下时不拉扯敏感肌", "粘性可用清水洗回来，越洗越干净"],
      care: "用温水和温和肥皂轻洗粘胶面，胶面朝上自然晾干，干后贴回收纳盒的保护膜。"
    },
    en: {
      name: "Medical-Grade Honeycomb Bio-Gel",
      intro: "Dermatologically tested hypoallergenic adhesive with a glue-free centre. Sweat-resistant and reusable 40+ times after a simple water rinse.",
      points: ["Honeycomb texture lets skin breathe", "Glue-free centre, no tugging on removal", "Rinse with water to restore stickiness"],
      care: "Rinse the adhesive side with warm water and mild soap, air dry face-up, then return to the case film."
    }
  },
  silicone: {
    art: "./assets/covers-alt.svg",
    zh: {
      name: "雾面液态硅胶",
      intro: "食品级液态硅胶一体成型，边缘渐薄至 0.08cm，雾面质感不反光，贴在薄 T 下也看不出轮廓。",
      points: ["0.08cm 渐薄边缘，和皮肤自然过渡", "雾面不反光，浅色衣服也隐形", "柔软回弹，久戴不变形"],
      care: "避免尖锐物品和长时间暴晒，不要用酒精或油性卸妆品擦拭。"
    },
    en: {
      name: "Matte Liquid Silicone",
      intro: "One-piece food-grade liquid silicone with an edge that tapers to 0.08cm. The matte finish won't show through thin tees.",
      points: ["0.08cm tapered edge blends into skin", "Matte, no shine under light colours", "Soft and springy, keeps its shape"],
      care: "Keep away from sharp objects and long sun exposure. Do not wipe with alcohol or oil-based removers."
    }
  },
  mint: {
    art: "./assets/mat-mint.svg",
    zh: {
      name: "薄荷微胶囊凉感纱线",
      intro: "将天然薄荷醇因子织入 60 支兰精莫代尔纤维中，接触肌肤瞬间带来清凉呼吸感，闷热天气依然清爽干爽。",
      points: ["接触瞬间降温约 1–2°C 的体感", "吸湿快干，适合马来西亚湿热天气", "凉感因子织入纱线，洗不掉"],
      care: "30°C 以下手洗或放洗衣袋轻柔洗，阴凉处平铺晾干，不可烘干。"
    },
    en: {
      name: "Cooling Mint Micro-Capsule Yarn",
      intro: "Natural menthol micro-capsules woven into 60S Lenzing Modal fibres deliver an instant cooling feel in warm, humid weather.",
      points: ["Feels about 1–2°C cooler on contact", "Wicks and dries fast in humid climates", "Cooling is woven in, won't wash out"],
      care: "Hand wash below 30°C or use a laundry bag on gentle. Dry flat in the shade, do not tumble dry."
    }
  },
  silk: {
    art: "./assets/mat-silk.svg",
    zh: {
      name: "100% 6A 级桑蚕丝内衬",
      intro: "文胸罩杯内里全部采用天然桑蚕丝包裹，富含 18 种亲肤氨基酸，弱酸性温和呵护娇嫩肌肤。",
      points: ["最高等级 6A 长丝，细腻不起球", "弱酸性，与皮肤 pH 接近", "天然恒温，冬暖夏凉"],
      care: "使用丝绸专用或中性洗涤剂，冷水轻柔手洗，不可漂白、不可拧干。"
    },
    en: {
      name: "100% 6A Mulberry Silk Lining",
      intro: "Bra cups are lined with pure mulberry silk, rich in 18 amino acids, gently caring for your skin's natural moisture barrier.",
      points: ["Top 6A grade long-fibre silk, no pilling", "Mildly acidic, close to skin pH", "Naturally regulates temperature"],
      care: "Hand wash cold with a silk or neutral detergent. No bleach, do not wring."
    }
  },
  icesilk: {
    art: "./assets/mat-silk.svg",
    zh: {
      name: "无痕冰丝一体织",
      intro: "整件无缝一体编织，没有车线和边条，穿紧身衣也不会勒出痕迹，冰丝面料触感顺滑微凉。",
      points: ["一体成型，零缝线零勒痕", "四向弹力，贴合不同身形", "轻薄透气，整件仅约 38g"],
      care: "放入洗衣袋轻柔机洗或手洗，阴干。"
    },
    en: {
      name: "Seamless Knit Ice-Silk",
      intro: "Knitted in one piece with no seams or edge tape, so nothing shows under fitted tops. Smooth and cool to the touch.",
      points: ["One-piece knit, no lines or digging", "Four-way stretch fits more body shapes", "Featherlight at around 38g"],
      care: "Machine wash gentle in a laundry bag, or hand wash. Dry in the shade."
    }
  }
};

const PRODUCTS = [
  {
    id: "covers", price: 69, art: "./assets/covers.svg", artAlt: "./assets/covers-alt.svg",
    materials: ["silicone", "gel"],
    colors: [["Ivory Fair / 象牙白肤色", "#F3DFD2"], ["Natural Nude / 自然裸肤色", "#DFC1AE"], ["Caramel Tan / 蜜糖小麦色", "#B88E76"]],
    sizes: ["8cm (Cup A-C)", "10cm (Cup D+)"],
    zh: { name: "云感超薄生物硅胶胸贴 (2对装)", badge: "TOP 1 · 隐形胸贴",
      note: "0.08cm 隐形渐薄边缘 · 遇水防汗不滑落 · 附赠随身收纳盒",
      intro: "我们最受欢迎的一款。超薄渐变边缘贴上后几乎看不出轮廓，适合白 T、针织和吊带。一盒两对，一对日常一对备用，附送镜面收纳盒。",
      wear: ["清洁并擦干皮肤，不要涂身体乳", "将胸贴边缘向外翻，对准后由中心向外抚平", "按压 10 秒让体温激活粘胶"] },
    en: { name: "Cloud-Thin Bio-Silicone Covers (2 Pairs)", badge: "TOP 1 · COVERS",
      note: "0.08cm invisible edge · Sweat-proof · Mirror case included",
      intro: "Our best-seller. The ultra-thin tapered edge disappears under white tees, knits and camis. Two pairs per box, one for daily and one spare, plus a mirror case.",
      wear: ["Clean and dry skin, skip body lotion", "Turn the edges out, centre it, smooth from the middle out", "Press for 10 seconds to warm the adhesive"] }
  },
  {
    id: "lift", price: 89, art: "./assets/lift.svg", artAlt: "./assets/lift-alt.svg",
    materials: ["gel", "silicone"],
    colors: [["Mist Nude / 晨雾裸肤", "#E8CFC0"], ["Noir Black / 静谧曜黑", "#231F1E"]],
    sizes: ["Cup A (70A/75A)", "Cup B (70B/75B/80B)", "Cup C (75C/80C)"],
    zh: { name: "蝶翼前扣聚拢隐形胸贴", badge: "PUSH-UP · 聚拢款",
      note: "露背吊带/礼服必备 · 蜂窝透气生物胶 · 温柔上托防外扩",
      intro: "蝶翼形罩杯从两侧向中间收拢，前扣一扣就有自然的聚拢效果。露背礼服、深 V 和婚纱都适用。",
      wear: ["两片罩杯分别以 45° 角向上斜贴", "从外侧向中心推，扣上前扣", "按需调整高度，再按压边缘"] },
    en: { name: "Butterfly Front-Clasp Lift Adhesive Bra", badge: "PUSH-UP · LIFT",
      note: "Backless and gown essential · Breathable honeycomb gel · Gentle lift",
      intro: "Butterfly cups gather from the sides and clip at the front for a natural lift. Made for backless dresses, deep Vs and bridal.",
      wear: ["Apply each cup angled up at 45°", "Push from the outside in and fasten the clasp", "Adjust the height, then press the edges"] }
  },
  {
    id: "mintbra", price: 119, art: "./assets/bra.svg", artAlt: "./assets/bra-alt.svg",
    materials: ["mint", "silk"],
    colors: [["Sage Green / 鼠尾草淡绿", "#C7D4C8"], ["Cream Oat / 奶油燕麦白", "#F4EFEA"], ["Milk Tea / 裸感奶茶色", "#D8BFA9"]],
    sizes: ["S (70A/70B)", "M (75B/75C)", "L (80B/80C)"],
    zh: { name: "清风薄荷无痕软支撑文胸", badge: "DAILY BRA · 凉感文胸",
      note: "薄荷凉感纱线 · 100% 6A桑蚕丝里衬 · 零钢圈果冻软支撑",
      intro: "为天天穿而设计的无钢圈文胸。外层薄荷凉感纱线，里层桑蚕丝，果冻软支撑条托住不压迫，通勤一整天也不闷。",
      wear: ["按平时文胸尺码选择，介于两码之间选大一码", "肩带可调，背扣三排三档", "第一次穿建议先穿半天适应"] },
    en: { name: "Mint Breeze Seamless Soft-Support Bra", badge: "DAILY BRA · COOLING",
      note: "Cooling mint yarn · 100% 6A silk lining · Wire-free jelly support",
      intro: "A wire-free bra made for every day. Cooling mint yarn outside, mulberry silk inside, and soft jelly strips that support without pressing.",
      wear: ["Choose your usual size, size up if between", "Adjustable straps, 3-row hook back", "Try a half day first to get used to it"] }
  },
  {
    id: "petals", price: 39, art: "./assets/petals.svg",
    materials: ["gel"],
    colors: [["Natural Nude / 自然裸肤色", "#DFC1AE"], ["Ivory Fair / 象牙白肤色", "#F3DFD2"]],
    sizes: ["7cm · 10 Pairs / 10对装", "7cm · 20 Pairs / 20对装"],
    zh: { name: "雾面一次性胸贴 (10对装)", badge: "NEW · 一次性",
      note: "无纺布雾面 · 独立包装 · 旅行与运动方便",
      intro: "轻薄无纺布配医用粘胶，一次一对，用完即丢。适合旅行、健身、游泳后或不想清洗的时候放在包里。",
      wear: ["撕开独立包装", "对准后从中心向外抚平", "当天用完直接丢弃"] },
    en: { name: "Matte Disposable Petals (10 Pairs)", badge: "NEW · DISPOSABLE",
      note: "Matte non-woven · Individually wrapped · Great for travel and gym",
      intro: "Featherlight non-woven petals with medical-grade adhesive. One pair per use, then toss. Keep a few in your bag for travel, workouts or busy days.",
      wear: ["Open the individual wrap", "Centre it and smooth from the middle out", "Throw away after the day"] }
  },
  {
    id: "bralette", price: 99, art: "./assets/bralette.svg",
    materials: ["icesilk"],
    colors: [["Milk Tea / 裸感奶茶色", "#D8BFA9"], ["Noir Black / 静谧曜黑", "#231F1E"], ["Cream Oat / 奶油燕麦白", "#F4EFEA"]],
    sizes: ["S (70A-75A)", "M (75B-80B)", "L (80C-85B)"],
    zh: { name: "无痕冰丝背心式文胸", badge: "SEAMLESS · 背心式",
      note: "一体无缝编织 · 可拆胸垫 · 居家运动都合适",
      intro: "像穿一件小背心一样轻松。一体无缝编织，没有勒痕，胸垫可拆，在家、瑜伽、睡觉都可以穿。",
      wear: ["从头上套入即可", "胸垫可从内侧开口取出调整", "运动强度高时建议选小一码"] },
    en: { name: "Seamless Ice-Silk Bralette", badge: "SEAMLESS · BRALETTE",
      note: "One-piece seamless knit · Removable pads · Lounge to yoga",
      intro: "As easy as slipping on a little top. Knitted seamlessly so nothing digs in, with removable pads. Wear it at home, for yoga or to sleep.",
      wear: ["Pull on over your head", "Pads slide out through the inner opening", "Size down for higher-intensity workouts"] }
  },
  {
    id: "plunge", price: 109, art: "./assets/plunge.svg",
    materials: ["silicone", "gel"],
    colors: [["Cream Oat / 奶油燕麦白", "#F4EFEA"], ["Mist Nude / 晨雾裸肤", "#E8CFC0"]],
    sizes: ["Cup A", "Cup B", "Cup C", "Cup D"],
    zh: { name: "露背深 V 硅胶文胸", badge: "BACKLESS · 深V",
      note: "超低 U 型中心 · 无肩带无后背 · 晚宴礼服首选",
      intro: "中心超低 U 型设计，穿深 V 领和全露背礼服也完全藏住。整杯硅胶有厚度，带来自然饱满的胸型。",
      wear: ["身体干爽时穿戴，避开出汗后立即佩戴", "两杯分别贴好后扣上中心扣", "建议佩戴不超过 8 小时"] },
    en: { name: "Backless Deep-V Silicone Bra", badge: "BACKLESS · DEEP V",
      note: "Ultra-low U centre · Strapless and backless · For gowns and evenings",
      intro: "An ultra-low U centre stays hidden under plunging necklines and fully backless gowns. Full silicone cups give a natural, fuller shape.",
      wear: ["Apply to dry skin, not straight after sweating", "Place each cup, then fasten the centre clasp", "Best worn for up to 8 hours"] }
  },
  {
    id: "tape", price: 49, art: "./assets/tape.svg",
    materials: ["gel"],
    colors: [["Natural Nude / 自然裸肤色", "#DFC1AE"], ["Caramel Tan / 蜜糖小麦色", "#B88E76"]],
    sizes: ["5cm × 5m"],
    zh: { name: "隐形提拉胸型胶带", badge: "LIFT TAPE · 提拉",
      note: "可自由裁剪 · 防水弹力 · 塑造任意领口造型",
      intro: "一卷可剪成任意长度，给大胸型或特殊领口做提拉和固定，防水有弹性，夜晚和派对都很稳。",
      wear: ["先在乳头贴上胸贴或一次性胸贴", "从胸下方向上斜拉贴到胸侧", "边角剪圆可减少翘边"] },
    en: { name: "Invisible Lift Body Tape", badge: "LIFT TAPE",
      note: "Cut to any length · Waterproof stretch · Shape any neckline",
      intro: "One roll you can cut to any length for lift and hold, great for fuller busts and tricky necklines. Waterproof and stretchy for long nights.",
      wear: ["Put on covers or petals first", "Pull from under the bust upward to the side", "Round the corners to stop peeling"] }
  },
  {
    id: "kit", price: 35, art: "./assets/kit.svg",
    materials: ["gel"],
    colors: [["Sage / 鼠尾草绿", "#C7D4C8"]],
    sizes: ["One Size"],
    zh: { name: "胸贴清洁与旅行收纳套装", badge: "CARE KIT · 配件",
      note: "温和清洗液 50ml · 镜面收纳盒 · 棉质收纳袋",
      intro: "让可重复胸贴寿命更长的小套装。弱酸性清洗液洗掉油脂和灰尘恢复粘性，镜面盒和棉袋方便出门携带。",
      wear: ["取 1–2 滴清洗液在胶面轻揉", "清水冲净后胶面朝上晾干", "干后放回收纳盒保存"] },
    en: { name: "Cover Care & Travel Kit", badge: "CARE KIT",
      note: "Gentle wash 50ml · Mirror case · Cotton pouch",
      intro: "Make your reusable covers last longer. The mild wash lifts oils and dust to restore stickiness, and the case and pouch keep them safe on the go.",
      wear: ["Massage 1–2 drops onto the adhesive", "Rinse clean and dry face-up", "Store in the case once dry"] }
  }
];

const UI = {
  zh: { material: "材质", how: "使用方法", care: "保养方式", shade: "色号", size: "尺码", add: "加入购物袋",
    details: "查看详情", usedIn: "使用这种材质的产品", view: "点击查看介绍 →" },
  en: { material: "Materials", how: "How to wear", care: "Care", shade: "Shade", size: "Size", add: "Add to Bag",
    details: "View details", usedIn: "Products made with this", view: "Tap to see details →" }
};

function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

// Quick add from a card: uses the first shade and size
function addProduct(id, colorId, sizeId) {
  const p = findProduct(id);
  const color = colorId ? document.getElementById(colorId).value : p.colors[0][0];
  const size = sizeId ? document.getElementById(sizeId).value : p.sizes[0];
  const bag = getBag();
  const idx = bag.findIndex((i) => i.nameZh === p.zh.name && i.size === size && i.color === color);
  if (idx > -1) bag[idx].qty += 1;
  else bag.push({ nameZh: p.zh.name, nameEn: p.en.name, price: p.price, size, color, qty: 1 });
  saveBag(bag);
  closeDetail();
  openBag();
}

function optionsHtml(list) {
  return list.map((v) => `<option value="${v}">${v}</option>`).join("");
}

// ---------- Shop page list ----------
function renderCatalog() {
  const list = document.getElementById("productList");
  if (!list) return;
  const t = UI[lang];
  list.innerHTML = PRODUCTS.map((p) => {
    const d = p[lang];
    return `
      <div class="shop-row">
        <button class="art art-btn" onclick="openProduct('${p.id}')" aria-label="${d.name}"><img src="${p.art}" alt="" /></button>
        <div>
          <span class="mini-badge">${d.badge}</span>
          <div class="item-row">
            <h3 class="item-name"><a href="javascript:void(0)" onclick="openProduct('${p.id}')">${d.name}</a></h3>
            <span class="item-price">RM ${p.price}</span>
          </div>
          <p class="item-note">${d.note}</p>
          <div class="control-pair">
            <select id="c_${p.id}" aria-label="${t.shade}">${optionsHtml(p.colors.map((c) => c[0]))}</select>
            <select id="s_${p.id}" aria-label="${t.size}">${optionsHtml(p.sizes)}</select>
          </div>
          <div class="row-actions">
            <button class="btn btn-primary btn-sm" onclick="addProduct('${p.id}', 'c_${p.id}', 's_${p.id}')">${t.add}</button>
            <button class="link-arrow" onclick="openProduct('${p.id}')">${t.details}</button>
          </div>
        </div>
      </div>`;
  }).join("");
}

// ---------- Detail pop-up ----------
function ensureDetailModal() {
  let m = document.getElementById("detailModal");
  if (m) return m;
  m = document.createElement("div");
  m.id = "detailModal";
  m.className = "detail-wrap";
  m.innerHTML = `<div class="detail-dialog" role="dialog" aria-modal="true">
      <button class="detail-close" onclick="closeDetail()" aria-label="Close">×</button>
      <div id="detailBody"></div>
    </div>`;
  m.addEventListener("click", (e) => { if (e.target === m) closeDetail(); });
  document.body.appendChild(m);
  return m;
}

function openProduct(id) {
  const p = findProduct(id);
  if (!p) return;
  const d = p[lang];
  const t = UI[lang];
  const mats = p.materials.map((k) => `
      <button class="mat-chip" onclick="openMaterial('${k}')">${MATERIALS[k][lang].name} →</button>`).join("");
  const care = MATERIALS[p.materials[0]][lang].care;
  ensureDetailModal();
  document.getElementById("detailBody").innerHTML = `
    <div class="detail-grid">
      <div class="detail-art art"><img src="${p.art}" alt="${d.name}" /></div>
      <div class="detail-info">
        <span class="mini-badge">${d.badge}</span>
        <h2>${d.name}</h2>
        <div class="detail-price">RM ${p.price}</div>
        <p class="detail-intro">${d.intro}</p>
        <div class="shade-dots">${p.colors.map((c) => `<span class="dot" title="${c[0]}" style="background:${c[1]}"></span>`).join("")}</div>
        <div class="control-pair">
          <select id="dm_color" aria-label="${t.shade}">${optionsHtml(p.colors.map((c) => c[0]))}</select>
          <select id="dm_size" aria-label="${t.size}">${optionsHtml(p.sizes)}</select>
        </div>
        <button class="btn btn-primary" style="width:100%" onclick="addProduct('${p.id}', 'dm_color', 'dm_size')">${t.add} · RM ${p.price}</button>
        <div class="detail-section"><h4>${t.material}</h4><div class="mat-chips">${mats}</div></div>
        <div class="detail-section"><h4>${t.how}</h4><ol>${d.wear.map((w) => `<li>${w}</li>`).join("")}</ol></div>
        <div class="detail-section"><h4>${t.care}</h4><p>${care}</p></div>
      </div>
    </div>`;
  showDetail();
}

function openMaterial(key) {
  const m = MATERIALS[key];
  if (!m) return;
  const d = m[lang];
  const t = UI[lang];
  const used = PRODUCTS.filter((p) => p.materials.includes(key));
  ensureDetailModal();
  document.getElementById("detailBody").innerHTML = `
    <div class="detail-grid">
      <div class="detail-art art"><img src="${m.art}" alt="${d.name}" /></div>
      <div class="detail-info">
        <span class="mini-badge">MATERIAL</span>
        <h2>${d.name}</h2>
        <p class="detail-intro">${d.intro}</p>
        <ul class="tick-list">${d.points.map((x) => `<li>${x}</li>`).join("")}</ul>
        <div class="detail-section"><h4>${t.care}</h4><p>${d.care}</p></div>
        <div class="detail-section"><h4>${t.usedIn}</h4>
          <div class="used-list">${used.map((p) => `
            <button class="used-item" onclick="openProduct('${p.id}')">
              <span class="art"><img src="${p.art}" alt="" /></span>
              <span><strong>${p[lang].name}</strong><em>RM ${p.price}</em></span>
            </button>`).join("")}</div>
        </div>
      </div>
    </div>`;
  showDetail();
}

function showDetail() {
  const m = ensureDetailModal();
  m.classList.add("show");
  m.querySelector(".detail-dialog").scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  const m = document.getElementById("detailModal");
  if (m) m.classList.remove("show");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });
// ---------- Materials page table ----------
function renderMaterialTable() {
  const body = document.getElementById("materialTable");
  if (!body) return;
  const t = UI[lang];
  body.innerHTML = PRODUCTS.map((p) => `
    <tr class="click-row" onclick="openProduct('${p.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openProduct('${p.id}')">
      <td><div class="table-product"><span class="art"><img src="${p.art}" alt="" /></span><strong>${p[lang].name}</strong></div></td>
      <td>${p.materials.map((k) => MATERIALS[k][lang].name).join("<br />")}</td>
      <td>${MATERIALS[p.materials[0]][lang].care}</td>
      <td class="row-link">${t.details} →</td>
    </tr>`).join("");
}

function renderProductsUI() {
  renderCatalog();
  renderMaterialTable();
}

document.addEventListener("DOMContentLoaded", renderProductsUI);
