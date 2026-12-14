// THEIA prototype app: speech, vibration, gestures, the guidance loop, and the tester's simulator.
// Routing and command parsing live in engine.js; the building map in map.js.

const $ = id => document.getElementById(id)
const phone = $('phone')
const SR = window.SpeechRecognition || window.webkitSpeechRecognition

const PRESETS = {
  S1: { user: 'Stevie', here: 'sp220', mode: 'fast', label: 'S1 Stevie: step-by-step',
    says: ['Take me to Spark 233', 'Yes', '1', 'Repeat', 'Where am I?'] },
  S2: { user: 'Alfred', here: 'sp210', mode: 'fast', label: 'S2 Alfred: off route + help',
    says: ['Take me to the Spark elevator', 'Yes', '1', '2', 'Yes', 'This way is blocked', 'Help', 'Text caretaker', 'Yes', 'Cancel'] },
  S3: { user: 'Mark', here: 'tf239', mode: 'fast', noStairs: true, label: 'S3 Mark: elevator',
    says: ['Lead me to TFLO 131 via elevator', 'Yes', '1', 'Where am I?'] },
  S4: { user: 'Elena', here: 'tf120', mode: 'comfortable', label: 'S4 Elena: settings + modes',
    says: ["I'm heading to lunch at the cafeteria", 'Yes', '1', 'THEIA, louder', 'Instructions every 10 seconds', 'Remove Bella from my contacts', 'Open settings', 'Fast mode'] },
}
const MODE_TEXT = {
  fast: 'I will take the route with the least walking time.',
  safe: 'I will avoid stairs and known obstacles.',
  comfortable: 'I will use fewer turns and avoid busy areas.',
}
const BUZZ = { short: [150], long: [700], three: [150, 120, 150, 120, 150], strong: [800, 150, 800, 150, 800] }
const SCREENS = { home: 'Screen 1 · Voice Home', confirm: 'Screen 1 · Voice Home', choose: 'Screen 1 · Voice Home',
  nav: 'Screen 2 · Navigation', elevator: 'Screen 2 · Navigation', offroute: 'Screen 3 · Off route', help: 'Screen 4 · Help', fall: 'Screen 4 · Help (fall check)' }

let S // all app state; reset by load()
const timers = {}
const setT = (name, ms, fn) => { clearTimeout(timers[name]); timers[name] = setTimeout(fn, ms) }
const clearT = name => { clearInterval(timers[name]); delete timers[name] }

function load(key) {
  const p = PRESETS[key]
  Object.keys(timers).forEach(clearT)
  if (window.speechSynthesis) speechSynthesis.cancel()
  S = {
    preset: key, user: p.user, here: p.here, heading: null,
    settings: { volume: 0.7, rate: 1, interval: 15, vibration: 'high', mode: p.mode },
    caretaker: { pin: '1234', unlocked: false, name: 'Bella', phone: '(509) 555-0142', fall: true, noStairs: !!p.noStairs, mode: p.mode },
    screen: 'home', settingsOpen: false, closed: new Set(), captions: [], route: null, routes: [],
    trip: null, pending: null, m: 0, step: 0, k: 1, walking: false, autoWalk: true, stopped: false,
    lastInstruction: '', lastSpokeAt: 0, lastKnown: null, resume: null, ask: null, count: 0, listening: false,
    arrived: null, sentAt: null, calling: null, policeQ: null,
  }
  $('log').innerHTML = ''
  log('sim', `Loaded ${p.label}. ${p.user} is at ${N[p.here].name}.`)
  $('chips').innerHTML = ''
  for (const t of p.says) $('chips').append(btn(t, () => handle(t)))
  document.querySelectorAll('#presets button').forEach(b => b.classList.toggle('on', b.dataset.key === key))
  syncSettings()
  say('THEIA is ready. Where would you like to go?')
}

// ---------- Output: speech, vibration, log ----------

function say(text, urgent = false, onEnd) {
  if (urgent && window.speechSynthesis) speechSynthesis.cancel()
  S.captions = [S.captions[S.captions.length - 1], text].filter(Boolean)
  S.lastSpokeAt = Date.now()
  log('theia', text)
  render()
  let done = false
  const fire = () => { if (!done && onEnd) { done = true; onEnd() } }
  if (onEnd) setTimeout(fire, 1500 + text.split(' ').length * 450 / S.settings.rate) // in case the browser never reports the end
  if (!window.speechSynthesis) return fire()
  // One utterance per sentence: Chrome cuts off long utterances with some voices.
  const parts = text.split(/(?<=[.?!])\s+/)
  parts.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p)
    u.lang = 'en-US'; u.volume = S.settings.volume; u.rate = S.settings.rate
    if (i === parts.length - 1) u.onend = fire
    speechSynthesis.speak(u)
  })
}

function buzz(kind) {
  log('buzz', `${kind} vibration`)
  phone.classList.remove('buzz'); void phone.offsetWidth; phone.classList.add('buzz')
  $('buzzLabel').hidden = false; $('buzzLabel').textContent = `Vibration: ${kind}`
  setT('buzzLabel', 1200, () => { $('buzzLabel').hidden = true; phone.classList.remove('buzz') })
  const v = S.settings.vibration
  if (v === 'off' || !navigator.vibrate) return
  navigator.vibrate(BUZZ[kind].map((ms, i) => (i % 2 || v === 'high') ? ms : Math.round(ms / 2)))
}

function log(who, text) {
  const li = document.createElement('li')
  li.className = who
  li.innerHTML = `<span class="who"></span> `
  li.firstChild.textContent = { theia: 'THEIA', you: 'User', buzz: 'Buzz', sms: 'SMS', call: 'Call', sim: 'Tester', sensor: 'Sensor', system: 'System' }[who] || who
  li.append(text)
  $('log').prepend(li)
}

