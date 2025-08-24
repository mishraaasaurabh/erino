export function buildLeadQuery(q = {}) {
  const where = {};

  // Strings: equals, contains
  for (const key of ['email', 'company', 'city']) {
    const v = q[`${key}`];
    const contains = q[`${key}_contains`];
    if (v) where[key] = v;
    if (contains) where[key] = { $regex: contains, $options: 'i' };
  }

  // Enums: equals, in
  for (const key of ['status', 'source']) {
    const v = q[key];
    const inList = q[`${key}_in`];
    if (v) where[key] = v;
    if (inList) where[key] = { $in: String(inList).split(',') };
  }

  // Numbers: equals, gt, lt, between
  for (const key of ['score', 'lead_value']) {
    const v = q[key];
    const gt = q[`${key}_gt`];
    const lt = q[`${key}_lt`];
    const between = q[`${key}_between`]; // "min,max"
    if (v !== undefined) where[key] = Number(v);
    if (gt !== undefined || lt !== undefined) {
      where[key] = { ...(where[key] || {}) };
      if (gt !== undefined) where[key]['$gt'] = Number(gt);
      if (lt !== undefined) where[key]['$lt'] = Number(lt);
    }
    if (between) {
      const [min, max] = String(between).split(',').map(Number);
      where[key] = { $gte: min, $lte: max };
    }
  }

  // Dates: on, before, after, between
  for (const key of ['created_at', 'last_activity_at']) {
    const on = q[`${key}_on`];
    const before = q[`${key}_before`];
    const after = q[`${key}_after`];
    const between = q[`${key}_between`]; // "startISO,endISO"
    if (on) {
      const d = new Date(on);
      const next = new Date(d); next.setDate(d.getDate() + 1);
      where[key] = { $gte: d, $lt: next };
    }
    if (before || after) {
      where[key] = { ...(where[key] || {}) };
      if (after) where[key]['$gte'] = new Date(after);
      if (before) where[key]['$lte'] = new Date(before);
    }
    if (between) {
      const [start, end] = String(between).split(',');
      where[key] = { $gte: new Date(start), $lte: new Date(end) };
    }
  }

  // Boolean: equals
  if (q.is_qualified !== undefined) {
    where.is_qualified = ['true', '1', true].includes(q.is_qualified);
  }

  return where;
}
