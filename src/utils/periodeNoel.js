// -*- mode: js; js-indent-level: 2; -*-

// Période de Noël : du 1er au 25 décembre, d'après la date du navigateur.
// Pendant cette période, le bandeau « Découvrez nos packs cadeaux » s'affiche
// (Banniere.vue) et les packs sont mis en avant au-dessus des bières sur la
// page des bières (BeerList.vue). Pour changer les dates, c'est ici seulement.
export function isPeriodeNoel (date = new Date()) {
  const month = date.getMonth() // 0-11, décembre = 11
  const day = date.getDate() // 1-31
  return month === 11 && day >= 1 && day <= 25
}