function btn(label, fn) {
  const b = document.createElement('button')
  b.type = 'button'; b.textContent = label; b.onclick = fn
  return b
}

// ---------- Input: voice and gestures ----------

function listen() {
  if (!SR) return say('Voice input is not available in this browser. Use the command box in the tester panel.')
  if (window.speechSynthesis) speechSynthesis.cancel()
  const rec = new SR()
  rec.lang = 'en-US'
  rec.onresult = e => handle(e.results[0][0].transcript)
  rec.onerror = e => log('system', `Voice input: ${e.error}`)
  rec.onend = () => { S.listening = false; render() }
  S.listening = true; render()
  rec.start()
}

function gesture(kind) {
  log('you', { double: '(double-tap)', double2: '(two-finger double-tap)', hold2: '(two-finger hold)' }[kind])
  if (kind === 'double2') return H.whereAmI()
  if (kind === 'hold2') return H.help()
  if (S.screen === 'confirm' || S.ask === 'police') return H.yes()
  if (S.screen === 'choose') return H.number({ n: 1 })
  H.repeat()
}

let tapTimer = null, holdTimer = null, twoTaps = 0, twoTimer = null, ignoreClick = false, askedMotion = false
phone.addEventListener('touchstart', e => {
  if (e.touches.length !== 2) return
  ignoreClick = true
  holdTimer = setTimeout(() => { holdTimer = null; gesture('hold2') }, 2000)
}, { passive: true })
phone.addEventListener('touchend', () => {
  if (holdTimer) {
    clearTimeout(holdTimer); holdTimer = null
    twoTaps++; clearTimeout(twoTimer); twoTimer = setTimeout(() => { twoTaps = 0 }, 450)
    if (twoTaps === 2) { twoTaps = 0; gesture('double2') }
  }
  setTimeout(() => { ignoreClick = false }, 500)
})
// The whole phone is one Talk button (#talk). Answers on screen are shown, not tapped: you say them.
$('talk').addEventListener('click', () => {
  if (!askedMotion && typeof DeviceMotionEvent !== 'undefined' && DeviceMotionEvent.requestPermission) {
    askedMotion = true; DeviceMotionEvent.requestPermission().catch(() => {})
  }
  if (ignoreClick) return
  if (tapTimer) { clearTimeout(tapTimer); tapTimer = null; return gesture('double') }
  tapTimer = setTimeout(() => { tapTimer = null; listen() }, 300)
})

// Settings open only after a 2-second hold, so a stray tap can't open them. Sliding off the button
// cancels the hold (WCAG 2.5.2). Keyboard and screen-reader activation, and "open settings", are deliberate already.
const gear = $('gear')
let gearTimer = null, gearHeld = false
const gearStop = () => { clearTimeout(gearTimer); gearTimer = null; gear.classList.remove('holding') }
gear.onpointerdown = e => {
  if (S.settingsOpen || e.button > 0) return
  gear.releasePointerCapture(e.pointerId) // touch captures the pointer; release it so sliding off fires pointerleave
  gear.classList.add('holding')
  gearTimer = setTimeout(() => { gearStop(); gearHeld = true; buzz('short'); H.settings() }, 2000)
}
gear.onpointerup = () => { if (gearTimer) { gearStop(); say('To open settings, hold this button for 2 seconds, or say open settings.') } }
gear.onpointerleave = gear.onpointercancel = () => { if (gearTimer) gearStop() }
gear.onclick = e => {
  if (gearHeld) return void (gearHeld = false) // the click that ends a successful hold
  if (S.settingsOpen) closeSettings()
  else if (e.detail === 0) H.settings()
}
gear.oncontextmenu = e => e.preventDefault()

// Real accelerometer fall check (Phase II sensor). A hard shake of the phone also triggers it.
let lastFall = 0
addEventListener('devicemotion', e => {
  const a = e.accelerationIncludingGravity
  if (!a || a.x == null) return
  const g = Math.hypot(a.x, a.y, a.z)
  // ponytail: one impact threshold (about 2.5 g); a real release would also check free fall, then stillness.
  if (g > 25 && Date.now() - lastFall > 10000) { lastFall = Date.now(); fall(`Accelerometer spike of ${g.toFixed(1)} m/s²`) }
})

// ---------- Commands ----------

function handle(text) {
  log('you', text)
  const c = parse(text)
  ;(H[c.cmd] || H.unknown)(c)
}

const contact = () => S.caretaker.name
const opts = () => {
  const t = S.trip || {}
  // In a fire the elevator is never used. A "no stairs" user is never sent down the stairs either (FR14 step 3).
  if (t.evac) return { mode: 'fast', closed: S.closed, noElevator: true, noStairs: S.caretaker.noStairs }
  return { mode: S.settings.mode, closed: S.closed, noStairs: S.caretaker.noStairs || t.viaElevator }
}
// Help and the fall check sit on top of whatever screen was showing; cancel goes back to it.
function overlay(screen) {
  if (S.screen !== 'help' && S.screen !== 'fall') S.back = S.screen
  S.screen = screen; S.walking = false
}
function closeOverlay() {
  S.ask = null; S.sentAt = S.calling = null; S.screen = S.back || 'home'
  const next = S.afterOverlay; S.afterOverlay = null
  if (next) setT('detour', 0, next) // a detour that waited for help to close; runs after "Help closed." is spoken
  else resumeWalking()
}
const cur = () => S.route && S.route.mans[S.m]

