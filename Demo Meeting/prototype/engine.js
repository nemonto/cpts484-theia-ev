// THEIA prototype engine: route search, turn-by-turn guidance text, and voice-command parsing.
// No page code here, so test.js can run it under Node.
if (typeof module !== 'undefined') globalThis.MAP = require('./map.js')

const STEP_M = 0.7     // default step length (Phase I manual)
const WALK_MPS = 1     // assumed walking speed, for route times
const TURN_S = 5       // extra seconds per turn
const ELEVATOR_S = 60  // average elevator wait
const STAIRS_S = 20    // one flight of stairs

const N = MAP.nodes
const EDGES = MAP.edges.map(([a, b, o = {}], id) => ({
  id, a, b, kind: o.kind || 'walk', obstacle: o.obstacle || null,
  len: o.kind ? 0 : Math.hypot(N[b].x - N[a].x, N[b].y - N[a].y),
}))
const ADJ = {}
for (const id in N) ADJ[id] = []
for (const e of EDGES) { ADJ[e.a].push(e); ADJ[e.b].push(e) }

const other = (e, id) => (e.a === id ? e.b : e.a)
const edgeBetween = (a, b) => ADJ[a].find(e => other(e, a) === b)
const steps = m => Math.max(1, Math.round(m / STEP_M))
const cap = s => s[0].toUpperCase() + s.slice(1)

// Compass heading from node a to node b: 0 north, 90 east.
function heading(a, b) {
  return (Math.atan2(N[b].x - N[a].x, -(N[b].y - N[a].y)) * 180 / Math.PI + 360) % 360
}
const delta = (from, to) => ((to - from + 540) % 360) - 180

function turnName(d) {
  const a = Math.abs(d), side = d > 0 ? 'right' : 'left'
  if (a <= 25) return null
  if (a <= 60) return `bear slightly ${side}`
  if (a <= 150) return `turn ${side}`
  return 'turn around'
}

function sidePhrase(door, h) {
  if (door == null) return 'ahead of you'
  const d = delta(h, door)
  if (Math.abs(d) <= 45) return 'ahead of you'
  if (Math.abs(d) >= 135) return 'behind you'
  return d > 0 ? 'on your right' : 'on your left'
}

const compass = h => ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][Math.round(h / 45) % 8]

// Splits a path into maneuvers: walks that end at a turn, an elevator, stairs, or the destination,
// and the elevator or stairs rides between floors.
function maneuvers(path) {
  const out = []
  let i = 0
  while (i < path.length - 1) {
    const first = edgeBetween(path[i], path[i + 1])
    if (first.kind !== 'walk') {
      out.push({ kind: first.kind, from: i, to: i + 1, floor: N[path[i + 1]].floor, up: N[path[i + 1]].floor > N[path[i]].floor })
      i++
      continue
    }
    const m = { kind: 'walk', from: i, len: 0, at: [0], obstacles: [], passes: [], turn: null, end: 'arrive' }
    let j = i
    while (j < path.length - 1) {
      const e = edgeBetween(path[j], path[j + 1])
      if (e.kind !== 'walk') { m.end = e.kind; break }
      if (j > i) {
        const t = turnName(delta(heading(path[j - 1], path[j]), heading(path[j], path[j + 1])))
        if (t) { m.end = 'turn'; m.turn = t; break }
        if (N[path[j]].type === 'room') m.passes.push({ name: N[path[j]].name, side: sidePhrase(N[path[j]].door, heading(path[j - 1], path[j])), at: m.len })
      }
      if (e.obstacle) {
        const fwd = e.a === path[j], o = e.obstacle
        m.obstacles.push({ what: o.what, side: fwd ? o.side : (o.side === 'right' ? 'left' : 'right'), at: m.len + (fwd ? o.at : e.len - o.at) })
      }
      m.len += e.len
      m.at.push(m.len)
      j++
    }
    m.to = j
    m.steps = steps(m.len)
    out.push(m)
    i = j
  }
  return out
}

function arrivalPhrase(path) {
  const d = N[path[path.length - 1]]
  return `${d.name} is ${sidePhrase(d.door, heading(path[path.length - 2], path[path.length - 1]))}`
}

function instruction(m, path) {
  const walk = `Walk about ${m.steps} steps`
  if (m.end === 'turn') return `${walk}, then ${m.turn}.`
  if (m.end === 'elevator') return `${walk} to the elevator.`
  if (m.end === 'stairs') return `${walk} to the stairs.`
  return `${walk}. ${arrivalPhrase(path).replace(' is ', ' will be ')}.`
}

