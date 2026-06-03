// AUTO-GENERATED prod popup runtime (summarizer). Do not edit by hand.
"use strict";
const CFG = {"brand":"QuickGist","glyph16":"<svg width=\"16\" height=\"16\" viewBox=\"0 0 128 128\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"#fff\"><rect x=\"38\" y=\"42\" width=\"52\" height=\"7\" rx=\"3.5\"/><rect x=\"38\" y=\"58\" width=\"52\" height=\"7\" rx=\"3.5\"/><rect x=\"38\" y=\"74\" width=\"30\" height=\"7\" rx=\"3.5\"/></g></svg>","glyph28":"<svg width=\"28\" height=\"28\" viewBox=\"0 0 128 128\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"#fff\"><rect x=\"38\" y=\"42\" width=\"52\" height=\"7\" rx=\"3.5\"/><rect x=\"38\" y=\"58\" width=\"52\" height=\"7\" rx=\"3.5\"/><rect x=\"38\" y=\"74\" width=\"30\" height=\"7\" rx=\"3.5\"/></g></svg>","icons":{"gear":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 6.8 19.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H2a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.7 6.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H10a1.6 1.6 0 0 0 1-1.5V2a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V8a1.6 1.6 0 0 0 1.5 1H22a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z\"/></svg>","arrow":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg>","alert":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.3 3.8 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.8a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/></svg>","clock":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>","copy":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M5 15V5a2 2 0 0 1 2-2h10\"/></svg>","check":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 12l5 5L20 6\"/></svg>"},"cta":"Summarize","apiBase":"https://admin.homenestora.com/microproducts","product":"summarize","emptyTitle":"Summarize this page","emptySub":"Turn any long article into a clear TL;DR and key points — in one click.","errTitle":"Couldn't read this page","errSub":"Open a regular web page with text and try again.","limitTitle":"Daily limit reached","limitSub":"You've used today's free summaries. Try again tomorrow.","loadingTitle":"Summarizing…","maxChars":24000};

const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function head(meta) {
  return '<div class="pop__head"><span class="gl">' + CFG.glyph16 + '</span>' +
    '<span class="nm">' + esc(CFG.brand) + '</span>' +
    '<span class="pop__meta">' + (meta ? esc(meta) : "") + '</span></div>';
}
function foot(disabled, mode) {
  if (mode === "copy") {
    return '<div class="pop__foot"><button class="pbtn" id="copy">' +
      CFG.icons.copy + ' Copy summary</button></div>';
  }
  return '<div class="pop__foot"><button class="pbtn' + (disabled ? " dis" : "") + '" id="go">' +
    CFG.icons.arrow + ' ' + esc(CFG.cta) + '</button></div>';
}
function wrap(meta, bodyHtml, disabled, mode) {
  return '<div class="pop">' + head(meta) + '<div class="pop__body">' + bodyHtml + '</div>' + foot(disabled, mode) + '</div>';
}
function stateEmpty() {
  const steps = '<div class="steps">' +
    '<div class="step"><span class="n">1</span><span class="tx">Open any article or long page</span></div>' +
    '<div class="step"><span class="n">2</span><span class="tx">Hit <b>' + esc(CFG.cta) + '</b> below</span></div>' +
    '<div class="step"><span class="n">3</span><span class="tx">Read the gist in seconds</span></div></div>';
  return wrap("", '<div class="state"><span class="ic ic--brand">' + CFG.glyph28 + '</span>' +
    '<div class="st">' + esc(CFG.emptyTitle) + '</div>' +
    '<div class="ss">' + esc(CFG.emptySub) + '</div>' + steps + '</div>', false);
}
function stateLoading() {
  const skel = '<div class="skel skel--sm"></div><div class="skel"></div><div class="skel"></div><div class="skel skel--sm"></div><div class="skel"></div>';
  return wrap("…", '<div class="banner">' + esc(CFG.loadingTitle) + '</div>' + skel, true);
}
function stateError(title, sub) {
  return wrap("", '<div class="state state--err"><span class="ic">' + CFG.icons.alert + '</span>' +
    '<div class="st">' + esc(title) + '</div><div class="ss">' + esc(sub) + '</div></div>', false);
}
function stateLimit() {
  return wrap("", '<div class="state"><span class="ic">' + CFG.icons.clock + '</span>' +
    '<div class="st">' + esc(CFG.limitTitle) + '</div><div class="ss">' + esc(CFG.limitSub) + '</div></div>', false);
}
function stateResult(data) {
  lastData = data;
  const min = data && data.readMin ? data.readMin : 0;
  const banner = '<div class="banner">TL;DR' + (min > 0 ? (' · saved you ~' + min + ' min of reading') : '') + '</div>';
  const lead = data.summary ? '<div class="lead">' + esc(data.summary) + '</div>' : '';
  const pts = Array.isArray(data.points) ? data.points : [];
  const kp = pts.length
    ? '<div class="group">Key points<span class="cnt">' + pts.length + '</span></div>' +
      pts.map((p) => '<div class="kpt"><i></i><span>' + esc(p) + '</span></div>').join("")
    : '';
  const words = data && data.words ? (Number(data.words).toLocaleString("en-US") + " words") : "summary";
  return wrap(words, banner + lead + kp, false, "copy");
}

const root = document.getElementById("app") || document.body;
let lastData = null;
function render(html) { root.innerHTML = html; bind(); }
function bind() {
  const go = document.getElementById("go");
  if (go) go.addEventListener("click", run);
  const cp = document.getElementById("copy");
  if (cp) cp.addEventListener("click", copyResult);
}
async function copyResult() {
  if (!lastData) return;
  const pts = Array.isArray(lastData.points) ? lastData.points : [];
  const text = [lastData.summary || "", pts.map(function (p) { return "• " + p; }).join("\n")]
    .filter(Boolean).join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
    const cp = document.getElementById("copy");
    if (cp) {
      cp.innerHTML = CFG.icons.check + " Copied";
      setTimeout(function () {
        const b = document.getElementById("copy");
        if (b) b.innerHTML = CFG.icons.copy + " Copy summary";
      }, 1500);
    }
  } catch (e) {}
}