const H = {
  none() {},
  unknown() { say("Sorry, I didn't understand. You can say, take me to, and a room name.") },

  go(c) {
    const dest = findPlace(c.place, S.here)
    if (!dest) return say(`Sorry, I couldn't find ${c.place}. Try a room number, like Spark 233.`)
    if (dest === S.here) return say(`You are already at ${N[dest].name}.`)
    endRoute()
    S.arrived = null
    S.pending = { dest, viaElevator: c.viaElevator }
    S.screen = 'confirm'
    say(`${N[dest].name}${c.viaElevator ? ', by elevator' : ''}. Is that right?`)
  },
  startFrom(c) {
    const id = findPlace(c.place, S.here)
    if (!id) return say(`Sorry, I couldn't find ${c.place}.`)
    S.here = id; S.heading = null; S.arrived = null
    say(`Starting from ${N[id].name}. Where would you like to go?`)
  },
  yes() {
    if (S.ask === 'police') return H.callPolice()
    if (S.screen === 'confirm') return confirmTrip()
    say('OK.')
  },
  no() {
    if (S.ask === 'police') { S.ask = null; return say('OK. I will not call campus police.') }
    if (S.screen === 'confirm') { S.pending = null; S.screen = 'home'; return say('OK. Where would you like to go?') }
    say('OK.')
  },
  number(c) {
    if (S.screen === 'choose' && S.routes[c.n - 1]) { buzz('short'); return startRoute(S.routes[c.n - 1]) }
    if (S.screen === 'offroute' && c.n <= 2) return offRouteChoice(c.n)
    say(`There is no option ${c.n} right now.`)
  },
  cancel() {
    if (S.screen === 'fall') { clearT('fall'); closeOverlay(); return say("OK. I won't send anything. Glad you're OK.") }
    if (S.screen === 'help') { clearT('helpAuto'); closeOverlay(); return say('Help closed.') }
    if (S.route || S.pending || S.screen === 'choose') { endRoute(); S.screen = 'home'; return say('Cancelled. Where would you like to go?') }
    say('There is nothing to cancel.')
  },
  stop() {
    S.stopped = true
    say('Stopped. Say continue when you are ready.', true)
  },
  continue() {
    if (!S.stopped) return say('Continuing.')
    S.stopped = false
    say(S.lastInstruction || 'Continuing.')
  },
  whereAmI() {
    let t = `You are in ${locationText(S.here)}`
    if (S.heading != null) t += `, facing ${compass(S.heading)}`
    if (S.route) t += `. You are on your way to ${N[S.route.dest].name}`
    say(t + '.')
  },
  repeat() { say(S.lastInstruction || S.captions[S.captions.length - 1] || 'Where would you like to go?') },

  blocked() {
    if (!S.route || S.screen !== 'nav') return say('You are not on a route right now.')
    const path = S.route.path, next = path[path.indexOf(S.here) + 1]
    S.closed.add(edgeBetween(S.here, next).id)
    S.walking = false
    say('OK. Finding a detour.', true)
    log('system', `Blockage reported to campus accessibility services: hallway from ${N[S.here].name} toward ${N[next].name}.`)
    setT('detour', 1500, function detour() {
      // Help or the fall check opened meanwhile: start the detour when it closes, not on top of it.
      if (S.screen === 'help' || S.screen === 'fall') { S.afterOverlay = detour; return }
      reroute(S.here, S.route.dest, 'There is no safe detour. Stay where you are. Say help if you need help.')
    })
  },

  help() {
    overlay('help'); S.ask = 'help'; S.sentAt = S.calling = null // waiting for an answer; any answer clears it
    buzz('strong')
    say('Do you need help? Say text caretaker, call caretaker, call campus police, or cancel.', true,
      () => setT('helpAuto', 10000, () => { if (S.ask === 'help') { say(`No answer. Texting ${contact()} your location.`); sendText('asked for help') } }))
  },
  textCaretaker() {
    if (S.screen !== 'help' && S.screen !== 'fall') return H.help()
    sendText('asked for help')
  },
  callCaretaker() {
    if (S.screen !== 'help') return H.help()
    clearT('helpAuto'); S.ask = null; S.calling = contact()
    log('call', `Calling ${contact()} at ${S.caretaker.phone} (simulated).`)
    say(`Calling ${contact()}.`)
  },
  callPolice() {
    clearT('helpAuto'); S.ask = null; S.screen = 'help'; S.calling = 'campus police'
    log('call', 'Calling campus police (simulated).')
    say(`Calling campus police. When they answer, tell them you are in ${locationText(S.here)}.`)
  },

  mode(c) {
    S.settings.mode = c.mode; syncSettings()
    say(`${cap(c.mode)} mode. ${MODE_TEXT[c.mode]}${S.route ? ' It applies to your next route.' : ''}`)
  },
  louder() { setVolume(0.2) },
  quieter() { setVolume(-0.2) },
  faster() { setRate(0.25) },
  slower() { setRate(-0.25) },
  interval(c) {
    const s = c.s && Math.min(30, Math.max(5, c.s))
    S.settings.interval = s; syncSettings()
    say(s ? `OK. I will give instructions every ${s} seconds.` : 'OK. I will speak only at turns.')
  },
  vibration(c) { S.settings.vibration = c.level; syncSettings(); say(`Vibration ${c.level}.`) },
  locked() { say("Emergency contacts and fall detection are caretaker settings. They are locked with the caretaker's PIN.") },
  settings() { S.settingsOpen = true; render(); say('Settings are open.') },
}

function setVolume(d) {
  S.settings.volume = Math.round(Math.min(1, Math.max(0.2, S.settings.volume + d)) * 10) / 10; syncSettings()
  say(`Volume ${Math.round(S.settings.volume * 100)} percent.`)
}
function setRate(d) {
  S.settings.rate = Math.min(2, Math.max(0.5, S.settings.rate + d)); syncSettings()
  say(`Speech speed ${S.settings.rate} times.`)
}

