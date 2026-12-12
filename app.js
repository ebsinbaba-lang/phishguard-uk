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

async function queryDoH(domain, type) {
  const endpoint = ["https://cloudflare-dns.com", "/dns-query?name="].join("");
  const res = await fetch(`${endpoint}${encodeURIComponent(domain)}&type=${type}`, {
    headers: { Accept: "application/dns-json" }
  });
  return res.json();
}

async function lookupIP(ip) {
  try {
    const endpoint = ["https://ipwho.is", "/"].join("");
    const res = await fetch(`${endpoint}${encodeURIComponent(ip)}`);
    const data = await res.json();
    if (!data.success) return `${ip} (Lookup unavailable)`;
    const asn = data.connection?.asn ? `AS${data.connection.asn} ${data.connection.org || ""}` : "Unknown ASN";
    return `${ip} — ${data.city || "Unknown"}, ${data.country || "Unknown"} (${asn})`;
  } catch {
    return `${ip} (Network error)`;
  }
}

document.getElementById("analyseDomainBtn").addEventListener("click", async () => {
  const suspect = cleanDomain(document.getElementById("suspectDomain").value);
  const genuine = cleanDomain(document.getElementById("genuineDomain").value);
  if (!suspect) return alert("Please enter a suspect domain to analyse.");

  const resultsEl = document.getElementById("domainResults");
  resultsEl.classList.remove("hidden");

  const typoEl = document.getElementById("typoScore");
  const ageEl = document.getElementById("rdapAge");
  const regEl = document.getElementById("rdapRegistrar");
  const ipEl = document.getElementById("ipLocation");
  const dnsList = document.getElementById("dnsList");

  ageEl.textContent = "Querying RDAP...";
  regEl.textContent = "Querying RDAP...";
  ipEl.textContent = "Resolving IP...";
  dnsList.innerHTML = "<li>Querying DNS records...</li>";

  // 1. Typosquatting Check
  if (genuine) {
    if (suspect === genuine) {
      typoEl.textContent = "Exact Match (0 edits)";
      typoEl.style.color = "var(--ok)";
    } else {
      const dist = levenshtein(suspect, genuine);
      const containsBrand = suspect.includes(genuine.split(".")[0]);
      if (dist <= 3 || containsBrand) {
        typoEl.textContent = `HIGH RISK (${dist} edits from ${genuine})`;
        typoEl.style.color = "var(--danger)";
      } else {
        typoEl.textContent = `Distinct Domain (${dist} edits)`;
        typoEl.style.color = "var(--warn)";
      }
    }
  } else {
    typoEl.textContent = "Enter genuine domain to compare";
    typoEl.style.color = "var(--muted)";
  }

  // 2. RDAP Domain Age & Registrar
  try {
    const rdapBase = ["https://rdap.org", "/domain/"].join("");
    const rdapRes = await fetch(`${rdapBase}${encodeURIComponent(suspect)}`);
    if (!rdapRes.ok) throw new Error("RDAP not found");
    const rdap = await rdapRes.json();
    const regEvent = (rdap.events || []).find(e => e.eventAction === "registration");
    if (regEvent?.eventDate) {
      const created = new Date(regEvent.eventDate);
      const daysOld = Math.floor((Date.now() - created.getTime()) / (1000 * 60 * 60 * 24));
      ageEl.textContent = `${created.toISOString().split("T")[0]} (${daysOld} days old)`;
      ageEl.style.color = daysOld < 30 ? "var(--danger)" : "var(--ok)";
    } else {
      ageEl.textContent = "Unavailable";
    }
    const registrarEntity = (rdap.entities || []).find(e => (e.roles || []).includes("registrar"));
    const vcardName = registrarEntity?.vcardArray?.[1]?.find(v => v[0] === "fn")?.[3];
    regEl.textContent = vcardName || "Not disclosed";
  } catch {
    ageEl.textContent = "RDAP unavailable for TLD";
    regEl.textContent = "Unknown";
  }

  // 3. DNS-over-HTTPS (A, NS, TXT/SPF, DMARC)
  try {
    const [aData, nsData, txtData, dmarcData] = await Promise.all([
      queryDoH(suspect, "A"),
      queryDoH(suspect, "NS"),
      queryDoH(suspect, "TXT"),
      queryDoH(`_dmarc.${suspect}`, "TXT")
    ]);

    const aRecords = (aData.Answer || []).filter(r => r.type === 1).map(r => r.data);
    const nsRecords = (nsData.Answer || []).map(r => r.data);
    const spfRecord = (txtData.Answer || []).map(r => r.data).find(t => t.includes("v=spf1"));
    const dmarcRecord = (dmarcData.Answer || []).map(r => r.data).find(t => t.includes("v=DMARC1"));

    dnsList.innerHTML = `
      <li><strong>A Records:</strong> ${aRecords.length ? aRecords.join(", ") : "None found"}</li>
      <li><strong>Nameservers (NS):</strong> ${nsRecords.length ? nsRecords.join(", ") : "None found"}</li>
      <li><strong>SPF Policy:</strong> ${spfRecord ? `<code>${spfRecord}</code>` : "⚠️ Missing SPF record"}</li>
      <li><strong>DMARC Policy:</strong> ${dmarcRecord ? `<code>${dmarcRecord}</code>` : "⚠️ Missing DMARC record"}</li>
    `;
    if (aRecords.length) {
      ipEl.textContent = await lookupIP(aRecords[0]);
    } else {
      ipEl.textContent = "No A record resolved";
    }
  } catch {
    dnsList.innerHTML = "<li>DNS lookup failed.</li>";
    ipEl.textContent = "Lookup failed";
  }
});

