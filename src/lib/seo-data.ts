// ────────────────────────────────────────────────────────────────────────────
// Les 27 communes SEO actives Air G Énergie (100 % contenu unique sur mesure)
// ────────────────────────────────────────────────────────────────────────────
export const CITIES_SLUGS = [
  // Secteur Miramas & Étang Ouest (7)
  "miramas",
  "miramas-le-vieux",
  "grans",
  "cornillon-confoux",
  "istres",
  "entressen",
  "saint-chamas",

  // Bassin Salonnais & Plaine de la Crau (6)
  "salon-de-provence",
  "pelissanne",
  "lancon-provence",
  "lambesc",
  "la-fare-les-oliviers",
  "saint-martin-de-crau",

  // Alpilles & Val de Durance (7)
  "eyguieres",
  "senas",
  "mallemort",
  "mouries",
  "maussane-les-alpilles",
  "eygalieres",
  "saint-remy-de-provence",

  // Pays d'Aix & Vallée de l'Arc (7)
  "coudoux",
  "velaux",
  "ventabren",
  "eguilles",
  "puyricard",
  "aix-en-provence",
  "cabries",
];

// Les 10 pôles urbains majeurs disposant également de pages dédiées /[ville]/gainable et /[ville]/entretien
export const MAJOR_CITY_POLES_10 = [
  "miramas",
  "salon-de-provence",
  "istres",
  "aix-en-provence",
  "puyricard",
  "pelissanne",
  "lancon-provence",
  "saint-chamas",
  "saint-martin-de-crau",
  "lambesc",
];

// Anciennes communes retirées de l'indexation (renvoient HTTP 410 Gone sans redirection)
export const REMOVED_LEGACY_CITIES = [
  "martigues", "port-de-bouc", "fos-sur-mer", "chateauneuf-les-martigues",
  "rognac", "vitrolles", "marignane", "marseille", "arles", "aubagne",
  "la-ciotat", "les-pennes-mirabeau", "allauch", "gardanne", "chateaurenard",
  "tarascon", "bouc-bel-air", "berre-l-etang", "auriol", "plan-de-cuques",
  "septemes-les-vallons", "trets", "cassis", "roquefort-la-bedoule",
  "carnoux-en-provence", "gemenos", "venelles", "sausset-les-pins",
  "carry-le-rouet", "port-saint-louis-du-rhone", "la-destrousse",
  "la-bouilladisse", "roquevaire", "peypin", "greasque", "meyreuil",
  "fuveau", "rousset", "peynier", "chateauneuf-le-rouge", "meyrargues",
  "peyrolles-en-provence", "jouques", "saint-paul-les-durance",
  "le-puy-sainte-reparade", "saint-esteve-janson", "la-roque-d-antheron",
  "charleval", "alleins", "lamanon", "aurons", "vernegues", "la-barben",
  "saint-cannat", "ceyreste", "cuges-les-pins", "belcodene", "cadolive",
  "saint-savournin", "mimet", "simiane-collongue", "barbenthane", "barbentane",
  "boulbon", "cabannes", "eyragues", "graveson", "maillane", "noves", "orgon",
  "plan-d-orgon", "fontvieille", "les-baux-de-provence", "le-paradou",
  "molleges", "saint-andiol", "verquieres", "saint-etienne-du-gres",
  "mas-blanc-des-alpilles", "saint-pierre-de-mezoargues", "ensues-la-redonne",
  "le-rove", "gignac-la-nerthe", "la-grande-motte",
];