// ---------- Trips ----------

function confirmTrip() {
  buzz('short')
  S.trip = S.pending; S.pending = null
  const rs = findRoutes(S.here, S.trip.dest, opts())
  if (!rs.length) { S.screen = 'home'; return say(`I can't find a safe route to ${N[S.trip.dest].name} from here.`) }
  if (rs.length === 1 || S.trip.resumed) return startRoute(rs[0])
  S.routes = rs; S.screen = 'choose'
  const nums = rs.length === 2 ? '1 or 2' : '1, 2, or 3'
  say(`I found ${rs.length} routes for ${S.settings.mode} mode. ${rs.map(describeRoute).join(' ')} Say ${nums}.`, false,
    () => setT('autopick', 10000, () => {
      if (S.screen !== 'choose') return
      say(`No answer. Taking route 1, the best route for ${S.settings.mode} mode.`)
      startRoute(rs[0])
    }))
}

function startRoute(r) {
  clearT('autopick')
  S.route = { path: r.path, mans: maneuvers(r.path), dest: r.path[r.path.length - 1] }
  S.m = 0; S.screen = 'nav'; S.stopped = false
  if (cur().kind !== 'walk') { S.walking = false; return startRide() } // already standing at the stairs or the elevator
  beginManeuver(startTurn(S.heading, r.path)) // "Turn around." when the user faces the wrong way
}

function beginManeuver(prefix = '') {
  const m = cur()
  S.step = 0; S.k = 1
  S.lastInstruction = prefix + instruction(m, S.route.path)
  S.heading = heading(S.route.path[m.from], S.route.path[m.from + 1]) // the user now faces the way they were told
  say(S.lastInstruction)
  S.walking = S.autoWalk
}

function endRoute() {
  ;['autopick', 'detour', 'stairs'].forEach(clearT)
  S.route = null; S.routes = []; S.walking = false; S.resume = null; S.afterOverlay = null
}

function reroute(from, to, failText, prefixText = '') {
  const r = findRoutes(from, to, opts())[0]
  if (!r) { endRoute(); S.screen = 'home'; return say(failText) }
  if (prefixText) say(prefixText)
  startRoute(r)
}

function resumeWalking() { if (S.screen === 'nav' && cur() && cur().kind === 'walk') S.walking = S.autoWalk }

// The walking simulator: 2 steps a second. Real beacons would drive this instead.
setInterval(() => { if (S && S.walking && !S.stopped && !S.noSignal && S.screen === 'nav') tick() }, 500)

function tick() {
  const m = cur(), path = S.route.path
  S.step++
  while (S.k < m.at.length - 1 && steps(m.at[S.k]) <= S.step) passBeacon(path[m.from + S.k], path[m.from + S.k - 1])
  for (const o of m.obstacles) if (S.step === Math.max(1, steps(o.at) - 5))
    say(`${o.what} on your ${o.side} in ${Math.min(5, steps(o.at))} steps, keep ${o.side === 'right' ? 'left' : 'right'}.`)
  const left = m.steps - S.step
  if (m.end === 'turn' && m.steps > 6 && left === 5) say(`In 5 steps, ${m.turn}.`)
  else if (S.settings.interval && left > 3 && Date.now() - S.lastSpokeAt >= S.settings.interval * 1000)
    say(`About ${left} steps ${m.end === 'turn' ? `until you ${m.turn}` : 'to go'}.`)
  if (S.step >= m.steps) endManeuver()
  render()
}

function passBeacon(id, prev) {
  S.here = id; S.heading = heading(prev, id); S.k++
  const p = cur().passes.find(x => x.name === N[id].name)
  if (p) say(`Passing ${p.name} ${p.side}.`)
}

function endManeuver() {
  const m = cur(), path = S.route.path
  S.here = path[m.to]; S.heading = heading(path[m.to - 1], path[m.to])
  if (m.end === 'turn') {
    buzz('short'); say(`Stop. ${cap(m.turn)} now.`, true)
    S.m++; return beginManeuver()
  }
  S.walking = false
  if (m.end === 'arrive' && S.trip && S.trip.landing) {
    // FR14 step 3: wait at the landing, text the caretaker, offer campus police.
    buzz('long'); endRoute()
    S.trip = null; S.back = 'home'
    sendText('cannot use the stairs and is waiting at the stairwell landing during a fire alarm',
      `You are at the stairwell landing. Stay here. Rescuers check stairwell landings first. I have texted ${contact()} your location. Do you want me to call campus police? Say yes or no.`)
    S.ask = 'police'; S.policeQ = 'Fire alarm. Call campus police?'
    return render()
  }
  if (m.end === 'arrive') {
    buzz('long')
    const back = S.resume
    if (!back) S.arrived = S.route.dest
    say(`${arrivalPhrase(path)}. You have arrived.`, true)
    endRoute()
    if (back) {
      S.pending = { dest: back, viaElevator: S.trip.viaElevator, resumed: true }; S.screen = 'confirm'
      return say(`You are back at ${N[S.here].name}. Do you want to continue to ${N[back].name}? Say yes or no.`)
    }
    S.screen = 'home'; S.trip = null
    return render()
  }
  S.m++
  buzz('short')
  startRide()
}

// The current maneuver is an elevator or stairs ride.
function startRide() {
  const ride = cur(), path = S.route.path, floor = N[path[ride.to]].floor
  if (ride.kind === 'elevator') {
    S.screen = 'elevator'
    return say(`Stop. You are at the elevator. The call button is on your right. Go to floor ${floor}.`, true)
  }
  say(`Stop. Stairs ahead. Take the stairs ${ride.up ? 'up' : 'down'} to floor ${floor}. Hold the handrail.`, true)
  setT('stairs', 6000, () => arriveFloor(path[ride.to]))
}

