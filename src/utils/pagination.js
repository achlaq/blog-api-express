exports.buildPagination = (page = 1, size = 10) => {
  const p = Math.max(parseInt(page, 10) || 1, 1);
  const s = Math.max(parseInt(size, 10) || 10, 1);

  const limit = s;
  const offset = (p - 1) * s;

  return { limit, offset };
};
