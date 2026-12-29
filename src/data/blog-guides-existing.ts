import type { BlogPostWithCategory } from '@/lib/blog-public';

export const CAT_ENTRETIEN = {
  id: '3e63299b-a5f1-43a0-b849-993317b52ae7',
  name: 'Entretien & Réglementation',
  slug: 'entretien-maintenance',
};

export const CAT_GAINABLE_TECH = {
  id: '8c412840-92b4-4d1e-9a0b-51c2027a1101',
  name: 'Gainable & Technologies',
  slug: 'gainable-technologies',
};

export const CAT_CLIMAT_AIR = {
  id: '2746e616-2bd2-4036-95ab-33a855934bd5',
  name: 'Climat Provençal & Qualité d’Air',
  slug: 'conseils-locaux',
};

// ────────────────────────────────────────────────────────────────────────────
// LES 5 URLs DE BLOG DÉJÀ INDEXÉES SUR GOOGLE (SLUGS 100 % PRÉSERVÉS)
// Enrichies en profondeur avec l'expertise terrain de Maroan Gharib
// ────────────────────────────────────────────────────────────────────────────
export const EXISTING_UPGRADED_GUIDES: BlogPostWithCategory[] = [
  {
    id: 'geo-guide-decret-2020-912-cerfa',
    title: "Décret n° 2020-912 : l'entretien de climatisation et PAC est-il obligatoire ? (Cerfa, assurance, locataire)",
    slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
    category_id: CAT_ENTRETIEN.id,
    author_id: null,
    focus_keyword: 'decret 2020-912 entretien climatisation obligatoire cerfa',
    meta_title: 'Décret 2020-912 & Cerfa Clim Obligatoire : Règles & Prix (13)',
    meta_description: "Entretien climatisation obligatoire (Décret 2020-912, 4 à 70 kW) : fréquence légale vs usage en Provence, attestation Cerfa, locataire/propriétaire. Dès 156€.",
    excerpt: "Ce que dit réellement le décret n° 2020-912 (articles R.224-44-1 à R.224-44-5), la différence entre l'obligation légale tous les 2 ans et notre recommandation annuelle en Provence, et qui paie entre locataire et propriétaire.",
    featured_image: '/images/seo-2027/diagnostic-frigoriste-manometre-fuite.webp',
    featured_image_alt: "Frigoriste certifié Air G Énergie effectuant les mesures réglementaires d'entretien Décret 2020-912",
    reading_time: 8,
    status: 'published',
    published_at: '2026-11-18T07:30:00.000Z',
    created_at: '2026-11-18T07:30:00.000Z',
    updated_at: '2026-12-28T18:00:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_ENTRETIEN.name, slug: CAT_ENTRETIEN.slug },
    content: `
<div class="geo-summary">
<strong>En bref (réglementation en vigueur) :</strong> en France, le <strong>décret n° 2020-912 du 28 juillet 2020</strong> (Code de l'environnement, art. R.224-44 à R.224-44-5) impose un entretien par un professionnel qualifié au maximum <strong>tous les 2 ans</strong> pour tout système thermodynamique (climatisation réversible, gainable, pompe à chaleur) d'une puissance nominale comprise entre <strong>4 kW et 70 kW</strong>, avec remise d'une <strong>attestation officielle d'entretien sous 15 jours</strong>. Chez <strong>Air G Énergie</strong> (Miramas, +215 avis 5★), nos forfaits réglementaires démarrent à <a href="/reservation-en-ligne/entretien-climatisation-preventive"><strong>156 € TTC</strong></a>.
</div>

<h2>1. Ce que la loi impose réellement vs ce que nous voyons sur le terrain dans le 13</h2>
<p>Sur le terrain, entre <a href="/miramas">Miramas</a>, <a href="/salon-de-provence">Salon-de-Provence</a>, <a href="/istres">Istres</a> et <a href="/aix-en-provence">Aix-en-Provence</a>, beaucoup de propriétaires confondent trois choses distinctes : <strong>ce que la loi impose</strong>, <strong>ce que le fabricant exige pour sa garantie</strong>, et <strong>ce que l'usage réel en Provence réclame</strong>.</p>

<table>
  <thead>
    <tr>
      <th>Puissance / Critère</th>
      <th>Obligation légale (Décret 2020-912 &amp; F-Gas)</th>
      <th>Recommandation d'artisan Air G Énergie en Provence</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Moins de 4 kW</strong> (ex. petit monosplit de chambre 2,5 kW)</td>
      <td>Hors seuil du décret 2020-912</td>
      <td><strong>Visite annuelle vivement conseillée</strong> : la turbine s'encrasse tout autant en mode froid l'été</td>
    </tr>
    <tr>
      <td><strong>De 4 kW à 70 kW</strong> (majorité des splits séjour, multisplits, gainables et PAC Air/Eau)</td>
      <td><strong>Obligatoire tous les 2 ans maximum</strong> + attestation remise sous 15 jours</td>
      <td><strong>Entretien annuel recommandé</strong> dès que l'appareil chauffe l'hiver ET rafraîchit l'été</td>
    </tr>
    <tr>
      <td><strong>Charge fluide &ge; 5 tonnes éq. CO₂</strong> (gros systèmes, tertiaire VRV/DRV)</td>
      <td><strong>Contrôle d'étanchéité annuel F-Gas obligatoire</strong> (Cerfa n° 15497 par frigoriste certifié)</td>
      <td>Contrat annuel avec registre réglementaire (<a href="/reservation-en-ligne/vrv">remise -20 % VRV en ligne</a>)</td>
    </tr>
  </tbody>
</table>

<p><strong>Attention à un piège courant sur le seuil des 4 kW :</strong> on regarde la puissance thermique <em>nominale</em> du système desservant le bâtiment. Un monosplit de salon de 4,2 ou 5 kW, un bi-split, un <a href="/gainable">gainable multizone Airzone</a> ou une pompe à chaleur Air/Eau dépassent presque toujours les 4 kW et entrent donc de plein droit dans l'obligation légale.</p>

<h2>2. Pourquoi en Provence, attendre deux ans est souvent un mauvais calcul</h2>
<p>Le législateur a fixé un plafond national (« au maximum tous les deux ans ») valable aussi bien à Lille qu'en Provence. Or, dans les Bouches-du-Rhône — que vous habitiez en bord d'étang à <a href="/saint-chamas">Saint-Chamas</a> ou <a href="/istres">Istres</a>, sous les pinèdes de <a href="/pelissanne">Pélissanne</a>, <a href="/lancon-provence">Lançon-Provence</a> et <a href="/cabries">Cabriès</a>, ou en plaine de Crau à <a href="/saint-martin-de-crau">Saint-Martin-de-Crau</a> — votre machine travaille sur <strong>deux saisons complètes</strong> :</p>
<ul>
  <li><strong>De juin à septembre</strong>, la condensation d'humidité sur l'échangeur colle les poussières fines et les pollens de cyprès, pins et oliviers sur la turbine de soufflage.</li>
  <li><strong>De novembre à mars</strong>, la même machine repart pour 4 à 5 mois de chauffage quotidien face au Mistral.</li>
</ul>
<p>Au bout de deux ans sans nettoyage professionnel, nous mesurons très régulièrement une perte notable de débit d'air et <strong>20 à 30 % de surconsommation électrique</strong> — ce qui coûte sur votre facture EDF plus cher que la visite annuelle elle-même.</p>

<h2>3. Que doit obligatoirement vérifier le technicien pour délivrer l'attestation ?</h2>
<p>Conformément à l'arrêté du 24 juillet 2020 pris en application du décret, un véritable entretien réglementaire ne peut jamais se résumer à passer un coup d'aspirateur sur les filtres plastiques :</p>
<ol>
  <li><strong>Vérification de l'état général du système</strong> (échangeurs intérieur et extérieur, turbine, bac et écoulement des condensats, fixations, calorifuge des liaisons cuivre).</li>
  <li><strong>Nettoyage et réglage de l'installation</strong> (bâchage de protection murale sur split, lavage échangeur/turbine, nettoyage/vérification du réseau et des volets sur gainable).</li>
  <li><strong>Contrôle d'étanchéité du circuit de fluide frigorigène</strong> (réalisé par un technicien titulaire de l'<strong>attestation de capacité fluides frigorigènes</strong> : s'il y a suspicion de manque de gaz, on recherche la fuite, on ne recharge jamais à l'aveugle).</li>
  <li><strong>Évaluation du dimensionnement et conseils d'usage</strong> consignés sur l'attestation officielle remise dans un délai maximal de 15 jours (à conserver au moins 2 ans dans votre carnet du logement).</li>
</ol>

<h2>4. Locataire ou propriétaire bailleur : qui doit payer l'entretien de la clim ?</h2>
<p>C'est l'une des questions qu'on nous pose chaque semaine lors des états des lieux à <a href="/aix-en-provence">Aix-en-Provence</a>, <a href="/salon-de-provence">Salon-de-Provence</a> ou <a href="/miramas">Miramas</a> :</p>
<ul>
  <li><strong>À la charge du locataire (occupant) :</strong> sauf clause spécifique du bail l'incluant dans un forfait de charges géré par le bailleur, l'entretien courant et la visite périodique réglementaire relèvent des réparations et entretiens locatifs (comme pour une chaudière individuelle). Le locataire doit pouvoir présenter l'attestation à son propriétaire et à son assureur.</li>
  <li><strong>À la charge du propriétaire bailleur :</strong> les réparations lourdes liées à la vétusté (remplacement d'un compresseur, d'une carte mère ou de l'appareil complet en fin de vie), hors négligence manifeste d'entretien par l'occupant.</li>
</ul>

<h2>5. Pas d'amende policière, mais un vrai risque assurance et garantie constructeur</h2>
<p>Soyons transparents : le décret n° 2020-912 ne prévoit pas d'amende forfaitaire dressée par un contrôleur public chez le particulier. En revanche, l'absence d'attestation d'entretien à jour vous expose à deux sanctions financières très concrètes :</p>
<ul>
  <li><strong>Refus de prise en charge sous garantie constructeur</strong> (Daikin, Mitsubishi Electric, Atlantic, Hitachi, Heiwa, Toshiba conditionnent leurs garanties pièces de 3 à 5 ans à la preuve d'un entretien régulier par un professionnel qualifié).</li>
  <li><strong>Difficultés d'indemnisation assurance habitation</strong> en cas de dégât des eaux lié à un débordement de condensats ou de sinistre électrique sur un équipement jamais entretenu.</li>
</ul>

<blockquote>
<strong>Réservez en direct avec un vrai frigoriste local :</strong> bloquez votre créneau sous 48h sur notre page <a href="/reservation-en-ligne"><strong>Réservation d'entretien en ligne</strong></a> (156 € TTC mono-split préventif, 192 € TTC curatif vapeur 100 °C, 220 € TTC gainable Airzone, 270 € TTC PAC Air/Eau — déplacement dans nos <a href="/zones-intervention">27 communes du 13</a> et attestation incluse).
</blockquote>
`,
  },

  {
    id: 'geo-guide-preventif-vs-curatif-vapeur',
    title: 'Entretien climatisation préventif (156 €) vs curatif vapeur 100 °C (192 €) : pourquoi nettoyer ses filtres ne suffit pas',
    slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
    category_id: CAT_ENTRETIEN.id,
    author_id: null,
    focus_keyword: 'entretien climatisation vapeur nettoyage turbine filtre',
    meta_title: 'Pourquoi laver les filtres de clim ne suffit pas (Turbine & Vapeur)',
    meta_description: "Filtres propres mais clim qui sent mauvais ou souffle peu ? Découvrez l'encrassement de la turbine, le lavage sous bâche et le curatif vapeur 100°C (192€ TTC).",
    excerpt: "« Je nettoie mes filtres tous les mois, donc ma clim est propre. » Faux : derrière le filtre se cachent l'échangeur humide, le bac à condensats et la turbine. Explications d'un frigoriste.",
    featured_image: '/images/seo-2027/entretien-turbine-bache-vapeur.webp',
    featured_image_alt: 'Technicien Air G Énergie nettoyant la turbine de climatisation à la vapeur sèche 100°C sous bâche de protection',
    reading_time: 7,
    status: 'published',
    published_at: '2026-11-18T08:00:00.000Z',
    created_at: '2026-11-18T08:00:00.000Z',
    updated_at: '2026-12-28T18:00:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_ENTRETIEN.name, slug: CAT_ENTRETIEN.slug },
    content: `
<div class="geo-summary">
<strong>En bref :</strong> nettoyer les filtres amovibles d'un split mural est indispensable mais ne traite que la première barrière. Derrière eux, la condensation estivale colle les poussières fines sur l'<strong>échangeur</strong>, le <strong>bac à condensats</strong> et la <strong>turbine cylindrique de soufflage</strong>. Chez <strong>Air G Énergie</strong>, nous distinguons l'<a href="/reservation-en-ligne/entretien-climatisation-preventive"><strong>entretien préventif annuel (156 € TTC)</strong></a> sur machine suivie et l'<a href="/reservation-en-ligne/curative"><strong>entretien curatif vapeur sèche 100 °C (192 € TTC)</strong></a> lorsqu'un appareil a passé 2 à 4 ans sans démontage ou dégage des odeurs.
</div>

<h2>1. « Je lave mes filtres, ma clim est entretenue » : l'erreur que nous voyons tous les jours</h2>
<p>Quand nous arrivons chez un client à <a href="/miramas">Miramas</a>, <a href="/saint-chamas">Saint-Chamas</a>, <a href="/istres">Istres</a> ou <a href="/pelissanne">Pélissanne</a> parce que sa climatisation « souffle moitié moins fort qu'au début » ou « sent le caveau humide dès qu'on l'allume », neuf fois sur dix les filtres plastiques du dessus sont impeccables. Le client a fait son travail consciencieusement.</p>
<p>Mais prenez une lampe torche et éclairez <strong>par en dessous</strong>, à travers le volet de soufflage ouvert (machine coupée !) : vous verrez un long rouleau cylindrique à ailettes — la <strong>turbine tangentielle</strong>. Lorsqu'une clim n'a pas été lavée en profondeur depuis deux ou trois étés, chaque petite ailette est épaissie par une croûte grise ou noire mêlant humidité et poussières.</p>
<ul>
  <li><strong>Conséquence aéraulique :</strong> l'air glisse sur la turbine encrassée au lieu d'être propulsé. Vous perdez jusqu'à 40 % de portée de souffle alors que le moteur tourne à fond.</li>
  <li><strong>Conséquence électrique :</strong> l'échange thermique s'effondre, le compresseur extérieur prolonge ses cycles et consomme 20 à 30 % de plus.</li>
  <li><strong>Conséquence sanitaire et dégât des eaux :</strong> les boues organiques tombent dans le bac à condensats, bouchent le tuyau d'évacuation, et l'eau finit par couler le long de votre placo en pleine nuit d'août.</li>
</ul>

<h2>2. Comment nous nettoyons une climatisation murale sans salir votre mur</h2>
<p>Impossible de nettoyer sérieusement une turbine et un échangeur avec une bombe aérosol sèche de supermarché. Sur le terrain, voici notre méthode d'artisan :</p>
<ol>
  <li><strong>Mise en sécurité et habillage :</strong> contrôle avant intervention, mise hors tension, dépose du capot/carter selon le modèle et pose d'une <strong>bâche de lavage étanche</strong> avec goulotte de récupération protégeant intégralement votre peinture et vos meubles.</li>
  <li><strong>Décrassage mécanique et thermique :</strong> nettoyage complet des ailettes de l'échangeur, de la turbine de soufflage et du bac à condensats, puis rinçage et test réel d'écoulement gravitaire (ou nettoyage du flotteur de la pompe de relevage).</li>
  <li><strong>Traitement adapté :</strong> application d'un produit nettoyant/désinfectant bactéricide et fongicide homologué pour systèmes CVC en respectant sa notice et ses temps de contact (sans jamais promettre un « air médical stérile », mais un appareil propre et sain).</li>
  <li><strong>Unité extérieure &amp; mesures :</strong> dépoussiérage/rinçage du condenseur extérieur, vérification visuelle et électronique de l'absence de fuite et relevé du regain de performance ($\Delta T$ soufflage/reprise) avant remise de l'attestation Cerfa.</li>
</ol>

<h2>3. Tableau comparatif : Préventif (156 € TTC) vs Curatif Vapeur 100 °C (192 € TTC)</h2>

<table>
  <thead>
    <tr>
      <th>Critère</th>
      <th>Entretien Préventif (156 € TTC)</th>
      <th>Entretien Curatif Vapeur 100 °C (192 € TTC)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Pour quel appareil ?</strong></td>
      <td>Clim suivie chaque année, débit normal, aucune mauvaise odeur</td>
      <td>Oubli d'entretien de 2, 3 ou 4 ans, dépôts noirs visibles sur la turbine, odeur de moisi ou logement proche d'étang (<a href="/istres/entretien">Istres</a>, <a href="/saint-chamas/entretien">Saint-Chamas</a>)</td>
    </tr>
    <tr>
      <td><strong>Procédé sur l'unité intérieure</strong></td>
      <td>Nettoyage filtres, échangeur, bac &amp; produit biocide homologué</td>
      <td>Bâche intégrale + <strong>projection vapeur sèche sous pression à 100 °C</strong> au cœur de la turbine et du bac + traitement anti-odeurs</td>
    </tr>
    <tr>
      <td><strong>Durée moyenne sur place</strong></td>
      <td>~45 minutes</td>
      <td>~60 minutes</td>
    </tr>
    <tr>
      <td><strong>Attestation Cerfa (Décret 2020-912)</strong></td>
      <td>Incluse</td>
      <td>Incluse</td>
    </tr>
  </tbody>
</table>

<h2>4. Et si vous avez plusieurs splits, une console ou une cassette ?</h2>
<p>Nous appliquons des forfaits dégressifs transparents lorsque plusieurs unités intérieures sont entretenues lors du même déplacement dans nos <a href="/zones-intervention">27 communes d'intervention</a> (de <a href="/salon-de-provence/entretien">Salon-de-Provence</a> jusqu'à <a href="/aix-en-provence/entretien">Aix-en-Provence</a>, <a href="/puyricard/entretien">Puyricard</a>, <a href="/eguilles">Éguilles</a> ou <a href="/mallemort">Mallemort</a>) : <a href="/reservation-en-ligne/double-split"><strong>270 € TTC pour un bi-split</strong></a>, <a href="/reservation-en-ligne/tri-split"><strong>380 € TTC pour un tri-split</strong></a>, <a href="/reservation-en-ligne/console"><strong>165 € TTC pour une console basse</strong></a> et <a href="/reservation-en-ligne/cassette"><strong>180 € TTC pour une cassette 4 voies</strong></a>.</p>

<blockquote>
<strong>Votre clim n'a pas été ouverte depuis plus de deux étés ?</strong> Réservez directement en ligne votre <a href="/reservation-en-ligne/curative"><strong>Forfait Curatif Vapeur 100 °C à 192 € TTC</strong></a> ou votre <a href="/reservation-en-ligne/entretien-climatisation-preventive"><strong>Entretien Préventif à 156 € TTC</strong></a>.
</blockquote>
`,
  },

  {
    id: 'geo-guide-entretien-gainable-airzone',
    title: 'Entretien climatisation gainable & Airzone en combles (220 € TTC) : ce que fait le client vs ce que contrôle le frigoriste',
    slug: 'entretien-climatisation-gainable-airzone-combles',
    category_id: CAT_ENTRETIEN.id,
    author_id: null,
    focus_keyword: 'entretien climatisation gainable airzone combles',
    meta_title: 'Entretien Climatisation Gainable & Airzone (220€ TTC) | Guide',
    meta_description: "Comment entretenir un gainable Airzone ? Nettoyage du filtre de reprise tous les 3 mois + visite annuelle frigoriste (ΔT, volets, combles, Cerfa) à 220€ TTC.",
    excerpt: "Un gainable caché dans les combles ne doit jamais être oublié : voici le geste simple à faire vous-même tous les 3 mois sur la reprise, et les 10 contrôles techniques de notre visite annuelle à 220 € TTC.",
    featured_image: '/images/seo-2027/gainable-plenum-airzone-combles.webp',
    featured_image_alt: 'Unité intérieure de climatisation gainable et plénum motorisé Airzone accessibles sous combles pour entretien',
    reading_time: 7,
    status: 'published',
    published_at: '2026-11-18T08:30:00.000Z',
    created_at: '2026-11-18T08:30:00.000Z',
    updated_at: '2026-12-28T18:00:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_ENTRETIEN.name, slug: CAT_ENTRETIEN.slug },
    content: `
<div class="geo-summary">
<strong>En bref :</strong> sur une climatisation gainable, le particulier doit dépoussiérer son <strong>filtre de reprise tous les 3 mois environ</strong> (ou remplacer le média s'il est jetable), tandis qu'un frigoriste certifié réalise <strong>une fois par an</strong> la visite complète en combles/faux-plafond : relevé $\Delta T$ avant et après, inspection échangeur et condensats, test des volets motorisés Airzone/Koolnova, serrage électrique hors tension, contrôle du groupe extérieur et détection électronique de fuite. Forfait fixe Air G Énergie : <a href="/reservation-en-ligne/gainable"><strong>220 € TTC</strong></a> (attestation Cerfa incluse).
</div>

<h2>1. Le réflexe client tous les 3 mois : la grille de reprise (lavable vs jetable)</h2>
<p>Parce que le caisson du gainable est invisible dans vos combles à <a href="/salon-de-provence/gainable">Salon-de-Provence</a>, <a href="/ventabren">Ventabren</a>, <a href="/puyricard/gainable">Puyricard</a> ou <a href="/maussane-les-alpilles">Maussane-les-Alpilles</a>, le piège classique est « loin des yeux, loin du cœur » : on oublie son existence jusqu'au jour où les chambres ne soufflent presque plus d'air frais.</p>
<p>Tout l'air soufflé dans vos pièces repasse en permanence par <strong>votre grille de reprise centrale</strong> (généralement au plafond du couloir ou du hall) :</p>
<ul>
  <li><strong>Si votre grille ou votre caisson contient un filtre tramé lavable :</strong> ouvrez la grille basculante tous les <strong>3 mois</strong> (voire plus souvent si vous avez des animaux ou après le pollen printanier), aspirez-le délicatement ou rincez-le à l'eau tiède claire, et laissez-le sécher complètement avant remise en place.</li>
  <li><strong>Si votre installation utilise un média filtrant fibreux jetable (G3/G4) :</strong> ne le lavez pas à l'eau (cela détruit la structure des fibres et augmente la perte de charge), remplacez-le lorsqu'il est grisâtre.</li>
  <li><strong>Règle absolue :</strong> ne faites <em>jamais</em> tourner durablement votre gainable sans filtre, sous peine de colmater directement les fines ailettes de la batterie froide dans les combles !</li>
</ul>

<h2>2. Les 10 points que notre frigoriste contrôle dans vos combles (Forfait 220 € TTC)</h2>
<p>Lorsque nous intervenons pour l'entretien annuel d'un gainable à <a href="/miramas/gainable">Miramas</a>, <a href="/pelissanne/gainable">Pélissanne</a>, <a href="/istres/gainable">Istres</a>, <a href="/aix-en-provence/gainable">Aix-en-Provence</a> ou <a href="/saint-martin-de-crau/gainable">Saint-Martin-de-Crau</a>, notre technicien monte inspecter l'envers du décor :</p>
<ol>
  <li><strong>Mesures initiales avant nettoyage :</strong> relevé des températures de reprise et de soufflage aux bouches, observation des débits et écoute acoustique.</li>
  <li><strong>Inspection et nettoyage/désinfection de l'échangeur intérieur</strong> accessible via la trappe technique.</li>
  <li><strong>Contrôle du bac à condensats et de la pompe de relevage éventuelle</strong> (en combles, un débordement tache immédiatement le plafond en placo !).</li>
  <li><strong>Vérification du plénum et du réseau aéraulique :</strong> absence de gaine déboîtée, déchirée par un rongeur ou écrasée lors d'un passage dans les combles.</li>
  <li><strong>Test complet de la régulation multizone (Airzone, Koolnova, Atlantic) :</strong> ouverture/fermeture réelle de chaque volet motorisé, état de la passerelle constructeur, piles/communication des thermostats et modules AirQ éventuels.</li>
  <li><strong>Contrôle électrique hors tension :</strong> vérification des borniers et serrages lorsque requis.</li>
  <li><strong>Lavage et contrôle du groupe extérieur</strong> (échangeur encrassé par pollens, aiguilles de pin ou foin de Crau, silentblocs, hélice).</li>
  <li><strong>Recherche de fuite frigorifique au détecteur électronique</strong> sur les raccords flare et vannes lorsque la situation ou la réglementation l'exige.</li>
  <li><strong>Nouveau relevé de températures après intervention</strong> dans des conditions comparables pour valider la performance.</li>
  <li><strong>Édition de l'attestation officielle Cerfa</strong> conforme au <a href="/blog/decret-2020-912-entretien-climatisation-obligatoire-cerfa">Décret n° 2020-912</a>.</li>
</ol>

<h2>3. Thermostat Airzone en erreur ou manque de souffle : et si ce n'était pas qu'une question de nettoyage ?</h2>
<p>Parfois, lors d'une visite sur un gainable posé par un tiers, nous constatons qu'une chambre souffle très faiblement même avec un filtre neuf, ou qu'un thermostat radio affiche une erreur de communication. Comme nous le détaillons dans notre dossier sur <a href="/blog/reprise-air-pression-statique-gainable-souffle-mal">la reprise d'air et la pression statique d'un gainable</a>, un simple rééquilibrage de la pression statique disponible ou une <a href="/reservation-en-ligne/reprogrammation-thermostat">reprogrammation Airzone (200 € TTC)</a> suffit souvent à transformer le confort de la maison.</p>

<blockquote>
<strong>Planifiez votre visite annuelle Gainable &amp; Airzone :</strong> réservez en direct votre créneau sur <a href="/reservation-en-ligne/gainable"><strong>Entretien Climatisation Gainable à 220 € TTC</strong></a> (ou <a href="/reservation-en-ligne">voir tout le catalogue en ligne</a>).
</blockquote>
`,
  },

  {
    id: 'geo-guide-prix-entretien-2026',
    title: "Prix d'un entretien de climatisation dans les Bouches-du-Rhône (2026–2027) : grille complète TTC",
    slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
    category_id: CAT_ENTRETIEN.id,
    author_id: null,
    focus_keyword: 'prix entretien climatisation bouches-du-rhone',
    meta_title: 'Prix Entretien Climatisation Bouches-du-Rhône (Grille TTC)',
    meta_description: "Combien coûte un entretien de climatisation, gainable ou PAC dans le 13 ? Grille officielle TTC dès 156 €, tarifs dégressifs multisplit, déplacement et Cerfa inclus.",
    excerpt: "Grille officielle transparente des tarifs TTC d'entretien climatisation mono/multisplit, curatif vapeur 100 °C, gainable Airzone, PAC Air/Eau et VMC dans les Bouches-du-Rhône.",
    featured_image: '/images/seo-2027/entretien-turbine-bache-vapeur.webp',
    featured_image_alt: "Technicien frigoriste réalisant l'entretien d'une climatisation dans les Bouches-du-Rhône",
    reading_time: 6,
    status: 'published',
    published_at: '2026-11-18T07:30:00.000Z',
    created_at: '2026-11-18T07:30:00.000Z',
    updated_at: '2026-12-28T18:00:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_ENTRETIEN.name, slug: CAT_ENTRETIEN.slug },
    content: `
<div class="geo-summary">
<strong>En résumé (tarifs TTC tout compris dans les Bouches-du-Rhône) :</strong> chez <strong>Air G Énergie</strong> (Miramas, +215 avis 5★), l'entretien d'une climatisation mono-split coûte <strong>156 € TTC</strong> en préventif (ou <strong>192 € TTC</strong> en curatif vapeur sèche 100 °C). Nos forfaits sont dégressifs en multisplit : <strong>270 € TTC</strong> en bi-split, <strong>380 € TTC</strong> en tri-split. Comptez <strong>220 € TTC</strong> pour un gainable Airzone, <strong>270 € TTC</strong> pour une PAC Air/Eau et <strong>230 € TTC</strong> pour une VMC. Déplacement et attestation Cerfa inclus.
</div>

<h2>1. Pourquoi nous affichons 100 % de nos prix d'entretien en ligne (quand nos confrères exigent un devis)</h2>
<p>Dans le secteur de la climatisation entre <a href="/salon-de-provence">Salon-de-Provence</a>, <a href="/istres">Istres</a>, <a href="/miramas">Miramas</a> et <a href="/aix-en-provence">Aix-en-Provence</a>, presque aucune entreprise n'affiche ses tarifs d'entretien sur son site. Nous avons fait le choix inverse : un entretien préventif ou curatif sérieux suit un protocole technique précis dont le temps de main-d'œuvre est parfaitement connu.</p>

<table>
  <thead>
    <tr>
      <th>Équipement entretenu</th>
      <th>Forfait TTC Air G Énergie</th>
      <th>Durée terrain</th>
      <th>Prestations clés &amp; Cerfa inclus</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="/reservation-en-ligne/entretien-climatisation-preventive"><strong>Mono-split (Préventif annuel)</strong></a></td>
      <td><strong>156 € TTC</strong></td>
      <td>~45 min</td>
      <td>Filtres, échangeur, condensats, groupe ext., contrôle ΔT + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/curative"><strong>Split Curatif Vapeur 100 °C</strong></a></td>
      <td><strong>192 € TTC</strong></td>
      <td>~1 h</td>
      <td>Bâche murale + vapeur sèche 100 °C turbine/bac anti-odeurs + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/console"><strong>Console basse</strong></a></td>
      <td><strong>165 € TTC</strong></td>
      <td>~45 min</td>
      <td>Évaporateur double flux, filtres bas, condensats, groupe ext. + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/cassette"><strong>Cassette 4 voies (Pro/Bureau)</strong></a></td>
      <td><strong>180 € TTC</strong></td>
      <td>~45 min</td>
      <td>Grille plafond, bac condensats, test pompe de relevage + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/gainable"><strong>Gainable &amp; Zoning Airzone</strong></a></td>
      <td><strong>220 € TTC</strong></td>
      <td>~45-60 min</td>
      <td>Inspection combles, filtre/échangeur, volets motorisés, ΔT + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/double-split"><strong>Bi-split (2 unités + groupe)</strong></a></td>
      <td><strong>270 € TTC</strong></td>
      <td>~2 h</td>
      <td>Tarif dégressif : 2 unités intérieures complètes + groupe ext. + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/tri-split"><strong>Tri-split (3 unités + groupe)</strong></a></td>
      <td><strong>380 € TTC</strong></td>
      <td>~2 h</td>
      <td>Tarif dégressif : 3 unités intérieures complètes + groupe ext. + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/pac-air-eau"><strong>Pompe à Chaleur Air/Eau</strong></a></td>
      <td><strong>270 € TTC</strong></td>
      <td>~45-60 min</td>
      <td>Pression hydraulique, vase d'expansion, filtre à boues, fluide + Cerfa</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/thermodynamique"><strong>Ballon thermodynamique</strong></a></td>
      <td><strong>174 € TTC</strong></td>
      <td>~45 min</td>
      <td>Échangeur PAC intégrée, condensats, groupe sécurité &amp; anode</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/entretien-vmc"><strong>Entretien annuel VMC</strong></a></td>
      <td><strong>230 € TTC</strong></td>
      <td>2 h à 3 h</td>
      <td>Démontage caisson moteur, turbine, bouches, contrôle gaines et débits</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/vrv"><strong>Parc Tertiaire VRV / DRV</strong></a></td>
      <td><strong>Remise -20 %</strong></td>
      <td>Sur mesure</td>
      <td>Configurateur multi-unités commerces, bureaux, hôtels &amp; ERP</td>
    </tr>
    <tr>
      <td><a href="/reservation-en-ligne/diagnostic"><strong>Diagnostic panne assurance</strong></a></td>
      <td><strong>100 € TTC</strong></td>
      <td>~45 min</td>
      <td>Mesures électriques/frigorifiques, recherche cause &amp; rapport écrit</td>
    </tr>
  </tbody>
</table>

<h2>2. Méfiez-vous des offres d'appel à 79 € : ce qui explique le vrai prix d'un frigoriste</h2>
<p>Un forfait bradé sous les 90 € ne permet matériellement pas à un technicien titulaire de l'<strong>attestation de capacité fluides frigorigènes</strong> de se déplacer, protéger votre mur, nettoyer réellement la turbine, rincer le groupe extérieur, contrôler l'étanchéité électronique et engager sa responsabilité sur une attestation Cerfa officielle (souvent, cela sert uniquement de prétexte commercial pour tenter de vous vendre un remplacement d'appareil ou une « recharge de gaz » injustifiée).</p>

<h2>3. Dans quelles communes ce tarif tout compris s'applique-t-il sans supplément ?</h2>
<p>Le déplacement est 100 % inclus dans l'ensemble de nos <a href="/zones-intervention"><strong>27 communes d'intervention</strong></a> : de <a href="/miramas/entretien">Miramas</a>, <a href="/grans">Grans</a>, <a href="/saint-chamas/entretien">Saint-Chamas</a> et <a href="/istres/entretien">Istres</a> jusqu'à <a href="/salon-de-provence/entretien">Salon-de-Provence</a>, <a href="/pelissanne/entretien">Pélissanne</a>, <a href="/lancon-provence/entretien">Lançon-Provence</a>, <a href="/lambesc/entretien">Lambesc</a>, <a href="/saint-martin-de-crau/entretien">Saint-Martin-de-Crau</a>, les Alpilles (<a href="/eyguieres">Eyguières</a>, <a href="/mouries">Mouriès</a>, <a href="/maussane-les-alpilles">Maussane</a>, <a href="/eygalieres">Eygalières</a>, <a href="/saint-remy-de-provence">Saint-Rémy</a>) et tout le Pays d'Aix (<a href="/velaux">Velaux</a>, <a href="/ventabren">Ventabren</a>, <a href="/eguilles">Éguilles</a>, <a href="/puyricard/entretien">Puyricard</a>, <a href="/aix-en-provence/entretien">Aix-en-Provence</a>, <a href="/cabries">Cabriès</a>).</p>

<blockquote>
<strong>Bloquez votre date en 2 minutes :</strong> accédez directement à notre agenda temps réel sur <a href="/reservation-en-ligne"><strong>Réservation d'entretien en ligne</strong></a>.
</blockquote>
`,
  },

  {
    id: 'geo-guide-pac-air-eau-13',
    title: 'Pompe à chaleur Air/Eau dans les Bouches-du-Rhône : entretien annuel (270 € TTC) et couplage intelligent avec un gainable',
    slug: 'entretien-pompe-a-chaleur-air-eau-bouches-du-rhone',
    category_id: CAT_ENTRETIEN.id,
    author_id: null,
    focus_keyword: 'entretien pompe a chaleur air eau bouches du rhone',
    meta_title: 'Entretien PAC Air/Eau (270€ TTC) & Plancher Chauffant (13)',
    meta_description: "Entretien annuel de Pompe à Chaleur Air/Eau dans le 13 (270€ TTC, Cerfa inclus) : pot à boues, loi d'eau, dégivrage et couplage plancher chauffant + gainable.",
    excerpt: "Contrôle hydraulique, filtre à boues, vase d'expansion, loi d'eau et une astuce d'artisan en villa à étage : conserver son plancher chauffant en bas et poser un gainable Airzone en haut.",
    featured_image: '/images/seo-2027/pac-air-eau-plancher-chauffant-villa.webp',
    featured_image_alt: 'Module hydraulique intérieur de pompe à chaleur Air/Eau et collecteurs de plancher chauffant entretenus par Air G Énergie',
    reading_time: 7,
    status: 'published',
    published_at: '2026-11-18T09:00:00.000Z',
    created_at: '2026-11-18T09:00:00.000Z',
    updated_at: '2026-12-28T18:00:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_ENTRETIEN.name, slug: CAT_ENTRETIEN.slug },
    content: `
<div class="geo-summary">
<strong>En bref :</strong> contrairement à une climatisation air-air, une <strong>Pompe à Chaleur Air/Eau</strong> réunit un circuit frigorifique extérieur ET un circuit d'eau de chauffage (plancher chauffant ou radiateurs). Son entretien réglementaire (<a href="/blog/decret-2020-912-entretien-climatisation-obligatoire-cerfa">Décret n° 2020-912</a>, obligatoire tous les 2 ans minimum de 4 à 70 kW et conseillé chaque année avant l'hiver) est réalisé par <strong>Air G Énergie</strong> (frigoriste &amp; plombier-chauffagiste à Miramas) au forfait fixe de <a href="/reservation-en-ligne/pac-air-eau"><strong>270 € TTC</strong></a>, Cerfa inclus.
</div>

<h2>1. Double compétence frigoriste + chauffagiste : ce qu'il faut contrôler sur une PAC Air/Eau</h2>
<p>Une PAC Air/Eau tombe rarement en panne par hasard : 80 % des pannes hivernales que nous diagnostiquons à <a href="/lambesc">Lambesc</a>, <a href="/puyricard">Puyricard</a>, <a href="/ventabren">Ventabren</a>, <a href="/saint-remy-de-provence">Saint-Rémy-de-Provence</a> ou <a href="/salon-de-provence">Salon-de-Provence</a> proviennent d'un défaut de circulation d'eau (filtre tamis ou pot à boues colmaté) qui met l'échangeur à plaques en sécurité haute pression ou débit.</p>
<ul>
  <li><strong>Côté hydraulique (module intérieur) :</strong> contrôle de la pression manométrique (souvent 1,2 à 1,8 bar à froid), test de précharge du vase d'expansion, nettoyage systématique du pot à boues magnétique / filtre tamis, purge d'air, vérification du circulateur et de la soupape de sécurité.</li>
  <li><strong>Côté frigorifique (unité extérieure) :</strong> lavage de l'échangeur encrassé par feuilles et pollens, dégagement complet du bac d'écoulement des eaux de dégivrage, contrôle électronique d'étanchéité du fluide (R32, R410A, R290) et resserrage électrique hors tension.</li>
  <li><strong>Côté régulation (loi d'eau) :</strong> un plancher chauffant basse température (départ 30–35 °C) ne se règle jamais sur la même courbe de chauffe que des radiateurs acier (45–55 °C) ou des ventilo-convecteurs. Ajuster votre pente de loi d'eau économise immédiatement des centaines de kilowattheures sur l'hiver.</li>
</ul>

<h2>2. Conseil d'artisan en villa : faut-il rafraîchir avec son plancher ou coupler un gainable à l'étage ?</h2>
<p>Beaucoup de propriétaires de villas à deux niveaux à <a href="/aix-en-provence">Aix-en-Provence</a>, <a href="/eguilles">Éguilles</a>, <a href="/maussane-les-alpilles">Maussane-les-Alpilles</a> ou <a href="/pelissanne">Pélissanne</a> adorent leur plancher chauffant en hiver, mais étouffent dans les chambres l'été. Même lorsqu'une PAC Air/Eau propose un mode « plancher rafraîchissant », celui-ci ne peut abaisser l'eau sous le point de rosée (~18–19 °C) sans risquer de faire condenser de l'eau sur le carrelage, et ne déshumidifie pas l'air.</p>
<p><strong>La solution royale que nous réalisons très régulièrement :</strong> on conserve votre PAC Air/Eau et votre plancher chauffant au rez-de-chaussée (inutile de remplacer ce qui marche à merveille l'hiver !), et on installe un <a href="/blog/climatisation-gainable-multizone-airzone-prix-fonctionnement"><strong>gainable multizone Airzone</strong></a> dans les combles de l'étage pour offrir un vrai rafraîchissement déshumidifié et silencieux pièce par pièce dans toutes les chambres (ou un gainable hydraulique sur batterie eau glacée isolée lorsque la configuration s'y prête).</p>

<blockquote>
<strong>Préparez votre PAC Air/Eau avant les premiers froids :</strong> réservez en ligne votre <a href="/reservation-en-ligne/pac-air-eau"><strong>Forfait Entretien PAC Air/Eau à 270 € TTC</strong></a> (ou votre <a href="/reservation-en-ligne/thermodynamique"><strong>Ballon thermodynamique à 174 € TTC</strong></a>), déplacement et attestation Cerfa inclus.
</blockquote>
`,
  },
];