// The elevator (or stairs) opens on a floor; the beacon there tells THEIA which floor it is.
function arriveFloor(id) {
  const ride = cur(), target = S.route.path[ride.to]
  S.here = id; S.heading = null
  if (id !== target) {
    buzz('three')
    return say(`You are on floor ${N[id].floor}, not floor ${N[target].floor}. Stay in the elevator and go to floor ${N[target].floor}.`, true)
  }
  buzz('short'); say(`You are on floor ${N[id].floor}.`, true)
  log('system', `Floor confirmed by beacon. Switched to the floor ${N[id].floor} map.`)
  S.screen = 'nav'; S.m++
  beginManeuver()
}

// ---------- Off route, help, fall, fire ----------

function offRoute(missed) {
  if (!S.route || S.screen !== 'nav' || cur().kind !== 'walk') return log('sim', 'Start walking a route first.')
  const path = S.route.path, next = path[path.indexOf(S.here) + 1], onRoute = new Set(path)
  const sideHall = p => ADJ[p].filter(e => e.kind === 'walk' && !S.closed.has(e.id)).map(e => other(e, p))
    .filter(x => !onRoute.has(x)).sort((a, b) => ADJ[a].length - ADJ[b].length)[0]
  let pivot = missed ? next : S.here, lost = sideHall(pivot)
  if (!lost) { pivot = missed ? S.here : next; lost = sideHall(pivot) }
  if (!lost) return log('sim', 'There is no side hallway to wander into here. Try again further along the route.')
  log('sim', missed ? `The beacon at ${N[next].name} was not detected for 30 seconds.` : `Unexpected beacon: ${N[lost].name}.`)
  S.lastKnown = S.here
  S.heading = heading(pivot, lost); S.here = lost
  S.walking = false; S.screen = 'offroute'
  buzz('three')
  say(`You may be off route. Say 1 to find a new route, or 2 to go back to ${N[S.lastKnown].name}.`, true)
}

function offRouteChoice(n) {
  S.screen = 'nav'
  if (n === 1) return reroute(S.here, S.route.dest, 'I cannot find a route from here. Say help if you need help.', 'Finding a new route.')
  const dest = S.route.dest
  reroute(S.here, S.lastKnown, 'I cannot find the way back. Say help if you need help.', `Going back to ${N[S.lastKnown].name}.`)
  if (S.route) S.resume = dest
}

function sendText(reason, spoken) {
  clearT('helpAuto'); clearT('fall')
  const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  S.screen = 'help'; S.ask = null; S.sentAt = time
  const n = N[S.here]
  log('sms', `To ${contact()} ${S.caretaker.phone} (simulated): THEIA alert. ${S.user} ${reason}. Location: ${locationText(S.here)}. Last update ${time}. Map: https://theia.example/map?b=${n.building}&f=${n.floor}&at=${S.here}`)
  say(spoken || `Text sent to ${contact()} with your location. If ${contact()} doesn't answer in 2 minutes, I will offer to call campus police.`)
}

function fall(source) {
  if (!S.caretaker.fall) return log('sensor', `${source}, but fall detection is off in caretaker settings.`)
  if (S.screen === 'fall') return
  log('sensor', source)
  overlay('fall'); S.count = 30
  buzz('strong')
  say(`Are you OK? I will text ${contact()} in 30 seconds. Say cancel to stop.`, true)
  clearT('fall')
  timers.fall = setInterval(() => {
    S.count--; render()
    if (S.count > 0) return
    sendText('may have fallen and did not respond')
    S.calling = contact(); render()
    log('call', `Calling ${contact()} at ${S.caretaker.phone} (simulated).`)
  }, 1000)
}

function fireAlarm() {
  log('sensor', 'Building fire alarm received (simulated).')
  endRoute(); clearT('fall'); clearT('helpAuto')
  S.ask = null; S.arrived = null
  const exits = Object.keys(N).filter(id => N[id].type === 'exit' && N[id].building === N[S.here].building)
  S.trip = { dest: exits[0], evac: true }
  let r = findRoutes(S.here, exits, opts())[0]
  buzz('strong')
  if (!r && S.caretaker.noStairs) {
    // FR14 step 3: the only way out is down the stairs, and this user can't take them.
    // Go to the stairwell landing on this floor; on arrival, text the caretaker and offer campus police.
    const landings = Object.keys(N).filter(id => N[id].type === 'stairs' && N[id].building === N[S.here].building && N[id].floor === N[S.here].floor)
    r = findRoutes(S.here, landings, opts())[0]
    if (r) {
      S.trip = { dest: r.path[r.path.length - 1], evac: true, landing: true }
      say('Fire alarm. Evacuation mode. Do not use the elevator. You have no stairs set, so I will take you to the stairwell landing to wait for help.', true)
      return startRoute(r)
    }
  }
  if (!r) { S.screen = 'home'; return say('Fire alarm. I cannot find a route to an exit. Say help.', true) }
  S.trip.dest = r.path[r.path.length - 1]
  say('Fire alarm. Evacuation mode. I will lead you to the nearest exit. Elevators are not used.', true)
  startRoute(r)
}

// ---------- Settings screen (Screen 5) ----------

function seg(id, values, cls = '') {
  $(id).innerHTML = values.map(v => `<label><input type="radio" name="${id}" value="${v}" class="${cls}"><span>${cap(v)}</span></label>`).join('')
}
seg('sMode', ['fast', 'safe', 'comfortable']); seg('sVibration', ['off', 'low', 'high']); seg('cMode', ['fast', 'safe', 'comfortable'], 'ct')
const setSeg = (id, v) => { $(id).querySelector(`input[value="${v}"]`).checked = true }

