const UK_TARGETS = [
  // Government & Public Services
  {
    domain: "gov.uk",
    name: "UK Government (GOV.UK)",
    url: "https://www.gov.uk",
    keywords: ["govuk", "gov-uk", "ukgov", "universal-credit", "student-finance", "passport-office"],
    desc: "Official UK government portal for public services, benefits, driving, and state support."
  },
  {
    domain: "hmrc.gov.uk",
    name: "HM Revenue & Customs (HMRC)",
    url: "https://www.gov.uk",
    keywords: ["hmrc", "tax-rebate", "taxrefund", "tax-refund", "self-assessment", "paye"],
    desc: "The UK's tax, payments, and customs authority handling Self Assessment, PAYE, and tax rebates."
  },
  {
    domain: "nsandi.com",
    name: "NS&I (National Savings and Investments)",
    url: "https://nsandi.com",
    keywords: ["nsandi", "ns-and-i", "premium-bonds", "premiumbonds"],
    desc: "UK state-backed savings bank offering Premium Bonds and government-guaranteed savings accounts."
  },
  {
    domain: "nhs.uk",
    name: "National Health Service (NHS)",
    url: "https://www.nhs.uk",
    keywords: ["nhs", "nhsuk", "nhs-uk", "covid-pass", "gp-online"],
    desc: "The UK's publicly funded healthcare system providing medical advice, prescriptions, and hospital services."
  },
  {
    domain: "dvla.gov.uk",
    name: "DVLA (Driver & Vehicle Licensing Agency)",
    url: "https://www.gov.uk",
    keywords: ["dvla", "vehicle-tax", "driving-licence", "mot-check"],
    desc: "UK government agency responsible for driver licensing, vehicle registration, and vehicle tax."
  },
  {
    domain: "tvlicensing.co.uk",
    name: "TV Licensing",
    url: "https://tvlicensing.co.uk",
    keywords: ["tvlicensing", "tv-licensing", "tvlicence", "tv-licence"],
    desc: "Official UK body responsible for collecting and enforcing the television licence fee."
  },
  // Postal & Parcel Delivery
  {
    domain: "royalmail.com",
    name: "Royal Mail",
    url: "https://royalmail.com",
    keywords: ["royalmail", "royal-mail", "redelivery", "post-office-parcel"],
    desc: "The UK's designated universal postal and parcel delivery service."
  },
  {
    domain: "evri.com",
    name: "Evri (formerly Hermes UK)",
    url: "https://evri.com",
    keywords: ["evri", "hermes-uk", "myhermes"],
    desc: "UK parcel delivery and courier company handling e-commerce and consumer shipments."
  },
  {
    domain: "dpd.co.uk",
    name: "DPD UK",
    url: "https://dpd.co.uk",
    keywords: ["dpd", "dpd-uk", "dpdgroup"],
    desc: "UK express parcel delivery and courier logistics provider."
  },
  {
    domain: "postoffice.co.uk",
    name: "Post Office UK",
    url: "https://postoffice.co.uk",
    keywords: ["postoffice", "post-office"],
    desc: "UK retail post office network providing mail, banking, travel money, and identity services."
  },
  {
    domain: "yodel.co.uk",
    name: "Yodel UK",
    url: "https://yodel.co.uk",
    keywords: ["yodel"],
    desc: "UK independent parcel carrier delivering consumer and retail parcels nationwide."
  },
  // UK Banks & Building Societies
  {
    domain: "barclays.co.uk",
    name: "Barclays UK",
    url: "https://barclays.co.uk",
    keywords: ["barclays", "barclaycard"],
    desc: "Major UK retail and commercial bank offering current accounts, credit cards, and mortgages."
  },
  {
    domain: "hsbc.co.uk",
    name: "HSBC UK",
    url: "https://hsbc.co.uk",
    keywords: ["hsbc", "hsbcuk"],
    desc: "Major UK high-street bank offering personal banking, savings, loans, and wealth services."
  },
  {
    domain: "lloydsbank.com",
    name: "Lloyds Bank",
    url: "https://lloydsbank.com",
    keywords: ["lloyds", "lloydsbank", "lloyds-bank"],
    desc: "Major UK retail and commercial bank offering personal accounts, mortgages, and insurance."
  },
  {
    domain: "natwest.com",
    name: "NatWest",
    url: "https://natwest.com",
    keywords: ["natwest", "nat-west"],
    desc: "Major UK retail and business bank providing current accounts, loans, and digital banking."
  },
  {
    domain: "santander.co.uk",
    name: "Santander UK",
    url: "https://santander.co.uk",
    keywords: ["santander"],
    desc: "UK retail and commercial bank offering current accounts, savings, and mortgages."
  },
  {
    domain: "nationwide.co.uk",
    name: "Nationwide Building Society",
    url: "https://nationwide.co.uk",
    keywords: ["nationwide"],
    desc: "The UK's largest mutual building society offering current accounts, savings, and mortgages."
  },
  {
    domain: "halifax.co.uk",
    name: "Halifax UK",
    url: "https://halifax.co.uk",
    keywords: ["halifax"],
    desc: "UK retail bank (division of Bank of Scotland) offering personal banking and mortgages."
  },
  {
    domain: "tsb.co.uk",
    name: "TSB Bank UK",
    url: "https://tsb.co.uk",
    keywords: ["tsb-uk", "tsbbank"],
    desc: "UK retail and commercial bank offering personal current accounts, savings, and loans."
  },
  {
    domain: "monzo.com",
    name: "Monzo Bank",
    url: "https://monzo.com",
    keywords: ["monzo"],
    desc: "UK app-based digital bank offering personal, joint, and business current accounts."
  },
  {
    domain: "starlingbank.com",
    name: "Starling Bank",
    url: "https://starlingbank.com",
    keywords: ["starling", "starlingbank"],
    desc: "UK digital-only challenger bank offering personal and business banking."
  },
  {
    domain: "revolut.com",
    name: "Revolut",
    url: "https://revolut.com",
    keywords: ["revolut"],
    desc: "UK-headquartered global neobank and financial technology app offering accounts and currency exchange."
  },
  // Telecoms & Energy
  {
    domain: "bt.com",
    name: "BT (British Telecom)",
    url: "https://bt.com",
    keywords: ["bt-broadband", "btgroup", "bt-billing", "mybt"],
    desc: "UK telecommunications provider offering broadband, landline, mobile, and TV services."
  },
  {
    domain: "ee.co.uk",
    name: "EE Limited",
    url: "https://ee.co.uk",
    keywords: ["ee-billing", "ee-mobile", "ee-upgrade"],
    desc: "UK mobile network operator and broadband internet service provider."
  },
  {
    domain: "vodafone.co.uk",
    name: "Vodafone UK",
    url: "https://vodafone.co.uk",
    keywords: ["vodafone"],
    desc: "UK mobile telecommunications and home broadband provider."
  },
  {
    domain: "o2.co.uk",
    name: "O2 UK (Virgin Media O2)",
    url: "https://o2.co.uk",
    keywords: ["o2-uk", "myo2", "o2-billing"],
    desc: "UK mobile network provider offering pay-monthly plans, SIMs, and broadband bundles."
  },
  {
    domain: "three.co.uk",
    name: "Three UK",
    url: "https://three.co.uk",
    keywords: ["three-uk", "threeuk", "3mobile"],
    desc: "UK mobile telecommunications and 5G home broadband provider."
  },
  {
    domain: "virginmedia.com",
    name: "Virgin Media",
    url: "https://virginmedia.com",
    keywords: ["virginmedia", "virgin-media"],
    desc: "UK broadband, TV, home phone, and mobile telecommunications provider."
  },
  {
    domain: "sky.com",
    name: "Sky UK",
    url: "https://sky.com",
    keywords: ["sky-billing", "mysky", "skyid"],
    desc: "UK broadcaster and telecommunications company offering TV, broadband, and mobile services."
  },
  {
    domain: "britishgas.co.uk",
    name: "British Gas",
    url: "https://britishgas.co.uk",
    keywords: ["britishgas", "british-gas"],
    desc: "Major UK home energy and boiler/home services supplier."
  },
  {
    domain: "octopus.energy",
    name: "Octopus Energy",
    url: "https://octopus.energy",
    keywords: ["octopusenergy", "octopus-energy"],
    desc: "UK renewable energy supplier providing gas and electricity to homes and businesses."
  },
  // Major Retail & Payments
  {
    domain: "amazon.co.uk",
    name: "Amazon UK",
    url: "https://amazon.co.uk",
    keywords: ["amazon", "amzn", "prime-billing"],
    desc: "Major online retail marketplace, cloud services, and digital streaming platform."
  },
  {
    domain: "paypal.com",
    name: "PayPal",
    url: "https://paypal.com",
    keywords: ["paypal", "pay-pal"],
    desc: "Global online payment system supporting money transfers and online checkout."
  }
];

