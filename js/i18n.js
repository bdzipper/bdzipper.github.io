// ===== 就地多语言渲染（共享于所有页面，不跳转） =====
// 文本数据源优先取集中配置 content.js；未加载时回退到下方内置词典。
var I18N = (window.CONTENT && window.CONTENT.text) || {
  zh: {
    "meta.title.home": "BDzipper · 首页",
    "meta.title.products": "BDzipper · 产品",
    "meta.title.products.zipper": "BDzipper · 拉链系列",
    "meta.title.products.hardware": "BDzipper · 五金配件",
    "meta.title.products.other": "BDzipper · 其它",
    "meta.title.about": "BDzipper · 关于",
    "meta.title.contact": "BDzipper · 联系",
    "nav.home": "首页",
    "nav.products": "产品",
    "nav.about": "关于",
    "nav.contact": "联系",
    "hero.subtitle": "销售 品质 售后",
    "hero.cta": "开始浏览",
    "features.item1.title": "销售",
    "features.item1.desc": "专业团队提供全方位产品咨询与购买方案，让每次选择都安心可靠。",
    "features.item2.title": "品质",
    "features.item2.desc": "严格把控每个生产环节，以优质材料与工艺打造经久耐用的产品。",
    "features.item3.title": "售后",
    "features.item3.desc": "完善的服务体系快速响应每位客户需求，让您全程无忧。",
    "gallery.title": "精选",
    "intro.about.title": "公司简介",
    "intro.about.text": "BDzipper 是一家专注拉链与五金配件研发、生产与销售的小型制造企业，以稳定品质、灵活定制与负责售后，为服装、箱包、户外等行业客户提供可靠方案，坚持小而精，以匠心做每一件产品。",
    "intro.about.btn": "了解我们",
    "intro.card.title": "名片",
    "intro.card.l1": "BDzipper · 五金拉链制造",
    "intro.card.l2": "联系人：张先生　电话：+86 138-0000-0000",
    "intro.card.l3": "邮箱：hello@bdzipper.com",
    "intro.card.btn": "联系我们",
    "products.title": "产品",
    "products.subtitle": "拉链与五金配件，满足多样需求",
    "products.cat1": "拉链系列",
    "products.cat2": "五金配件",
    "products.cat3": "其它",
    "products.p1.title": "金属拉链",
    "products.p1.desc": "铜牙、铝牙，坚固耐用，适用于牛仔、外套、箱包。",
    "products.p2.title": "树脂拉链",
    "products.p2.desc": "色彩丰富、耐腐蚀，适用于运动、户外、服饰。",
    "products.p3.title": "尼龙拉链",
    "products.p3.desc": "轻柔顺滑，适用于箱包、内衣、家居。",
    "products.p4.title": "五金配件",
    "products.p4.desc": "拉头、锁扣、鸡眼、装饰件，可定制 LOGO。",
    "products.p5.title": "品质管控",
    "products.p5.desc": "严格质检，每批产品均经过耐用性与外观检测。",
    "products.p6.title": "销售网络",
    "products.p6.desc": "覆盖服装、箱包、户外等行业，灵活响应订单需求。",
    "products.p7.title": "售后服务",
    "products.p7.desc": "快速响应客户问题，提供退换与技术支持。",
    "about.title": "关于",
    "about.subtitle": "专注拉链与五金的小型制造企业",
    "about.s1.title": "企业简介",
    "about.s1.desc": "BDzipper 是一家专注拉链与五金配件研发、生产与销售的小型制造企业。依托多年行业经验，我们以稳定品质、灵活定制与负责售后，为服装、箱包、户外等行业客户提供可靠方案。",
    "about.s2.title": "工艺与产品",
    "about.s2.desc": "涵盖金属、树脂、尼龙拉链与各类五金配件，从选材、成型到组装严格把控每一道工序，确保每批产品经久耐用、细节到位。",
    "about.s3.title": "服务与客户",
    "about.s3.desc": "服务覆盖服装、箱包、户外、家居等行业，支持小批量灵活定制与 LOGO 定制；售后快速响应，问题不推诿，全程跟进。",
    "about.s4.title": "企业理念",
    "about.s4.desc": "坚持小而精，以匠心做每一件产品。规模小但专注，灵活响应每一份需求，用稳定的品质与负责的态度赢得客户长期信任。",
    "about.text": "BDzipper 是一家小型个体五金拉链制造企业，专注于拉链与五金配件的研发、生产与销售。依托多年行业经验，我们以稳定的品质、灵活的定制与负责的售后，为服装、箱包、户外等行业客户提供可靠的配件方案。坚持小而精，以匠心做每一件产品。",
    "about.value1.title": "小而精",
    "about.value1.desc": "规模小但专注，灵活响应每一份需求。",
    "about.value2.title": "品质优先",
    "about.value2.desc": "严控材料与工艺，确保每一批稳定可靠。",
    "about.value3.title": "负责到底",
    "about.value3.desc": "售后及时响应，问题不推诿。",
    "contact.title": "联系",
    "contact.subtitle": "欢迎咨询合作",
    "contact.email.label": "邮箱",
    "contact.email.value": "hello@bdzipper.com",
    "contact.phone.label": "电话",
    "contact.phone.value": "+86 138-0000-0000",
    "contact.address.label": "地址",
    "contact.address.value": "中国 · 上海市（示例地址）",
    "contact.form.name": "您的称呼",
    "contact.form.email": "您的邮箱",
    "contact.form.message": "留言内容",
    "contact.form.submit": "发送留言",
    "contact.form.note": "提交后将打开邮件客户端",
    "footer.copyright": "© 2026 BDzipper. 保留所有权利.",
    "bottomnav.top": "顶部",
    "bottomnav.story": "故事",
    "bottomnav.intro": "简介",
    "bottomnav.gallery": "精选",
    "bottomnav.bottom": "底部"
  },
  en: {
    "meta.title.home": "BDzipper · Home",
    "meta.title.products": "BDzipper · Products",
    "meta.title.products.zipper": "BDzipper · Zipper Series",
    "meta.title.products.hardware": "BDzipper · Hardware Accessories",
    "meta.title.products.other": "BDzipper · Other",
    "meta.title.about": "BDzipper · About",
    "meta.title.contact": "BDzipper · Contact",
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.subtitle": "Sales · Quality · Service",
    "hero.cta": "Get started",
    "features.item1.title": "Sales",
    "features.item1.desc": "A professional team offering full consultation and purchasing solutions for every confident choice.",
    "features.item2.title": "Quality",
    "features.item2.desc": "Strict control at every stage with premium materials and craftsmanship for durable products.",
    "features.item3.title": "Service",
    "features.item3.desc": "A complete service system responding quickly to every customer need, worry-free throughout.",
    "gallery.title": "Highlights",
    "intro.about.title": "Company Profile",
    "intro.about.text": "BDzipper is a small manufacturer focused on the R&D, production and sales of zippers and hardware accessories. With stable quality, flexible customization and accountable after-sales service, we deliver reliable solutions for apparel, bag and outdoor clients — small but focused, crafting every product with care.",
    "intro.about.btn": "About us",
    "intro.card.title": "Business Card",
    "intro.card.l1": "BDzipper · Zipper & Hardware Mfg.",
    "intro.card.l2": "Contact: Mr. Zhang　Tel: +86 138-0000-0000",
    "intro.card.l3": "Email: hello@bdzipper.com",
    "intro.card.btn": "Contact us",
    "products.title": "Products",
    "products.subtitle": "Zippers and hardware accessories for every need",
    "products.cat1": "Zipper Series",
    "products.cat2": "Hardware Accessories",
    "products.cat3": "Other",
    "products.p1.title": "Metal Zippers",
    "products.p1.desc": "Brass and aluminum teeth, durable for denim, jackets and bags.",
    "products.p2.title": "Resin Zippers",
    "products.p2.desc": "Colorful and corrosion-resistant for sportswear, outdoor and apparel.",
    "products.p3.title": "Nylon Zippers",
    "products.p3.desc": "Soft and smooth for bags, lingerie and home textiles.",
    "products.p4.title": "Hardware",
    "products.p4.desc": "Sliders, buckles, grommets and trims, customizable with your logo.",
    "products.p5.title": "Quality Control",
    "products.p5.desc": "Strict inspections — every batch passes durability and appearance tests.",
    "products.p6.title": "Sales Network",
    "products.p6.desc": "Serving apparel, bag and outdoor industries with flexible order response.",
    "products.p7.title": "After-sales Service",
    "products.p7.desc": "Fast response to customer issues with returns and technical support.",
    "about.title": "About",
    "about.subtitle": "A small manufacturer focused on zippers and hardware",
    "about.s1.title": "Company Overview",
    "about.s1.desc": "BDzipper is a small manufacturer dedicated to the R&D, production and sales of zippers and hardware accessories. With years of industry experience, we deliver reliable solutions for apparel, bag and outdoor clients through stable quality, flexible customization and accountable service.",
    "about.s2.title": "Craft & Products",
    "about.s2.desc": "Covering metal, resin and nylon zippers and a full range of hardware, we control every step from material selection and forming to assembly, ensuring each batch is durable and finely finished.",
    "about.s3.title": "Service & Clients",
    "about.s3.desc": "Serving apparel, bag, outdoor and home-textile industries, we support small-batch customization and logo branding. After-sales responds quickly with full follow-through.",
    "about.s4.title": "Our Philosophy",
    "about.s4.desc": "Small but focused, we craft every product with care. Compact yet dedicated, we respond nimbly to every need, earning long-term trust through consistent quality and accountability.",
    "about.text": "BDzipper is a small individual enterprise specializing in the R&D, production and sales of zippers and hardware accessories. With years of industry experience, we serve apparel, bag and outdoor clients with stable quality, flexible customization and accountable after-sales service. Small but focused, we craft every product with care.",
    "about.value1.title": "Small & Focused",
    "about.value1.desc": "Compact and dedicated, responding nimbly to every need.",
    "about.value2.title": "Quality First",
    "about.value2.desc": "Strict control of materials and process for consistent batches.",
    "about.value3.title": "Accountable",
    "about.value3.desc": "Prompt after-sales response, no passing the buck.",
    "contact.title": "Contact",
    "contact.subtitle": "Let's talk about your project",
    "contact.email.label": "Email",
    "contact.email.value": "hello@bdzipper.com",
    "contact.phone.label": "Phone",
    "contact.phone.value": "+86 138-0000-0000",
    "contact.address.label": "Address",
    "contact.address.value": "Shanghai, China (sample address)",
    "contact.form.name": "Your name",
    "contact.form.email": "Your email",
    "contact.form.message": "Message",
    "contact.form.submit": "Send message",
    "contact.form.note": "Submitting opens your mail client",
    "footer.copyright": "© 2026 BDzipper. All rights reserved.",
    "bottomnav.top": "Top",
    "bottomnav.story": "Story",
    "bottomnav.intro": "Profile",
    "bottomnav.gallery": "Highlights",
    "bottomnav.bottom": "Bottom"
  }
};
var DEFAULT_LANG = "zh";

function applyLang(lang) {
  var dict = I18N[lang] || I18N[DEFAULT_LANG];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (dict[key] === undefined) return;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.setAttribute("placeholder", dict[key]);
    } else {
      el.textContent = dict[key];
    }
  });
  // aria-label 翻译（用于无文字的图形按钮，如首屏「开始浏览」下箭头）
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    var key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });
  // 页面标题（data-i18n-title 优先取对应键，否则取 meta.title.*）
  var titleKey = document.body.getAttribute("data-i18n-title") || "meta.title.home";
  if (dict[titleKey]) document.title = dict[titleKey];
  document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
    var active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  try { localStorage.setItem("lang", lang); } catch (e) {}
  // 文本变化，通知 logo 动画重新拆字
  document.dispatchEvent(new Event("langchange"));
}

document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    applyLang(btn.getAttribute("data-lang"));
  });
});

// 初始化：沿用用户选择，否则按浏览器语言
(function initLang() {
  var saved;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (!saved || !I18N[saved]) {
    var list = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase();
      if (code.indexOf("zh") === 0) { saved = "zh"; break; }
      if (code.indexOf("en") === 0) { saved = "en"; break; }
    }
  }
  applyLang(saved || DEFAULT_LANG);
})();