function syncSettings() {
  $('sVolume').value = S.settings.volume; $('sRate').value = S.settings.rate; $('sInterval').value = S.settings.interval
  $('oVolume').textContent = `${Math.round(S.settings.volume * 100)}%`; $('oRate').textContent = `${S.settings.rate}×`
  setSeg('sMode', S.settings.mode); setSeg('sVibration', S.settings.vibration); setSeg('cMode', S.caretaker.mode)
  $('cName').value = S.caretaker.name; $('cPhone').value = S.caretaker.phone
  $('cFall').checked = S.caretaker.fall; $('cStairs').checked = S.caretaker.noStairs
  document.querySelectorAll('.ct').forEach(el => { el.disabled = !S.caretaker.unlocked })
  $('unlock').textContent = S.caretaker.unlocked ? 'Lock' : 'Unlock'
  $('lockState').lastChild.textContent = S.caretaker.unlocked ? 'Unlocked' : 'Locked'
  $('modeTag').textContent = `${cap(S.settings.mode)} mode`
}

$('sVolume').oninput = e => { S.settings.volume = +e.target.value; syncSettings() }
$('sRate').oninput = e => { S.settings.rate = +e.target.value; syncSettings() }
$('sInterval').onchange = e => { S.settings.interval = +e.target.value }
$('sVibration').onchange = e => { S.settings.vibration = e.target.value }
$('sMode').onchange = e => { S.settings.mode = e.target.value; syncSettings() }
$('cName').onchange = e => { S.caretaker.name = e.target.value }
$('cPhone').onchange = e => { S.caretaker.phone = e.target.value }
$('cFall').onchange = e => { S.caretaker.fall = e.target.checked }
$('cStairs').onchange = e => { S.caretaker.noStairs = e.target.checked }
$('cMode').onchange = e => { S.caretaker.mode = S.settings.mode = e.target.value; syncSettings() }
$('unlock').onclick = () => {
  if (S.caretaker.unlocked) { S.caretaker.unlocked = false; $('pinMsg').textContent = 'Caretaker settings locked.' }
  else if ($('pin').value === S.caretaker.pin) { S.caretaker.unlocked = true; $('pinMsg').textContent = 'Unlocked. Lock again when you are done.' }
  else $('pinMsg').textContent = 'Wrong PIN. Try again.'
  $('pin').value = ''; syncSettings()
}
function closeSettings() { S.settingsOpen = false; S.caretaker.unlocked = false; $('pinMsg').textContent = ''; syncSettings(); render() }
$('closeSettings').onclick = closeSettings

// ---------- Tester panel ----------

for (const key in PRESETS) {
  const [name, what] = PRESETS[key].label.split(': ')
  const b = btn('', () => load(key)); b.dataset.key = key
  b.innerHTML = `<b>${name}</b><span>${cap(what)}</span>`
  $('presets').append(b)
}
$('devBtn').onclick = () => { document.body.classList.add('dev'); fit() }
$('closeDev').onclick = () => { document.body.classList.remove('dev'); fit() }
$('cmdForm').onsubmit = e => { e.preventDefault(); const t = $('cmd').value.trim(); if (t) handle(t); $('cmd').value = '' }
document.querySelectorAll('[data-gesture]').forEach(b => { b.onclick = () => gesture(b.dataset.gesture) })
$('walkBtn').onclick = () => { S.autoWalk = !S.autoWalk; if (S.route && S.screen === 'nav') S.walking = S.autoWalk; render() }
$('nextBtn').onclick = () => {
  const m = cur()
  if (!m || m.kind !== 'walk' || S.screen !== 'nav') return log('sim', 'Start walking a route first.')
  const target = S.k < m.at.length - 1 ? steps(m.at[S.k]) : m.steps
  S.step = Math.max(S.step, target - 1); S.stopped = false
  tick()
}
$('signalBtn').onclick = () => {
  S.noSignal = !S.noSignal
  if (S.noSignal) {
    log('sim', 'No beacon detected for 10 seconds.')
    buzz('three'); say('Location unknown. Please stop and wait. Say help if you need help.', true)
  } else {
    log('sim', 'Beacon signal is back.')
    say(S.route ? 'Signal found. Continuing.' : 'Signal found.')
  }
}
$('wrongBtn').onclick = () => offRoute(false)
$('missBtn').onclick = () => offRoute(true)
$('fallBtn').onclick = () => fall('Simulated fall (tester button)')
$('fireBtn').onclick = fireAlarm
$('replyBtn').onclick = () => { log('sms', `From ${contact()}: On my way. Stay where you are.`); say(`${contact()} replied: On my way. Stay where you are.`) }
$('noReplyBtn').onclick = () => {
  log('sim', `2 minutes pass with no reply from ${contact()}.`)
  S.ask = 'police'; S.policeQ = null; S.screen = 'help'
  say(`${contact()} has not answered. Do you want me to call campus police? Say yes or no.`)
}

// The framed phone scales to fill the screen height (and shrinks on short laptops).
// The tester panel grows a little on big monitors so it stays readable over Zoom.
const fit = () => {
  const b = document.body.style
  b.setProperty('--tz', Math.min(1.3, Math.max(1, innerHeight / 960)).toFixed(3))
  const st = $('stage')
  b.setProperty('--fit', Math.min(1.5, (st.clientHeight - 80) / 864, (st.clientWidth - 48) / 410).toFixed(3))
}
addEventListener('resize', fit); fit()

// ---------- Drawing the phone ----------

