import { initDiagrams } from "../diagrams/svg.js"

const API_BASE = "https://scoreboard-tailuge.vercel.app"

let timerStart = 0
let timerFrame = null
let lastTenth = -1
let closeTimeout = null
let currentCard = null

/**
 * Read the optional tableSize from a shot config's params and return it as a
 * query-string fragment (&tableSize=N). Returns "" for the default 10ft table.
 */
function tableSizeParam(cfg) {
  const size = cfg?.params?.tableSize
  const n = Number(size)
  return size !== undefined && Number.isFinite(n) && n !== 10
    ? `&tableSize=${n}`
    : ""
}

/** Hash data-json-shots → stable content-based position ID */
function positionId(card) {
  if (card.id) return card.id
  const svg = card.querySelector(".billiards-table")
  const s = svg?.dataset.jsonShots ?? ""
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i)
    h |= 0
  }
  const id = "p" + Math.abs(h).toString(36)
  card.id = id
  return id
}

/** Extract `state` query param from a replayUrl */
function extractState(replayUrl) {
  try {
    const url = new URL(replayUrl)
    return url.searchParams.get("state") ?? ""
  } catch {
    // Fallback: parse manually
    const m = replayUrl.match(/[?&]state=([^&]+)/)
    return m ? decodeURIComponent(m[1]) : ""
  }
}

/** Format seconds as ss.tenths (e.g. "12.5s") */
function formatTime(sec) {
  return sec.toFixed(1) + "s"
}

export const renderTrophy = (i) => ["🏆", "🥈", "🥉", "🎖️"][i] ?? ""

/** Render rankings list inside a card's .rankings div */
function renderRankings(card, entries) {
  const rankingsDiv = card.querySelector(".rankings")
  if (!rankingsDiv) return

  rankingsDiv.innerHTML = ""

  if (!entries || entries.length === 0) {
    rankingsDiv.innerHTML =
      '<h4>Rankings</h4><p class="rankings-empty">— No results yet —</p>'
    return
  }

  const h4 = document.createElement("h4")
  h4.textContent = "Rankings"
  rankingsDiv.appendChild(h4)

  const ol = document.createElement("ol")
  ol.className = "rankings-list"

  entries.forEach((entry, i) => {
    const li = document.createElement("li")
    li.title = "Watch replay"
    li.innerHTML =
      `<span class="rank">${renderTrophy(i)}</span>` +
      ` <span class="rank-name">${escapeHtml(entry.playerName)}</span>` +
      ` <span class="rank-time">${formatTime(entry.timeSec)}</span>` +
      ` <span class="rank-replay">▶</span>`
    li.addEventListener("click", () => {
      window.open(`${API_BASE}/api/speedrun-results/${entry.id}`, "_blank", "noopener")
    })
    ol.appendChild(li)
  })

  rankingsDiv.appendChild(ol)
}

function escapeHtml(s) {
  const div = document.createElement("div")
  div.textContent = s
  return div.innerHTML
}

/** Fetch all rankings from the API and render them into cards */
async function fetchRankings() {
  try {
    const res = await fetch(`${API_BASE}/api/speedrun-results`)
    if (!res.ok) {
      console.error("Failed to fetch rankings:", res.status)
      return
    }
    const results = await res.json()

    // Group by positionId
    const byPosition = {}
    for (const entry of results) {
      const pid = entry.positionId
      if (!byPosition[pid]) byPosition[pid] = []
      byPosition[pid].push(entry)
    }

    // Sort each group by timeSec ascending
    for (const pid of Object.keys(byPosition)) {
      byPosition[pid].sort((a, b) => a.timeSec - b.timeSec)
    }

    // Render top 3 per card
    document.querySelectorAll(".speedrun-card").forEach((card) => {
      const pid = positionId(card)
      const entries = (byPosition[pid] || []).slice(0, 3)
      renderRankings(card, entries)
    })
  } catch (err) {
    console.error("Error fetching rankings:", err)
  }
}

/** Submit a result to the API and update the card's rankings */
async function submitResult(card, playerName, timeSec, ruleType, replayUrl) {
  const pid = positionId(card)
  const state = extractState(replayUrl)

  try {
    const res = await fetch(`${API_BASE}/api/speedrun-results`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        positionId: pid,
        playerName,
        timeSec,
        ruleType,
        state,
      }),
    })

    if (!res.ok) {
      console.error("Failed to submit result:", res.status)
      return null
    }

    // Response is the updated top entries for this position
    const updated = await res.json()
    renderRankings(card, updated.slice(0, 3))

    // Find this player's rank in the updated list
    const myEntry = updated.find(
      (e) =>
        e.playerName === playerName && Math.abs(e.timeSec - timeSec) < 0.01
    )
    return myEntry ? updated.indexOf(myEntry) + 1 : null
  } catch (err) {
    console.error("Error submitting result:", err)
    return null
  }
}