document.getElementById("parseHeadersBtn").addEventListener("click", async () => {
  const raw = document.getElementById("rawHeaders").value;
  const out = document.getElementById("headerResults");
  if (!raw.trim()) return alert("Paste raw email headers first.");

  const ipv4Regex = /\b(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g;
  const matches = [...new Set(raw.match(ipv4Regex) || [])].filter(ip => {
    return !/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip);
  });

  out.classList.remove("hidden");
  if (!matches.length) {
    out.innerHTML = "<p>No public IPv4 addresses found in headers.</p>";
    return;
  }
  out.innerHTML = "<p>Enriching extracted public IPs...</p>";
  const enriched = await Promise.all(matches.slice(0, 8).map(ip => lookupIP(ip)));
  out.innerHTML = enriched.map(line => `<div class="ip-item">${line}</div>`).join("");
});

// PWA Install & Share Report
// Register Service Worker for PWA installability

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
let deferredPrompt = null;
const installBtn = document.getElementById('installAppBtn');

// Hide button if already running in standalone/installed mode
if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
  installBtn?.classList.add('hidden');
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn?.classList.remove('hidden');
});

installBtn?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === 'accepted') {
    installBtn.classList.add('hidden');
  }
  deferredPrompt = null;
});

window.addEventListener('appinstalled', () => {
  installBtn?.classList.add('hidden');
  deferredPrompt = null;
});

// Native Share Sheet (WhatsApp, Gmail, Messages, etc.) + Clipboard Fallback
function attachShareButton(containerId, title) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.querySelector('.dynamic-share-btn')?.remove();

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-secondary dynamic-share-btn';
  btn.style.marginTop = '14px';
  btn.textContent = '📤 Share Triage Report';

  btn.addEventListener('click', async () => {
    const clone = container.cloneNode(true);
    clone.querySelector('.dynamic-share-btn')?.remove();

    const shareText = [
      `🛡️ PhishGuard UK — ${title}`,
      `Checked: ${new Date().toUTCString()}`,
      `----------------------------------`,
      clone.innerText.trim(),
      `\nAnalysed via PhishGuard UK (${window.location.origin})`
    ].join('\n');

    if (navigator.share) {
      try {
        await navigator.share({
          title: `PhishGuard UK — ${title}`,
          text: shareText
        });
      } catch (err) {
        // User cancelled share sheet
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
      const original = btn.textContent;
      btn.textContent = '✅ Report Copied to Clipboard!';
      setTimeout(() => { btn.textContent = original; }, 2500);
    }
  });

  container.appendChild(btn);
}

['domainResults', 'headerResults'].forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const label = id === 'domainResults' ? 'Domain & Typosquatting Triage' : 'Email Header IP Triage';

  new MutationObserver((mutations) => {
    if (mutations.every(m => [...m.addedNodes].some(n => n.classList?.contains('dynamic-share-btn')))) return;
    const isVisible = !el.classList.contains('hidden') && el.style.display !== 'none';
    if (isVisible && el.innerText.trim().length > 0 && !el.querySelector('.dynamic-share-btn')) {
      attachShareButton(id, label);
    }
  }).observe(el, {
    attributes: true,
    attributeFilter: ['class', 'style'],
    childList: true,
    characterData: true,
    subtree: true
  });
});