const GLYPH = {
  'turn left': '<path d="M32 42V24c0-5-3-8-8-8H10M18 8l-8 8 8 8"/>',
  'turn right': '<path d="M16 42V24c0-5 3-8 8-8h14M30 8l8 8-8 8"/>',
  'bear slightly left': '<path d="M30 42V28L13 11M13 24V11h13"/>',
  'bear slightly right': '<path d="M18 42V28l17-17M22 11h13v13"/>',
  'turn around': '<path d="M14 42V20a10 10 0 0 1 20 0v18M26 30l8 8 8-8"/>',
  arrive: '<path d="M14 44V6M14 8h22l-6 7.5 6 7.5H14"/>',
  elevator: '<rect x="10" y="6" width="28" height="36" rx="3"/><path d="M18 20l6-6 6 6M18 28l6 6 6-6"/>',
  stairs: '<path d="M6 40h9v-9h9v-9h9v-9h9"/>',
}
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
const glyph = k => `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true">${GLYPH[k]}</svg>`
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]))
// What the user can say right now. Shown as text, never as buttons (a stray touch must not call the police).
const sayList = (label, phrases) => `<p class="say">${label}</p><ul class="acts">${phrases.map(p => `<li>“${esc(p)}”</li>`).join('')}</ul>`
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`

// What the phone shows for the current state: the context line, the main area, and the band.
function screenView() {
  const m = cur(), t = S.trip || {}, here = locationText(S.here)
  const dest = S.route && N[S.route.dest].name
  if (S.screen === 'fall') return { state: 'fall', ctx: 'Fall detected',
    main: `<p class="big">Are you OK?</p><p class="count" id="count"></p><p class="sub">seconds until THEIA texts ${esc(contact())}</p>${sayList('To stop it, say', ["I'm OK", 'Cancel'])}` }
  if (S.screen === 'help') {
    let q = 'Do you need help?', sub = '', acts = [`Text ${contact()}`, `Call ${contact()}`, 'Call campus police', 'Cancel']
    if (S.ask === 'police') { q = S.policeQ || `${contact()} has not answered. Call campus police?`; acts = ['Yes', 'No'] }
    else if (S.calling) { q = `Calling ${S.calling}`; sub = 'Simulated call'; acts = ['Cancel'] }
    else if (S.sentAt) { q = `Text sent to ${contact()}`; sub = `Your location, sent at ${S.sentAt}`; acts = [`Call ${contact()}`, 'Call campus police', 'Cancel'] }
    return { state: 'help', ctx: here, main: `<p class="big">${esc(q)}</p>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}${sayList(acts.length > 1 ? 'Say one of these' : 'To close, say', acts)}` }
  }
  if (S.screen === 'offroute') return { state: 'offroute', ctx: 'You may be off route',
    main: `<div class="half vis"><b>1</b>Find a new route</div><div class="half silver"><b>2</b>Go back to ${esc(N[S.lastKnown].name)}</div>` }
  if (S.screen === 'elevator') {
    const path = S.route.path, target = path[m.to], wrong = S.here !== path[m.from] && S.here !== target
    return { state: 'nav', ctx: `To ${dest}`, main: `${glyph('elevator')}<p class="big">Floor ${N[target].floor}</p>`,
      band: wrong ? 'silver' : 'vis', bandText: wrong ? `This is floor ${N[S.here].floor}. Stay in the elevator.` : 'The call button is on your right.' }
  }
  if (S.screen === 'nav' && m) {
    const ctx = t.evac ? `Fire alarm · To ${dest}` : `To ${dest}`
    const band = S.noSignal || S.stopped ? 'silver' : t.evac ? 'red' : 'vis'
    const hold = S.noSignal ? 'Location unknown. Stop and wait.' : S.stopped ? 'Stopped. Say continue.' : ''
    if (m.kind !== 'walk') return { state: 'nav', ctx, main: `${glyph('stairs')}<p class="big">Floor ${m.floor}</p>`,
      band, bandText: hold || `Stairs ${m.up ? 'up' : 'down'}. Hold the handrail.` }
    const then = m.end === 'turn' ? `Then ${m.turn}` : m.end === 'arrive' ? arrivalPhrase(S.route.path).replace(' is ', ' will be ') : `To the ${m.end}`
    return { state: 'nav', ctx, band, bandText: hold || esc(then),
      main: `${glyph(m.end === 'turn' ? m.turn : m.end)}<p class="count" id="count"></p><p class="unit" id="unit"></p><div class="track"><i id="bar"></i></div>` }
  }
  if (S.screen === 'confirm') {
    const d = N[S.pending.dest]
    return { state: 'confirm', ctx: here, band: 'vis', bandText: S.pending.resumed ? 'Continue? Say yes or no.' : 'Is that right? Say yes or no.',
      main: `<p class="big">${esc(d.name)}</p><p class="sub">${d.building}, floor ${d.floor}${S.pending.viaElevator ? ', by elevator' : ''}</p>` }
  }
  if (S.screen === 'choose') return { state: 'choose', ctx: `To ${N[S.trip.dest].name} · ${cap(S.settings.mode)} mode`,
    band: 'vis', bandText: `Say ${S.routes.length === 2 ? '1 or 2' : '1, 2, or 3'}.`,
    main: `<ol class="routes">${S.routes.map((r, i) => `<li><b>${i + 1}</b><span><strong>${r.time < 60 ? 'Under a minute' : `About ${Math.round(r.time / 60)} min`}</strong><em>${plural(r.turns, 'turn')} · ${r.elevators ? 'elevator' : r.stairs ? 'stairs' : 'same floor'}</em>${r.busy.length ? `<em class="busy">Through ${esc(r.busy.join(' and '))}, busy</em>` : ''}</span></li>`).join('')}</ol>` }
  if (S.arrived) return { state: 'home', ctx: here, band: 'vis', bandText: 'You have arrived.',
    main: `${glyph('arrive')}<p class="big">${esc(N[S.arrived].name)}</p>` }
  return { state: 'home', ctx: here, band: 'vis', bandText: 'Tap anywhere and say where you want to go.',
    main: '<ul class="tries"><li>“Take me to Spark 233”</li><li>“Where am I?”</li><li>“Help”</li></ul><p class="big">Where to?</p>' }
}

let lastMain = ''
function render() {
  const v = screenView()
  if (S.listening) { v.band = 'ink'; v.bandText = `${MIC}Listening…` }
  phone.dataset.state = v.state
  phone.dataset.band = v.band || ''
  $('ctx').textContent = v.ctx
  if (v.main !== lastMain) { lastMain = v.main; $('main').innerHTML = v.main } // keep buttons alive between ticks
  $('band').hidden = !v.bandText
  $('band').innerHTML = v.bandText || ''
  $('caption').lastChild.textContent = S.captions[S.captions.length - 1] || ''
  $('settings').hidden = !S.settingsOpen

  const m = cur()
  if (S.screen === 'fall') $('count').textContent = S.count
  if ($('bar') && m && m.kind === 'walk') {
    const left = Math.max(0, m.steps - S.step)
    $('count').textContent = left; $('unit').textContent = left === 1 ? 'step' : 'steps'
    $('bar').style.width = `${Math.min(100, S.step / m.steps * 100)}%`
  }

  $('where').innerHTML = `<b>${S.settingsOpen ? 'Screen 5 · Settings' : SCREENS[S.screen]}</b> · ${S.user} · ${esc(locationText(S.here))}${S.heading != null ? `, facing ${compass(S.heading)}` : ''} · walking ${S.walking && !S.stopped && !S.noSignal ? 'on' : 'off'}`
  $('walkBtn').textContent = S.autoWalk ? 'Pause walking' : 'Resume walking'
  $('signalBtn').textContent = S.noSignal ? 'Signal back' : 'Lose signal'

  $('floors').innerHTML = ''
  if (S.screen === 'elevator') {
    const from = S.route.path[m.from], shaft = []
    ;(function walk(id) { for (const e of ADJ[id]) { const o = other(e, id); if (e.kind === 'elevator' && o !== from && !shaft.includes(o)) { shaft.push(o); walk(o) } } })(from)
    for (const id of shaft.sort((a, b) => N[a].floor - N[b].floor))
      $('floors').append(btn(`Doors open on floor ${N[id].floor}`, () => arriveFloor(id)))
  }
  drawMap()
}

function drawMap() {
  const here = N[S.here]
  const ids = Object.keys(N).filter(id => N[id].building === here.building && N[id].floor === here.floor)
  const xs = ids.map(id => N[id].x), ys = ids.map(id => N[id].y)
  // At least 60 x 34 m, so a floor with only a few beacons (TFLO floor 3) isn't blown up.
  const w = Math.max(60, Math.max(...xs) - Math.min(...xs) + 12), h = Math.max(34, Math.max(...ys) - Math.min(...ys) + 8)
  const x0 = (Math.max(...xs) + Math.min(...xs) - w) / 2, y0 = (Math.max(...ys) + Math.min(...ys) - h) / 2
  const path = S.route ? S.route.path : []
  const onRoute = (a, b) => { const i = path.indexOf(a); return i >= 0 && (path[i + 1] === b || path[i - 1] === b) }
  let svg = ''
  for (const e of EDGES) {
    if (e.kind !== 'walk' || !ids.includes(e.a)) continue
    const a = N[e.a], b = N[e.b], closed = S.closed.has(e.id), live = onRoute(e.a, e.b)
    svg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${closed ? 'var(--red)' : live ? 'var(--text)' : '#cfd0ca'}" stroke-width="${live ? 1.3 : 0.7}" stroke-linecap="round" ${closed ? 'stroke-dasharray="1 1"' : ''}/>`
    if (e.obstacle) { const f = e.obstacle.at / e.len; svg += `<rect x="${a.x + (b.x - a.x) * f - 0.6}" y="${a.y + (b.y - a.y) * f - 0.6}" width="1.2" height="1.2" fill="#8a8a83"/>` }
  }
  for (const id of ids) {
    const n = N[id]
    const fill = n.busy ? 'var(--tan)' : n.type === 'room' ? 'var(--text)' : n.type === 'junction' ? '#b3b4ad' : '#6d6d66'
    svg += `<circle cx="${n.x}" cy="${n.y}" r="${n.busy ? 1.4 : n.type === 'junction' ? 0.5 : 0.8}" fill="${fill}"/>`
    if (n.type !== 'junction' || n.busy) svg += `<text x="${n.x + 1.2}" y="${n.y - 1}">${n.name.replace(/^(Spark|TFLO) /, '')}</text>`
  }
  const p = userPoint()
  svg += `<circle cx="${p.x}" cy="${p.y}" r="1.6" fill="var(--vis)" stroke="var(--text)" stroke-width=".4"/>`
  $('map').setAttribute('viewBox', `${x0} ${y0} ${w} ${h}`)
  $('map').innerHTML = `<text x="${x0 + 1}" y="${y0 + 2.5}" style="font-size:2px;font-weight:700">${here.building}, floor ${here.floor}</text>` + svg
}

// Where to draw the user: between beacons while walking.
function userPoint() {
  const m = cur(), here = N[S.here]
  if (!m || m.kind !== 'walk' || S.screen !== 'nav' || S.k >= m.at.length) return here
  const path = S.route.path, a = N[path[m.from + S.k - 1]], b = N[path[m.from + S.k]]
  if (a.floor !== here.floor || b.floor !== here.floor) return here
  const s0 = steps(m.at[S.k - 1]), s1 = steps(m.at[S.k])
  const t = Math.min(1, Math.max(0, (S.step - s0) / Math.max(1, s1 - s0)))
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}

load('S1')
