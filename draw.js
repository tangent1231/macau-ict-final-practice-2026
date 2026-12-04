// Keep personal mocks and hosted rooms on the same 20-question format.
globalThis.drawPracticeRound = function drawPracticeRound(pool, track, shuffle) {
  const limit = Math.min(20, pool.length);
  if (track === 'cloud') return shuffle([...pool]).slice(0, limit);

  const groups = new Map();
  for (const question of pool) {
    if (!groups.has(question.topic)) groups.set(question.topic, []);
    groups.get(question.topic).push(question);
  }
  const buckets = shuffle([...groups.values()].map(group => shuffle(group)));
  const selected = [];
  while (selected.length < limit) {
    for (const bucket of buckets) {
      if (bucket.length) selected.push(bucket.pop());
      if (selected.length === limit) break;
    }
  }
  return shuffle(selected);
};