// ────────────────────────────────────────────────────────────────────────────
// Villes pour la réservation (rayon ~50 km autour de Miramas)
// Utilisé pour les prestations d'entretien, dépannage, installation
// ────────────────────────────────────────────────────────────────────────────
export const BOOKING_CITIES_50KM = [
  // Miramas et communes limitrophes directes
  { slug: "miramas", label: "Miramas" },
  { slug: "istres", label: "Istres" },
  { slug: "grans", label: "Grans" },
  { slug: "entressen", label: "Entressen" },
  { slug: "cornillon-confoux", label: "Cornillon-Confoux" },
  { slug: "saint-chamas", label: "Saint-Chamas" },
  { slug: "fos-sur-mer", label: "Fos-sur-Mer" },
  { slug: "port-de-bouc", label: "Port-de-Bouc" },
  { slug: "martigues", label: "Martigues" },
  { slug: "chateauneuf-les-martigues", label: "Châteauneuf-les-Martigues" },
  { slug: "berre-l-etang", label: "Berre-l'Étang" },
  { slug: "rognac", label: "Rognac" },
  { slug: "vitrolles", label: "Vitrolles" },
  { slug: "marignane", label: "Marignane" },
  { slug: "la-fare-les-oliviers", label: "La Fare-les-Oliviers" },
  { slug: "lancon-provence", label: "Lançon-de-Provence" },
  { slug: "pelissanne", label: "Pélissanne" },
  { slug: "salon-de-provence", label: "Salon-de-Provence" },
  // Alpilles / Crau
  { slug: "saint-martin-de-crau", label: "Saint-Martin-de-Crau" },
  { slug: "arles", label: "Arles" },
  { slug: "port-saint-louis-du-rhone", label: "Port-Saint-Louis-du-Rhône" },
  { slug: "saint-remy-de-provence", label: "Saint-Rémy-de-Provence" },
  { slug: "tarascon", label: "Tarascon" },
  { slug: "fontvieille", label: "Fontvieille" },
  { slug: "mouries", label: "Mouriès" },
  { slug: "eygalieres", label: "Eygalières" },
  { slug: "les-baux-de-provence", label: "Les Baux-de-Provence" },
  { slug: "maussane-les-alpilles", label: "Maussane-les-Alpilles" },
  { slug: "eyguieres", label: "Eyguières" },
  { slug: "lamanon", label: "Lamanon" },
  { slug: "mallemort", label: "Mallemort" },
  { slug: "alleins", label: "Alleins" },
  { slug: "vernegues", label: "Vernègues" },
  // Étang de Berre / Marseille nord
  { slug: "les-pennes-mirabeau", label: "Les Pennes-Mirabeau" },
  { slug: "septemes-les-vallons", label: "Septèmes-les-Vallons" },
  { slug: "cabries", label: "Cabriès" },
  { slug: "velaux", label: "Velaux" },
  { slug: "coudoux", label: "Coudoux" },
  { slug: "ventabren", label: "Ventabren" },
  { slug: "eguilles", label: "Éguilles" },
  // Aix-en-Provence / pays d'Aix
  { slug: "aix-en-provence", label: "Aix-en-Provence" },
  { slug: "lambesc", label: "Lambesc" },
  { slug: "saint-cannat", label: "Saint-Cannat" },
  { slug: "la-roque-d-antheron", label: "La Roque-d'Anthéron" },
  { slug: "charleval", label: "Charleval" },
  { slug: "gardanne", label: "Gardanne" },
  { slug: "bouc-bel-air", label: "Bouc-Bel-Air" },
  // Marseille
  { slug: "marseille", label: "Marseille" },
  { slug: "sausset-les-pins", label: "Sausset-les-Pins" },
  { slug: "carry-le-rouet", label: "Carry-le-Rouet" },
  { slug: "ensues-la-redonne", label: "Ensuès-la-Redonne" },
];

// ────────────────────────────────────────────────────────────────────────────
// Villes pour devis & diagnostic (rayon ~100 km autour de Miramas)
// ────────────────────────────────────────────────────────────────────────────
export const BOOKING_CITIES_100KM = [
  ...BOOKING_CITIES_50KM,
  // Var (ouest)
  { slug: "toulon", label: "Toulon" },
  { slug: "hyeres", label: "Hyères" },
  { slug: "la-seyne-sur-mer", label: "La Seyne-sur-Mer" },
  { slug: "six-fours-les-plages", label: "Six-Fours-les-Plages" },
  { slug: "sanary-sur-mer", label: "Sanary-sur-Mer" },
  { slug: "bandol", label: "Bandol" },
  { slug: "la-ciotat", label: "La Ciotat" },
  { slug: "cassis", label: "Cassis" },
  { slug: "aubagne", label: "Aubagne" },
  // Gard / Nîmes
  { slug: "nimes", label: "Nîmes" },
  { slug: "saint-gilles", label: "Saint-Gilles" },
  { slug: "vauvert", label: "Vauvert" },
  { slug: "beaucaire", label: "Beaucaire" },
  // Vaucluse / Avignon
  { slug: "avignon", label: "Avignon" },
  { slug: "chateaurenard", label: "Châteaurenard" },
  { slug: "barbentane", label: "Barbentane" },
  { slug: "graveson", label: "Graveson" },
  { slug: "noves", label: "Noves" },
  { slug: "orgon", label: "Orgon" },
  { slug: "pertuis", label: "Pertuis" },
  { slug: "manosque", label: "Manosque" },
];

export const SERVICES_SLUGS = [
  "gainable",
  "entretien",
];