// What to say before the first step when the user is facing the wrong way (after a detour).
function startTurn(prevHeading, path) {
  if (prevHeading == null || path.length < 2 || edgeBetween(path[0], path[1]).kind !== 'walk') return ''
  const t = turnName(delta(prevHeading, heading(path[0], path[1])))
  return t ? `${cap(t)}. ` : ''
}

function stats(path) {
  const s = { dist: 0, elevators: 0, stairs: 0, obstacles: 0, busy: [] }
  path.forEach((id, i) => {
    if (N[id].busy) s.busy.push(N[id].name)
    if (!i) return
    const e = edgeBetween(path[i - 1], id)
    s.dist += e.len
    if (e.kind === 'elevator') s.elevators++
    if (e.kind === 'stairs') s.stairs++
    if (e.obstacle) s.obstacles++
  })
  s.turns = maneuvers(path).filter(m => m.end === 'turn').length
  s.time = s.dist / WALK_MPS + s.turns * TURN_S + s.elevators * ELEVATOR_S + s.stairs * STAIRS_S
  return s
}

// Up to 3 routes from `from` to `to` (a node id or a list of ids), best first for the mode.
// Closed hallways are never used, in any mode (the Phase I safety rule).
// ponytail: enumerates every simple path, fine for a few dozen beacons per building; use k-shortest paths for real campus maps.
function findRoutes(from, to, opt = {}) {
  const mode = opt.mode || 'fast'
  const goals = [].concat(to)
  const noStairs = opt.noStairs || mode === 'safe'
  const usable = e => !(opt.closed && opt.closed.has(e.id)) && !(e.kind === 'stairs' && noStairs) && !(e.kind === 'elevator' && opt.noElevator)
  const paths = []
  const seen = new Set([from])
  ;(function dfs(path) {
    const here = path[path.length - 1]
    if (goals.includes(here)) return paths.push(path.slice())
    for (const e of ADJ[here]) {
      const next = other(e, here)
      if (seen.has(next) || !usable(e) || paths.length >= 5000) continue
      seen.add(next); path.push(next)
      dfs(path)
      path.pop(); seen.delete(next)
    }
  })([from])

  let routes = paths.map(path => ({ path, ...stats(path) }))
  if (mode === 'safe') routes.sort((a, b) => (a.time + 120 * a.obstacles) - (b.time + 120 * b.obstacles))
  else if (mode === 'comfortable') {
    const limit = Math.min(...routes.map(r => r.time)) * 1.25
    routes = routes.filter(r => r.time <= limit + 1e-9)
      .sort((a, b) => (a.busy.length - b.busy.length) || (a.turns - b.turns) || (a.time - b.time))
  } else routes.sort((a, b) => a.time - b.time)
  return routes.slice(0, 3)
}

function describeRoute(r, i) {
  const t = r.time < 60 ? 'under a minute' : `about ${Math.round(r.time / 60)} minute${Math.round(r.time / 60) > 1 ? 's' : ''}`
  const parts = [`Route ${i + 1}: ${t}`, `${r.turns} turn${r.turns === 1 ? '' : 's'}`]
  parts.push(r.elevators ? 'uses the elevator' : r.stairs ? 'uses the stairs' : 'no floor changes')
  if (r.busy.length) parts.push(`through ${r.busy.join(' and ')}, a busy area`)
  return parts.join(', ') + '.'
}

function nearestRoom(id) {
  const n = N[id]
  if (n.type === 'room') return id
  let best = null, bestD = Infinity
  for (const k in N) {
    const m = N[k]
    if (m.type !== 'room' || m.building !== n.building || m.floor !== n.floor) continue
    const d = Math.hypot(m.x - n.x, m.y - n.y)
    if (d < bestD) { best = k; bestD = d }
  }
  return best
}

function locationText(id) {
  const n = N[id], room = nearestRoom(id)
  const at = room === id ? `at ${n.name}` : n.type === 'elevator' || n.type === 'stairs' ? `at the ${n.type}`
    : room ? `near ${N[room].name}` : 'in the hallway'
  return `${n.building}, floor ${n.floor}, ${at}`
}

// Speech recognition hears "TFLO" and room numbers in many ways; this folds them together.
function norm(s) {
  return s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\b(t ?flo|t ?flow|tea ?flow|tee ?flow|teflo|t floor)\b/g, 'tflo')
    .replace(/\bsparks\b/g, 'spark')
    .replace(/\b(\d) (?=\d\b)/g, '$1')
    .replace(/\s+/g, ' ').trim()
}