const LURE_KEYWORDS = [
  "login", "log-in", "signin", "sign-in", "verify", "verification",
  "secure-", "-secure", "account-update", "update-account", "suspended",
  "billing", "invoice", "refund", "rebate", "redelivery", "parcel-fee",
  "penalty", "unpaid", "webmail", "password", "authenticate", "kyc"
];

let lastDomainReportText = "";
let lastHeaderReportText = "";
let lastSingleIpReportText = "";
let lastBulkIpReportText = "";

function defangText(str) {
  return String(str || "").replace(/\./g, "[.]");
}

function cleanDomain(input) {
  return input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .split("?")[0]
    .replace(/^www\./, "");
}

function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function detectUKTarget(suspectDomain, rawInput, userGenuine) {
  const fullLower = rawInput.trim().toLowerCase();

  if (userGenuine) {
    const known = UK_TARGETS.find(
      t => userGenuine === t.domain || userGenuine.endsWith(`.${t.domain}`)
    );
    const isExact = suspectDomain === userGenuine || suspectDomain.endsWith(`.${userGenuine}`);
    const dist = levenshtein(suspectDomain, userGenuine);
    const brandCore = userGenuine.split(".")[0];
    const isImpersonation = !isExact && (dist <= 3 || (brandCore.length >= 3 && suspectDomain.includes(brandCore)));

    return {
      status: isExact ? "exact" : isImpersonation ? "fake" : "distinct",
      dist,
      lureHits: [],
      target: known || {
        domain: userGenuine,
        name: userGenuine,
        url: `https://${userGenuine}`,
        desc: "User-specified expected genuine domain."
      }
    };
  }

  for (const t of UK_TARGETS) {
    if (suspectDomain === t.domain || suspectDomain.endsWith(`.${t.domain}`)) {
      return { status: "exact", dist: 0, lureHits: [], target: t };
    }
  }

  const vettedPublicMatch = suspectDomain.match(/\.(gov\.uk|police\.uk|nhs\.uk|ac\.uk|mod\.uk|parliament\.uk)$/);
  if (vettedPublicMatch) {
    const sectorMap = {
      "gov.uk": "Official UK Government or Local Council domain (strictly vetted by the Cabinet Office).",
      "police.uk": "Official UK Police Force domain (restricted to accredited UK law enforcement).",
      "nhs.uk": "Official UK National Health Service domain (restricted to NHS organisations).",
      "ac.uk": "Official UK University, College, or Academic Institution domain.",
      "mod.uk": "Official UK Ministry of Defence domain.",
      "parliament.uk": "Official UK Parliament domain."
    };
    return {
      status: "exact",
      dist: 0,
      lureHits: [],
      target: {
        domain: suspectDomain,
        name: `Verified UK Public Domain (${suspectDomain})`,
        url: `https://${suspectDomain}`,
        desc: sectorMap[vettedPublicMatch[1]]
      }
    };
  }

  for (const t of UK_TARGETS) {
    const dist = levenshtein(suspectDomain, t.domain);
    const keywordHit = t.keywords.some(kw => fullLower.includes(kw));
    if (dist <= 2 || keywordHit) {
      return { status: "fake", dist, lureHits: [], target: t };
    }
  }

  const fakeGovLookalike = /(gov-uk|govuk|police-uk|council-tax|nhs-uk)/i.test(suspectDomain);
  const lureHits = LURE_KEYWORDS.filter(kw => fullLower.includes(kw));

  if (fakeGovLookalike) {
    return {
      status: "fake",
      dist: null,
      lureHits,
      target: {
        domain: "gov.uk",
        name: "UK Government / Local Public Authority",
        url: "https://www.gov.uk",
        desc: "Genuine UK government and local council websites always end in .gov.uk—never .com, .co.uk, or .org."
      }
    };
  }

  return { status: "unknown", dist: null, lureHits, target: null };
}

async function queryDoH(domain, type) {
  const endpoint = ["https://cloudflare-dns.com", "/dns-query?name="].join("");
  const res = await fetch(`${endpoint}${encodeURIComponent(domain)}&type=${type}`, {
    headers: { Accept: "application/dns-json" }
  });
  return res.json();
}

async function fetchIpIntel(ip = "") {
  const base = ["https://ipwho.is", "/"].join("");
  const res = await fetch(`${base}${encodeURIComponent(ip)}`);
  return res.json();
}

