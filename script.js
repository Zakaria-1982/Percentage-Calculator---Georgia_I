// ===== Helpers =====
function parseNum(value) {
  if (value == null) return NaN;
  const v = String(value).trim().replace(/\s+/g, "").replace(",", ".");
  if (v === "") return NaN;
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

function fmtMoneyFixed(n, decimals) {
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function fmtMoney2(n) {
  return fmtMoneyFixed(n, 2);
}

function fmtPercent2(n) {
  if (!Number.isFinite(n)) return "—";
  return `${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

// Balanced rounding so sum(finals) == total exactly (in smallest unit)
function allocateWithRounding(total, raws, decimals) {
  const unit = Math.pow(10, decimals);
  const totalUnits = Math.round(total * unit);
  const rawUnits = raws.map(x => x * unit);

  const floors = rawUnits.map(x => Math.floor(x));
  let used = floors.reduce((a, b) => a + b, 0);
  let remaining = totalUnits - used;

  const fracs = rawUnits
    .map((x, i) => ({ i, frac: x - Math.floor(x) }))
    .sort((a, b) => b.frac - a.frac);

  const add = new Array(raws.length).fill(0);
  for (let k = 0; k < fracs.length && remaining > 0; k++) {
    add[fracs[k].i] += 1;
    remaining -= 1;
    if (k === fracs.length - 1 && remaining > 0) k = -1;
  }

  const finalUnits = floors.map((f, i) => f + add[i]);
  return finalUnits.map(u => u / unit);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// ===== Elements =====
const langSelect = document.getElementById("langSelect");
const pickButtons = Array.from(document.querySelectorAll(".pick-btn"));
const panels = Array.from(document.querySelectorAll(".panel"));
const headerHeading = document.getElementById("blockHeading");
const headerSubtitle = document.getElementById("blockSubtitle");

// ===== Block 1 =====
const b1TitleSmall = document.getElementById("b1TitleSmall");
const b1Question = document.getElementById("b1Question");
const b1CondTitle = document.getElementById("b1CondTitle");
const b1CondText = document.getElementById("b1CondText");
const b1ExTitle = document.getElementById("b1ExTitle");
const b1ExText = document.getElementById("b1ExText");
const b1Ex1 = document.getElementById("b1Ex1");
const b1Ex2 = document.getElementById("b1Ex2");
const b1Ex3 = document.getElementById("b1Ex3");
const b1LabelY = document.getElementById("b1LabelY");
const b1LabelX = document.getElementById("b1LabelX");
const b1ResultTitle = document.getElementById("b1ResultTitle");
const b1AnswerLabel = document.getElementById("b1AnswerLabel");
const b1AmountY = document.getElementById("b1AmountY");
const b1PercentX = document.getElementById("b1PercentX");
const b1Answer = document.getElementById("b1Answer");
const b1Hint = document.getElementById("b1Hint");

// ===== Block 2 =====
const b2TitleSmall = document.getElementById("b2TitleSmall");
const b2Question = document.getElementById("b2Question");
const b2CondTitle = document.getElementById("b2CondTitle");
const b2CondText = document.getElementById("b2CondText");
const b2ExTitle = document.getElementById("b2ExTitle");
const b2ExText = document.getElementById("b2ExText");
const b2Ex1 = document.getElementById("b2Ex1");
const b2Ex2 = document.getElementById("b2Ex2");
const b2Ex3 = document.getElementById("b2Ex3");
const b2LabelY = document.getElementById("b2LabelY");
const b2LabelX = document.getElementById("b2LabelX");
const b2ResultTitle = document.getElementById("b2ResultTitle");
const b2AnswerLabel = document.getElementById("b2AnswerLabel");
const b2PartY = document.getElementById("b2PartY");
const b2PercentX = document.getElementById("b2PercentX");
const b2Answer = document.getElementById("b2Answer");
const b2Hint = document.getElementById("b2Hint");

// ===== Block 3 =====
const b3TitleSmall = document.getElementById("b3TitleSmall");
const b3Question = document.getElementById("b3Question");
const b3CondTitle = document.getElementById("b3CondTitle");
const b3CondText = document.getElementById("b3CondText");
const b3ExTitle = document.getElementById("b3ExTitle");
const b3ExText = document.getElementById("b3ExText");
const b3Ex1 = document.getElementById("b3Ex1");
const b3Ex2 = document.getElementById("b3Ex2");
const b3LabelY = document.getElementById("b3LabelY");
const b3LabelX = document.getElementById("b3LabelX");
const b3ResultTitle = document.getElementById("b3ResultTitle");
const b3AnswerLabel = document.getElementById("b3AnswerLabel");
const b3PartY = document.getElementById("b3PartY");
const b3WholeX = document.getElementById("b3WholeX");
const b3Answer = document.getElementById("b3Answer");
const b3Hint = document.getElementById("b3Hint");

// ===== Block 4 =====
const b4Total = document.getElementById("b4Total");
const b4AddPerson = document.getElementById("b4AddPerson");
const b4PeopleList = document.getElementById("b4PeopleList");

const b4PctSum = document.getElementById("b4PctSum");
const b4OrigSum = document.getElementById("b4OrigSum");
const b4ExtraSum = document.getElementById("b4ExtraSum");
const b4GrandSum = document.getElementById("b4GrandSum");
const b4Hint = document.getElementById("b4Hint");
const b4Results = document.getElementById("b4Results");

const b4CondTitle = document.getElementById("b4CondTitle");
const b4CondText = document.getElementById("b4CondText");
const b4TotalLabel = document.getElementById("b4TotalLabel");
const b4PeopleTitle = document.getElementById("b4PeopleTitle");
const b4PeopleHint = document.getElementById("b4PeopleHint");
const b4PctSumLabel = document.getElementById("b4PctSumLabel");
const b4OrigSumLabel = document.getElementById("b4OrigSumLabel");
const b4ExtraSumLabel = document.getElementById("b4ExtraSumLabel");
const b4GrandSumLabel = document.getElementById("b4GrandSumLabel");
const b4ThName = document.getElementById("b4ThName");
const b4ThOrig = document.getElementById("b4ThOrig");
const b4ThPct = document.getElementById("b4ThPct");
const b4ThAdd = document.getElementById("b4ThAdd");
const b4ThNew = document.getElementById("b4ThNew");
const b4Empty = document.getElementById("b4Empty");

// ===== Block 5 =====
const b5TitleSmall = document.getElementById("b5TitleSmall");
const b5Question = document.getElementById("b5Question");
const b5CondTitle = document.getElementById("b5CondTitle");
const b5CondText = document.getElementById("b5CondText");
const b5ExTitle = document.getElementById("b5ExTitle");
const b5ExText = document.getElementById("b5ExText");
const b5Ex1 = document.getElementById("b5Ex1");
const b5Ex2 = document.getElementById("b5Ex2");
const b5Ex3 = document.getElementById("b5Ex3");
const b5LabelY = document.getElementById("b5LabelY");
const b5LabelX = document.getElementById("b5LabelX");
const b5AmountY = document.getElementById("b5AmountY");
const b5PercentX = document.getElementById("b5PercentX");
const b5ResultTitle = document.getElementById("b5ResultTitle");
const b5DiscountLabel = document.getElementById("b5DiscountLabel");
const b5FinalLabel = document.getElementById("b5FinalLabel");
const b5DiscountAmount = document.getElementById("b5DiscountAmount");
const b5FinalAmount = document.getElementById("b5FinalAmount");
const b5Hint = document.getElementById("b5Hint");

// ===== Block 6 =====
const b6TitleSmall = document.getElementById("b6TitleSmall");
const b6Question = document.getElementById("b6Question");
const b6CondTitle = document.getElementById("b6CondTitle");
const b6CondText = document.getElementById("b6CondText");
const b6ExTitle = document.getElementById("b6ExTitle");
const b6ExText = document.getElementById("b6ExText");
const b6Ex1 = document.getElementById("b6Ex1");
const b6Ex2 = document.getElementById("b6Ex2");
const b6Ex3 = document.getElementById("b6Ex3");
const b6LabelY = document.getElementById("b6LabelY");
const b6LabelX = document.getElementById("b6LabelX");
const b6AmountY = document.getElementById("b6AmountY");
const b6PercentX = document.getElementById("b6PercentX");
const b6ResultTitle = document.getElementById("b6ResultTitle");
const b6MarkupLabel = document.getElementById("b6MarkupLabel");
const b6FinalLabel = document.getElementById("b6FinalLabel");
const b6MarkupAmount = document.getElementById("b6MarkupAmount");
const b6FinalAmount = document.getElementById("b6FinalAmount");
const b6Hint = document.getElementById("b6Hint");

// ===== Block 7 =====
const b7TitleSmall = document.getElementById("b7TitleSmall");
const b7Question = document.getElementById("b7Question");
const b7InfoTitle = document.getElementById("b7InfoTitle");
const b7InfoText = document.getElementById("b7InfoText");
const b7ModeTitle = document.getElementById("b7ModeTitle");
const b7ModeMarkupBtn = document.getElementById("b7ModeMarkup");
const b7ModeMarginBtn = document.getElementById("b7ModeMargin");
const b7ModeHint = document.getElementById("b7ModeHint");
const b7ExTitle = document.getElementById("b7ExTitle");

const b7ExamplesMarkup = document.getElementById("b7ExamplesMarkup");
const b7ExamplesMargin = document.getElementById("b7ExamplesMargin");

const b7LabelCost = document.getElementById("b7LabelCost");
const b7LabelMarkup = document.getElementById("b7LabelMarkup");
const b7LabelMargin = document.getElementById("b7LabelMargin");

const b7Cost = document.getElementById("b7Cost");
const b7Markup = document.getElementById("b7Markup");
const b7Margin = document.getElementById("b7Margin");
const b7MarkupField = document.getElementById("b7MarkupField");
const b7MarginField = document.getElementById("b7MarginField");

const b7ResultTitle = document.getElementById("b7ResultTitle");
const b7PriceLabel = document.getElementById("b7PriceLabel");
const b7ProfitLabel = document.getElementById("b7ProfitLabel");
const b7MarkupOutLabel = document.getElementById("b7MarkupOutLabel");
const b7MarginOutLabel = document.getElementById("b7MarginOutLabel");

const b7Price = document.getElementById("b7Price");
const b7Profit = document.getElementById("b7Profit");
const b7MarkupOut = document.getElementById("b7MarkupOut");
const b7MarginOut = document.getElementById("b7MarginOut");
const b7Hint = document.getElementById("b7Hint");

// ===== i18n =====
const t = {
  ka: {
    langLabel: "ენა / Language",
    appTitle: "პროცენტის კალკულატორი",
    appSubtitle: "სწრაფი გამოთვლები — ლარებში და პროცენტებში",
    chipMoney: "ლარი",
    chipDecimals: "2 ათწილადი",
    chipFast: "სწრაფი გამოთვლა",
    footerTip: "Tip: შეგიძლია ჩაწერო 12,5 ან 12.5 — ორივე იმუშავებს.",

    selectorTitle: "ბლოკის არჩევა",
    selectorHint: "შენიშვნა: ეკრანზე გამოჩნდება მხოლოდ მონიშნული ბლოკი.",

    picks: {
      b1: "1) რამდენია Y ლარის X%-ი?",
      b2: "2) რისი X%-ია Y ლარი?",
      b3: "3) Y ლარი X ლარის რამდენი %-ია?",
      b4: "4) პროცენტის განაწილება პროპორციულად",
      b5: "5) ფასდაკლების პროცენტის გამოთვლა",
      b6: "6) ფასზე პროცენტის დამატება",
      b7: "7) ფასნამატი და მარჟა — განსხვავება",
    },

    header: {
      b1: { heading: "რამდენია Y ლარის X%-ი?", subtitle: "შეიყვანე თანხა (Y) და პროცენტი (X) — პასუხი გამოვა 2 ათწილადად." },
      b2: { heading: "რისი X%-ია Y ლარი?", subtitle: "შეიყვანე Y (ნაწილი) და X% — მიიღებ მთლიან თანხას (Base)." },
      b3: { heading: "Y ლარი X ლარის რამდენი %-ია?", subtitle: "შეიყვანე Y (ნაწილი) და X (მთლიანი) — მიიღებ პროცენტს 2 ათწილადად." },
      b4: { heading: "პროცენტის განაწილება პროპორციულად", subtitle: "დამატებითი ხარჯი ნაწილდება პროპორციულად და ემატება თავდაპირველ თანხებს." },
      b5: { heading: "ფასდაკლების პროცენტის გამოთვლა", subtitle: "შეიყვანე Y და X% (0–100) — ნახავ ფასდაკლებას ლარში და საბოლოო თანხას." },
      b6: { heading: "ფასზე პროცენტის დამატება", subtitle: "შეიყვანე Y და X% (0–100) — ნახავ ფასნამატს ლარში და საბოლოო თანხას (მწვანედ)." },
      b7: { heading: "ფასნამატი და მარჟა — განსხვავება", subtitle: "აირჩიე რეჟიმი: Markup → Margin ან Margin → Markup. ორივე პროცენტი და ფასი ავტომატურად დაითვლება." },
    },

    b1: {
      titleSmall: "ბლოკი 1",
      question: "რამდენია Y ლარის X%-ი?",
      condTitle: "პირობა",
      condHtml: `შეიყვანე თანხა <strong>Y ლარი</strong> და პროცენტი <strong>X%</strong>. შედეგი ითვლება ფორმულით: <strong>Y × X / 100</strong>.`,
      exTitle: "მაგალითი",
      exText: "დააჭირე მაგალითს, რომ ავტომატურად ჩაისვას ველებში:",
      ex1: "150 ლარის 25%",
      ex2: "500 ლარის 30%",
      ex3: "1250 ლარის 17%",
      labelY: "თანხა (Y) — ლარი",
      labelX: "პროცენტი (X%)",
      resultTitle: "შედეგი",
      answerLabel: "პასუხი",
      hint: "შეიყვანე თანხა (Y) და პროცენტი (X).",
      phY: "მაგ: 150",
      phX: "მაგ: 25",
    },

    b2: {
      titleSmall: "ბლოკი 2",
      question: "რისი X%-ია Y ლარი?",
      condTitle: "პირობა",
      condHtml: `თუ <strong>Y ლარი</strong> არის რომელიმე თანხის <strong>X%</strong>, მაშინ მთლიანი თანხა ითვლება ასე: <strong>Base = Y / (X/100)</strong>.`,
      exTitle: "მაგალითი",
      exText: "დააჭირე მაგალითს, რომ ავტომატურად ჩაისვას ველებში:",
      ex1: "რისი 20%-ია 150 ლარი?",
      ex2: "რისი 18%-ია 200 ლარი?",
      ex3: "რისი 38%-ია 4000 ლარი?",
      labelY: "თანხა (Y) — ლარი",
      labelX: "პროცენტი (X%)",
      resultTitle: "შედეგი",
      answerLabel: "პასუხი",
      hint: "შეიყვანე Y და X% (0% არ შეიძლება).",
      phY: "მაგ: 150",
      phX: "მაგ: 20",
    },

    b3: {
      titleSmall: "ბლოკი 3",
      question: "Y ლარი X ლარის რამდენი %-ია?",
      condTitle: "პირობა",
      condHtml: `თუ გინდა გაიგო <strong>Y ლარი</strong> არის <strong>X ლარის</strong> რამდენი პროცენტი, ფორმულაა: <strong>% = (Y / X) × 100</strong>.`,
      exTitle: "მაგალითი",
      exText: "დააჭირე მაგალითს, რომ ავტომატურად ჩაისვას ველებში:",
      ex1: "20 ლარი 1350 ლარის რამდენი %-ია?",
      ex2: "36 ლარი 137 ლარის რამდენი %-ია?",
      labelY: "Y — ლარი",
      labelX: "X — ლარი",
      resultTitle: "შედეგი",
      answerLabel: "პასუხი",
      hint: "შეიყვანე Y და X (X არ უნდა იყოს 0).",
      phY: "მაგ: 20",
      phX: "მაგ: 1350",
    },

    b4: {
      condTitle: "პირობა",
      condHtml:
        `შეიყვანე დამატებითი ხარჯი და მონაწილეები მათი „წონით“ (მაგ: შეძენილი თანხა).
         თითოეულის წილი დაითვლება პროპორციულად და დაემატება თავდაპირველ თანხას.`,
      totalLabel: "დამატებითი ხარჯი — ლარი",
      peopleTitle: "მონაწილეები",
      peopleHint: "შეიყვანე სახელი და წონა (მაგ: თანხა)",
      addBtn: "+ დამატება",

      pctSumLabel: "პროცენტების ჯამი",
      origSumLabel: "თავდაპირველი ჯამი",
      extraSumLabel: "დამატებითი ხარჯი",
      grandSumLabel: "საბოლოო ჯამი",

      thName: "სახელი",
      thOrig: "თავდაპირველი",
      thPct: "% წილი",
      thAdd: "დამატებული",
      thNew: "ახალი ჯამი",
      emptyRow: "შეიყვანე მონაცემები...",

      namePlaceholder: "სახელი",
      weightPlaceholder: "თავდაპირველი თანხა (ლარი)",
      removeTitle: "წაშლა",
      participant: (i) => `მონაწილე ${i + 1}`,

      moneySuffix: " ლარი",
      hintEmpty: "მინიმუმ ერთი მონაწილე და წონების ჯამი > 0.",
      hintOk: "მზადაა — პროცენტების ჯამი 100%-ია და ჯამებიც სწორად ემთხვევა.",
      totalsName: "სულ",
    },

    b5: {
      titleSmall: "ბლოკი 5",
      question: "ფასდაკლების პროცენტის გამოთვლა",
      condTitle: "პირობა",
      condHtml: `შეიყვანე თავდაპირველი თანხა <strong>Y ლარი</strong> და ფასდაკლება <strong>X%</strong> (0–100). შედეგში ნახავ ფასდაკლებას ლარში და თანხას ფასდაკლების შემდეგ.`,
      exTitle: "მაგალითი",
      exText: "დააჭირე მაგალითს, რომ ავტომატურად ჩაისვას ველებში:",
      ex1: "1000 ლარი და 15%",
      ex2: "250 ლარი და 10%",
      ex3: "799.99 ლარი და 20%",
      labelY: "თავდაპირველი თანხა (Y) — ლარი",
      labelX: "ფასდაკლება (X%) — 0–100",
      resultTitle: "შედეგი",
      discountLabel: "ფასდაკლება",
      finalLabel: "ფასდაკლების შემდეგ",
      hint: "შეიყვანე Y და X% (0–100).",
      hintRange: "ფასდაკლების პროცენტი უნდა იყოს 0-დან 100-მდე.",
      phY: "მაგ: 1000",
      phX: "მაგ: 15",
    },

    b6: {
      titleSmall: "ბლოკი 6",
      question: "ფასზე პროცენტის დამატება",
      condTitle: "პირობა",
      condHtml: `შეიყვანე თავდაპირველი თანხა <strong>Y ლარი</strong> და ფასნამატი <strong>X%</strong> (0–100). შედეგში ნახავ ფასნამატს ლარში და საბოლოო თანხას დამატების შემდეგ.`,
      exTitle: "მაგალითი",
      exText: "დააჭირე მაგალითს, რომ ავტომატურად ჩაისვას ველებში:",
      ex1: "1000 ლარი და 15%",
      ex2: "250 ლარი და 10%",
      ex3: "799.99 ლარი და 20%",
      labelY: "თავდაპირველი თანხა (Y) — ლარი",
      labelX: "ფასნამატი (X%) — 0–100",
      resultTitle: "შედეგი",
      markupLabel: "ფასნამატი თანხაში",
      finalLabel: "საბოლოო თანხა",
      hint: "შეიყვანე Y და X% (0–100).",
      hintRange: "ფასნამატის პროცენტი უნდა იყოს 0-დან 100-მდე.",
      phY: "მაგ: 1000",
      phX: "მაგ: 15",
    },

    b7: {
      titleSmall: "ბლოკი 7",
      question: "ფასნამატი და მარჟა — განსხვავება",
      infoTitle: "განმარტება",
      infoHtml: `
        <div>
          <strong>ფასნამატი (Markup)</strong> არის ის პროცენტული ოდენობა, რომელიც ემატება პროდუქტის <strong>თვითღირებულებას</strong>, რათა მივიღოთ საბოლოო გასაყიდი ფასი.<br/>
          <strong>მარჟა (Margin)</strong> გვიჩვენებს, თუ გასაყიდი ფასის რა ნაწილს შეადგენს <strong>მოგება</strong>.
        </div>
        <div class="b7-key">
          <strong>მთავარი განსხვავება ამ ორ ცნებას შორის არის ის, რომ ფასნამატი გამოითვლება თვითღირებულებიდან, ხოლო მარჟა — გასაყიდი ფასიდან.</strong>
        </div>
      `,
      modeTitle: "რეჟიმის არჩევა",
      modeMarkup: "ვიცი ფასნამატი (Markup%) → ვიპოვო მარჟა",
      modeMargin: "ვიცი მარჟა (Margin%) → ვიპოვო ფასნამატი",
      modeHint: "აირჩიე ერთი რეჟიმი — მეორე პროცენტი ავტომატურად დაითვლება.",
      exTitle: "მაგალითი",

      exMarkup1: "თვითღირებულება 100, ფასნამატი 25%",
      exMarkup2: "თვითღირებულება 250, ფასნამატი 10%",
      exMarkup3: "თვითღირებულება 799.99, ფასნამატი 20%",
      exMarkup4: "მაღაზია: თვითღირებულება 60, ფასნამატი 40%",

      exMargin1: "თვითღირებულება 100, მარჟა 20%",
      exMargin2: "თვითღირებულება 250, მარჟა 15%",
      exMargin3: "თვითღირებულება 799.99, მარჟა 25%",
      exMargin4: "კაფე: თვითღირებულება 12, მარჟა 30%",
      exMargin5: "გროსისტი: თვითღირებულება 250, მარჟა 15%",

      labelCost: "თვითღირებულება (Cost) — ლარი",
      labelMarkup: "ფასნამატი (Markup%) — 0–100",
      labelMargin: "მარჟა (Margin%) — 0–99.99",

      resultTitle: "შედეგი",
      priceLabel: "გასაყიდი ფასი",
      profitLabel: "მოგება (თანხაში)",
      markupOutLabel: "ფასნამატი",
      marginOutLabel: "მარჟა",

      hintBase: "შეიყვანე თვითღირებულება და ერთ-ერთი პროცენტი.",
      hintBadCost: "თვითღირებულება უნდა იყოს 0 ან მეტი.",
      hintBadMarkup: "ფასნამატი უნდა იყოს 0-დან 100-მდე.",
      hintBadMargin: "მარჟა უნდა იყოს 0-დან 99.99-მდე.",
      phCost: "მაგ: 100",
      phMarkup: "მაგ: 25",
      phMargin: "მაგ: 20",
    }
  },

  en: {
    langLabel: "Language",
    appTitle: "Percentage Calculator",
    appSubtitle: "Fast calculations — money and percentages",
    chipMoney: "GEL",
    chipDecimals: "2 decimals",
    chipFast: "Fast",
    footerTip: "Tip: You can type 12,5 or 12.5 — both work.",

    selectorTitle: "Choose a block",
    selectorHint: "Note: only the selected block will be shown.",

    picks: {
      b1: "1) How much is X% of Y GEL?",
      b2: "2) Y GEL is X% of what?",
      b3: "3) Y GEL is what % of X GEL?",
      b4: "4) Proportional split",
      b5: "5) Discount percentage calculator",
      b6: "6) Add percentage to a price",
      b7: "7) Markup vs Margin — difference",
    },

    header: {
      b1: { heading: "How much is X% of Y GEL?", subtitle: "Enter Y (amount) and X (percent) — result shows with 2 decimals." },
      b2: { heading: "Y GEL is X% of what?", subtitle: "Enter Y (part) and X% — get the Base amount." },
      b3: { heading: "Y GEL is what % of X GEL?", subtitle: "Enter Y (part) and X (whole) — get the percent with 2 decimals." },
      b4: { heading: "Proportional split", subtitle: "Extra cost is split proportionally and added to the original amounts." },
      b5: { heading: "Discount percentage calculator", subtitle: "Enter Y and X% (0–100) — see discount amount and final price." },
      b6: { heading: "Add percentage to a price", subtitle: "Enter Y and X% (0–100) — see markup amount and the final total (green)." },
      b7: { heading: "Markup vs Margin — difference", subtitle: "Choose a mode: Markup → Margin or Margin → Markup. The other percent and selling price are calculated automatically." },
    },

    b1: {
      titleSmall: "Block 1",
      question: "How much is X% of Y GEL?",
      condTitle: "Condition",
      condHtml: `Enter amount <strong>Y (GEL)</strong> and percent <strong>X%</strong>. Result: <strong>Y × X / 100</strong>.`,
      exTitle: "Examples",
      exText: "Click an example to auto-fill:",
      ex1: "25% of 150 GEL",
      ex2: "30% of 500 GEL",
      ex3: "17% of 1250 GEL",
      labelY: "Amount (Y) — GEL",
      labelX: "Percent (X%)",
      resultTitle: "Result",
      answerLabel: "Answer",
      hint: "Enter amount (Y) and percent (X).",
      phY: "e.g., 150",
      phX: "e.g., 25",
    },

    b2: {
      titleSmall: "Block 2",
      question: "Y GEL is X% of what?",
      condTitle: "Condition",
      condHtml: `If <strong>Y</strong> is <strong>X%</strong> of a total, then <strong>Base = Y / (X/100)</strong>.`,
      exTitle: "Examples",
      exText: "Click an example to auto-fill:",
      ex1: "150 GEL is 20% of what?",
      ex2: "200 GEL is 18% of what?",
      ex3: "4000 GEL is 38% of what?",
      labelY: "Amount (Y) — GEL",
      labelX: "Percent (X%)",
      resultTitle: "Result",
      answerLabel: "Answer",
      hint: "Enter Y and X% (X% cannot be 0).",
      phY: "e.g., 150",
      phX: "e.g., 20",
    },

    b3: {
      titleSmall: "Block 3",
      question: "Y GEL is what % of X GEL?",
      condTitle: "Condition",
      condHtml: `To find what percent <strong>Y</strong> is of <strong>X</strong>, use: <strong>% = (Y / X) × 100</strong>.`,
      exTitle: "Examples",
      exText: "Click an example to auto-fill:",
      ex1: "20 GEL is what % of 1350 GEL?",
      ex2: "36 GEL is what % of 137 GEL?",
      labelY: "Y — GEL",
      labelX: "X — GEL",
      resultTitle: "Result",
      answerLabel: "Answer",
      hint: "Enter Y and X (X must not be 0).",
      phY: "e.g., 20",
      phX: "e.g., 1350",
    },

    b4: {
      condTitle: "Condition",
      condHtml:
        `Enter the extra cost and participants with their “weights” (e.g., original amounts).
         Each share is calculated proportionally and added to the original amount.`,
      totalLabel: "Extra cost — GEL",
      peopleTitle: "Participants",
      peopleHint: "Enter name and weight (e.g., amount)",
      addBtn: "+ Add",

      pctSumLabel: "Percent sum",
      origSumLabel: "Original total",
      extraSumLabel: "Extra cost",
      grandSumLabel: "Grand total",

      thName: "Name",
      thOrig: "Original",
      thPct: "% Share",
      thAdd: "Added",
      thNew: "New total",
      emptyRow: "Enter data...",

      namePlaceholder: "Name",
      weightPlaceholder: "Original amount (GEL)",
      removeTitle: "Remove",
      participant: (i) => `Participant ${i + 1}`,

      moneySuffix: " GEL",
      hintEmpty: "At least one participant and weights sum > 0.",
      hintOk: "Done — percent sum is 100% and totals match correctly.",
      totalsName: "Total",
    },

    b5: {
      titleSmall: "Block 5",
      question: "Discount percentage calculator",
      condTitle: "Condition",
      condHtml: `Enter the <strong>original amount (Y)</strong> and <strong>discount (X%)</strong> (0–100). You will see the discount value and the final amount after discount.`,
      exTitle: "Examples",
      exText: "Click an example to auto-fill:",
      ex1: "1000 GEL and 15%",
      ex2: "250 GEL and 10%",
      ex3: "799.99 GEL and 20%",
      labelY: "Original amount (Y) — GEL",
      labelX: "Discount (X%) — 0–100",
      resultTitle: "Result",
      discountLabel: "Discount amount",
      finalLabel: "After discount",
      hint: "Enter Y and X% (0–100).",
      hintRange: "Discount percent must be between 0 and 100.",
      phY: "e.g., 1000",
      phX: "e.g., 15",
    },

    b6: {
      titleSmall: "Block 6",
      question: "Add percentage to a price",
      condTitle: "Condition",
      condHtml: `Enter the <strong>original amount (Y)</strong> and <strong>markup (X%)</strong> (0–100). You will see the markup value and the final amount after adding it.`,
      exTitle: "Examples",
      exText: "Click an example to auto-fill:",
      ex1: "1000 GEL and 15%",
      ex2: "250 GEL and 10%",
      ex3: "799.99 GEL and 20%",
      labelY: "Original amount (Y) — GEL",
      labelX: "Markup (X%) — 0–100",
      resultTitle: "Result",
      markupLabel: "Markup amount",
      finalLabel: "Final amount",
      hint: "Enter Y and X% (0–100).",
      hintRange: "Markup percent must be between 0 and 100.",
      phY: "e.g., 1000",
      phX: "e.g., 15",
    },

    b7: {
      titleSmall: "Block 7",
      question: "Markup vs Margin — difference",
      infoTitle: "Explanation",
      infoHtml: `
        <div>
          <strong>Markup</strong> is the percentage added to the <strong>cost</strong> to get the selling price.<br/>
          <strong>Margin</strong> shows what percentage of the <strong>selling price</strong> is profit.
        </div>
        <div class="b7-key">
          <strong>The key difference is that markup is calculated from cost, while margin is calculated from selling price.</strong>
        </div>
      `,
      modeTitle: "Choose a mode",
      modeMarkup: "I know Markup% → find Margin",
      modeMargin: "I know Margin% → find Markup",
      modeHint: "Pick one mode — the other percent will be calculated automatically.",
      exTitle: "Examples",

      exMarkup1: "Cost 100, Markup 25%",
      exMarkup2: "Cost 250, Markup 10%",
      exMarkup3: "Cost 799.99, Markup 20%",
      exMarkup4: "Retail: cost 60, markup 40%",

      exMargin1: "Cost 100, Margin 20%",
      exMargin2: "Cost 250, Margin 15%",
      exMargin3: "Cost 799.99, Margin 25%",
      exMargin4: "Café: cost 12, margin 30%",
      exMargin5: "Wholesale: cost 250, margin 15%",

      labelCost: "Cost — GEL",
      labelMarkup: "Markup (X%) — 0–100",
      labelMargin: "Margin (M%) — 0–99.99",

      resultTitle: "Result",
      priceLabel: "Selling price",
      profitLabel: "Profit (amount)",
      markupOutLabel: "Markup",
      marginOutLabel: "Margin",

      hintBase: "Enter cost and one of the percentages.",
      hintBadCost: "Cost must be 0 or higher.",
      hintBadMarkup: "Markup must be between 0 and 100.",
      hintBadMargin: "Margin must be between 0 and 99.99.",
      phCost: "e.g., 100",
      phMarkup: "e.g., 25",
      phMargin: "e.g., 20",
    }
  }
};

// ===== Active block handling =====
let activeBlock = "b1";

function setActiveBlock(blockId) {
  activeBlock = blockId;

  pickButtons.forEach(btn => {
    const isActive = btn.dataset.block === blockId;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive ? "true" : "false");
  });

  panels.forEach(p => p.classList.toggle("active", p.dataset.panel === blockId));

  try { localStorage.setItem("pc_block", blockId); } catch {}

  applyHeaderForBlock();
  recalcActive();
}

function applyHeaderForBlock() {
  const lang = langSelect.value || "ka";
  const L = t[lang] || t.ka;
  const H = L.header[activeBlock];
  headerHeading.textContent = H ? H.heading : "";
  headerSubtitle.textContent = H ? H.subtitle : "";
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

// ===== Block 4 people =====
let people = [
  { name: "ხათო", weight: "100" },
  { name: "ზურა", weight: "120" },
  { name: "გუგა", weight: "130" },
  { name: "დემეტრე", weight: "150" },
];

// ===== Block 7 state =====
let b7Mode = "markup"; // "markup" | "margin"

function setB7Mode(mode) {
  b7Mode = mode === "margin" ? "margin" : "markup";
  try { localStorage.setItem("pc_b7_mode", b7Mode); } catch {}

  const isMarkup = b7Mode === "markup";
  b7ModeMarkupBtn.classList.toggle("active", isMarkup);
  b7ModeMarginBtn.classList.toggle("active", !isMarkup);
  b7ModeMarkupBtn.setAttribute("aria-selected", isMarkup ? "true" : "false");
  b7ModeMarginBtn.setAttribute("aria-selected", !isMarkup ? "true" : "false");

  b7MarkupField.classList.toggle("hidden", !isMarkup);
  b7MarginField.classList.toggle("hidden", isMarkup);

  b7ExamplesMarkup.classList.toggle("hidden", !isMarkup);
  b7ExamplesMargin.classList.toggle("hidden", isMarkup);

  recalcB7();
}

function applyLang(lang) {
  const L = t[lang] || t.ka;
  document.documentElement.lang = lang;

  setText("langLabel", L.langLabel);
  setText("appTitle", L.appTitle);
  setText("appSubtitle", L.appSubtitle);
  setText("chipMoney", L.chipMoney);
  setText("chipDecimals", L.chipDecimals);
  setText("chipFast", L.chipFast);
  setText("footerTip", L.footerTip);

  setText("selectorTitle", L.selectorTitle);
  setText("selectorHint", L.selectorHint);

  setText("pickB1", L.picks.b1);
  setText("pickB2", L.picks.b2);
  setText("pickB3", L.picks.b3);
  setText("pickB4", L.picks.b4);
  setText("pickB5", L.picks.b5);
  setText("pickB6", L.picks.b6);
  setText("pickB7", L.picks.b7);

  // Block 1
  const B1 = L.b1;
  b1TitleSmall.textContent = B1.titleSmall;
  b1Question.textContent = B1.question;
  b1CondTitle.textContent = B1.condTitle;
  b1CondText.innerHTML = B1.condHtml;
  b1ExTitle.textContent = B1.exTitle;
  b1ExText.textContent = B1.exText;
  b1Ex1.textContent = B1.ex1;
  b1Ex2.textContent = B1.ex2;
  b1Ex3.textContent = B1.ex3;
  b1LabelY.textContent = B1.labelY;
  b1LabelX.textContent = B1.labelX;
  b1ResultTitle.textContent = B1.resultTitle;
  b1AnswerLabel.textContent = B1.answerLabel;
  b1Hint.textContent = B1.hint;
  b1AmountY.placeholder = B1.phY;
  b1PercentX.placeholder = B1.phX;

  // Block 2
  const B2 = L.b2;
  b2TitleSmall.textContent = B2.titleSmall;
  b2Question.textContent = B2.question;
  b2CondTitle.textContent = B2.condTitle;
  b2CondText.innerHTML = B2.condHtml;
  b2ExTitle.textContent = B2.exTitle;
  b2ExText.textContent = B2.exText;
  b2Ex1.textContent = B2.ex1;
  b2Ex2.textContent = B2.ex2;
  b2Ex3.textContent = B2.ex3;
  b2LabelY.textContent = B2.labelY;
  b2LabelX.textContent = B2.labelX;
  b2ResultTitle.textContent = B2.resultTitle;
  b2AnswerLabel.textContent = B2.answerLabel;
  b2Hint.textContent = B2.hint;
  b2PartY.placeholder = B2.phY;
  b2PercentX.placeholder = B2.phX;

  // Block 3
  const B3 = L.b3;
  b3TitleSmall.textContent = B3.titleSmall;
  b3Question.textContent = B3.question;
  b3CondTitle.textContent = B3.condTitle;
  b3CondText.innerHTML = B3.condHtml;
  b3ExTitle.textContent = B3.exTitle;
  b3ExText.textContent = B3.exText;
  b3Ex1.textContent = B3.ex1;
  b3Ex2.textContent = B3.ex2;
  b3LabelY.textContent = B3.labelY;
  b3LabelX.textContent = B3.labelX;
  b3ResultTitle.textContent = B3.resultTitle;
  b3AnswerLabel.textContent = B3.answerLabel;
  b3Hint.textContent = B3.hint;
  b3PartY.placeholder = B3.phY;
  b3WholeX.placeholder = B3.phX;

  // Block 4
  const B4 = L.b4;
  b4CondTitle.textContent = B4.condTitle;
  b4CondText.innerHTML = B4.condHtml;
  b4TotalLabel.textContent = B4.totalLabel;
  b4PeopleTitle.textContent = B4.peopleTitle;
  b4PeopleHint.textContent = B4.peopleHint;
  b4AddPerson.textContent = B4.addBtn;

  b4PctSumLabel.textContent = B4.pctSumLabel;
  b4OrigSumLabel.textContent = B4.origSumLabel;
  b4ExtraSumLabel.textContent = B4.extraSumLabel;
  b4GrandSumLabel.textContent = B4.grandSumLabel;

  b4ThName.textContent = B4.thName;
  b4ThOrig.textContent = B4.thOrig;
  b4ThPct.textContent = B4.thPct;
  b4ThAdd.textContent = B4.thAdd;
  b4ThNew.textContent = B4.thNew;

  if (b4Empty) b4Empty.textContent = B4.emptyRow;

  // Block 5
  const B5 = L.b5;
  b5TitleSmall.textContent = B5.titleSmall;
  b5Question.textContent = B5.question;
  b5CondTitle.textContent = B5.condTitle;
  b5CondText.innerHTML = B5.condHtml;
  b5ExTitle.textContent = B5.exTitle;
  b5ExText.textContent = B5.exText;
  b5Ex1.textContent = B5.ex1;
  b5Ex2.textContent = B5.ex2;
  b5Ex3.textContent = B5.ex3;
  b5LabelY.textContent = B5.labelY;
  b5LabelX.textContent = B5.labelX;
  b5ResultTitle.textContent = B5.resultTitle;
  b5DiscountLabel.textContent = B5.discountLabel;
  b5FinalLabel.textContent = B5.finalLabel;
  b5Hint.textContent = B5.hint;
  b5AmountY.placeholder = B5.phY;
  b5PercentX.placeholder = B5.phX;

  // Block 6
  const B6 = L.b6;
  b6TitleSmall.textContent = B6.titleSmall;
  b6Question.textContent = B6.question;
  b6CondTitle.textContent = B6.condTitle;
  b6CondText.innerHTML = B6.condHtml;
  b6ExTitle.textContent = B6.exTitle;
  b6ExText.textContent = B6.exText;
  b6Ex1.textContent = B6.ex1;
  b6Ex2.textContent = B6.ex2;
  b6Ex3.textContent = B6.ex3;
  b6LabelY.textContent = B6.labelY;
  b6LabelX.textContent = B6.labelX;
  b6ResultTitle.textContent = B6.resultTitle;
  b6MarkupLabel.textContent = B6.markupLabel;
  b6FinalLabel.textContent = B6.finalLabel;
  b6Hint.textContent = B6.hint;
  b6AmountY.placeholder = B6.phY;
  b6PercentX.placeholder = B6.phX;

  // Block 7
  const B7 = L.b7;
  b7TitleSmall.textContent = B7.titleSmall;
  b7Question.textContent = B7.question;
  b7InfoTitle.textContent = B7.infoTitle;
  b7InfoText.innerHTML = B7.infoHtml;
  b7ModeTitle.textContent = B7.modeTitle;
  b7ModeMarkupBtn.textContent = B7.modeMarkup;
  b7ModeMarginBtn.textContent = B7.modeMargin;
  b7ModeHint.textContent = B7.modeHint;
  b7ExTitle.textContent = B7.exTitle;

  // examples text (guarded)
  const mapTexts = [
    ["b7ExM1", B7.exMarkup1],
    ["b7ExM2", B7.exMarkup2],
    ["b7ExM3", B7.exMarkup3],
    ["b7ExM4", B7.exMarkup4],
    ["b7ExG1", B7.exMargin1],
    ["b7ExG2", B7.exMargin2],
    ["b7ExG3", B7.exMargin3],
    ["b7ExG4", B7.exMargin4],
    ["b7ExG5", B7.exMargin5],
  ];
  mapTexts.forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });

  b7LabelCost.textContent = B7.labelCost;
  b7LabelMarkup.textContent = B7.labelMarkup;
  b7LabelMargin.textContent = B7.labelMargin;

  b7ResultTitle.textContent = B7.resultTitle;
  b7PriceLabel.textContent = B7.priceLabel;
  b7ProfitLabel.textContent = B7.profitLabel;
  b7MarkupOutLabel.textContent = B7.markupOutLabel;
  b7MarginOutLabel.textContent = B7.marginOutLabel;

  b7Hint.textContent = B7.hintBase;
  b7Cost.placeholder = B7.phCost;
  b7Markup.placeholder = B7.phMarkup;
  b7Margin.placeholder = B7.phMargin;

  applyHeaderForBlock();
  renderPeople();
  recalcActive();
}

// ===== Calculations (1-3) =====
function recalcB1() {
  const lang = langSelect.value || "ka";
  const suffix = (t[lang] || t.ka).b4.moneySuffix;
  const y = parseNum(b1AmountY.value);
  const x = parseNum(b1PercentX.value);

  if (!Number.isFinite(y) || !Number.isFinite(x)) {
    b1Answer.textContent = "—";
    b1Hint.textContent = (t[lang] || t.ka).b1.hint;
    return;
  }

  const result = (y * x) / 100;
  b1Answer.textContent = `${fmtMoney2(result)}${suffix}`;
  b1Hint.textContent = (lang === "en")
    ? `${fmtPercent2(x)} of ${fmtMoney2(y)} = ${fmtMoney2(result)}${suffix}`
    : `${fmtMoney2(y)} ლარის ${fmtPercent2(x)} = ${fmtMoney2(result)} ლარი`;
}

function recalcB2() {
  const lang = langSelect.value || "ka";
  const suffix = (t[lang] || t.ka).b4.moneySuffix;
  const y = parseNum(b2PartY.value);
  const x = parseNum(b2PercentX.value);

  if (!Number.isFinite(y) || !Number.isFinite(x) || x === 0) {
    b2Answer.textContent = "—";
    b2Hint.textContent = (t[lang] || t.ka).b2.hint;
    return;
  }

  const base = y / (x / 100);
  b2Answer.textContent = `${fmtMoney2(base)}${suffix}`;
  b2Hint.textContent = (lang === "en")
    ? `${fmtMoney2(y)} is ${fmtPercent2(x)} → Base = ${fmtMoney2(base)}${suffix}`
    : `${fmtMoney2(y)} არის ${fmtPercent2(x)} → მთლიანი = ${fmtMoney2(base)} ლარი`;
}

function recalcB3() {
  const lang = langSelect.value || "ka";
  const y = parseNum(b3PartY.value);
  const x = parseNum(b3WholeX.value);

  if (!Number.isFinite(y) || !Number.isFinite(x) || x === 0) {
    b3Answer.textContent = "—";
    b3Hint.textContent = (t[lang] || t.ka).b3.hint;
    return;
  }

  const pct = (y / x) * 100;
  b3Answer.textContent = fmtPercent2(pct);
  b3Hint.textContent = `${fmtMoney2(y)} / ${fmtMoney2(x)} = ${fmtPercent2(pct)}`;
}

// ===== Block 4 =====
function renderPeople() {
  const lang = langSelect.value || "ka";
  const B4 = (t[lang] || t.ka).b4;

  b4PeopleList.innerHTML = people.map((p, idx) => `
    <div class="person-row" data-idx="${idx}">
      <input class="p-name" placeholder="${escapeHtml(B4.namePlaceholder)}" value="${escapeHtml(p.name ?? "")}" />
      <input class="p-weight" inputmode="decimal" placeholder="${escapeHtml(B4.weightPlaceholder)}" value="${escapeHtml(p.weight ?? "")}" />
      <button class="icon-btn p-remove" type="button" title="${escapeHtml(B4.removeTitle)}">✕</button>
    </div>
  `).join("");
}

function recalcB4() {
  const lang = langSelect.value || "ka";
  const B4 = (t[lang] || t.ka).b4;

  const decimals = 2; // fixed
  const extra = parseNum(b4Total.value);
  const weights = people.map(p => parseNum(p.weight));
  const names = people.map((p, i) => (p.name && p.name.trim() !== "" ? p.name.trim() : B4.participant(i)));

  const validExtra = Number.isFinite(extra) && extra >= 0;
  const weightsSum = weights.reduce((a, w) => a + (Number.isFinite(w) ? w : 0), 0);

  b4PctSum.textContent = "—";
  b4OrigSum.textContent = "—";
  b4ExtraSum.textContent = "—";
  b4GrandSum.textContent = "—";

  if (!validExtra || !(weightsSum > 0)) {
    b4Hint.textContent = B4.hintEmpty;
    b4Results.innerHTML = `<tr><td colspan="5" class="muted">${escapeHtml(B4.emptyRow)}</td></tr>`;
    return;
  }

  const pctList = weights.map(w => (Number.isFinite(w) ? (w / weightsSum) * 100 : 0));
  const pctSum = pctList.reduce((a, b) => a + b, 0);

  const raws = weights.map(w => (Number.isFinite(w) ? extra * (w / weightsSum) : 0));
  const added = allocateWithRounding(extra, raws, decimals);

  const orig = weights.map(w => (Number.isFinite(w) ? w : 0));
  const newTotals = added.map((a, i) => orig[i] + a);

  const sumOrig = orig.reduce((a, v) => a + v, 0);
  const sumAdded = added.reduce((a, v) => a + v, 0);
  const sumNew = newTotals.reduce((a, v) => a + v, 0);

  const suffix = B4.moneySuffix;

  const pctShown = Math.abs(pctSum - 100) < 1e-9 ? 100 : pctSum;
  b4PctSum.textContent = fmtPercent2(pctShown);
  b4OrigSum.textContent = `${fmtMoneyFixed(sumOrig, decimals)}${suffix}`;
  b4ExtraSum.textContent = `${fmtMoneyFixed(extra, decimals)}${suffix}`;
  b4GrandSum.textContent = `${fmtMoneyFixed(sumOrig + extra, decimals)}${suffix}`;
  b4Hint.textContent = B4.hintOk;

  const rows = names.map((name, i) => {
    const pct = pctList[i] || 0;
    return `
      <tr>
        <td>${escapeHtml(name)}</td>
        <td class="right">${fmtMoneyFixed(orig[i], decimals)}${escapeHtml(suffix)}</td>
        <td class="right">${fmtPercent2(pct)}</td>
        <td class="right"><strong class="answer-green">${fmtMoneyFixed(added[i], decimals)}${escapeHtml(suffix)}</strong></td>
        <td class="right"><strong>${fmtMoneyFixed(newTotals[i], decimals)}${escapeHtml(suffix)}</strong></td>
      </tr>
    `;
  }).join("");

  const totalsRow = `
    <tr class="totals-row">
      <td>${escapeHtml(B4.totalsName)}</td>
      <td class="right">${fmtMoneyFixed(sumOrig, decimals)}${escapeHtml(suffix)}</td>
      <td class="right">${fmtPercent2(100)}</td>
      <td class="right">${fmtMoneyFixed(sumAdded, decimals)}${escapeHtml(suffix)}</td>
      <td class="right">${fmtMoneyFixed(sumNew, decimals)}${escapeHtml(suffix)}</td>
    </tr>
  `;

  b4Results.innerHTML = rows + totalsRow;
}

// ===== Block 5 =====
function recalcB5() {
  const lang = langSelect.value || "ka";
  const L = t[lang] || t.ka;
  const B5 = L.b5;
  const suffix = (t[lang] || t.ka).b4.moneySuffix;

  const y = parseNum(b5AmountY.value);
  const x = parseNum(b5PercentX.value);

  if (!Number.isFinite(y) || !Number.isFinite(x)) {
    b5DiscountAmount.textContent = "—";
    b5FinalAmount.textContent = "—";
    b5Hint.textContent = B5.hint;
    return;
  }

  if (x < 0 || x > 100) {
    b5DiscountAmount.textContent = "—";
    b5FinalAmount.textContent = "—";
    b5Hint.textContent = B5.hintRange;
    return;
  }

  const discount = (y * x) / 100;
  const final = y - discount;

  b5DiscountAmount.textContent = `${fmtMoney2(discount)}${suffix}`;
  b5FinalAmount.textContent = `${fmtMoney2(final)}${suffix}`;

  b5Hint.textContent = (lang === "en")
    ? `Discount: ${fmtPercent2(x)} → ${fmtMoney2(discount)}${suffix}`
    : `ფასდაკლება: ${fmtPercent2(x)} → ${fmtMoney2(discount)}${suffix}`;
}

// ===== Block 6 =====
function recalcB6() {
  const lang = langSelect.value || "ka";
  const L = t[lang] || t.ka;
  const B6 = L.b6;
  const suffix = (t[lang] || t.ka).b4.moneySuffix;

  const y = parseNum(b6AmountY.value);
  const x = parseNum(b6PercentX.value);

  if (!Number.isFinite(y) || !Number.isFinite(x)) {
    b6MarkupAmount.textContent = "—";
    b6FinalAmount.textContent = "—";
    b6Hint.textContent = B6.hint;
    return;
  }

  if (x < 0 || x > 100) {
    b6MarkupAmount.textContent = "—";
    b6FinalAmount.textContent = "—";
    b6Hint.textContent = B6.hintRange;
    return;
  }

  const markup = (y * x) / 100;
  const final = y + markup;

  b6MarkupAmount.textContent = `${fmtMoney2(markup)}${suffix}`;
  b6FinalAmount.textContent = `${fmtMoney2(final)}${suffix}`;

  b6Hint.textContent = (lang === "en")
    ? `Markup: ${fmtPercent2(x)} → ${fmtMoney2(markup)}${suffix}`
    : `ფასნამატი: ${fmtPercent2(x)} → ${fmtMoney2(markup)}${suffix}`;
}

// ===== Block 7 =====
function calcFromMarkup(cost, markupPct) {
  const price = cost * (1 + markupPct / 100);
  const profit = price - cost;
  const marginPct = price !== 0 ? (profit / price) * 100 : 0;
  return { price, profit, markupPct, marginPct };
}

function calcFromMargin(cost, marginPct) {
  const denom = 1 - marginPct / 100;
  const price = denom !== 0 ? cost / denom : NaN;
  const profit = price - cost;
  const markupPct = cost !== 0 ? (profit / cost) * 100 : (profit === 0 ? 0 : NaN);
  return { price, profit, markupPct, marginPct };
}

function recalcB7() {
  const lang = langSelect.value || "ka";
  const L = t[lang] || t.ka;
  const B7 = L.b7;
  const suffix = (t[lang] || t.ka).b4.moneySuffix;

  const cost = parseNum(b7Cost.value);

  // reset
  b7Price.textContent = "—";
  b7Profit.textContent = "—";
  b7MarkupOut.textContent = "—";
  b7MarginOut.textContent = "—";

  if (!Number.isFinite(cost) || cost < 0) {
    b7Hint.textContent = Number.isFinite(cost) ? B7.hintBadCost : B7.hintBase;
    return;
  }

  if (b7Mode === "markup") {
    const markupPct = parseNum(b7Markup.value);
    if (!Number.isFinite(markupPct)) {
      b7Hint.textContent = B7.hintBase;
      return;
    }
    if (markupPct < 0 || markupPct > 100) {
      b7Hint.textContent = B7.hintBadMarkup;
      return;
    }

    const r = calcFromMarkup(cost, markupPct);
    b7Price.textContent = `${fmtMoney2(r.price)}${suffix}`;
    b7Profit.textContent = `${fmtMoney2(r.profit)}${suffix}`;
    b7MarkupOut.textContent = fmtPercent2(r.markupPct);
    b7MarginOut.textContent = fmtPercent2(r.marginPct);
    b7Hint.textContent = B7.hintBase;
    return;
  }

  // margin mode
  const marginPct = parseNum(b7Margin.value);
  if (!Number.isFinite(marginPct)) {
    b7Hint.textContent = B7.hintBase;
    return;
  }
  if (marginPct < 0 || marginPct > 99.99) {
    b7Hint.textContent = B7.hintBadMargin;
    return;
  }

  const r = calcFromMargin(cost, marginPct);
  if (!Number.isFinite(r.price) || r.price <= 0) {
    b7Hint.textContent = B7.hintBadMargin;
    return;
  }

  b7Price.textContent = `${fmtMoney2(r.price)}${suffix}`;
  b7Profit.textContent = `${fmtMoney2(r.profit)}${suffix}`;
  b7MarkupOut.textContent = fmtPercent2(r.markupPct);
  b7MarginOut.textContent = fmtPercent2(r.marginPct);
  b7Hint.textContent = B7.hintBase;
}

function recalcActive() {
  if (activeBlock === "b1") recalcB1();
  if (activeBlock === "b2") recalcB2();
  if (activeBlock === "b3") recalcB3();
  if (activeBlock === "b4") recalcB4();
  if (activeBlock === "b5") recalcB5();
  if (activeBlock === "b6") recalcB6();
  if (activeBlock === "b7") recalcB7();
}

// ===== Events =====
pickButtons.forEach(btn => btn.addEventListener("click", () => setActiveBlock(btn.dataset.block)));

langSelect.addEventListener("change", () => {
  const lang = langSelect.value;
  try { localStorage.setItem("pc_lang", lang); } catch {}
  applyLang(lang);
});

// Block 1 examples
[b1AmountY, b1PercentX].forEach(inp => inp.addEventListener("input", recalcB1));
document.querySelectorAll("#panelB1 .ex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    b1AmountY.value = btn.dataset.y;
    b1PercentX.value = btn.dataset.x;
    recalcB1();
  });
});

// Block 2 examples
[b2PartY, b2PercentX].forEach(inp => inp.addEventListener("input", recalcB2));
document.querySelectorAll("#panelB2 .ex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    b2PartY.value = btn.dataset.part;
    b2PercentX.value = btn.dataset.x;
    recalcB2();
  });
});

// Block 3 examples
[b3PartY, b3WholeX].forEach(inp => inp.addEventListener("input", recalcB3));
document.querySelectorAll("#panelB3 .ex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    b3PartY.value = btn.dataset.part;
    b3WholeX.value = btn.dataset.whole;
    recalcB3();
  });
});

// Block 4
b4Total.addEventListener("input", recalcB4);

b4AddPerson.addEventListener("click", () => {
  people.push({ name: "", weight: "" });
  renderPeople();
  recalcB4();
});

b4PeopleList.addEventListener("input", (e) => {
  const row = e.target.closest(".person-row");
  if (!row) return;
  const idx = Number(row.dataset.idx);
  if (!Number.isInteger(idx)) return;

  if (e.target.classList.contains("p-name")) people[idx].name = e.target.value;
  if (e.target.classList.contains("p-weight")) people[idx].weight = e.target.value;

  recalcB4();
});

b4PeopleList.addEventListener("click", (e) => {
  if (!e.target.classList.contains("p-remove")) return;
  const row = e.target.closest(".person-row");
  const idx = Number(row.dataset.idx);
  if (!Number.isInteger(idx)) return;

  people.splice(idx, 1);
  if (people.length === 0) people.push({ name: "", weight: "" });

  renderPeople();
  recalcB4();
});

// Block 5
[b5AmountY, b5PercentX].forEach(inp => inp.addEventListener("input", recalcB5));
document.querySelectorAll("#panelB5 .ex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    b5AmountY.value = btn.dataset.y;
    b5PercentX.value = btn.dataset.x;
    recalcB5();
  });
});

// Block 6
[b6AmountY, b6PercentX].forEach(inp => inp.addEventListener("input", recalcB6));
document.querySelectorAll("#panelB6 .ex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    b6AmountY.value = btn.dataset.y;
    b6PercentX.value = btn.dataset.x;
    recalcB6();
  });
});

// Block 7 mode buttons
b7ModeMarkupBtn.addEventListener("click", () => setB7Mode("markup"));
b7ModeMarginBtn.addEventListener("click", () => setB7Mode("margin"));

[b7Cost, b7Markup, b7Margin].forEach(inp => inp.addEventListener("input", recalcB7));

// Block 7 examples (Markup mode)
document.querySelectorAll("#b7ExamplesMarkup .ex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setB7Mode("markup");
    b7Cost.value = btn.dataset.cost;
    b7Markup.value = btn.dataset.pct;
    recalcB7();
  });
});

// Block 7 examples (Margin mode)
document.querySelectorAll("#b7ExamplesMargin .ex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setB7Mode("margin");
    b7Cost.value = btn.dataset.cost;
    b7Margin.value = btn.dataset.pct;
    recalcB7();
  });
});

// ===== Init =====
(function init() {
  let lang = "ka";
  try {
    const saved = localStorage.getItem("pc_lang");
    if (saved === "ka" || saved === "en") lang = saved;
  } catch {}
  langSelect.value = lang;

  let blk = "b1";
  try {
    const savedBlock = localStorage.getItem("pc_block");
    if (["b1","b2","b3","b4","b5","b6","b7"].includes(savedBlock)) blk = savedBlock;
  } catch {}
  activeBlock = blk;

  // default for block 4
  b4Total.value = "100";

  // b7 mode saved
  try {
    const savedMode = localStorage.getItem("pc_b7_mode");
    if (savedMode === "markup" || savedMode === "margin") b7Mode = savedMode;
  } catch {}

  applyLang(lang);
  setActiveBlock(blk);

  renderPeople();
  recalcB4();
  recalcB5();
  recalcB6();

  setB7Mode(b7Mode);
  recalcB7();
})();