// ────────────────────────────────────────────────────────────────────────────
// Sélection géographique exacte des campagnes Google Ads Air G Énergie (13)
// (De Miramas jusqu'à Cabriès — strictement identique à la campagne Entretien)
// ────────────────────────────────────────────────────────────────────────────
export const ADS_ENTRETIEN_CITIES_22 = [
  { slug: "miramas", label: "Miramas", postalCode: "13140" },
  { slug: "salon-de-provence", label: "Salon-de-Provence", postalCode: "13300" },
  { slug: "istres", label: "Istres", postalCode: "13800" },
  { slug: "entressen", label: "Entressen", postalCode: "13118" },
  { slug: "saint-chamas", label: "Saint-Chamas", postalCode: "13250" },
  { slug: "grans", label: "Grans", postalCode: "13450" },
  { slug: "cornillon-confoux", label: "Cornillon-Confoux", postalCode: "13250" },
  { slug: "pelissanne", label: "Pélissanne", postalCode: "13330" },
  { slug: "lancon-provence", label: "Lançon-Provence", postalCode: "13680" },
  { slug: "la-fare-les-oliviers", label: "La Fare-les-Oliviers", postalCode: "13580" },
  { slug: "eyguieres", label: "Eyguières", postalCode: "13430" },
  { slug: "saint-martin-de-crau", label: "Saint-Martin-de-Crau", postalCode: "13310" },
  { slug: "mouries", label: "Mouriès", postalCode: "13890" },
  { slug: "maussane-les-alpilles", label: "Maussane-les-Alpilles", postalCode: "13520" },
  { slug: "aix-en-provence", label: "Aix-en-Provence", postalCode: "13100" },
  { slug: "eguilles", label: "Éguilles", postalCode: "13510" },
  { slug: "venelles", label: "Venelles", postalCode: "13770" },
  { slug: "lambesc", label: "Lambesc", postalCode: "13410" },
  { slug: "ventabren", label: "Ventabren", postalCode: "13122" },
  { slug: "coudoux", label: "Coudoux", postalCode: "13111" },
  { slug: "velaux", label: "Velaux", postalCode: "13880" },
  { slug: "cabries", label: "Cabriès", postalCode: "13480" },
];

export const ADS_INCLUDED_GEO_CONSTANTS_22 = [
  "geoTargetConstants/9049885", // Miramas
  "geoTargetConstants/9050190", // Salon-de-Provence
  "geoTargetConstants/1006345", // Istres (+ Entressen)
  "geoTargetConstants/9050096", // Saint-Chamas
  "geoTargetConstants/9055032", // 13250 (Saint-Chamas / Cornillon-Confoux)
  "geoTargetConstants/9109989", // 13450 (Grans)
  "geoTargetConstants/9049984", // Pélissanne
  "geoTargetConstants/9049732", // Lançon-Provence
  "geoTargetConstants/9055059", // 13680 (Lançon-Provence)
  "geoTargetConstants/9049704", // La Fare-les-Oliviers
  "geoTargetConstants/9049562", // Eyguières
  "geoTargetConstants/9050149", // Saint-Martin-de-Crau
  "geoTargetConstants/9249325", // Mouriès
  "geoTargetConstants/9235359", // Maussane-les-Alpilles
  "geoTargetConstants/1006327", // Aix-en-Provence
  "geoTargetConstants/1006340", // Éguilles
  "geoTargetConstants/9050292", // Venelles
  "geoTargetConstants/9049730", // Lambesc
  "geoTargetConstants/9050294", // Ventabren
  "geoTargetConstants/9251409", // Coudoux
  "geoTargetConstants/9050287", // Velaux
  "geoTargetConstants/9049401", // Cabriès
];

export const ADS_EXCLUDED_GEO_CONSTANTS = [
  "geoTargetConstants/1006356", // Marseille (EXCLU)
  "geoTargetConstants/9049858", // Martigues (EXCLU)
  "geoTargetConstants/1006341", // Fos-sur-Mer (EXCLU)
  "geoTargetConstants/1006360", // Port-de-Bouc (EXCLU)
  "geoTargetConstants/1006373", // Vitrolles (EXCLU)
  "geoTargetConstants/9049339", // Berre-l'Étang (EXCLU)
];

export const ADS_EXCLUDED_CITY_KEYWORDS = [
  "marseille",
  "martigues",
  "fos",
  "fos sur mer",
  "port de bouc",
  "vitrolles",
  "berre",
  "berre l etang",
  "arles",
  "toulon",
  "avignon",
  "nimes",
  "nîmes",
  "montpellier",
  "nice",
  "cannes",
  "antibes",
  "lyon",
  "paris",
  "beziers",
  "vaucluse",
  "var",
  "gard",
];

export function unslugify(slug: string): string {
  if (!slug) return '';
  return slug
    .split('-')
    .map(word => {
      // Special cases
      if (word === 'les') return 'les';
      if (word === 'de') return 'de';
      if (word === 'sur') return 'sur';
      if (word === 'en') return 'en';
      if (word === 'l') return "l'";
      if (word === 'd') return "d'";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ')
    .replace("l' ", "l'")
    .replace("d' ", "d'");
}

export function formatServiceName(slug: string): string {
  switch (slug) {
    case 'climatisation': return 'Climatisation Réversible';
    case 'pompe-a-chaleur': return 'Pompe à Chaleur (PAC)';
    case 'gainable': return 'Climatisation Gainable';
    case 'entretien': return 'Entretien Climatisation & PAC';
    case 'drv-cta': return 'DRV, VRV & CTA Industriel';
    default: return unslugify(slug);
  }
}