export function initSpeedrun() {
  const params = new URLSearchParams(window.location.search)
  const playerName = params.get("userName") ?? "Anon"

  // Save original query string for passthrough to game (strip leading ?)
  const passThrough = window.location.search.replace(/^\?/, "&")

  initDiagrams()

  const overlay = document.getElementById("gameOverlay")
  const iframe = document.getElementById("gameIframe")
  const closeBtn = document.getElementById("closeGame")
  const timerDisplay = document.getElementById("timerDisplay")
  const resultModal = document.getElementById("resultModal")
  const resultTitle = document.getElementById("resultTitle")
  const resultBody = document.getElementById("resultBody")
  const resultOkBtn = document.getElementById("resultOkBtn")

  // --- Play button: open iframe overlay ---
  document.querySelectorAll(".speedrun-card").forEach((card) => {
    const svg = card.querySelector(".billiards-table")
    const btn = card.querySelector(".play-btn")
    if (!svg || !btn) return

    btn.addEventListener("click", () => {
      let configs
      try {
        configs = JSON.parse(svg.dataset.jsonShots)
      } catch {
        console.error("Failed to parse data-json-shots")
        return
      }
      const config = configs[0]
      const init = JSON.stringify(
        config.balls.flatMap((b) => [b.pos.x, b.pos.y])
      )
      const initShot = JSON.stringify(config.shot)
      const url =
        `../index.html?ruletype=${config.ruleType}` +
        `&speedrun&practice` +
        `&init=${encodeURIComponent(init)}` +
        `&initShot=${encodeURIComponent(initShot)}` +
        tableSizeParam(config) +
        passThrough

      // Cancel any pending close so we don't wipe the new iframe
      if (closeTimeout) {
        clearTimeout(closeTimeout)
        closeTimeout = null
      }
      overlay.classList.remove("closing")
      currentCard = card
      history.pushState({ speedrun: true }, "")
      iframe.src = url
      overlay.classList.add("active")
      document.body.classList.add("playing")
      startTimer()
    })
  })

  // --- Close button ---
  if (closeBtn) {
    closeBtn.addEventListener("click", closeOverlay)
  }

  // --- Back button: close overlay instead of navigating away ---
  window.addEventListener("popstate", () => {
    if (overlay.classList.contains("active")) {
      closeOverlay()
    }
  })

  // --- Result modal (fail + success) ---

  function showResultModal(type, data) {
    resultModal.className = type // "fail" or "success"

    if (type === "success") {
      resultTitle.textContent = "Speedrun Cleared!"
      resultBody.innerHTML =
        `Time: ${data.elapsed.toFixed(1)}s<br>` +
        `Rank: ${data.rank ?? "Too Slow"}`
    } else {
      resultTitle.textContent = "Attempt Failed"
      resultBody.innerHTML =
        `${data.reason}<br>@ ${data.elapsed.toFixed(1)} seconds`
    }

    resultModal.classList.add("active")
  }

  function hideResultModal() {
    resultModal.classList.remove("active")
  }

  resultOkBtn.addEventListener("click", hideResultModal)

  // --- postMessage: game result ---
  window.addEventListener("message", async (event) => {
    if (event.data.type !== "speedrun-result") return

    const { status, matchResult, replayUrl, reason } = event.data
    const elapsed = stopTimer()
    const card = currentCard

    if (status === "fail") {
      closeOverlay()
      showResultModal("fail", { elapsed, reason })
      return
    }

    closeOverlay()

    if (status === "complete" && card) {
      // Show modal immediately with placeholder, then update after API POST
      showResultModal("success", {
        elapsed,
        matchResult,
        replayUrl,
        rank: "submitting…",
      })

      // Extract ruleType from the card's SVG
      const svg = card.querySelector(".billiards-table")
      let ruleType = matchResult?.ruleType ?? "nineball"
      if (svg) {
        try {
          const configs = JSON.parse(svg.dataset.jsonShots)
          ruleType = configs[0].ruleType ?? ruleType
        } catch {
          // keep default
        }
      }

      // Submit to API and update rank in the already-visible modal
      const rank = await submitResult(
        card,
        playerName,
        elapsed,
        ruleType,
        replayUrl
      )

      if (rank !== null) {
        resultBody.innerHTML =
          `Time: ${elapsed.toFixed(1)}s<br>` +
          `Rank: ${rank}`
      } else {
        resultBody.innerHTML =
          `Time: ${elapsed.toFixed(1)}s<br>` +
          `Rank: Too Slow`
      }
    } else {
      showResultModal("success", { elapsed, matchResult, replayUrl })
    }
  })

  // --- Timer helpers ---
  // rAF pauses in background tabs and runs once per frame. Only write when the
  // shown tenth changes, so the DOM changes about 10 times a second.
  function paintTimer(elapsedSec) {
    const tenth = Math.floor(elapsedSec * 10)
    if (tenth === lastTenth) return
    lastTenth = tenth
    timerDisplay.textContent = `${Math.floor(tenth / 10)}.${tenth % 10}s`
  }

  function startTimer() {
    if (timerFrame !== null) stopTimer()
    timerStart = performance.now()
    lastTenth = 0
    timerDisplay.textContent = "0.0s"
    const tick = () => {
      paintTimer((performance.now() - timerStart) / 1000)
      timerFrame = requestAnimationFrame(tick)
    }
    timerFrame = requestAnimationFrame(tick)
  }

  function stopTimer() {
    if (timerFrame !== null) {
      cancelAnimationFrame(timerFrame)
      timerFrame = null
    }
    return (performance.now() - timerStart) / 1000
  }

  function closeOverlay() {
    stopTimer()
    if (closeTimeout) {
      clearTimeout(closeTimeout)
    }
    overlay.classList.add("closing")
    document.body.classList.remove("playing")
    closeTimeout = setTimeout(() => {
      overlay.classList.remove("active", "closing")
      iframe.src = ""
      closeTimeout = null
    }, 300)
    currentCard = null
  }

  // --- Icons on each card diagram (share + practice) following exam.html pattern ---
  document.querySelectorAll(".speedrun-card .billiards-table").forEach((svg) => {
    const card = svg.closest(".speedrun-card")

    // Wrap SVG in a positioned container so icons sit on the diagram, not the card
    const wrapper = document.createElement("div")
    wrapper.style.position = "relative"
    wrapper.style.display = "block"
    svg.parentElement.insertBefore(wrapper, svg)
    wrapper.appendChild(svg)

    // Share button (🔗) — copy/share current URL + ?run=id
    const shareBtn = document.createElement("button")
    shareBtn.textContent = "\uD83D\uDD17"
    shareBtn.className = "icon-btn share-btn"
    shareBtn.style.cssText =
      "position:absolute;bottom:4%;right:5%;font-size:16px;cursor:pointer;z-index:10;opacity:0.6;filter:grayscale(1);background:none;border:none;padding:0;line-height:1"
    shareBtn.title = "Copy share link"
    shareBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      const pid = positionId(card)
      const url = location.origin + location.pathname + "?run=" + pid
      if (navigator.share) {
        navigator.share({ url }).catch(() => {})
      } else {
        navigator.clipboard.writeText(url).then(() => {
          shareBtn.textContent = "\u2705"
          shareBtn.style.filter = "none"
          shareBtn.style.opacity = "1"
          setTimeout(() => {
            shareBtn.textContent = "\uD83D\uDD17"
            shareBtn.style.filter = "grayscale(1)"
            shareBtn.style.opacity = "0.6"
          }, 1500)
        }).catch(() => {})
      }
    })
    wrapper.appendChild(shareBtn)

    // Practice button (🔧) — open in practice.html with the shot setup
    const practiceBtn = document.createElement("button")
    practiceBtn.textContent = "\uD83D\uDD27"
    practiceBtn.className = "icon-btn practice-btn"
    practiceBtn.style.cssText =
      "position:absolute;bottom:4%;right:10%;font-size:16px;cursor:pointer;z-index:10;opacity:0.6;filter:grayscale(1);background:none;border:none;padding:0;line-height:1"
    practiceBtn.title = "Open in practice view"
    practiceBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      let configs
      try {
        configs = JSON.parse(svg.dataset.jsonShots)
      } catch {
        return
      }
      const config = configs[0]
      const init = JSON.stringify(
        config.balls.flatMap((b) => [b.pos.x, b.pos.y])
      )
      const p = new URLSearchParams()
      p.set("ruletype", config.ruleType)
      p.set("init", init)
      window.open("../practice.html?" + p + tableSizeParam(config), "_blank")
    })
    wrapper.appendChild(practiceBtn)
  })

  // Fetch rankings on page load
  fetchRankings()
}
