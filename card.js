// 產生 LINE Flex Message
(function () {
  const TEAL = "#00A9A5", PANEL = "#1F1D1DF0";
  const telUri = p => "tel:" + String(p).replace(/[^\d+]/g, "");
  const uri = (label, u) => ({ type: "uri", label: label.slice(0, 20), uri: u });
  const button = (label, u, color) => ({
    type: "box", layout: "vertical", backgroundColor: color || TEAL, cornerRadius: "8px",
    paddingAll: "11px", margin: "lg", action: uri(label, u),
    contents: [{ type: "text", text: label, color: "#FFFFFF", align: "center", size: "md" }]
  });
  const cover = url => ({ type: "image", url, size: "full", aspectRatio: "15:28", aspectMode: "cover" });
  const bubble = (img, inner, pos) => ({
    type: "bubble", size: "mega",
    body: { type: "box", layout: "vertical", paddingAll: "0px", contents: [cover(img),
      Object.assign({ type: "box", layout: "vertical", position: "absolute", contents: inner }, pos)] }
  });
  const panel = { offsetBottom: "0px", offsetStart: "0px", offsetEnd: "0px", backgroundColor: PANEL, paddingAll: "16px", height: "192px", justifyContent: "space-between" };
  // 每張下方黑色區塊固定同高：文字靠上、按鈕靠下
  const card = (img, title, lines, label, u) => bubble(img, [
    { type: "box", layout: "vertical", contents: [
      { type: "text", text: title, color: "#FFFFFF", size: "xl", weight: "bold", adjustMode: "shrink-to-fit" },
      { type: "box", layout: "vertical", margin: "md", spacing: "xs",
        contents: lines.map(t => ({ type: "text", text: t, color: "#FFFFFF", size: "sm", adjustMode: "shrink-to-fit" })) }] }
  ].concat(u ? [button(label, u)] : []), panel);

  // demo = true：尚無 LIFF ID 時仍顯示分享按鈕，供預覽版面
  window.buildCard = function (c, base, demo) {
    const X = "https://line.me/";
    const v = k => c[k] || "";
    const liff = c.liffId ? "https://liff.line.me/" + c.liffId : (demo ? X : "");
    const book = v("bookingUrl") || v("lineUrl");
    const i = n => base + n;
    const row = (icon, label, u) => u && ({
      type: "box", layout: "horizontal", alignItems: "center", spacing: "md", cornerRadius: "26px",
      borderWidth: "1px", borderColor: "#D9BC7A", paddingAll: "5px", action: uri(label, u),
      contents: [
        { type: "image", url: i("icon-" + icon + ".png"), size: "34px", flex: 0, aspectRatio: "1:1" },
        { type: "text", text: label, color: "#EBD193", size: "md", gravity: "center" }]
    });
    const rows = [
      row("web", "官方網站", v("website")),
      row("talk", "活動與講座", v("seminarUrl")),
      row("video", "公司影音介紹", v("videoUrl")),
      row("book", "官方 LINE 預約諮詢", v("bookingUrl")),
      row("line", "個人 LINE 連結", v("lineUrl")),
      c.phone ? row("phone", "個人聯絡手機", telUri(c.phone)) : c.officePhone && row("phone", "公司電話", telUri(c.officePhone)),
      row("map", "公司 Google 地圖", v("mapUrl"))
    ].filter(Boolean);
    if (liff) rows.push(button("回傳您的名片", liff + "?m=reply", "#A31D31"));
    rows.push({ type: "text", size: "xxs", color: "#BDB4B2", wrap: true, text: "涉及法律、稅務、信託及金融商品之具體建議與執行，由具相應資格的專業人士或機構提供。" });
    return { type: "flex", altText: c.altText, contents: { type: "carousel", contents: [
      card(i("1-company.jpg"), "芯誠智策 Syntrust", ["陪您看見全貌，規劃下一步", "整合稅務、資產、傳承與教育", "讓財富的每一步，都連結更長遠的未來"], "分享名片", liff && liff + "?m=share"),
      card(i("2-scott.jpg"), "鍾亞衛 Scott", ["以客觀中立的角度出發", "從家庭與企業全貌，陪您長期規劃", "把需求說清楚，讓規劃更有方向"], "加入個人 LINE", v("lineUrl")),
      card(i("3-tax.jpg"), "整合個人與企業的需求", ["✓ 台灣公司設立、投資公司設立", "✓ 公司帳務與財稅簽證服務銜接", "✓ 股權結構與個人、公司稅務規劃"], "LINE 預約諮詢", book),
      card(i("4-cross.jpg"), "支持企業與家族海外布局", ["✓ 境外公司開設與架構規劃", "✓ 跨境持有架構與股權安排", "✓ 海外在地專業資源整合"], "LINE 預約諮詢", book),
      card(i("5-legacy.jpg"), "讓家族走向共同長期方向", ["✓ 公司股權傳承與企業接班", "✓ 不動產傳承與預留稅源規劃", "✓ 家族治理與家族辦公室需求整合"], "LINE 預約諮詢", book),
      card(i("6-asset.jpg"), "從全貌安排家庭各階段", ["✓ 資產、負債與現金流盤點", "✓ 資產配置與風險管理需求評估", "✓ 信託與遺囑專業服務銜接"], "LINE 預約諮詢", book),
      card(i("7-edu.jpg"), "連結學習與家庭長期計畫", ["✓ 新加坡遊學與升學諮詢", "✓ 新加坡冬夏令營、親子營隊與海外參訪", "✓ 移民與居留專業資源轉介"], "LINE 預約諮詢", book),
      card(i("8-med.jpg"), "兼顧診所經營與長期規劃", ["✓ 醫師個人稅務與退休規劃", "✓ 診所記帳與執行業務所得申報服務銜接", "✓ 自費診所財稅與會計師簽證需求整合"], "LINE 預約諮詢", book),
      bubble(i("9-contact.jpg"), [{ type: "box", layout: "vertical", spacing: rows.length > 8 ? "sm" : "md", contents: rows }],
        { offsetTop: "118px", offsetStart: "18px", offsetEnd: "18px" })
    ] } };
  };

  // 對方填寫後回傳的簡易名片
  window.buildReply = function (d) {
    const line = (k, t) => t && ({ type: "box", layout: "baseline", spacing: "md", contents: [
      { type: "text", text: k, size: "sm", color: "#8A8080", flex: 2 },
      { type: "text", text: t, size: "sm", color: "#2A2626", flex: 7, wrap: true }] });
    const info = [line("手機", d.phone), line("Email", d.email), line("備註", d.note)].filter(Boolean);
    const b = { type: "bubble", size: "mega",
      header: { type: "box", layout: "vertical", backgroundColor: "#7C1424", paddingAll: "18px", contents: [
        { type: "text", text: d.name, color: "#FFFFFF", size: "xxl", weight: "bold", wrap: true },
        (d.company || d.title) && { type: "text", text: [d.company, d.title].filter(Boolean).join("｜"), color: "#F6DADA", size: "sm", wrap: true, margin: "sm" }].filter(Boolean) } };
    if (info.length) b.body = { type: "box", layout: "vertical", spacing: "md", contents: info };
    if (telUri(d.phone || "").length > 6)
      b.footer = { type: "box", layout: "vertical", contents: [button("撥打電話", telUri(d.phone))] };
    return { type: "flex", altText: d.name + " 的電子名片", contents: b };
  };
})();
