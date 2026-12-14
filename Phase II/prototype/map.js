// Building maps for the THEIA prototype.
// Every node is a (simulated) beacon. x/y are meters on that floor: x grows east, y grows south.
// door: the compass direction a room's door faces from the hallway (0 north, 90 east, 180 south, 270 west).
// busy: an area the map marks as crowded or noisy (Comfortable mode avoids it).
// Edge lengths come from the coordinates; elevator and stairs edges join floors.
const MAP = {
  nodes: {
    // Spark, floor 2 (S1 Stevie, S2 Alfred)
    spNW:   { name: 'Spark northwest corner', building: 'Spark', floor: 2, x: 0,  y: 0,  type: 'junction' },
    sp210:  { name: 'Spark 210 Lab',          building: 'Spark', floor: 2, x: 8,  y: 0,  type: 'room', door: 0 },
    sp201:  { name: 'Spark 201',              building: 'Spark', floor: 2, x: 16, y: 0,  type: 'room', door: 0 },
    spN:    { name: 'Spark north junction',   building: 'Spark', floor: 2, x: 24, y: 0,  type: 'junction' },
    sp250:  { name: 'Spark 250 Study Lounge', building: 'Spark', floor: 2, x: 24, y: -10, type: 'room', door: 0 },
    spNE:   { name: 'Spark northeast corner', building: 'Spark', floor: 2, x: 40, y: -6, type: 'junction' },
    sp233:  { name: 'Spark 233',              building: 'Spark', floor: 2, x: 24, y: 10, type: 'room', door: 90 },
    spS:    { name: 'Spark south junction',   building: 'Spark', floor: 2, x: 24, y: 20, type: 'junction' },
    spSW:   { name: 'Spark southwest corner', building: 'Spark', floor: 2, x: 0,  y: 20, type: 'junction' },
    sp220:  { name: 'Spark 220',              building: 'Spark', floor: 2, x: 10, y: 20, type: 'room', door: 180 },
    sp240:  { name: 'Spark 240',              building: 'Spark', floor: 2, x: 32, y: 20, type: 'room', door: 180 },
    spElev: { name: 'Spark elevator',         building: 'Spark', floor: 2, x: 40, y: 20, type: 'elevator', aliases: ['spark elevator', 'elevator'] },
    spExit: { name: 'Spark west stairwell exit', building: 'Spark', floor: 2, x: 0, y: 30, type: 'exit', aliases: ['exit', 'stairwell'] },

    // TFLO, floors 1-3 (S3 Mark, S4 Elena)
    tf239:    { name: 'TFLO 239',               building: 'TFLO', floor: 2, x: 0,  y: 0,  type: 'room', door: 0 },
    tf2J:     { name: 'TFLO floor 2 junction',  building: 'TFLO', floor: 2, x: 12, y: 0,  type: 'junction' },
    tf2Elev:  { name: 'TFLO elevator, floor 2', building: 'TFLO', floor: 2, x: 12, y: 10, type: 'elevator', aliases: ['tflo elevator', 'elevator'] },
    tf2Stair: { name: 'TFLO stairs, floor 2',   building: 'TFLO', floor: 2, x: 30, y: 0,  type: 'stairs', aliases: ['stairs'] },
    tf3Elev:  { name: 'TFLO elevator, floor 3', building: 'TFLO', floor: 3, x: 12, y: 10, type: 'elevator', aliases: ['tflo elevator', 'elevator'] },
    tf120:    { name: 'TFLO 120',               building: 'TFLO', floor: 1, x: 0,  y: 0,  type: 'room', door: 0 },
    tf1J:     { name: 'TFLO floor 1 junction',  building: 'TFLO', floor: 1, x: 12, y: 0,  type: 'junction' },
    tf131:    { name: 'TFLO 131',               building: 'TFLO', floor: 1, x: 22, y: 0,  type: 'room', door: 0 },
    tf1Stair: { name: 'TFLO stairs, floor 1',   building: 'TFLO', floor: 1, x: 30, y: 0,  type: 'stairs', aliases: ['stairs'] },
    tf1Elev:  { name: 'TFLO elevator, floor 1', building: 'TFLO', floor: 1, x: 12, y: 10, type: 'elevator', aliases: ['tflo elevator', 'elevator'] },
    tf1Lobby: { name: 'TFLO main lobby',        building: 'TFLO', floor: 1, x: 12, y: 24, type: 'junction', busy: true, aliases: ['main lobby', 'lobby'] },
    tf1SW:    { name: 'TFLO west hallway corner', building: 'TFLO', floor: 1, x: 0, y: 36, type: 'junction' },
    tf1Cafe:  { name: 'TFLO cafeteria',         building: 'TFLO', floor: 1, x: 14, y: 36, type: 'room', door: 180, aliases: ['cafeteria', 'lunch', 'cafe'] },
    tf1Exit:  { name: 'TFLO main entrance',     building: 'TFLO', floor: 1, x: 24, y: 24, type: 'exit', aliases: ['main entrance', 'entrance', 'exit'] },
  },
  edges: [
    ['spNW', 'sp210'], ['sp210', 'sp201'], ['sp201', 'spN'], ['spN', 'sp250'], ['spN', 'spNE'],
    ['spN', 'sp233'], ['sp233', 'spS'], ['spNW', 'spSW'], ['spSW', 'spExit'],
    ['spSW', 'sp220'], ['sp220', 'spS', { obstacle: { what: 'Bench', side: 'right', at: 8 } }],
    ['spS', 'sp240'], ['sp240', 'spElev'], ['spNE', 'spElev'],

    ['tf239', 'tf2J'], ['tf2J', 'tf2Elev'], ['tf2J', 'tf2Stair'],
    ['tf2Elev', 'tf1Elev', { kind: 'elevator' }], ['tf2Elev', 'tf3Elev', { kind: 'elevator' }],
    ['tf2Stair', 'tf1Stair', { kind: 'stairs' }],
    ['tf120', 'tf1J'], ['tf1J', 'tf131'], ['tf131', 'tf1Stair'], ['tf1J', 'tf1Elev'],
    ['tf1Elev', 'tf1Lobby'], ['tf1Lobby', 'tf1Exit'], ['tf1Lobby', 'tf1Cafe'],
    ['tf120', 'tf1SW'], ['tf1SW', 'tf1Cafe'],
  ],
}

if (typeof module !== 'undefined') module.exports = MAP
