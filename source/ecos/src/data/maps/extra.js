// Shared scripts: inns, shops.
export const maps = {};
export const scripts = { async fonda(s, n) { await s.fonda(n?.id || 'doctora'); }, async tienda(s, n) { await s.shop(n?.id || 'tendero', n?.stock); } };
