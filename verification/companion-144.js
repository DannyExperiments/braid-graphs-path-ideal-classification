"use strict";
const assert = require("node:assert/strict");

function moves(word, diagram) {
  const result = [];
  for (let i = 0; i + 2 < word.length; i++) {
    const a = Number(word[i]), b = Number(word[i + 1]);
    if (a !== b && word[i] === word[i + 2] && diagram[a][b]) {
      result.push(word.slice(0, i) + b + a + b + word.slice(i + 3));
    }
  }
  return result;
}

function extend(columns, i, diagram) {
  const root = columns[i];
  return columns.map((col, j) => j === i ? col.map(x => -x)
    : diagram[i][j] ? col.map((x, k) => x + root[k]) : col);
}

function* reducedWords(diagram, length, word = "", columns = null) {
  const rank = diagram.length;
  if (!columns) columns = diagram.map((_, j) => diagram.map((_, i) => Number(i === j)));
  if (length === 0) {
    yield word;
    return;
  }
  for (let i = 0; i < rank; i++) {
    if (columns[i].every(x => x >= 0)) {
      yield* reducedWords(diagram, length - 1, word + i, extend(columns, i, diagram));
    }
  }
}

function braidClass(start, diagram, seen = new Set()) {
  const words = [start];
  seen.add(start);
  for (let i = 0; i < words.length; i++) {
    for (const next of moves(words[i], diagram)) {
      if (seen.has(next)) continue;
      seen.add(next);
      words.push(next);
    }
  }
  return words;
}

function nonmedian(words, diagram) {
  if (words.length <= 3) return null;
  const indices = new Map(words.map((word, i) => [word, i]));
  const edges = words.map(word => moves(word, diagram).map(next => indices.get(next)));
  const distances = edges.map((_, start) => {
    const dist = new Int32Array(edges.length).fill(-1);
    const queue = [start];
    dist[start] = 0;
    for (let i = 0; i < queue.length; i++) {
      const v = queue[i];
      for (const u of edges[v]) {
        if (dist[u] >= 0) continue;
        dist[u] = dist[v] + 1;
        queue.push(u);
      }
    }
    return dist;
  });

  // The quadrangle condition characterizes modularity for bipartite graphs.
  // In graphs satisfying it, excluding K_2,3 gives the median condition.
  for (let x = 0; x < edges.length; x++) {
    for (let i = 0; i < edges[x].length; i++) {
      const y = edges[x][i];
      for (let j = 0; j < i; j++) {
        const z = edges[x][j];
        const common = edges[y].filter(u => edges[z].includes(u));
        if (common.length >= 3) return {type:"multiple", triple:common.slice(0,3).map(u=>words[u]), witnesses:[words[y],words[z]]};
        for (let root = 0; root < edges.length; root++) {
          const d = distances[root][x];
          if (distances[root][y] !== d - 1 || distances[root][z] !== d - 1) continue;
          if (!common.some(u => distances[root][u] === d - 2)) {
            return {type:"missing", triple:[words[root], words[y], words[z]], witnesses:[]};
          }
        }
      }
    }
  }
  return null;
}

function search(diagram, maxLength) {
  const stats = [];
  for (let length = 0; length <= maxLength; length++) {
    const seen = new Set();
    let count = 0, largest = 0;
    for (const word of reducedWords(diagram, length)) {
      if (seen.has(word)) continue;
      const words = braidClass(word, diagram, seen);
      count++;
      largest = Math.max(largest, words.length);
      const witness = nonmedian(words, diagram);
      if (witness) return {length, diagram, words, witness, stats};
    }
    stats.push({length, count, words: seen.size, largest});
  }
  return {diagram, stats};
}

const affineA2 = [[0,1,1],[1,0,1],[1,1,0]];
const result = search(affineA2, 18);
assert(!result.witness);

let tripleChecks = 0;
for (let length = 0; length <= 12; length++) {
  const seen = new Set();
  for (const word of reducedWords(affineA2, length)) {
    if (seen.has(word)) continue;
    const words = braidClass(word, affineA2, seen);
    const index = new Map(words.map((item, i) => [item, i]));
    const distances = words.map((start, i) => {
      const distance = new Int32Array(words.length).fill(-1);
      const queue = [start];
      distance[i] = 0;
      for (let j = 0; j < queue.length; j++) {
        for (const next of moves(queue[j], affineA2)) {
          const k = index.get(next);
          if (distance[k] !== -1) continue;
          distance[k] = distance[index.get(queue[j])] + 1;
          queue.push(next);
        }
      }
      return distance;
    });
    const inInterval = (i,j,k) => distances[i][k]+distances[k][j]===distances[i][j];
    for (let a = 0; a < words.length; a++) {
      for (let b = a + 1; b < words.length; b++) {
        for (let c = b + 1; c < words.length; c++) {
          let common = 0;
          for (let v = 0; v < words.length; v++) {
            if (inInterval(a,b,v) && inInterval(a,c,v) && inInterval(b,c,v)) common++;
          }
          assert.equal(common, 1);
          tripleChecks++;
        }
      }
    }
  }
}
console.log(JSON.stringify({
  lengths: result.stats,
  braidClasses: result.stats.reduce((sum, row) => sum + row.count, 0),
  reducedWords: result.stats.reduce((sum, row) => sum + row.words, 0),
  tripleChecks
}));