async function lookupIP(ip) {
  try {
    const data = await fetchIpIntel(ip);
    if (!data.success) return { ip, text: `${ip} (Lookup unavailable)` };
    const asn = data.connection?.asn ? `AS${data.connection.asn} ${data.connection.org || ""}` : "Unknown ASN";
    return {
      ip,
      text: `${ip} — ${data.city || "Unknown"}, ${data.country || "Unknown"} (${asn})`
    };
  } catch {
    return { ip, text: `${ip} (Network error)` };
  }
}
// ============================================================
// SECTION 1: DOMAIN & TYPOSQUATTING ANALYSIS
// ============================================================
document.getElementById("analyseDomainBtn").addEventListener("click", async () => {
  const rawInput = document.getElementById("suspectDomain").value;
  const suspect = cleanDomain(rawInput);
  const genuine = cleanDomain(document.getElementById("genuineDomain").value);
  if (!suspect) return alert("Please enter a suspect domain to analyse.");

  const resultsEl = document.getElementById("domainResults");
  const verdictEl = document.getElementById("verdictBanner");
  const downloadBtn = document.getElementById("downloadDomainBtn");
  resultsEl.classList.remove("hidden");
  verdictEl.className = "verdict-banner";
  verdictEl.innerHTML = `<div class="verdict-header">⏳ Evaluating domain safety &amp; authenticity...</div>`;

  const typoEl = document.getElementById("typoScore");
  const ageEl = document.getElementById("rdapAge");
  const regEl = document.getElementById("rdapRegistrar");
  const ipEl = document.getElementById("ipLocation");
  const dnsList = document.getElementById("dnsList");

  ageEl.textContent = "Querying RDAP...";
  regEl.textContent = "Querying RDAP...";
  ipEl.textContent = "Resolving IP...";
  dnsList.innerHTML = "<li>Querying DNS records...</li>";

  // 1. Typosquatting & UK Brand Auto-Detection
  const match = detectUKTarget(suspect, rawInput, genuine);
  if (match.status === "exact") {
    typoEl.textContent = `Verified Official (${match.target.domain})`;
    typoEl.style.color = "var(--ok)";
  } else if (match.status === "fake") {
    typoEl.textContent = `HIGH RISK — Mimics ${match.target.domain}`;
    typoEl.style.color = "var(--danger)";
  } else if (match.status === "distinct") {
    typoEl.textContent = `Distinct Domain (${match.dist} edits)`;
    typoEl.style.color = "var(--warn)";
  } else if (match.lureHits.length > 0) {
    typoEl.textContent = `Suspicious Lure Words (${match.lureHits.slice(0, 2).join(", ")})`;
    typoEl.style.color = "var(--warn)";
  } else {
    typoEl.textContent = "Not in UK brand list";
    typoEl.style.color = "var(--muted)";
  }

  // 2. RDAP Domain Age & Registrar
  let daysOld = null;
  let ageText = "Unavailable";
  let regText = "Unknown";

  try {
    const rdapBase = ["https://rdap.org", "/domain/"].join("");
    const rdapRes = await fetch(`${rdapBase}${encodeURIComponent(suspect)}`);
    if (!rdapRes.ok) throw new Error("RDAP not found");
    const rdap = await rdapRes.json();
    const regEvent = (rdap.events || []).find(e => e.eventAction === "registration");
    if (regEvent?.eventDate) {
      const created = new Date(regEvent.eventDate);
      daysOld = Math.floor((Date.now() - created.getTime()) / (1000 * 60 * 60 * 24));
      ageText = `${created.toISOString().split("T")[0]} (${daysOld} days old)`;
      ageEl.textContent = ageText;
      ageEl.style.color = daysOld < 30 ? "var(--danger)" : "var(--ok)";
    } else {
      ageEl.textContent = "Unavailable";
    }
    const registrarEntity = (rdap.entities || []).find(e => (e.roles || []).includes("registrar"));
    const vcardName = registrarEntity?.vcardArray?.[1]?.find(v => v[0] === "fn")?.[3];
    regText = vcardName || "Not disclosed";
    regEl.textContent = regText;
  } catch {
    ageText = "RDAP unavailable for TLD";
    ageEl.textContent = ageText;
    regEl.textContent = regText;
  }

  // 3. DNS-over-HTTPS (A, NS, TXT/SPF, DMARC)
  let aRecords = [];
  let nsRecords = [];
  let spfRecord = null;
  let dmarcRecord = null;
  let ipText = "No A record resolved";

  try {
    const [aData, nsData, txtData, dmarcData] = await Promise.all([
      queryDoH(suspect, "A"),
      queryDoH(suspect, "NS"),
      queryDoH(suspect, "TXT"),
      queryDoH(`_dmarc.${suspect}`, "TXT")
    ]);

    aRecords = (aData.Answer || []).filter(r => r.type === 1).map(r => r.data);
    nsRecords = (nsData.Answer || []).map(r => r.data);
    spfRecord = (txtData.Answer || []).map(r => r.data).find(t => t.includes("v=spf1"));
    dmarcRecord = (dmarcData.Answer || []).map(r => r.data).find(t => t.includes("v=DMARC1"));

    dnsList.innerHTML = `
      <li><strong>A Records:</strong> ${aRecords.length ? aRecords.join(", ") : "None found"}</li>
      <li><strong>Nameservers (NS):</strong> ${nsRecords.length ? nsRecords.join(", ") : "None found"}</li>
      <li><strong>SPF Policy:</strong> ${spfRecord ? `<code>${spfRecord}</code>` : "⚠️ Missing SPF record"}</li>
      <li><strong>DMARC Policy:</strong> ${dmarcRecord ? `<code>${dmarcRecord}</code>` : "⚠️ Missing DMARC record"}</li>
    `;
    if (aRecords.length) {
      const resolved = await lookupIP(aRecords[0]);
      ipText = resolved.text;
      ipEl.textContent = ipText;
    } else {
      ipEl.textContent = ipText;
    }
  } catch {
    dnsList.innerHTML = "<li>DNS lookup failed.</li>";
    ipText = "Lookup failed";
    ipEl.textContent = ipText;
  }

  // 4. Black & White Safety Verdict Engine
  let level = "warn";
  let title = "🟡 PROCEED WITH CAUTION — MEDIUM / UNVERIFIED RISK";
  const why = [];
  let riskText = "Unverified domain. Do not enter passwords, personal details, or payment information unless you independently trust the sender.";

  const hasStrictDmarc = dmarcRecord && (dmarcRecord.includes("p=reject") || dmarcRecord.includes("p=quarantine"));
  const suspiciousTld = /\.(xyz|top|click|buzz|icu|cyou|gq|tk|ml|cf|work|support|online|site)$/i.test(suspect);
  const hasLures = match.lureHits && match.lureHits.length > 0;

  if (match.status === "fake") {
    level = "danger";
    title = "🔴 DO NOT OPEN — HIGH RISK PHISHING / IMPERSONATION";
    why.push(`Impersonation detected: "${suspect}" closely mimics ${match.target.name} (${match.target.domain}).`);
    if (daysOld !== null && daysOld < 90) {
      why.push(`Newly registered domain (${daysOld} days old) — classic indicator of a throwaway phishing site.`);
    }
    if (!hasStrictDmarc) {
      why.push("Lacks strict DMARC anti-spoofing protection.");
    }
    riskText = `High probability of credential theft, fake payment/fee scams, or malware targeting ${match.target.name} users. Do NOT click links, log in, or reply.`;
  } else if (daysOld !== null && daysOld < 30) {
    level = "danger";
    title = "🔴 DO NOT OPEN — HIGH RISK (NEWLY REGISTERED DOMAIN)";
    why.push(`Domain was registered only ${daysOld} days ago — scammers frequently use brand-new domains to evade blocklists.`);
    if (hasLures) why.push(`Contains phishing lure keywords (${match.lureHits.join(", ")}).`);
    if (suspiciousTld) why.push("Uses a high-abuse top-level domain often linked to spam and phishing.");
    if (!dmarcRecord) why.push("No DMARC email authentication record found.");
    riskText = "High risk of phishing or scam activity. Avoid visiting this link or submitting any information.";
  } else if (hasLures && (suspiciousTld || !hasStrictDmarc || (daysOld !== null && daysOld < 180))) {
    level = "danger";
    title = "🔴 DO NOT OPEN — HIGH RISK PHISHING LURE DETECTED";
    why.push(`URL contains high-risk phishing lure terms (${match.lureHits.join(", ")}).`);
    if (daysOld !== null && daysOld < 180) why.push(`Relatively young domain (${daysOld} days old).`);
    if (suspiciousTld) why.push("Hosted on a high-abuse top-level domain.");
    if (!hasStrictDmarc) why.push("Missing enforcing DMARC email security.");
    riskText = "Strong signs of a credential-harvesting or fake payment page despite not matching a top-30 UK brand. Do not enter any details.";
  } else if (match.status === "exact" && (daysOld === null || daysOld > 365)) {
    level = "safe";
    title = "🟢 LIKELY SAFE TO ACCESS — LOW RISK";
    why.push(`Verified official domain for ${match.target.name} (${match.target.domain}).`);
    if (daysOld !== null) {
      why.push(`Established domain registered ${Math.floor(daysOld / 365)} years ago (${ageText}).`);
    }
    if (spfRecord && hasStrictDmarc) {
      why.push("Strong email authentication verified (SPF + enforcing DMARC policy).");
    }
    riskText = "Low risk of domain spoofing. Still ensure the full link wasn't an unexpected attachment or file download.";
  } else if (daysOld !== null && daysOld > 730 && spfRecord && hasStrictDmarc && !suspiciousTld && !hasLures) {
    level = "safe";
    title = "🟢 LIKELY SAFE TO ACCESS — LOW RISK";
    why.push(`Well-established domain (${Math.floor(daysOld / 365)} years old) with no impersonation or lure flags.`);
    why.push("Enforcing DMARC and SPF security records are configured.");
    riskText = "Low risk based on domain age and security posture, though not part of the verified UK public-sector/bank list.";
  } else {
    if (hasLures) {
      why.push(`Contains login/account lure words (${match.lureHits.join(", ")}) — verify the sender independently.`);
    }
    if (daysOld !== null) {
      why.push(`Domain age is ${daysOld} days (${ageText}).`);
    } else {
      why.push("Domain registration age could not be verified via RDAP.");
    }
    if (!spfRecord || !dmarcRecord) {
      why.push("Missing full SPF/DMARC email security policies.");
    }
    if (suspiciousTld) {
      why.push("Uses a TLD commonly abused in unsolicited campaigns.");
    }
    if (why.length === 0) {
      why.push("Domain is not on the verified UK official registry.");
    }
  }

  let genuineHtml = "";
  if (match.target && (match.status === "fake" || match.status === "exact")) {
    const heading = match.status === "fake"
      ? `⚠️ Genuine Organisation Being Impersonated: ${match.target.name}`
      : `✅ Official Organisation Profile: ${match.target.name}`;
    genuineHtml = `
      <div class="genuine-site-card">
        <div><strong>${heading}</strong></div>
        <div style="margin-top:4px;"><strong>Official URL:</strong> <a href="${match.target.url}" target="_blank" rel="noopener noreferrer">${match.target.url}</a></div>
        <div style="margin-top:4px;"><strong>What they do:</strong> ${match.target.desc}</div>
      </div>
    `;
  }

  verdictEl.className = `verdict-banner verdict-${level}`;
  verdictEl.innerHTML = `
    <div class="verdict-header">${title}</div>
    <div class="verdict-section-title">Why</div>
    <ul class="verdict-list">
      ${why.map(reason => `<li>${reason}</li>`).join("")}
    </ul>
    <div class="verdict-section-title">Risk</div>
    <ul class="verdict-list">
      <li>${riskText}</li>
    </ul>
    ${genuineHtml}
  `;

  // 5. Build Clean Defanged Report String
  const reportLines = [
    `🛡️ PhishGuard UK — Domain & Typosquatting Triage`,
    `Suspect Domain: ${defangText(suspect)}`,
    `Checked: ${new Date().toUTCString()}`,
    `==================================`,
    `VERDICT: ${title}`,
    ``,
    `WHY:`,
    ...why.map(w => `• ${w}`),
    ``,
    `RISK:`,
    `• ${riskText}`
  ];

  if (match.target && (match.status === "fake" || match.status === "exact")) {
    reportLines.push(
      ``,
      `GENUINE ORGANISATION DETAILS:`,
      `• Name: ${match.target.name}`,
      `• Official URL: ${match.target.url}`,
      `• What They Do: ${match.target.desc}`
    );
  }

  reportLines.push(
    ``,
    `TECHNICAL INTELLIGENCE:`,
    `• Typosquatting Check: ${typoEl.textContent}`,
    `• Domain Age / Created: ${ageText}`,
    `• Registrar: ${regText}`,
    `• Server IP & Location: ${defangText(ipText)}`,
    `• A Records: ${aRecords.length ? aRecords.map(defangText).join(", ") : "None found"}`,
    `• Nameservers (NS): ${nsRecords.length ? nsRecords.join(", ") : "None found"}`,
    `• SPF Policy: ${spfRecord || "Missing SPF record"}`,
    `• DMARC Policy: ${dmarcRecord || "Missing DMARC record"}`,
    ``,
    `Analysed via PhishGuard UK (${window.location.origin})`
  );

  lastDomainReportText = reportLines.join("\n");
  downloadBtn?.classList.remove("hidden");
});