async function getInstallId() {
  try {
    const got = await chrome.storage.local.get("installId");
    if (got && typeof got.installId === "string" && got.installId.length >= 8) return got.installId;
  } catch (e) {}
  const id = (crypto.randomUUID ? crypto.randomUUID() : ("id-" + Date.now() + "-" + Math.random().toString(36).slice(2)));
  try { await chrome.storage.local.set({ installId: id }); } catch (e) {}
  return id;
}

async function getPageText() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  const tab = tabs && tabs[0];
  if (!tab || !tab.id) throw new Error("no-tab");
  const res = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      // Берём видимый текст основного контента; режем скрипты/служебное.
      const pick = document.querySelector("article, main, [role=main]") || document.body;
      const t = (pick && pick.innerText) ? pick.innerText : (document.body ? document.body.innerText : "");
      return t.replace(/\s+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, 24000);
    },
  });
  const text = res && res[0] && typeof res[0].result === "string" ? res[0].result : "";
  return text;
}

let busy = false;
async function run() {
  if (busy) return;
  busy = true;
  render(stateLoading());
  try {
    const text = await getPageText();
    if (!text || text.length < 200) { render(stateError("Not enough text here", "Open an article with more text and try again.")); busy = false; return; }
    const installId = await getInstallId();
    const resp = await fetch(CFG.apiBase + "/api/ai/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text.slice(0, CFG.maxChars), installId: installId, product: CFG.product }),
    });
    if (resp.status === 429) { render(stateLimit()); busy = false; return; }
    if (!resp.ok) { render(stateError(CFG.errTitle, CFG.errSub)); busy = false; return; }
    const data = await resp.json();
    if (!data || !data.summary) { render(stateError("Couldn't summarize this page", "There wasn't enough readable text.")); busy = false; return; }
    render(stateResult(data));
  } catch (e) {
    render(stateError(CFG.errTitle, CFG.errSub));
  }
  busy = false;
}

render(stateEmpty());
