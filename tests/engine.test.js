// Run with: node tests/engine.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const E = new Function(src + ';return {total,isBlackjack,hiLo,newShoe,decksLeft,trueCount,betUnits,payout,dealerHits,bestPlay,RANKS}')();
const c = s => s.split(' ').map(r => ({ r, s: '♠' }));
const play = (h, up, o) => E.bestPlay(c(h), up, o).move;
let n = 0; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };

eq(E.total(c('A 6')), { t: 17, soft: true }); eq(E.total(c('A 6 K')), { t: 17, soft: false });
eq(E.total(c('A A 9')), { t: 21, soft: true }); eq(E.total(c('A A A K')).t, 13);
eq(E.dealerHits(c('A 6'), false), false); eq(E.dealerHits(c('A 6'), true), true);
eq(E.dealerHits(c('10 6'), false), true); eq(E.dealerHits(c('10 7'), true), false);

// Count: every full deck balances to zero
for (const d of [1, 2, 6, 8]) { const s = E.newShoe(d); eq(s.length, 52 * d); eq(s.reduce((a, x) => a + E.hiLo(x.r), 0), 0); }
eq(E.RANKS.map(E.hiLo), [-1, 1, 1, 1, 1, 1, 0, 0, 0, -1, -1, -1, -1]);
eq(E.trueCount(6, 156), 2); eq(E.decksLeft(312), 6); eq(E.decksLeft(3), .5);
eq([1, 2, 3, 4, 5].map(E.betUnits), [1, 2, 4, 6, 8]);

// Payouts, stake included
const pay = (h, d, split) => E.payout({ cards: c(h), bet: 10, split }, c(d));
eq(pay('A K', '10 9'), 25); eq(pay('A K', 'A K'), 10); eq(pay('A K', '10 9', true), 20);
eq(pay('7 7 7', 'A K'), 0); eq(pay('10 8', '10 8'), 10); eq(pay('10 6 K', '10 6 K'), 0); eq(pay('10 2', '10 6 K'), 20);

// Basic strategy tables, dealer 2 to ace
const UP = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'A'];
const table = {
  '5 3': 'HHHHHHHHHH', '5 4': 'HDDDDHHHHH', '6 4': 'DDDDDDDDHH', '6 5': 'DDDDDDDDDH', '10 2': 'HHSSSHHHHH',
  '10 3': 'SSSSSHHHHH', '10 6': 'SSSSSHHHHH', '10 7': 'SSSSSSSSSS',
  'A 2': 'HHHDDHHHHH', 'A 3': 'HHHDDHHHHH', 'A 4': 'HHDDDHHHHH', 'A 5': 'HHDDDHHHHH', 'A 6': 'HDDDDHHHHH', 'A 7': 'SDDDDSSHHH', 'A 8': 'SSSSSSSSSS', 'A 9': 'SSSSSSSSSS',
  '2 2': 'PPPPPPHHHH', '3 3': 'PPPPPPHHHH', '4 4': 'HHHPPHHHHH', '5 5': 'DDDDDDDDHH', '6 6': 'PPPPPHHHHH', '7 7': 'PPPPPPHHHH',
  '8 8': 'PPPPPPPPPP', '9 9': 'PPPPPSPPSS', '10 K': 'SSSSSSSSSS', 'A A': 'PPPPPPPPPP'
};
for (const [h, row] of Object.entries(table)) eq(UP.map(u => play(h, u)).join(''), row, h);
eq(play('6 5', 'A', { h17: true }), 'D'); eq(play('A 7', '2', { h17: true }), 'D'); eq(play('A 8', '6', { h17: true }), 'D');
eq(play('A 7', '4', { canDouble: false }), 'S'); eq(play('A 2 5', '4', { canDouble: false }), 'S'); eq(play('A A', '6', { canSplit: false }), 'H');

// Count-based changes
eq(play('10 6', '10', { tc: 0 }), 'S'); eq(play('10 6', '10', { tc: -.5 }), 'H'); eq(play('10 5', '10', { tc: 4 }), 'S');
eq(play('10 2', '4', { tc: -1 }), 'H'); eq(play('10 2', '4', { tc: 0 }), 'S'); eq(play('8 8', '10', { tc: 5 }), 'P');
eq(play('6 4', '10', { tc: 4, canDouble: false }), 'H');
console.log(n + ' checks passed');