function findPlace(text, hereId) {
  const t = ` ${norm(text)} `, here = N[hereId]
  let best = null, bestScore = 0
  for (const id in N) {
    const n = N[id]
    if (n.type === 'junction' && !n.aliases) continue
    let s = 0
    if (t.includes(` ${norm(n.name)} `)) s = 100 + n.name.length
    const num = n.name.match(/\d{3}/)
    if (!s && num && t.includes(` ${num[0]} `)) s = 50
    for (const a of n.aliases || []) if (t.includes(` ${a} `)) s = Math.max(s, 20 + a.length)
    if (!s) continue
    if (here && n.building === here.building) s += 2
    if (here && n.building === here.building && n.floor === here.floor) s += 1
    if (s > bestScore) { best = id; bestScore = s }
  }
  return best
}

const NUMBERS = { 1: 1, one: 1, won: 1, 2: 2, two: 2, to: 2, too: 2, 3: 3, three: 3, tree: 3 }
const WORD_NUM = { five: 5, ten: 10, fifteen: 15, twenty: 20, thirty: 30 }

function parse(raw) {
  let t = raw.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim()
  t = t.replace(/^(hey |ok |okay )?(theia|thea|theya|tia|taya|thaya)\b ?/, '')
  let m
  if (!t) return { cmd: 'none' }
  const word = t.replace(/^(option|route|number) /, '')
  if (word in NUMBERS) return { cmd: 'number', n: NUMBERS[word] }
  if (/^(yes|yeah|yep|yup|correct|sure|confirm|ok|okay|right|that's right)( please)?$/.test(t)) return { cmd: 'yes' }
  if (/^(no|nope|nah|wrong)( thanks)?$/.test(t)) return { cmd: 'no' }
  if (/\b(cancel|never ?mind|i'?m ok(ay)?|i am ok(ay)?)\b/.test(t)) return { cmd: 'cancel' }
  if (/^(stop|freeze|wait|pause)$/.test(t)) return { cmd: 'stop' }
  if (/^(continue|resume|go on|keep going)$/.test(t)) return { cmd: 'continue' }
  if (/where am i/.test(t)) return { cmd: 'whereAmI' }
  if (/repeat|say (that|it) again/.test(t)) return { cmd: 'repeat' }
  if (/block/.test(t)) return { cmd: 'blocked' }
  if (/\b(remove|delete|change|edit|turn off|disable)\b.*\b(contacts?|bella|caretaker|fall)\b/.test(t)) return { cmd: 'locked' }
  if (/police/.test(t)) return { cmd: 'callPolice' }
  if (/\btext\b/.test(t)) return { cmd: 'textCaretaker' }
  if (/\bcall\b/.test(t)) return { cmd: 'callCaretaker' }
  if (/\bhelp\b|emergency/.test(t)) return { cmd: 'help' }
  if ((m = t.match(/\b(fast|safe|comfortable|comfort) mode\b/))) return { cmd: 'mode', mode: m[1] === 'comfort' ? 'comfortable' : m[1] }
  if (/louder|volume up|speak up/.test(t)) return { cmd: 'louder' }
  if (/quieter|softer|volume down/.test(t)) return { cmd: 'quieter' }
  if (/(speak|talk|go) faster|faster speech/.test(t)) return { cmd: 'faster' }
  if (/(speak|talk|go) slower|slower speech/.test(t)) return { cmd: 'slower' }
  if ((m = t.match(/every (\d+|five|ten|fifteen|twenty|thirty) ?seconds?/))) return { cmd: 'interval', s: WORD_NUM[m[1]] || +m[1] }
  if (/only at turns|turns only/.test(t)) return { cmd: 'interval', s: 0 }
  if ((m = t.match(/vibrations? (off|low|high)/))) return { cmd: 'vibration', level: m[1] }
  if (/^(open )?settings$/.test(t)) return { cmd: 'settings' }
  if ((m = t.match(/^start(?:ing)? (?:from|at) (.+)/))) return { cmd: 'startFrom', place: m[1] }
  if ((m = t.match(/(?:take me to|go to|navigate to|lead me to|bring me to|guide me to|get me to|directions to|(?:i'?m|i am) (?:heading|going) to|heading to|going to)\s+(.+)/))) {
    const via = /\b(via|by|using|with|take) (the )?elevator\b/
    return { cmd: 'go', place: m[1].replace(via, '').trim(), viaElevator: via.test(m[1]) }
  }
  return { cmd: 'unknown' }
}

if (typeof module !== 'undefined') {
  module.exports = { N, EDGES, ADJ, other, edgeBetween, steps, cap, heading, compass, maneuvers, instruction, arrivalPhrase, startTurn, stats, findRoutes, describeRoute, nearestRoom, locationText, findPlace, parse }
}
