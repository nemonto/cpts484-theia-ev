// Checks the engine against the four TO-BE scenarios. Run: node test.js
const assert = require('assert')
const E = require('./engine.js')

const names = path => path.map(id => E.N[id].name)
const first = (from, to, opt) => E.findRoutes(from, to, opt)[0]

// S1 Stevie: Spark 220 to Spark 233. "Walk about 20 steps, then turn left", bench warning, arrival on the right.
let r = first('sp220', 'sp233')
let m = E.maneuvers(r.path)
assert.strictEqual(E.instruction(m[0], r.path), 'Walk about 20 steps, then turn left.')
assert.deepStrictEqual(m[0].obstacles.map(o => [o.what, o.side]), [['Bench', 'right']])
assert.strictEqual(E.arrivalPhrase(r.path), 'Spark 233 is on your right')
assert.strictEqual(E.findRoutes('sp220', 'sp233').length, 3)

// S2 Alfred: the best route to the elevator passes Spark 233.
r = first('sp210', 'spElev')
assert(r.path.includes('sp233'), names(r.path))
// The hallway past Spark 233 is blocked: the detour turns around and goes the north way.
const closed = new Set([E.edgeBetween('sp233', 'spS').id])
r = first('sp233', 'spElev', { closed })
assert.deepStrictEqual(r.path, ['sp233', 'spN', 'spNE', 'spElev'])
assert.strictEqual(E.startTurn(180, r.path), 'Turn around. ')
// Closed hallways are never used, in any mode.
for (const mode of ['fast', 'safe', 'comfortable'])
  for (const x of E.findRoutes('sp210', 'spElev', { mode, closed })) assert(!(x.path.join() .includes('sp233,spS')), mode)
// Going back from the lounge to Spark 233 (off-route option 2).
r = first('sp250', 'sp233')
assert.strictEqual(E.instruction(E.maneuvers(r.path)[0], r.path), 'Walk about 29 steps. Spark 233 will be on your left.')

// S3 Mark: Fast mode alone would take the stairs; "via elevator" forces the elevator.
assert(first('tf239', 'tf131').stairs === 1)
r = first('tf239', 'tf131', { noStairs: true })
m = E.maneuvers(r.path)
assert.deepStrictEqual(m.map(x => x.end || x.kind), ['turn', 'elevator', 'elevator', 'turn', 'arrive'])
assert.strictEqual(E.instruction(m[0], r.path), 'Walk about 17 steps, then turn right.')
assert.strictEqual(m[2].floor, 1)
assert.strictEqual(E.arrivalPhrase(r.path), 'TFLO 131 is on your left')

// S4 Elena: Fast goes through the main lobby; Comfortable avoids it and stays within 25% extra time.
const fast = first('tf120', 'tf1Cafe', { mode: 'fast' })
const comfy = E.findRoutes('tf120', 'tf1Cafe', { mode: 'comfortable' })
assert.deepStrictEqual(fast.busy, ['TFLO main lobby'])
assert.deepStrictEqual(comfy[0].busy, [])
assert(comfy[0].time <= fast.time * 1.25)
assert(E.describeRoute(comfy[1], 1).includes('through TFLO main lobby'))

// Phase II: fire evacuation from floor 2 reaches an exit without the elevator.
const exits = Object.keys(E.N).filter(id => E.N[id].type === 'exit' && E.N[id].building === 'TFLO')
r = first('tf239', exits, { noElevator: true })
assert.strictEqual(E.N[r.path.at(-1)].type, 'exit')
assert.strictEqual(r.elevators, 0)
// FR14 step 3: with "no stairs" set, there is no way out from floor 2, so THEIA goes to the stairwell landing instead.
assert.strictEqual(first('tf239', exits, { noElevator: true, noStairs: true }), undefined)
r = first('tf239', ['tf2Stair'], { noElevator: true, noStairs: true })
assert.deepStrictEqual(r.path, ['tf239', 'tf2J', 'tf2Stair'])
// On floor 1 a "no stairs" user still walks straight out.
assert.strictEqual(E.N[first('tf120', exits, { noElevator: true, noStairs: true }).path.at(-1)].type, 'exit')

// Voice commands and place names.
const P = s => E.parse(s)
assert.deepStrictEqual(P('Take me to Spark 233'), { cmd: 'go', place: 'spark 233', viaElevator: false })
assert.deepStrictEqual(P('THEIA, lead me to TFLO 131 via elevator'), { cmd: 'go', place: 'tflo 131', viaElevator: true })
assert.strictEqual(P("I'm heading to lunch at the cafeteria").cmd, 'go')
assert.deepStrictEqual(P('Instructions every 10 seconds'), { cmd: 'interval', s: 10 })
assert.strictEqual(P('THEIA, louder').cmd, 'louder')
assert.strictEqual(P('two').n, 2)
assert.strictEqual(P('This way is blocked').cmd, 'blocked')
assert.strictEqual(P('Remove Bella from my contacts').cmd, 'locked')
assert.strictEqual(P('Call campus police').cmd, 'callPolice')
assert.strictEqual(P('Comfortable mode').mode, 'comfortable')
assert.strictEqual(E.findPlace('spark 2 3 3', 'sp220'), 'sp233')
assert.strictEqual(E.findPlace('t flow 131', 'tf239'), 'tf131')
assert.strictEqual(E.findPlace('the spark elevator', 'sp210'), 'spElev')
assert.strictEqual(E.findPlace('the elevator', 'tf239'), 'tf2Elev')
assert.strictEqual(E.findPlace('lunch at the cafeteria', 'tf120'), 'tf1Cafe')
assert.strictEqual(E.locationText('spN'), 'Spark, floor 2, near Spark 201')
assert.strictEqual(E.locationText('sp233'), 'Spark, floor 2, at Spark 233')
assert.strictEqual(E.locationText('tf3Elev'), 'TFLO, floor 3, at the elevator') // a floor with no rooms on the map

console.log('All checks passed.')