document.getElementById("downloadDomainBtn")?.addEventListener("click", () => {
  if (!lastDomainReportText) return;
  downloadTxtFile(lastDomainReportText, `phishguard-domain-report-${Date.now()}.txt`);
});

// ============================================================
// SECTION 2: RAW EMAIL HEADER IP EXTRACTOR & FORENSICS
// ============================================================
function unfoldHeaders(raw) {
  return raw.replace(/\r?\n[ \t]+/g, " ");
}

function getHeaderValues(unfoldedRaw, name) {
  const regex = new RegExp(`^${name}:\\s*(.+)$`, "gim");
  const matches = [];
  let m;
  while ((m = regex.exec(unfoldedRaw)) !== null) {
    matches.push(m[1].trim());
  }
  return matches;
}

function extractEmailParts(headerVal) {
  if (!headerVal) return { raw: "", displayName: "", email: "", domain: "" };
  const angleMatch = headerVal.match(/<([^>]+@[^>]+)>/);
  const plainMatch = headerVal.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const email = (angleMatch ? angleMatch[1] : plainMatch ? plainMatch[1] : "").trim().toLowerCase();
  const domain = email.includes("@") ? email.split("@")[1] : "";
  const displayName = angleMatch
    ? headerVal.slice(0, headerVal.indexOf("<")).replace(/["']/g, "").trim()
    : "";
  return { raw: headerVal, displayName, email, domain };
}

function parseAuthResults(authLines) {
  const joined = authLines.join(" ; ").toLowerCase();
  const getStatus = (mech) => {
    const m = joined.match(new RegExp(`\\b${mech}=(pass|fail|softfail|neutral|none|temperror|permerror)\\b`));
    return m ? m[1] : "not found";
  };
  const dkimDomainMatch = joined.match(/dkim=pass[^;]*header\.d=([a-z0-9.-]+)/);
  return {
    spf: getStatus("spf"),
    dkim: getStatus("dkim"),
    dmarc: getStatus("dmarc"),
    dkimDomain: dkimDomainMatch ? dkimDomainMatch[1] : ""
  };
}

function extractPublicIPs(text) {
  const ipv4Regex = /\b(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g;
  return [...new Set(text.match(ipv4Regex) || [])].filter(
    (ip) => !/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.|255\.)/.test(ip)
  );
}

function extractEmbeddedDomains(raw) {
  const urlRegex = /https?:\/\/([^\s"'<>()]+)/gi;
  const domains = new Set();
  let m;
  while ((m = urlRegex.exec(raw)) !== null) {
    const cleaned = cleanDomain(m[1]);
    if (cleaned && cleaned.includes(".")) domains.add(cleaned);
  }
  return [...domains].slice(0, 5);
}

document.getElementById("parseHeadersBtn").addEventListener("click", async () => {
  const raw = document.getElementById("rawHeaders").value;
  if (!raw.trim()) return alert("Paste raw email headers or suspicious message first.");

  const out = document.getElementById("headerResults");
  const verdictEl = document.getElementById("headerVerdictBanner");
  const forensicsEl = document.getElementById("headerForensicsPanel");
  const ipListEl = document.getElementById("headerIpList");
  const downloadBtn = document.getElementById("downloadHeaderBtn");
  const sharePrompt = document.getElementById("sharePrompt");

  out.classList.remove("hidden");
  verdictEl.className = "verdict-banner";
  verdictEl.innerHTML = `<div class="verdict-header">⏳ Correlating sender identity, mail hops, and host reputation...</div>`;
  forensicsEl.classList.add("hidden");
  ipListEl.innerHTML = "";

  const unfolded = unfoldHeaders(raw);

  const fromRaw = getHeaderValues(unfolded, "From")[0] || "";
  const replyToRaw = getHeaderValues(unfolded, "Reply-To")[0] || "";
  const returnPathRaw = getHeaderValues(unfolded, "Return-Path")[0] || "";
  const subjectRaw = getHeaderValues(unfolded, "Subject")[0] || "";
  const msgIdRaw = getHeaderValues(unfolded, "Message-ID")[0] || "";
  const xOrigIpRaw = getHeaderValues(unfolded, "X-Originating-IP")[0] || "";
  const authLines = [
    ...getHeaderValues(unfolded, "Authentication-Results"),
    ...getHeaderValues(unfolded, "ARC-Authentication-Results")
  ];
  const receivedLines = getHeaderValues(unfolded, "Received");

  const fromInfo = extractEmailParts(fromRaw);
  const replyToInfo = extractEmailParts(replyToRaw);
  const returnPathInfo = extractEmailParts(returnPathRaw);
  const msgIdDomainMatch = msgIdRaw.match(/@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const msgIdDomain = msgIdDomainMatch ? msgIdDomainMatch[1].toLowerCase() : "";
  const auth = parseAuthResults(authLines);

  const oldestReceived = receivedLines.length ? receivedLines[receivedLines.length - 1] : "";
  const heloMatch = oldestReceived.match(/from\s+([^\s()]+)(?:\s*\(([^)]+)\))?/i);
  const originatingHelo = heloMatch ? `${heloMatch[1]}${heloMatch[2] ? ` (${heloMatch[2]})` : ""}` : "Not present in snippet";

  const xOrigIps = extractPublicIPs(xOrigIpRaw);
  const oldestHopIps = extractPublicIPs(oldestReceived);
  const allPublicIPs = extractPublicIPs(unfolded);

  const originatingIP = xOrigIps[0] || oldestHopIps[0] || allPublicIPs[allPublicIPs.length - 1] || null;
  const orderedIPs = originatingIP
    ? [originatingIP, ...allPublicIPs.filter((ip) => ip !== originatingIP)]
    : allPublicIPs;

  const embeddedDomains = extractEmbeddedDomains(raw);
  const primaryDomain = fromInfo.domain || embeddedDomains[0] || "";

  const ipPromise = orderedIPs.length
    ? Promise.all(orderedIPs.slice(0, 8).map((ip) => lookupIP(ip)))
    : Promise.resolve([]);

  const dnsPromise = primaryDomain
    ? Promise.all([
        queryDoH(primaryDomain, "TXT").catch(() => ({})),
        queryDoH(`_dmarc.${primaryDomain}`, "TXT").catch(() => ({}))
      ])
    : Promise.resolve([{}, {}]);

  const [enrichedIPs, [txtData, dmarcData]] = await Promise.all([ipPromise, dnsPromise]);
  const senderSpf = (txtData?.Answer || []).map((r) => r.data).find((t) => t.includes("v=spf1")) || null;
  const senderDmarc = (dmarcData?.Answer || []).map((r) => r.data).find((t) => t.includes("v=DMARC1")) || null;

  const brandCheck = primaryDomain
    ? detectUKTarget(primaryDomain, `${fromInfo.displayName} ${primaryDomain} ${subjectRaw}`, "")
    : { status: "unknown", lureHits: [], target: null };

  let embeddedSpoof = null;
  for (const d of embeddedDomains) {
    const check = detectUKTarget(d, d, "");
    if (check.status === "fake") {
      embeddedSpoof = { domain: d, target: check.target };
      break;
    }
  }

  const replyMismatch =
    fromInfo.domain && replyToInfo.domain && !replyToInfo.domain.endsWith(fromInfo.domain) && !fromInfo.domain.endsWith(replyToInfo.domain);
  const returnPathMismatch =
    fromInfo.domain && returnPathInfo.domain && !returnPathInfo.domain.endsWith(fromInfo.domain) && !fromInfo.domain.endsWith(returnPathInfo.domain);
  const msgIdMismatch =
    fromInfo.domain && msgIdDomain && !msgIdDomain.endsWith(fromInfo.domain) && !fromInfo.domain.endsWith(msgIdDomain);

  let displayNameSpoof = null;
  if (fromInfo.displayName && fromInfo.domain) {
    const dispLower = fromInfo.displayName.toLowerCase();
    for (const t of UK_TARGETS) {
      const hit = t.keywords.some((kw) => dispLower.includes(kw)) || dispLower.includes(t.domain.split(".")[0]);
      if (hit && fromInfo.domain !== t.domain && !fromInfo.domain.endsWith(`.${t.domain}`)) {
        displayNameSpoof = t;
        break;
      }
    }
  }

  let level = "warn";
  let title = "🟡 PROCEED WITH CAUTION — UNVERIFIED SENDER / HOST";
  const why = [];
  let riskText = "Unable to fully verify sender authenticity from the pasted snippet. Do not click links or reply with sensitive details unless confirmed via an official channel.";

  const authFailed =
    auth.spf === "fail" || auth.spf === "softfail" || auth.dkim === "fail" || auth.dmarc === "fail";
  const authPassed =
    auth.spf === "pass" && (auth.dmarc === "pass" || auth.dkim === "pass");

  if (displayNameSpoof || brandCheck.status === "fake" || embeddedSpoof) {
    const impersonated = displayNameSpoof || embeddedSpoof?.target || brandCheck.target;
    level = "danger";
    title = "🔴 DO NOT TRUST — HIGH RISK BRAND IMPERSONATION";
    if (displayNameSpoof) {
      why.push(`Display-Name Spoofing: Sender name "${fromInfo.displayName}" claims to be ${displayNameSpoof.name}, but actual email domain is "${fromInfo.domain}".`);
    }
    if (brandCheck.status === "fake") {
      why.push(`Fake Sender Domain: "${primaryDomain}" mimics ${brandCheck.target.name} (${brandCheck.target.domain}).`);
    }
    if (embeddedSpoof) {
      why.push(`Phishing Link in Message: Contains "${embeddedSpoof.domain}" impersonating ${embeddedSpoof.target.name}.`);
    }
    if (authFailed) {
      why.push(`Email Authentication Failed (SPF: ${auth.spf}, DKIM: ${auth.dkim}, DMARC: ${auth.dmarc}).`);
    }
    riskText = `High probability of credential harvesting or payment fraud targeting ${impersonated.name}. Forward to report@phishing.gov.uk and delete.`;
  } else if (authFailed) {
    level = "danger";
    title = "🔴 DO NOT TRUST — HIGH RISK SPOOFED EMAIL (AUTH FAILED)";
    why.push(`Server authentication failed (SPF: ${auth.spf.toUpperCase()}, DKIM: ${auth.dkim.toUpperCase()}, DMARC: ${auth.dmarc.toUpperCase()}) — the sending server is not authorized for "${fromInfo.domain || "this domain"}".`);
    if (originatingIP) {
      why.push(`Originating server IP traced to: ${enrichedIPs[0]?.text || originatingIP}.`);
    }
    if (replyMismatch) {
      why.push(`Reply-To Hijack: Replies are redirected to "${replyToInfo.domain}" instead of "${fromInfo.domain}".`);
    }
    riskText = "Strong indicator of forged sender headers. Do not click links, open attachments, or reply.";
  } else if (replyMismatch || (displayNameSpoof === null && msgIdMismatch && returnPathMismatch)) {
    level = "danger";
    title = "🔴 DO NOT TRUST — HIGH RISK SENDER ROUTING MISMATCH";
    if (replyMismatch) {
      why.push(`Reply-To Mismatch: Visible sender is "${fromInfo.email}", but replies route to "${replyToInfo.email}".`);
    }
    if (returnPathMismatch) {
      why.push(`Bounce Envelope Mismatch: Return-Path is "${returnPathInfo.domain}" (differs from From domain "${fromInfo.domain}").`);
    }
    if (msgIdMismatch) {
      why.push(`Message-ID Host Mismatch: Generated by "${msgIdDomain}" rather than "${fromInfo.domain}".`);
    }
    riskText = "Common pattern in Business Email Compromise (BEC) and invoice/bank-detail scams. Verify the sender by phone using a trusted number.";
  } else if (authPassed && !replyMismatch && (brandCheck.status === "exact" || (senderDmarc && senderDmarc.includes("p=reject")))) {
    level = "safe";
    title = "🟢 LIKELY AUTHENTIC SENDER — LOW HEADER RISK";
    why.push(`Email authentication passed (SPF: ${auth.spf}, DKIM: ${auth.dkim}, DMARC: ${auth.dmarc}) for "${fromInfo.domain}".`);
    if (brandCheck.status === "exact") {
      why.push(`Matches verified official domain for ${brandCheck.target.name} (${brandCheck.target.domain}).`);
    }
    if (originatingIP) {
      why.push(`Traced originating mail host: ${enrichedIPs[0]?.text || originatingIP}.`);
    }
    riskText = "Header signatures match the claimed sender domain. Still exercise normal caution with unexpected file attachments.";
  } else {
    if (!fromRaw && receivedLines.length === 0) {
      why.push("Full raw email headers were not detected (only message body or partial text pasted).");
    } else {
      if (fromInfo.email) why.push(`Claimed sender: ${fromInfo.email} (Domain: ${fromInfo.domain || "unknown"}).`);
      why.push(`Header auth status — SPF: ${auth.spf}, DKIM: ${auth.dkim}, DMARC: ${auth.dmarc}.`);
      if (returnPathMismatch) why.push(`Return-Path (${returnPathInfo.domain}) differs from From domain (${fromInfo.domain}) — may be a third-party mailing service or relay.`);
      if (primaryDomain && !senderDmarc) why.push(`Sender domain "${primaryDomain}" lacks an active DMARC policy.`);
    }
  }

  const targetOrg = displayNameSpoof || embeddedSpoof?.target || brandCheck.target;
  let genuineHtml = "";
  if (targetOrg && (displayNameSpoof || embeddedSpoof || brandCheck.status === "fake" || brandCheck.status === "exact")) {
    const isSpoofed = Boolean(displayNameSpoof || embeddedSpoof || brandCheck.status === "fake");
    genuineHtml = `
      <div class="genuine-site-card">
        <div><strong>${isSpoofed ? `⚠️ Impersonated Organisation: ${targetOrg.name}` : `✅ Verified Organisation: ${targetOrg.name}`}</strong></div>
        <div style="margin-top:4px;"><strong>Official URL:</strong> <a href="${targetOrg.url}" target="_blank" rel="noopener noreferrer">${targetOrg.url}</a></div>
        <div style="margin-top:4px;"><strong>What they do:</strong> ${targetOrg.desc}</div>
      </div>
    `;
  }

  verdictEl.className = `verdict-banner verdict-${level}`;
  verdictEl.innerHTML = `
    <div class="verdict-header">${title}</div>
    <div class="verdict-section-title">Why</div>
    <ul class="verdict-list">
      ${why.map((r) => `<li>${r}</li>`).join("")}
    </ul>
    <div class="verdict-section-title">Risk</div>
    <ul class="verdict-list">
      <li>${riskText}</li>
    </ul>
    ${genuineHtml}
  `;

  forensicsEl.classList.remove("hidden");
  forensicsEl.innerHTML = `
    <h3>Sender Identity &amp; Mail Host Forensics</h3>
    <ul>
      <li><strong>From:</strong> ${fromRaw ? `<code>${fromRaw.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code>` : "Not found in pasted text"}</li>
      <li><strong>Reply-To:</strong> ${replyToRaw ? `<code>${replyToRaw.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code>` : "Same as From / Not set"}</li>
      <li><strong>Return-Path (Bounce Host):</strong> ${returnPathRaw ? `<code>${returnPathRaw.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code>` : "Not present"}</li>
      <li><strong>Authentication Results:</strong> SPF: <code>${auth.spf.toUpperCase()}</code> • DKIM: <code>${auth.dkim.toUpperCase()}</code> • DMARC: <code>${auth.dmarc.toUpperCase()}</code></li>
      <li><strong>Originating Server (Hop 1):</strong> <code>${originatingHelo.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></li>
      ${primaryDomain ? `<li><strong>Sender Domain Live DNS:</strong> SPF ${senderSpf ? "✅ Present" : "⚠️ Missing"} • DMARC ${senderDmarc ? "✅ Present" : "⚠️ Missing"}</li>` : ""}
      ${embeddedDomains.length ? `<li><strong>Links Found in Message:</strong> ${embeddedDomains.map((d) => `<code>${defangText(d)}</code>`).join(", ")}</li>` : ""}
    </ul>
  `;

  if (!enrichedIPs.length) {
    ipListEl.innerHTML = `<div class="ip-item">No public IPv4 addresses found in headers. (Tip: Paste "Show Original" / full raw headers for full IP hop tracing.)</div>`;
  } else {
    ipListEl.innerHTML = enrichedIPs
      .map((item, idx) => {
        const tag = idx === 0 && originatingIP
          ? `<strong style="color:var(--accent);">[Originating Sender Hop]</strong> `
          : `<strong style="color:var(--muted);">[Relay Hop ${idx + 1}]</strong> `;
        return `
          <div class="ip-item">
            <span>${tag}${item.text}</span>
            <button type="button" class="enrich-chip-btn" onclick="jumpToIpEnrich('${item.ip}')">🔍 Deep Enrich IP</button>
          </div>
        `;
      })
      .join("");
  }

  const reportLines = [
    `🛡️ PhishGuard UK — Email Header & Sender Forensics`,
    `Checked: ${new Date().toUTCString()}`,
    `==================================`,
    `VERDICT: ${title}`,
    ``,
    `WHY:`,
    ...why.map((w) => `• ${w}`),
    ``,
    `RISK:`,
    `• ${riskText}`,
    ``,
    `SENDER & HOST CONNECTION:`,
    `• From: ${fromRaw || "Not found"}`,
    `• Reply-To: ${replyToRaw || "Not set"}`,
    `• Return-Path: ${returnPathRaw || "Not present"}`,
    `• Header Auth: SPF=${auth.spf.toUpperCase()} | DKIM=${auth.dkim.toUpperCase()} | DMARC=${auth.dmarc.toUpperCase()}`,
    `• Originating Host (Hop 1): ${originatingHelo}`,
    `• Sender Domain DNS (${defangText(primaryDomain) || "N/A"}): SPF=${senderSpf ? "Present" : "Missing"}, DMARC=${senderDmarc ? "Present" : "Missing"}`
  ];

  if (embeddedDomains.length) {
    reportLines.push(`• Embedded Domains: ${embeddedDomains.map(defangText).join(", ")}`);
  }

  reportLines.push(
    ``,
    `TRACED MAIL SERVER IPs:`,
    ...(enrichedIPs.length
      ? enrichedIPs.map((item, idx) => `• ${idx === 0 && originatingIP ? "[Originating Hop] " : `[Relay ${idx + 1}] `}${defangText(item.text)}`)
      : ["• No public IPv4 addresses found"]),
    ``,
    `Analysed via PhishGuard UK (${window.location.origin})`
  );

  lastHeaderReportText = reportLines.join("\n");
  downloadBtn?.classList.remove("hidden");
  sharePrompt?.classList.remove("hidden");
});

document.getElementById("downloadHeaderBtn")?.addEventListener("click", () => {
  if (!lastHeaderReportText) return;
  downloadTxtFile(lastHeaderReportText, `phishguard-header-report-${Date.now()}.txt`);
});

// SECTION 3: SINGLE IP DEEP ENRICHMENT, MAP & SAFETY VERDICT
// ============================================================
(function loadLeafletAssets() {
  if (!document.getElementById("leaflet-css")) {
    const link = document.createElement("link");
    link.id = "leaflet-css";
    link.rel = "stylesheet";
    link.href = ["https://unpkg.com", "/leaflet@1.9.4", "/dist/leaflet.css"].join("");
    document.head.appendChild(link);
  }
  if (!document.getElementById("leaflet-js") && typeof L === "undefined") {
    const script = document.createElement("script");
    script.id = "leaflet-js";
    script.src = ["https://unpkg.com", "/leaflet@1.9.4", "/dist/leaflet.js"].join("");
    document.head.appendChild(script);
  }
})();

let map = null;
let marker = null;

function classifyIpRisk(data) {
  const org = `${data.connection?.org || ""} ${data.connection?.isp || ""}`.toLowerCase();
  const connType = (data.connection?.type || "").toLowerCase();
  const anonymizerKeywords = [
    "tor", "exit", "vpn", "proxy", "mullvad", "nordvpn", "expressvpn",
    "protonvpn", "surfshark", "private internet access", "forprivacynet",
    "m247", "datacamp", "anonymous", "privacy"
  ];
  const cloudKeywords = [
    "amazon", "aws", "google", "microsoft", "azure", "digitalocean",
    "linode", "ovh", "hetzner", "vultr", "cloudflare", "hosting",
    "choopa", "contabo", "leaseweb"
  ];

  const isAnonymizer = anonymizerKeywords.some(k => org.includes(k));
  const isHosting = connType === "hosting" || cloudKeywords.some(k => org.includes(k));

  if (isAnonymizer) {
    return {
      level: "danger",
      shortLabel: "High Risk — Tor / VPN / Anonymizer",
      color: "var(--danger)",
      verdictTitle: "🔴 HIGH RISK — ANONYMIZER / VPN / TOR EXIT NODE",
      why: [
        `IP (${data.ip}) belongs to ${data.connection?.org || data.connection?.isp || "an anonymizer network"} (${data.country || "Unknown"}).`,
        "Traffic routed through Tor, public VPNs, or privacy relays hides the true origin of phishing, credential stuffing, and brute-force attacks."
      ],
      risk: "High likelihood of obfuscated or malicious traffic. Treat inbound logins or unsolicited email hops from this IP as untrusted."
    };
  }

  if (isHosting) {
    return {
      level: "warn",
      shortLabel: "Caution — Cloud / Data Centre / Hosting",
      color: "var(--warn)",
      verdictTitle: "🟡 PROCEED WITH CAUTION — CLOUD / HOSTING INFRASTRUCTURE",
      why: [
        `IP (${data.ip}) is hosted on cloud/data-centre infrastructure (${data.connection?.org || data.connection?.isp || "Hosting Provider"}, AS${data.connection?.asn || "?"}).`,
        "While legitimate websites and SaaS platforms use cloud servers, attackers also rent VPS/cloud instances to host phishing pages and rogue mail relays."
      ],
      risk: "Not an end-user residential connection. Always verify the domain or email verdict in Sections 1 & 2 before trusting."
    };
  }

  return {
    level: "safe",
    shortLabel: "Low Network Risk — ISP / Enterprise",
    color: "var(--ok)",
    verdictTitle: "🟢 LOW NETWORK RISK — STANDARD ISP / ENTERPRISE",
    why: [
      `IP (${data.ip}) is allocated to a standard telecommunications ISP or enterprise network (${data.connection?.org || data.connection?.isp || "ISP"}).`,
      "No Tor exit node, public VPN, or bulletproof hosting signatures detected in ASN metadata."
    ],
    risk: "Low network-level risk only — hacked servers or normal ISPs can still send phishing emails. Never trust a message if Sections 1 or 2 flag it as High Risk."
  };
}

function updateMap(lat, lon, popupText) {
  if (typeof L === "undefined") return;
  if (!map) {
    map = L.map("map").setView([lat, lon], 10);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);
    marker = L.marker([lat, lon]).addTo(map);
  } else {
    map.setView([lat, lon], 10);
    marker.setLatLng([lat, lon]);
  }
  marker.bindPopup(popupText).openPopup();
  setTimeout(() => map.invalidateSize(), 220);
}

document.getElementById("singleSection")?.addEventListener("toggle", (e) => {
  if (e.target.open && map) {
    setTimeout(() => map.invalidateSize(), 220);
  }
});

async function runSingleLookup(ipQuery) {
  const resultsEl = document.getElementById("singleResults");
  const verdictEl = document.getElementById("singleVerdictBanner");
  const downloadBtn = document.getElementById("downloadSingleBtn");

  resultsEl.classList.remove("hidden");
  verdictEl.className = "verdict-banner";
  verdictEl.innerHTML = `<div class="verdict-header">⏳ Enriching IP geolocation, ASN ownership &amp; threat posture...</div>`;

  document.getElementById("geoLocation").textContent = "Querying...";
  document.getElementById("geoCoords").textContent = "Querying...";
  document.getElementById("geoAsn").textContent = "Querying...";
  document.getElementById("geoRisk").textContent = "Analysing...";

  try {
    const data = await fetchIpIntel(ipQuery);
    if (!data.success) {
      verdictEl.className = "verdict-banner verdict-warn";
      verdictEl.innerHTML = `
        <div class="verdict-header">🟡 UNABLE TO ENRICH — INVALID OR PRIVATE IP</div>
        <div class="verdict-section-title">Why</div>
        <ul class="verdict-list"><li>${data.message || "The IP address is invalid, reserved, or internal (RFC1918)."}</li></ul>
      `;
      document.getElementById("geoLocation").textContent = data.message || "Invalid or private IP";
      return;
    }

    document.getElementById("ipInput").value = data.ip;
    const locText = `${data.city || "Unknown"}, ${data.region || ""} (${data.country})`;
    const coordsText = `${data.latitude.toFixed(4)}, ${data.longitude.toFixed(4)} • ${data.timezone?.id || "UTC"}`;
    const asnText = data.connection?.asn ? `AS${data.connection.asn} — ${data.connection.org || data.connection.isp}` : "Unknown ASN";

    document.getElementById("geoLocation").textContent = locText;
    document.getElementById("geoCoords").textContent = coordsText;
    document.getElementById("geoAsn").textContent = asnText;

    const risk = classifyIpRisk(data);
    const riskEl = document.getElementById("geoRisk");
    riskEl.textContent = risk.shortLabel;
    riskEl.style.color = risk.color;

    verdictEl.className = `verdict-banner verdict-${risk.level}`;
    verdictEl.innerHTML = `
      <div class="verdict-header">${risk.verdictTitle}</div>
      <div class="verdict-section-title">Why</div>
      <ul class="verdict-list">
        ${risk.why.map(w => `<li>${w}</li>`).join("")}
      </ul>
      <div class="verdict-section-title">Risk</div>
      <ul class="verdict-list">
        <li>${risk.risk}</li>
      </ul>
    `;

    updateMap(data.latitude, data.longitude, `<strong>${data.ip}</strong><br>${data.city}, ${data.country}`);

    const encodedIp = encodeURIComponent(data.ip);
    document.getElementById("pivotAbuse").href = ["https://abuseipdb.com", "/check/", encodedIp].join("");
    document.getElementById("pivotVt").href = ["https://virustotal.com", "/gui/ip-address/", encodedIp].join("");
    document.getElementById("pivotShodan").href = ["https://shodan.io", "/host/", encodedIp].join("");

    lastSingleIpReportText = [
      `🛡️ PhishGuard UK — Single IP Threat Enrichment`,
      `Target IP: ${defangText(data.ip)}`,
      `Checked: ${new Date().toUTCString()}`,
      `==================================`,
      `VERDICT: ${risk.verdictTitle}`,
      ``,
      `WHY:`,
      ...risk.why.map(w => `• ${w}`),
      ``,
      `RISK:`,
      `• ${risk.risk}`,
      ``,
      `GEOLOCATION & ASN INTELLIGENCE:`,
      `• Location: ${locText}`,
      `• Coordinates & Timezone: ${coordsText}`,
      `• ASN & Organisation: ${asnText}`,
      `• Classification: ${risk.shortLabel}`,
      ``,
      `EXTERNAL PIVOTS:`,
      `• AbuseIPDB: ${["https://abuseipdb.com", "/check/", encodedIp].join("")}`,
      `• VirusTotal: ${["https://virustotal.com", "/gui/ip-address/", encodedIp].join("")}`,
      `• Shodan: ${["https://shodan.io", "/host/", encodedIp].join("")}`,

      ``,
      `Analysed via PhishGuard UK (${window.location.origin})`
    ].join("\n");

    downloadBtn?.classList.remove("hidden");
  } catch {
    document.getElementById("geoLocation").textContent = "Network error while querying API";
  }
}

window.jumpToIpEnrich = function(ip) {
  const singleSec = document.getElementById("singleSection");
  if (singleSec) {
    singleSec.open = true;
    singleSec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  setTimeout(() => {
    runSingleLookup(ip);
  }, 120);
};

document.getElementById("lookupBtn")?.addEventListener("click", () => {
  const ip = document.getElementById("ipInput").value.trim();
  if (!ip) return alert("Enter an IP address first.");
  runSingleLookup(ip);
});

document.getElementById("myIpBtn")?.addEventListener("click", () => {
  runSingleLookup("");
});

document.getElementById("downloadSingleBtn")?.addEventListener("click", () => {
  if (!lastSingleIpReportText) return;
  downloadTxtFile(lastSingleIpReportText, `phishguard-ip-enrichment-${Date.now()}.txt`);
});

// SECTION 4: BULK SIEM / FIREWALL IP TRIAGE (UP TO 10 IPs)
// ============================================================
document.getElementById("bulkBtn")?.addEventListener("click", async () => {
  const raw = document.getElementById("bulkInput").value;
  const out = document.getElementById("bulkResults");
  const verdictEl = document.getElementById("bulkVerdictBanner");
  const tableWrap = document.getElementById("bulkTableWrap");
  const downloadBtn = document.getElementById("downloadBulkBtn");

  const ipv4Regex = /\b(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g;
  const ips = [...new Set(raw.match(ipv4Regex) || [])].slice(0, 10);

  if (!ips.length) return alert("No valid IPv4 addresses detected.");

  out.classList.remove("hidden");
  verdictEl.className = "verdict-banner";
  verdictEl.innerHTML = `<div class="verdict-header">⏳ Running bulk SIEM/Firewall enrichment on ${ips.length} IP(s)...</div>`;
  tableWrap.innerHTML = "";

  const results = await Promise.all(ips.map(ip => fetchIpIntel(ip).catch(() => ({ ip, success: false }))));

  let dangerCount = 0;
  let warnCount = 0;
  let safeCount = 0;
  const reportRows = [];

  const rowsHtml = results.map(r => {
    if (!r.success) {
      reportRows.push(`• ${defangText(r.ip)} — Lookup failed or reserved/private IP`);
      return `<tr><td><strong>${r.ip}</strong></td><td colspan="4">Lookup failed or private/reserved IP</td></tr>`;
    }
    const risk = classifyIpRisk(r);
    if (risk.level === "danger") dangerCount++;
    else if (risk.level === "warn") warnCount++;
    else safeCount++;

    const loc = `${r.city || "-"}, ${r.country || "-"}`;
    const asn = r.connection?.asn ? `AS${r.connection.asn} ${r.connection.org || ""}` : "-";
    reportRows.push(`• ${defangText(r.ip)} | ${loc} | ${asn} | ${risk.shortLabel}`);

    return `
      <tr>
        <td><strong>${r.ip}</strong></td>
        <td>${loc}</td>
        <td>${asn}</td>
        <td style="color:${risk.color}; font-weight:600;">${risk.shortLabel}</td>
        <td><button type="button" class="enrich-chip-btn" onclick="jumpToIpEnrich('${r.ip}')">Map ↗</button></td>
      </tr>
    `;
  }).join("");

  let batchLevel = "safe";
  let batchTitle = "🟢 BULK TRIAGE COMPLETE — LOW INFRASTRUCTURE RISK";
  if (dangerCount > 0) {
    batchLevel = "danger";
    batchTitle = `🔴 HIGH RISK DETECTED — ${dangerCount} ANONYMIZER / VPN / TOR IP(S) FOUND`;
  } else if (warnCount > 0) {
    batchLevel = "warn";
    batchTitle = `🟡 CAUTION — ${warnCount} CLOUD / HOSTING IP(S) REQUIRE VERIFICATION`;
  }

  verdictEl.className = `verdict-banner verdict-${batchLevel}`;
  verdictEl.innerHTML = `
    <div class="verdict-header">${batchTitle}</div>
    <div class="verdict-section-title">Batch Summary (${ips.length} Unique Public IPs)</div>
    <ul class="verdict-list">
      <li>High Risk (Tor/VPN/Proxy): <strong>${dangerCount}</strong> • Caution (Cloud/Hosting): <strong>${warnCount}</strong> • Low Risk (ISP/Enterprise): <strong>${safeCount}</strong></li>
      <li>Tap <strong>Map ↗</strong> on any row to inspect its exact coordinates and threat-intel pivots in Section 3.</li>
    </ul>
  `;

  tableWrap.innerHTML = `
    <table class="bulk-table">
      <thead>
        <tr>
          <th>IP Address</th>
          <th>Location</th>
          <th>ASN / Host</th>
          <th>Safety Verdict</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;

  lastBulkIpReportText = [
    `🛡️ PhishGuard UK — Bulk SIEM / Firewall IP Triage`,
    `Checked: ${new Date().toUTCString()}`,
    `==================================`,
    `VERDICT: ${batchTitle}`,
    `Summary: ${dangerCount} High Risk | ${warnCount} Cloud/Hosting | ${safeCount} Low Risk`,
    ``,
    `ENRICHED IP LIST:`,
    ...reportRows,
    ``,
    `Analysed via PhishGuard UK (${window.location.origin})`
  ].join("\n");

  downloadBtn?.classList.remove("hidden");
});

document.getElementById("downloadBulkBtn")?.addEventListener("click", () => {
  if (!lastBulkIpReportText) return;
  downloadTxtFile(lastBulkIpReportText, `phishguard-bulk-siem-triage-${Date.now()}.txt`);
});

// ============================================================
// DOWNLOAD, NATIVE SHARE SHEET & PWA INSTALL HANDLERS
// ============================================================
function downloadTxtFile(content, filename) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

let deferredPrompt = null;
const installBtn = document.getElementById("installAppBtn");

if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone) {
  installBtn?.classList.add("hidden");
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn?.classList.remove("hidden");
});

installBtn?.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === "accepted") {
    installBtn.classList.add("hidden");
  }
  deferredPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installBtn?.classList.add("hidden");
  deferredPrompt = null;
});

function attachShareButton(containerId, title) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.querySelector(".dynamic-share-btn")?.remove();

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn-secondary dynamic-share-btn";
  btn.style.marginTop = "14px";
  btn.textContent = "📤 Share Triage Report";

  btn.addEventListener("click", async () => {
    const clone = container.cloneNode(true);
    clone.querySelector(".dynamic-share-btn")?.remove();
    clone.querySelector("#map")?.remove();

    const reportLookup = {
      domainResults: lastDomainReportText,
      headerResults: lastHeaderReportText,
      singleResults: lastSingleIpReportText,
      bulkResults: lastBulkIpReportText
    };

    const shareText = reportLookup[containerId] || [
      `🛡️ PhishGuard UK — ${title}`,
      `Checked: ${new Date().toUTCString()}`,
      `----------------------------------`,
      clone.innerText.trim(),
      `\nAnalysed via PhishGuard UK (${window.location.origin})`
    ].join("\n");

    if (navigator.share) {
      try {
        await navigator.share({
          title: `PhishGuard UK — ${title}`,
          text: shareText
        });
      } catch {}
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
      const original = btn.textContent;
      btn.textContent = "✅ Report Copied to Clipboard!";
      setTimeout(() => { btn.textContent = original; }, 2500);
    }
  });

  container.appendChild(btn);
}

[
  { id: "domainResults", label: "Domain & Typosquatting Triage" },
  { id: "headerResults", label: "Email Header IP Triage" },
  { id: "singleResults", label: "Single IP Threat Enrichment" },
  { id: "bulkResults", label: "Bulk SIEM IP Triage" }
].forEach(({ id, label }) => {
  const el = document.getElementById(id);
  if (!el) return;

  new MutationObserver((mutations) => {
    if (mutations.every(m => [...m.addedNodes].some(n => n.classList?.contains("dynamic-share-btn")))) return;
    const isVisible = !el.classList.contains("hidden") && el.style.display !== "none";
    if (isVisible && el.innerText.trim().length > 0 && !el.querySelector(".dynamic-share-btn")) {
      attachShareButton(id, label);
    }
  }).observe(el, {
    attributes: true,
    attributeFilter: ["class", "style"],
    childList: true,
    characterData: true,
    subtree: true
  });
});
