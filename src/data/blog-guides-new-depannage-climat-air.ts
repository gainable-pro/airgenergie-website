import type { BlogPostWithCategory } from '@/lib/blog-public';
import { CAT_ENTRETIEN, CAT_CLIMAT_AIR } from './blog-guides-existing';

// ────────────────────────────────────────────────────────────────────────────
// NOUVEAUX DOSSIERS ARTISANS — PARTIE 2 : DÉPANNAGE, INERTIE D'ÉTÉ & VMC/AIR
// Voix terrain de Maroan Gharib (Air G Énergie, Miramas) — Zéro spintax, zéro RGE
// ────────────────────────────────────────────────────────────────────────────
export const NEW_DEPANNAGE_CLIMAT_GUIDES: BlogPostWithCategory[] = [
  {
    id: 'geo-guide-panne-climatisation-diagnostic-fuite-disjonction',
    title: "Panne de climatisation (ne chauffe plus, coule, disjoncte, manque de gaz) : diagnostic réel et pourquoi une « recharge seule » est interdite",
    slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
    category_id: CAT_ENTRETIEN.id,
    author_id: null,
    focus_keyword: 'panne climatisation diagnostic fuite gaz disjonction',
    meta_title: 'Panne Climatisation (Ne Chauffe Plus, Coule, Disjoncte) : Diagnostic 13',
    meta_description: "Clim qui ne fait plus de chaud ou de froid, fuit à l'intérieur ou fait disjoncter ? Pré-diagnostic gratuit au téléphone, recherche de fuite azote et forfait 100 € TTC.",
    excerpt: "Ce que vérifie vraiment un frigoriste face à une clim qui ne chauffe plus, qui coule au mur ou qui fait sauter le disjoncteur — et pourquoi un circuit étanche ne « consomme » jamais son gaz.",
    featured_image: '/images/seo-2027/diagnostic-frigoriste-manometre-fuite.webp',
    featured_image_alt: "Technicien frigoriste Air G Énergie réalisant un diagnostic de panne au manomètre numérique et détecteur électronique de fuite",
    reading_time: 10,
    status: 'published',
    published_at: '2026-12-23T08:00:00.000Z',
    created_at: '2026-12-23T08:00:00.000Z',
    updated_at: '2026-12-28T19:30:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_ENTRETIEN.name, slug: CAT_ENTRETIEN.slug },
    content: `
<div class="geo-summary">
<strong>Notre philosophie de dépannage chez Air G Énergie :</strong> avant même de déplacer un camion et de vous facturer quoi que ce soit, nous posons <strong>5 questions gratuites au téléphone (04 13 41 49 01)</strong>. Si un simple conflit de mode sur une télécommande multisplit, un filtre bouché ou un cycle normal de dégivrage explique le problème, nous vous dépannons à distance pour 0 € ! Et lorsqu'une vraie intervention technique s'impose dans les Bouches-du-Rhône, notre <a href="/reservation-en-ligne/diagnostic"><strong>forfait Diagnostic &amp; Rapport de Panne Assurance est affiché d'avance à 100 € TTC</strong></a>.
</div>

<h2>1. Les 5 questions que nous vous posons au téléphone avant tout déplacement</h2>
<p>Quand votre climatisation tombe en carafe un soir de juillet à 37 °C à <a href="/salon-de-provence">Salon-de-Provence</a> ou un matin d'hiver à -3 °C à <a href="/aix-en-provence">Aix-en-Provence</a>, la panique pousse parfois à appeler des plateformes d'urgence opaques. À notre atelier de <a href="/miramas">Miramas</a>, nous commençons toujours par cadrer les symptômes :</p>
<ol>
  <li><strong>Quelle est la marque, la référence approximative et l'âge de l'installation ?</strong> (Une machine de 4 ans sous garantie pièces ne se traite pas comme un vieux groupe R410A de 17 ans.)</li>
  <li><strong>Y a-t-il un code erreur ou un voyant qui clignote ?</strong> (Un code erreur guide la recherche, mais un bon frigoriste ne change jamais une carte électronique sur la seule foi d'un code sans sortir le multimètre !)</li>
  <li><strong>Le problème touche-t-il le froid, le chauffage, ou les deux modes ?</strong></li>
  <li><strong>Le ventilateur et le compresseur du groupe extérieur démarrent-ils ?</strong></li>
  <li><strong>À quand remonte le dernier entretien complet ?</strong></li>
</ol>
<p>Il nous arrive chaque semaine à <a href="/istres">Istres</a>, <a href="/saint-chamas">Saint-Chamas</a> ou <a href="/pelissanne">Pélissanne</a> de sauver le week-end d'un client en 4 minutes par téléphone : sur un multisplit, si la télécommande de la chambre d'enfant est restée allumée sur le symbole « Soleil » (Chaud) pendant que vous demandez du « Flocon » (Froid) au salon, le groupe extérieur se met en conflit de mode et refuse de souffler frais ! Aucun déplacement facturé pour ça : c'est le B.A.-BA de l'honnêteté artisanale.</p>

<h2>2. Tableau des pannes fréquentes : ce que vous voyez vs ce que nous mesurons</h2>

<table>
  <thead>
    <tr>
      <th>Symptôme constaté chez vous</th>
      <th>Causes techniques les plus fréquentes sur le terrain</th>
      <th>Réflexe immédiat de sécurité</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Souffle tiède, ne refroidit plus (ou ne chauffe plus)</strong></td>
      <td>Échangeur/turbine colmatés manquant de débit, sonde CTN dérivée, vanne 4 voies d'inversion bloquée, condensateur/carte Inverter ou perte de charge frigorifique (fuite)</td>
      <td>Vérifier propreté des filtres et mode identique sur toutes les unités ; ne jamais ouvrir le circuit soi-même</td>
    </tr>
    <tr>
      <td><strong>De l'eau coule le long du mur intérieur</strong></td>
      <td>Tube d'évacuation des condensats bouché (biofilm, nid d'insecte dehors), contre-pente, bac fissuré ou <strong>pompe de relevage</strong> HS</td>
      <td>Couper l'unité pour protéger le placo ; déboucher doucement la sortie extérieure si accessible, sinon faire contrôler bac &amp; pompe</td>
    </tr>
    <tr>
      <td><strong>Le groupe extérieur fume blanc ou givre l'hiver</strong></td>
      <td>Souvent un <strong>cycle de dégivrage normal</strong> (5 à 12 min par temps froid et humide : la vapeur d'eau s'échappe, ce n'est pas de la fumée !). Anormal seulement si pris dans un bloc de glace épais permanent</td>
      <td>Ne pas gratter l'échangeur aluminium au couteau ! Laisser finir le cycle ; appeler si la glace ne fond plus du tout</td>
    </tr>
    <tr>
      <td><strong>Fait sauter le disjoncteur ou le différentiel 30 mA</strong></td>
      <td>Défaut d'isolement compresseur ou ventilateur, humidité/lézard sur carte extérieure, serrage bornier desserré ayant chauffé, ou déséquilibre de phases</td>
      <td><strong>STOP : ne jamais réarmer 5 fois de suite !</strong> Couper le disjoncteur dédié et appeler un professionnel hors tension</td>
    </tr>
    <tr>
      <td><strong>Odeur de vinaigre ou de moisi au démarrage</strong></td>
      <td>Développement bactérien et fongique sur l'évaporateur humide et la turbine (syndrome de la « chaussette humide »)</td>
      <td>Programmer un <a href="/reservation-en-ligne/curative">entretien curatif vapeur sèche 100 °C (192 € TTC)</a></td>
    </tr>
  </tbody>
</table>

<h2>3. « Il faut juste recharger le gaz » : pourquoi cette phrase doit vous alerter</h2>
<p>Soyons très clairs : <strong>un circuit frigorifique étanche ne consomme pas un seul gramme de fluide frigorigène</strong>, pas plus que votre réfrigérateur de cuisine ! Contrairement à une voiture qui brûle du carburant, le fluide R32 ou R410A tourne en circuit hermétique fermé pendant toute la vie de l'appareil.</p>
<p>Si votre climatisation manque réellement de fluide, c'est à 100 % qu'il existe une <strong>micro-fuite</strong> (le plus souvent sur un raccord dudgeon ayant travaillé sous les dilatations thermiques ou les vibrations, une valve Schrader, ou une brasure poreuse). Rajouter une « recharge de gaz à la volée » sans chercher ni réparer la fuite est à la fois :</p>
<ul>
  <li><strong>Illégal au regard de la réglementation européenne F-Gas</strong> (Règlement UE 2024/573 interdisant tout dégazage volontaire ou recharge d'un circuit fuyard non réparé) ;</li>
  <li><strong>Ruineux pour votre portefeuille :</strong> six mois plus tard, le gaz s'est à nouveau échappé et vous repassez à la caisse !</li>
</ul>
<p>Chez Air G Énergie (titulaire de l'attestation réglementaire de capacité fluides frigorigènes), une vraie recherche de fuite suit un protocole rigoureux : détection électronique haute sensibilité (seuil quelques grammes/an), solution moussante homologuée sur les raccords suspects, et si nécessaire récupération réglementaire du fluide restant en bouteille de transfert puis <strong>mise sous pression d'épreuve à l'azote sec</strong> pour localiser et refaire proprement le dudgeon ou la brasure avant tirage au vide et charge pesée au gramme près sur balance électronique.</p>

<h2>4. Deux retours d'expérience réels : disjonction triphasée et réparer vs remplacer</h2>
<p>Pour illustrer pourquoi les mesures remplacent les devinettes sur le terrain :</p>
<ul>
  <li><strong>Cas n° 1 — Déclenchements généraux par temps froid et humide sur grande villa en triphasé :</strong> sur une grande propriété équipée de multiples systèmes thermodynamiques en alimentation triphasée, le propriétaire subissait des coupures générales inexpliquées lors des épisodes froids et humides, et envisageait de simplement faire grossir ou remplacer son disjoncteur. Nos relevés à la pince ampèremétrique ont mis en évidence des <strong>courants de phase fortement déséquilibrés</strong> selon les démarrages simultanés d'équipements. <em>L'enseignement :</em> face à une coupure récurrente, il faut toujours distinguer par la mesure une <strong>surcharge sur une phase mal équilibrée</strong> d'un véritable <strong>défaut d'isolement à la terre (mégohmmètre)</strong> lié à l'humidité, plutôt que de changer un disjoncteur au hasard.</li>
  <li><strong>Cas n° 2 — Ancien gainable bloqué en mode froid malgré une carte déjà remplacée :</strong> nous avons été sollicités sur un gainable âgé restant bloqué en production de froid l'hiver alors qu'une carte électronique venait d'être changée sans succès. Les symptômes orientaient vers un blocage mécanique ou solénoïde de la <strong>vanne d'inversion 4 voies</strong> sur le circuit frigorifique. Sur une machine de plus de 12 à 15 ans, une intervention lourde au chalumeau sur le circuit (récupération fluide, dessoudage vanne 4 voies sous flux d'azote, déshydrateur, tirage au vide, recharge, sans garantie que le compresseur fatigué tienne 3 hivers de plus) coûte parfois 40 à 50 % du prix d'un groupe neuf Inverter A++ garanti. Notre rôle d'artisan à <a href="/lancon-provence">Lançon-Provence</a>, <a href="/lambesc">Lambesc</a> ou <a href="/saint-martin-de-crau">Saint-Martin-de-Crau</a> est de poser les deux chiffres noir sur blanc devant vous, sans jamais pousser au remplacement quand une réparation simple est durable, ni vous faire jeter de l'argent par les fenêtres sur un appareil en fin de vie.</li>
</ul>
<p>En panne aujourd'hui ? <a href="/reservation-en-ligne/diagnostic"><strong>Réservez un diagnostic certifié en ligne (100 € TTC, rapport assurance inclus)</strong></a> ou appelez-nous directement au <strong>04 13 41 49 01</strong>.</p>
`,
  },
  {
    id: 'geo-guide-maison-isolee-chaude-soir-inertie-canicule-provence',
    title: "Pourquoi une maison bien isolée reste étouffante à 22h l'été en Provence ? Inertie thermique, vagues de chaleur et vraies solutions",
    slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
    category_id: CAT_CLIMAT_AIR.id,
    author_id: null,
    focus_keyword: 'maison isolee chaude le soir inertie thermique canicule provence',
    meta_title: 'Maison Isolée mais Chaude le Soir l’Été : Inertie & Solutions (13)',
    meta_description: "« Ma maison est bien isolée, mais on dort mal à 28 °C le soir ! » Comprendre le déphasage thermique, les vagues de chaleur Météo-France en Provence et comment rafraîchir sobrement.",
    excerpt: "Pendant 30 ans, on a isolé les maisons pour garder le chaud l'hiver. Résultat lors des canicules de 15 à 23 jours dans les Bouches-du-Rhône : à 22h, vos murs restituent la chaleur à l'intérieur. Explications physiques et solutions concrètes.",
    featured_image: '/images/seo-2027/villa-provence-inertie-confort-soir.webp',
    featured_image_alt: "Villa provençale au crépuscule estival illustrant le stockage solaire des murs et la gestion du confort thermique nocturne",
    reading_time: 9,
    status: 'published',
    published_at: '2026-12-24T08:00:00.000Z',
    created_at: '2026-12-24T08:00:00.000Z',
    updated_at: '2026-12-28T19:30:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_CLIMAT_AIR.name, slug: CAT_CLIMAT_AIR.slug },
    content: `
<div class="geo-summary">
<strong>Le paradoxe que nous entendons tout l'été dans le 13 :</strong> <em>« Je ne comprends pas, ma villa est récente (ou nous avons refait toute l'isolation des combles et les menuiseries), la journée ça tient à 25-26 °C, mais à 22 h quand il fait plus frais dehors, on étouffe à 28,5 °C dans les chambres ! »</em> Ce phénomène physique porte un nom : <strong>le piégeage des apports solaires couplé à l'inertie et au déphasage thermique des parois</strong>. Lorsque les nuits tropicales (&gt; 20 °C) s'enchaînent sur deux à trois semaines en Provence, l'isolation seule ne fabrique jamais de fraîcheur.
</div>

<h2>1. Ce qui a changé dans le climat des Bouches-du-Rhône (les repères Météo-France vérifiés)</h2>
<p>Sur le terrain, de la plaine de la Crau (<a href="/saint-martin-de-crau">Saint-Martin-de-Crau</a>, <a href="/entressen">Entressen</a>, <a href="/miramas">Miramas</a>) jusqu'au bassin d'Aix (<a href="/aix-en-provence">Aix-en-Provence</a>, <a href="/eguilles">Éguilles</a>, <a href="/ventabren">Ventabren</a>) et au piémont des Alpilles (<a href="/saint-remy-de-provence">Saint-Rémy-de-Provence</a>, <a href="/maussane-les-alpilles">Maussane-les-Alpilles</a>, <a href="/eyguieres">Eyguières</a>), nos clients ne souffrent pas tant d'un « coup de chaud de 48 heures » que de la <strong>durée ininterrompue des épisodes caniculaires et des nuits chaudes</strong>.</p>
<p>Pour parler sérieusement de climat sans chiffres exagérés ni approximations, appuyons-nous sur les données consolidées de <strong>Météo-France</strong> :</p>
<ul>
  <li>Le record national officiel mesuré en France métropolitaine s'établit à <strong>46,0 °C à Vérargues</strong> (Hérault, tout près de notre région méditerranéenne) le 28 juin 2019.</li>
  <li>Plus parlant encore pour l'endurance thermique de nos maisons : l'été <strong>2026 a enchaîné trois vagues de chaleur nationales successives</strong> recensées par Météo-France — <strong>14 jours</strong> du 17 au 30 juin, puis <strong>16 jours</strong> du 4 au 19 juillet, et enfin <strong>23 jours consécutifs</strong> du 28 juillet au 19 août (égalant le record historique de durée de juillet 1983, avec une intensité supérieure !).</li>
  <li>Si des phénomènes naturels cycliques comme <em>El Niño</em> modulent temporairement certaines moyennes mondiales d'une année sur l'autre, cette tendance lourde à la multiplication des étés secs et des nuits tropicales dans le Sud-Est s'inscrit durablement dans le réchauffement climatique de long terme.</li>
</ul>

<h2>2. Pourquoi l'isolation « hiver » finit par se retourner contre vous au bout de 5 jours de canicule</h2>
<p>Pendant quarante ans, les campagnes de rénovation ont visé un objectif légitime : empêcher les calories de sortir l'hiver. Même si la <strong>RT 2012</strong> puis surtout la <strong>RE 2020</strong> (avec son indicateur degrés-heures d'inconfort d'été <em>DH</em>) ont progressivement intégré le confort estival dans le neuf, le bâti existant — qu'il s'agisse d'un pavillon des années 1980 rénové à <a href="/salon-de-provence">Salon-de-Provence</a> ou d'une villa RT 2012 à larges baies vitrées sud-ouest à <a href="/pelissanne">Pélissanne</a> ou <a href="/cabries">Cabriès</a> — subit une mécanique implacable :</p>
<ol>
  <li><strong>L'effet bouteille Thermos :</strong> l'isolation ralentit le passage de la chaleur dans les <em>deux sens</em>. Dès que le rayonnement solaire traverse un double vitrage non protégé par l'extérieur, ou que la cuisine, les écrans, le réfrigérateur et les occupants dégagent de la chaleur interne, ces calories sont <strong>piégées dedans</strong> par l'isolant et l'étanchéité à l'air !</li>
  <li><strong>Le déphasage thermique de 8 à 12 heures :</strong> toute la journée, vos tuiles, votre dalle d'étage et vos murs accumulent lentement l'énergie solaire. Selon l'épaisseur et la densité des matériaux, cette onde de chaleur met 8 à 12 heures à traverser la paroi : <strong>le soleil de 14 h finit de rayonner à l'intérieur de votre chambre à 22 h ou 23 h</strong>, exactement au moment d'aller dormir !</li>
  <li><strong>L'échec de la surventilation nocturne lors des nuits tropicales :</strong> en juin, quand la nuit retombe à 15 °C à <a href="/lambesc">Lambesc</a> ou <a href="/mallemort">Mallemort</a>, ouvrir grand les fenêtres à minuit suffit à « décharger » les murs. Mais en plein mois d'août, lorsqu'il fait encore 25 °C sans un souffle d'air à minuit autour de l'Étang de Berre (<a href="/istres">Istres</a>, <a href="/saint-chamas">Saint-Chamas</a>), les murs ne refroidissent plus du tout d'un jour sur l'autre : chaque journée ajoute 0,5 °C au stock de la veille.</li>
</ol>

<h2>3. L'ordre logique d'un artisan honnête : protéger d'abord, climatiser intelligemment ensuite</h2>
<p>Chez Air G Énergie, nous ne vous dirons jamais que la climatisation doit compenser une véranda plein ouest sans store ! Pour obtenir une maison fraîche sans exploser votre facture électrique, il faut combiner <strong>sobriété passive</strong> et <strong>appoint actif bien dimensionné</strong> :</p>

<table>
  <thead>
    <tr>
      <th>Levier d'action</th>
      <th>Rôle concret en période de canicule provençale</th>
      <th>Gain sur le dimensionnement clim</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. Protections solaires extérieures</strong> (volets battants, BSO, stores bannes, pergola végétalisée)</td>
      <td>Bloque 75 à 85 % du rayonnement solaire <em>avant</em> qu'il ne touche le vitrage (un rideau intérieur est 3 fois moins efficace car la chaleur a déjà franchi la vitre)</td>
      <td>Évite de surdimensionner inutilement la machine de 1 à 2 kW</td>
    </tr>
    <tr>
      <td><strong>2. Gestion de l'aération &amp; combles</strong></td>
      <td>Fermer volets et fenêtres dès 8 h du matin ; n'ouvrir que lorsque T° extérieure &lt; T° intérieure (souvent entre 4 h et 7 h 30)</td>
      <td>Préserve l'inertie fraîche accumulée des murs porteurs</td>
    </tr>
    <tr>
      <td><strong>3. Climatisation Inverter A++ / A+++ raisonnée</strong></td>
      <td>Maintient une consigne stable et saine (<strong>25 à 26 °C</strong>, soit 5 à 7 °C sous l'extérieur) tout en abaissant l'hygrométrie de l'air pour un sommeil réparateur</td>
      <td>En maintien Inverter continu à basse vitesse, consomme très peu d'électricité</td>
    </tr>
    <tr>
      <td><strong>4. Synergie autoconsommation photovoltaïque</strong></td>
      <td>En Provence, le pic de besoin de rafraîchissement (12 h – 18 h) tombe pile pendant le pic d'ensoleillement de vos panneaux solaires !</td>
      <td>Permet de « pré-rafraîchir » l'inertie des murs l'après-midi avec vos propres kWh solaires (sans promettre 100 % d'autonomie nocturne)</td>
    </tr>
  </tbody>
</table>

<h2>4. Personnes âgées, télétravail, écoles et commerces : une question de santé et de sommeil</h2>
<p>Au-delà de trois nuits consécutives où la température de la chambre ne redescend plus sous 26 °C, l'organisme — et tout particulièrement celui des seniors, des nourrissons et des personnes fragiles — récupère mal. C'est pourquoi, que ce soit pour sécuriser le coin nuit d'une maison familiale avec un <a href="/gainable">gainable multizone ultra-silencieux</a> ou équiper simplement le séjour et la chambre d'un parent âgé avec un <a href="/climatisation">split Inverter sobre</a>, tout commence par un vrai bilan thermique pièce par pièce (exposition, vitrages, isolation réelle). <a href="/devis-installation-climatisation"><strong>Demandez votre visite d'étude gratuite dans les Bouches-du-Rhône</strong></a>.</p>
`,
  },
  {
    id: 'geo-guide-climatisation-vmc-aeration-hiver-entrees-air',
    title: "Climatisation vs VMC : pourquoi votre clim ne renouvelle pas l'air (et le danger des entrées d'air bouchées l'hiver)",
    slug: 'climatisation-vmc-aeration-hiver-entrees-air-bouchees',
    category_id: CAT_CLIMAT_AIR.id,
    author_id: null,
    focus_keyword: 'climatisation vmc difference entrees air bouchees hiver pollens',
    meta_title: 'Climatisation vs VMC : Air Neuf, Pollens & Entrées d’Air Bouchées',
    meta_description: "Une climatisation remplace-t-elle une VMC ? Non ! Différence recyclage vs air neuf, erreur des réglettes de fenêtres scotchées l'hiver, pollens en Provence et entretien VMC (230 €).",
    excerpt: "Beaucoup de particuliers pensent que leur climatisation fait entrer de l'air extérieur. C'est faux ! Comprendre le duo indispensable Clim + VMC, pourquoi boucher les entrées d'air de fenêtres l'hiver favorise moisissures et air confiné, et comment gérer les pollens.",
    featured_image: '/images/seo-2027/qualite-air-vmc-filtration-pollens.webp',
    featured_image_alt: "Bouche d'extraction VMC propre et intérieur lumineux sain illustrant le renouvellement d'air complémentaire à la climatisation",
    reading_time: 9,
    status: 'published',
    published_at: '2026-12-26T08:00:00.000Z',
    created_at: '2026-12-26T08:00:00.000Z',
    updated_at: '2026-12-28T19:30:00.000Z',
    views_count: 0,
    blog_categories: { name: CAT_CLIMAT_AIR.name, slug: CAT_CLIMAT_AIR.slug },
    content: `
<div class="geo-summary">
<strong>Idée reçue n° 1 à corriger tout de suite :</strong> malgré son groupe posé dehors, une climatisation résidentielle classique (split, console ou gainable) <strong>ne fait entrer aucun air neuf depuis l'extérieur</strong> ! Les deux tubes en cuivre qui traversent votre mur ne transportent que du fluide frigorigène en circuit fermé. Votre clim <em>recycle</em> l'air de la pièce, tandis que seule votre <strong>VMC (Ventilation Mécanique Contrôlée)</strong> et l'ouverture quotidienne des fenêtres évacuent le CO₂, l'humidité et les polluants intérieurs. Air G Énergie assure aussi bien l'<a href="/reservation-en-ligne/entretien-climatisation-preventive"><strong>entretien clim (dès 156 € TTC)</strong></a> que l'<a href="/reservation-en-ligne/entretien-vmc"><strong>entretien complet de VMC (230 € TTC)</strong></a> dans le 13.
</div>

<h2>1. Climatisation réversible vs VMC : qui fait quoi exactement dans votre maison ?</h2>
<p>Sur nos chantiers de <a href="/miramas">Miramas</a>, <a href="/istres">Istres</a>, <a href="/salon-de-provence">Salon-de-Provence</a> ou <a href="/aix-en-provence">Aix-en-Provence</a>, près d'un propriétaire sur deux pense que les grosses gaines de son gainable ou les tuyaux de son split amènent de l'air frais du jardin. Ce tableau résume la répartition réelle des rôles :</p>

<table>
  <thead>
    <tr>
      <th>Fonction dans le logement</th>
      <th>Climatisation réversible (Split / Gainable)</th>
      <th>VMC (Simple flux hygroréglable ou Double flux)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Chauffer l'hiver &amp; rafraîchir l'été</strong></td>
      <td><strong>Oui</strong> (son rôle principal)</td>
      <td><strong>Non</strong> (une double flux récupère des calories sur l'air extrait, mais ne climatise pas)</td>
    </tr>
    <tr>
      <td><strong>Apporter de l'air neuf riche en oxygène &amp; évacuer le CO₂</strong></td>
      <td><strong>Non</strong> (hors centrales de traitement d'air CTA tertiaires spécifiques)</td>
      <td><strong>Oui, 24h/24</strong> (extraction cuisine/SDB/WC + entrées d'air chambres/séjour)</td>
    </tr>
    <tr>
      <td><strong>Évacuer l'humidité des douches, cuisson &amp; respiration</strong></td>
      <td>Partiellement en été uniquement (condensation en mode froid), <strong>aucune extraction en hiver</strong></td>
      <td><strong>Oui, toute l'année</strong> (indispensable contre condensation et moisissures)</td>
    </tr>
    <tr>
      <td><strong>Filtrer poussières et pollens</strong></td>
      <td>Oui sur l'air recyclé (préfiltres, filtres fins ou option ionisation <a href="/blog/climatisation-gainable-multizone-airzone-prix-fonctionnement">Airzone AirQ Box</a>)</td>
      <td>Oui sur l'air neuf entrant <em>uniquement</em> en VMC Double Flux (filtres F7/ePM1)</td>
    </tr>
  </tbody>
</table>

<h2>2. La pire erreur que nous voyons chaque hiver : scotcher les entrées d'air au-dessus des fenêtres !</h2>
<p>Dès que le Mistral souffle à 80 km/h en janvier dans la vallée du Rhône, en Crau (<a href="/saint-martin-de-crau">Saint-Martin-de-Crau</a>, <a href="/grans">Grans</a>, <a href="/senas">Sénas</a>) ou sur les plateaux de <a href="/lancon-provence">Lançon-Provence</a> et <a href="/ventabren">Ventabren</a>, nous découvrons lors de nos visites d'entretien des réglettes d'entrées d'air au-dessus des fenêtres <strong>bourrées d'essuie-tout ou fermées au ruban adhésif</strong> « pour ne pas perdre le chauffage » !</p>
<p>En tant que techniciens du bâtiment, nous insistons toujours sur les conséquences immédiates de ce mauvais réflexe :</p>
<ul>
  <li><strong>Condensation et moisissures aux ponts thermiques :</strong> une famille de quatre personnes dégage chaque jour plusieurs litres de vapeur d'eau (respiration nocturne, douches, cuisine). Entrées d'air bouchées, le moteur de VMC dans vos combles tourne « à vide » en mettant la maison en dépression sans balayer les chambres : l'humidité se condense sur les angles froids des murs et derrière les armoires.</li>
  <li><strong>Air confiné, maux de tête et transmission hivernale en espace clos :</strong> chaque hiver, les pics saisonniers d'infections respiratoires (grippe, virus hivernaux) s'expliquent par une multitude de facteurs, au premier rang desquels la promiscuité prolongée dans des pièces closes dont l'air n'est plus renouvelé. Chauffer une pièce à 22 °C ne « fabrique » pas des virus tout seul, mais vivre fenêtres fermées, VMC coupée et entrées d'air obstruées laisse stagner les aérosols, le CO₂ et les COV des meubles et produits ménagers.</li>
  <li><strong>Le bon réflexe validé par Santé publique France :</strong> ne bouchez <em>jamais</em> vos entrées d'air de menuiseries, laissez tourner votre VMC en continu, et <strong>aérez grand ouvert au moins 10 minutes tous les jours, été comme hiver</strong> (voire matin et soir, ou beaucoup plus largement dès que la météo provençale le permet, surtout après la douche, le ménage ou quand vous recevez du monde !). En 10 minutes fenêtres grandes ouvertes, vous remplacez l'air vicié sans refroidir la masse des murs : votre PAC Inverter remontera la pièce en température en quelques minutes.</li>
</ul>

<h2>3. Pollens de cyprès, pins et oliviers en Provence : comment respirer mieux chez soi ?</h2>
<p>Entre février et juin dans les Bouches-du-Rhône — particulièrement sous les haies de cyprès de <a href="/pelissanne">Pélissanne</a>, <a href="/eyguieres">Eyguières</a>, <a href="/mallemort">Mallemort</a>, <a href="/mouries">Mouriès</a> ou dans les pinèdes de <a href="/coudoux">Coudoux</a>, <a href="/velaux">Velaux</a> et <a href="/puyricard">Puyricard</a> — les alertes polliniques d'AtmoSud compliquent la vie des personnes allergiques. Trois gestes techniques font une vraie différence :</p>
<ol>
  <li><strong>Aérer aux heures de faible émission pollinique :</strong> tôt le matin avant le lever du vent ou tard le soir (et juste après une averse), plutôt qu'en plein après-midi sec et venté.</li>
  <li><strong>Tenir sa climatisation irréprochable avant le printemps :</strong> une climatisation dont l'échangeur humide et la turbine n'ont pas été lavés depuis 3 ans accumule poussières, spores de moisissures et allergènes qu'elle rebrasse dans votre chambre dès la mise en route (attention à l'inverse aux promesses miracles : une clim propre évite de polluer votre air, mais ne « stérilise » pas médicalement la maison contre une contagion entre proches !).</li>
  <li><strong>Surveiller et filtrer intelligemment :</strong> sur un réseau gainable compatible, l'ajout d'une sonde <strong>Airzone AirQ Sensor</strong> (suivi continu CO₂, PM2,5/PM10, COV et humidité sur smartphone) et d'un module <strong>AirQ Box</strong> dans le plénum complète très efficacement une VMC bien entretenue.</li>
</ol>

<h2>4. Quand faut-il faire entretenir le caisson de sa VMC en combles ?</h2>
<p>Tout le monde pense à dépoussiérer la petite bouche blanche de la salle de bain, mais presque personne ne monte ouvrir le caisson moteur suspendu dans les combles ! Au bout de 3 à 5 ans, la roue à réaction du ventilateur de VMC se charge d'une croûte grasse de poussière qui divise son débit d'extraction par deux, fait vibrer le moteur et représente même — sur les très vieux caissons bloqués — un risque d'échauffement électrique connu des pompiers.</p>
<p>Notre <a href="/reservation-en-ligne/entretien-vmc"><strong>forfait Entretien Annuel VMC (230 € TTC, intervention de 2 h à 3 h)</strong></a> comprend le démontage et nettoyage complet du caisson moteur et de sa turbine en combles, le lavage des bouches d'extraction, l'inspection de l'état des gaines souples (souvent déboîtées ou pleines d'eau de condensation !) et le contrôle effectif du tirage d'air.</p>
`,
  },
];
