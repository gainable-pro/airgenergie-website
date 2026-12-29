import type { CityContent } from './cities-types';

export const CITIES_PAYS_DAIX: Record<string, CityContent> = {
  'saint-martin-de-crau': {
    slug: 'saint-martin-de-crau',
    name: 'Saint-Martin-de-Crau',
    zip: '13310',
    sectorLabel: 'Bassin Salonnais & Crau',
    travelTime: '15 min depuis Miramas (N568 / N113)',
    isMajorPole: true,
    layoutVariant: 'crau-mistral-durance',

    metaTitle: 'Frigoriste Saint-Martin-de-Crau : Gainable & PAC Triphasée',
    metaDesc:
      'À 15 min par la N113, Air G Énergie équipe mas et villas de Saint-Martin-de-Crau (13310) : gainable Airzone, diagnostic PAC triphasée, entretien dès 156 €.',
    heroEyebrow: 'Plaine de la Crau • Mas agricoles, villas & Écopôle à 15 min de Miramas',
    h1: 'Climatisation de Mas & Villas à Saint-Martin-de-Crau : Ingénierie Gainable, Triphasé & Entretien',
    summaryCapsule:
      'Depuis notre atelier de Miramas (SIREN 909 266 256, à 15 minutes directes par la N568 et la N113), Maroan Gharib et l’équipe Air G Énergie (+215 avis Google 5/5, Expert Vérifié Gainable.fr, attestation de capacité fluides frigorigènes et garantie décennale) interviennent sur Saint-Martin-de-Crau (13310 — centre-ville, Caphan, Dynamite, Cabane Vieille, mas de Crau et Écopôle) pour le dimensionnement de gainables multizones Airzone, le diagnostic électrique monophasé/triphasé des pompes à chaleur et la maintenance annuelle dès 156 € TTC.',
    intro:
      'Étendue sur plus de cinquante mille hectares entre les Alpilles et la Méditerranée, Saint-Martin-de-Crau concentre des typologies de bâtiments que l’on ne rencontre nulle part ailleurs dans les Bouches-du-Rhône. Autour du centre arboré, des quartiers pavillonnaires de Cabane Vieille ou de l’ancien village ouvrier de Dynamite, on croise aussi bien des villas familiales de plain-pied de 110 à 150 m² que de grands mas agricoles isolés vers Caphan, alimentés en courant triphasé pour les besoins d’irrigation et d’exploitation, sans oublier les bureaux logistiques de la zone Écopôle.',
    introSecond:
      'Sur le coussoul caillouteux de la Crau, la physique thermique ne pardonne aucune approximation. En juillet et août, les galets emmagasinent un rayonnement solaire intense qui maintient l’air extérieur au-dessus de 36 °C jusqu’en fin d’après-midi, tandis qu’en hiver le Mistral déboule sans aucun relief pour le freiner et balaye les toitures à plus de 90 km/h. Avant de vous chiffrer le moindre équipement, nous venons sur place inspecter votre tableau électrique, la charpente de vos combles, l’exposition aux rafales nord-ouest et vos projets d’isolation afin de bâtir une installation durable, silencieuse et sobre.',

    heroFigure: {
      src: '/images/seo-2027/crau-diagnostic-electrique-triphase-pince.webp',
      alt: 'Frigoriste Air G Énergie mesurant l’équilibrage électrique triphasé à la pince ampèremétrique sur une pompe à chaleur en Crau',
      caption:
        'Contrôle à la pince ampèremétrique et au mégohmmètre sur un mas de Saint-Martin-de-Crau : distinguer déséquilibre de phases et défaut d’isolement avant toute réparation.',
    },

    keyMetrics: [
      { label: 'Liaison atelier Miramas', value: '15 min (voie rapide N113)' },
      { label: 'Spécialité bâti de Crau', value: 'Mas triphasés & villas 110–180 m²' },
      { label: 'Entretien certifié Cerfa', value: 'Dès 156 € TTC (Gainable 220 €)' },
      { label: 'Réputation vérifiée', value: '+215 avis Google (5/5)' },
    ],

    subpageHooks: {
      gainableTitle: 'Climatisation Gainable Multizone Airzone à Saint-Martin-de-Crau',
      gainableSummary:
        'Conception aéraulique sous combles perdus pour villas de Cabane Vieille et mas de Caphan : reprise filtrée grand débit, pression statique équilibrée et budget transparent de 10 000 € à 20 000 € TTC.',
      entretienTitle: 'Entretien Annuel Climatisation, PAC & Bureaux Écopôle (13310)',
      entretienSummary:
        'Nettoyage complet turbine, échangeur exposé aux poussières de Crau, contrôle condensats et remise d’attestation Décret 2020-912 : mono-split 156 € TTC, gainable 220 € TTC, PAC Air/Eau 270 € TTC.',
    },

    localTable: {
      title: 'Adapter l’ingénierie climatique aux secteurs de Saint-Martin-de-Crau (13310)',
      subtitle:
        'Synthèse terrain établie par notre bureau technique de Miramas selon le bâti, l’alimentation électrique et l’exposition au Mistral.',
      headers: [
        'Secteur & typologie bâtie',
        'Contrainte climatique & électrique en Crau',
        'Architecture recommandée par Air G Énergie',
        'Repère tarifaire TTC (pose ou maintenance)',
      ],
      rows: [
        [
          'Mas agricoles & domaines (Caphan, plaine du coussoul)',
          'Grandes surfaces (150–240 m²), alimentation triphasée parfois déséquilibrée par pompes de forage, poussières sèches',
          'Gainable haute pression ou PAC Air/Eau avec équilibrage des phases, protection différentielle dédiée et double reprise filtrée',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien PAC Air/Eau : 270 € TTC',
        ],
        [
          'Pavillons familiaux (Cabane Vieille, centre-ville, Cité du Soleil)',
          'Combles à fermettes surchauffés à +50 °C l’été, restitution thermique nocturne dans les chambres à 22h30',
          'Gainable multizone Airzone ou Koolnova (4 à 6 zones indépendantes) avec conduits sur-isolés suspendus hors laine soufflée',
          'Installation gainable : 10 000 € à 20 000 € TTC • Entretien annuel : 220 € TTC',
        ],
        [
          'Maisons historiques & hameau de Dynamite',
          'Murs épais sans combles perdus continus, mitoyenneté exigeant un niveau sonore extérieur irréprochable',
          'Multisplit Inverter silencieux (Mitsubishi MSZ-AY, Daikin Perfera) ou consoles basses remplaçant les radiateurs électriques',
          'Entretien mono-split : 156 € TTC • Console : 165 € TTC • Bi-split : 270 € TTC',
        ],
        [
          'Bureaux & plateformes tertiaires (Écopôle, Bois de Leuze)',
          'Usage intensif 10h/jour, fort brassage de poussières, obligation réglementaire Décret 2020-912 sur systèmes > 4 kW',
          'Cassettes 4 voies plafond ou systèmes VRV/DRV multi-bureaux avec contrat de maintenance préventive et registre Cerfa',
          'Cassette 4 voies : 180 € TTC • Parc VRV / DRV : remise -20 % multi-unités',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Expertise électrique & frigorifique',
        h2: 'Alimentation monophasée ou triphasée dans les mas de Crau : pourquoi un disjoncteur saute vraiment',
        paragraphs: [
          'À Saint-Martin-de-Crau, nombre de grands mas de Caphan, d’exploitations de foin de Crau AOC et de villas sur vastes terrains fonctionnent sur un abonnement électrique triphasé afin d’alimenter simultanément une pompe de forage, un atelier, un portail, une piscine et une pompe à chaleur de 10 à 16 kW. Lorsqu’une disjonction survient en plein épisode de froid humide de janvier ou au pic d’une canicule d’août, l’erreur classique d’un intervenant pressé consiste à incriminer immédiatement la carte Inverter ou à calibrer plus gros le disjoncteur sans sortir les appareils de mesure.',
          'Chez Air G Énergie, notre méthodologie de frigoriste commence au tableau divisionnaire avec pince ampèremétrique RMS, multimètre et contrôleur d’isolement. En triphasé, il est indispensable de séparer trois phénomènes totalement distincts : la surcharge pure sur une seule phase (par exemple la phase L2 qui cumule déjà le ballon d’eau chaude, le four et l’appoint électrique alors que le contrat est limité par phase), le déséquilibre de tension réseau en bout de ligne rurale qui met la carte de puissance du groupe extérieur en sécurité préventive, et le véritable défaut d’isolement vers la terre.',
          'Par matinée froide et brumeuse en plaine de Crau, la condensation ou l’infiltration d’humidité dans un bornier extérieur mal étanchéifié, sur une résistance de carter ou dans un ventilateur crée un courant de fuite qui fait tomber l’interrupteur différentiel 30 mA — et non le magnétothermique ! Remplacer un disjoncteur au hasard ne résout rien et masque un risque réel. Nous testons chaque organe hors tension (compresseur, moteurs brushless, carte filtre CEM) pour poser un diagnostic honnête et pérenne.',
        ],
        bullets: [
          'Pré-diagnostic gratuit au téléphone (04 13 41 49 01) pour identifier immédiatement si c’est le différentiel 30 mA ou le disjoncteur divisionnaire qui déclenche.',
          'Relevé précis de l’intensité absorbée sur L1, L2 et L3 en pleine charge chauffage/froid afin de rééquilibrer les départs monophasés du mas.',
          'Forfait diagnostic panne sur site avec mesures complètes et rapport écrit pour assurance à 100 € TTC seulement lorsque le déplacement est nécessaire.',
          'Vérification du serrage dynamométrique des borniers triphasés : une cosse desserrée chauffe, charbonne et détruit la platine électronique principale.',
        ],
      },
      {
        eyebrow: 'Canicule sèche du coussoul & Mistral',
        h2: 'Protéger et dimensionner les groupes extérieurs face aux vents violents de la plaine caillouteuse',
        paragraphs: [
          'Le microclimat saint-martinois cumule deux extrêmes physiques majeurs : une aridité estivale digne d’une steppe méditerranéenne — la couche de galets de Crau agissant comme un accumulateur solaire géant pendant les vagues de chaleur de 15 à 23 jours consécutifs relevées ces derniers étés en Provence — et un Mistral turbulent qui accélère en couloir dégagé depuis la vallée du Rhône. Si l’unité extérieure d’une pompe à chaleur est posée face au vent dominant sans réflexion aérodynamique, les rafales contrarient le sens de rotation de l’hélice à l’arrêt et freinent l’évacuation des calories en marche.',
          'En mode chauffage hivernal, ce vent glacial chargé d’humidité matinale accélère le givrage de l’évaporateur extérieur. Une machine sous-dimensionnée ou mal implantée enchaîne alors les cycles de dégivrage toutes les trente-cinq minutes, laissant l’eau de fonte regeler sous le châssis jusqu’à bloquer les pales du ventilateur. Nous implantons systématiquement nos groupes extérieurs à l’abri des vents dominants nord-ouest ou parallèlement au flux, sur châssis surélevés et silentblocs antivibratiles haute densité, avec une évacuation libre des eaux de dégivrage.',
          'Sur le plan frigorifique, les distances entre la zone technique abritée d’un mas et les pièces de vie imposent souvent des liaisons cuivre de 12 à 25 mètres. Nous respectons à la lettre les prescriptions constructeur (Mitsubishi Electric, Daikin, Heiwa, Panasonic) : diamètres exacts, absence totale de couronnes de cuivre enroulées derrière le groupe extérieur, calorifuge anti-UV continu protégé des rongeurs et des oiseaux, épreuve d’étanchéité sous azote sec, tirage au vide contrôlé au vacuomètre électronique et pesée au gramme près de l’appoint de fluide R32.',
        ],
        figure: {
          src: '/images/hero-real-installation-2.webp',
          alt: 'Installation soignée d’un groupe extérieur de climatisation réversible par Air G Énergie sur support stable protégé du Mistral',
          caption:
            'Implantation d’unité extérieure pensée pour la plaine de Crau : ancrage rigide, silentblocs, évacuation libre des condensats de dégivrage et calorifuge protégé.',
        },
        imageSide: 'right',
        highlightBox: {
          title: 'Règle d’or Air G Énergie sur les travaux d’isolation prévus',
          text: 'Vous envisagez de souffler 35 cm d’isolant dans les combles de votre maison à Cabane Vieille ou de remplacer vos baies vitrées dans six mois ? Dites-le-nous lors de la visite gratuite : nous dimensionnons la machine sur votre futur besoin thermique réel pour éviter tout court-cycle et tout surcoût inutile.',
        },
      },
      {
        eyebrow: 'Confort invisible en villa 110–180 m²',
        h2: 'Gainable multizone Airzone à Saint-Martin-de-Crau : le silence aéraulique dans chaque chambre',
        paragraphs: [
          'Les grandes villas plain-pied qui caractérisent les quartiers résidentiels de Saint-Martin-de-Crau offrent presque toutes une charpente industrielle à fermettes ou traditionnelle propice à la climatisation gainable, véritable référence esthétique et acoustique du confort quatre saisons. L’unité intérieure disparaît totalement dans les combles ; seules affleurent au plafond des grilles de soufflage linéaires ou double déflexion au-dessus des fenêtres et une reprise d’air judicieusement placée dans le dégagement.',
          'Mais pour qu’un gainable mérite son surnom de « Rolls du confort », l’aéraulique ne peut jamais être improvisée. Conformément à la relation physique de puissance sensible P ≈ 0,34 × Q × ΔT, transporter les watts nécessaires pour vaincre 39 °C en Crau demande un débit volumique précis sans jamais dépasser la vitesse d’air qui génère un sifflement en chambre la nuit. Trop d’installations souffrent d’une grille de reprise sous-dimensionnée en surface libre réelle : entre l’encadrement, les ailettes et le média filtrant, une grille standard perd près de la moitié de sa section utile !',
          'Nous associons l’unité gainable à un plénum motorisé Airzone ou Koolnova piloté par la passerelle constructeur officielle. Chaque chambre et la pièce de vie disposent de leur propre thermostat mural (et du pilotage à distance Airzone Cloud). Lorsque trois chambres ferment leurs volets motorisés en journée, nous avons préalablement paramétré la courbe de pression statique disponible (en Pascals) du ventilateur pour que le salon continue de recevoir une brise douce et inaudible, portes détalonnées pour assurer le retour d’air sans mise en surpression.',
        ],
        figure: {
          src: '/images/city-install/img-4.webp',
          alt: 'Intégration intérieure discrète d’une diffusion de climatisation réversible dans un séjour lumineux de villa provençale',
          caption:
            'Diffusion homogène loin des zones d’assise et de couchage : en gainable comme en split mural haut rendement, l’orientation du flux garantit 25 °C stables sans courant d’air.',
        },
        imageSide: 'left',
        bullets: [
          'Budget global constaté pour un gainable multizone complet clé en main : 10 000 € à 20 000 € TTC selon surface, nombre de zones et finitions.',
          'Suspension des gaines isolées pour éviter tout écrasement dans les combles et création d’un chemin d’accès permanent au filtre et au bac à condensats.',
          'Compatible configuration hybride : maintien de votre plancher chauffant hydraulique au rez-de-chaussée et gainable Airzone dédié au confort d’été et d’hiver.',
        ],
      },
      {
        eyebrow: 'Poussières de Crau, foin & Décret 2020-912',
        h2: 'Maintenance annuelle des climatisations, PAC et locaux d’Écopôle à tarifs fixes TTC',
        paragraphs: [
          'Vivre ou travailler à Saint-Martin-de-Crau expose les échangeurs thermiques à un cocktail particulièrement abrasif et colmatant : poussières minérales soulevées des pistes caillouteuses par le Mistral, pollens printaniers de graminées lors de la fenaison du foin de Crau, poils d’animaux en zone rurale et insectes attirés par la chaleur des cartes électroniques extérieures. Si le Décret n° 2020-912 impose légalement une visite par un professionnel qualifié tous les deux ans maximum pour les systèmes de 4 à 70 kW, l’usage réel en Crau (froid de mai à septembre + chauffage de novembre à mars) justifie pleinement un entretien annuel.',
          'Laver ses filtres sous le robinet tous les trimestres est un excellent geste citoyen, mais cela ne nettoie ni la batterie à ailettes humide, ni le bac à condensats, ni surtout la turbine tangentielle de soufflage. Dès qu’un biofilm poussiéreux s’incruste sur les aubes de cette turbine, le débit d’air chute drastiquement : le compresseur tourne plus longtemps, la facture électrique grimpe de 20 à 30 % et des odeurs de terre humide apparaissent au redémarrage. Sur les appareils délaissés depuis trois ou quatre ans, notre forfait curatif à la vapeur sèche haute pression à 100 °C décape l’encrassement au cœur de la volute sans noyer l’électronique.',
          'Qu’il s’agisse d’une villa particulière à Cabane Vieille ou d’un plateau de bureaux sur le pôle logistique d’Écopôle équipé de cassettes 4 voies et de réseaux VRV/DRV, nos tarifs TTC sont publics, fixes et réservables en ligne sans mauvaise surprise. À l’issue de chaque visite, nous contrôlons le ΔT soufflage/reprise, vérifions l’étanchéité électronique des coffrets extérieurs contre les fourmis ou geckos, et vous remettons votre attestation réglementaire Cerfa sous quinze jours.',
        ],
        bullets: [
          'Forfaits résidentiels TTC déplacement inclus : Mono-split préventif 156 € TTC | Curatif vapeur sèche 100 °C 192 € TTC | Console 165 € TTC.',
          'Systèmes centralisés & multi-unités : Gainable & Airzone 220 € TTC | Bi-split 270 € TTC | Tri-split 380 € TTC | Reprogrammation Airzone 200 € TTC.',
          'Chauffage hydraulique & air sain : PAC Air/Eau 270 € TTC | Ballon thermodynamique 174 € TTC | Entretien complet VMC 230 € TTC.',
          'Tertiaire Écopôle & commerces : Cassette 4 voies 180 € TTC | Systèmes VRV / DRV avec remise -20 % sur configurateur multi-unités.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Retour chantier réel • Plaine de Crau (13310)',
      title: 'Disjonctions hivernales à répétition sur un mas triphasé du secteur Caphan',
      sectorAndBuilding:
        'Mas rénové de 175 m² au sud de Caphan (Saint-Martin-de-Crau), équipé d’une pompe à chaleur gainable de 14 kW sur tableau électrique triphasé 18 kVA partagé avec forage et dépendances.',
      clientObservation:
        'Chaque matin froid et humide entre 6h30 et 7h30, toute l’aile principale disjonctait. Un premier intervenant avait proposé de remplacer d’office le disjoncteur tétrapolaire puis la carte électronique extérieure pour plus de 1 400 €.',
      technicalDiagnosis:
        'Après un premier point gratuit au téléphone pour identifier l’organe déclencheur, notre diagnostic instrumenté sur place (100 € TTC) a révélé deux causes croisées : d’une part un fort déséquilibre d’intensité sur la phase L1 au moment où le chauffe-eau et les sèche-serviettes s’enclenchaient pendant la relance matinale, et d’autre part une micro-infiltration de brouillard humide dans une boîte de raccordement extérieure non étanche qui faisait chuter la résistance d’isolement au-dessous du seuil du différentiel 30 mA.',
      solutionDelivered:
        'Réfection complète du raccordement extérieur en boîte plexo IP66 avec presse-étoupes étanches, rééquilibrage des départs monophasés auxiliaires sur les phases L2 et L3, nettoyage complet de l’échangeur et contrôle de la charge frigorifique : zéro carte remplacée inutilement.',
      artisanTakeaway:
        'En climatisation comme en électricité triphasée, on ne change jamais une pièce au hasard : la pince ampèremétrique et le mégohmmètre disent toujours la vérité en trente minutes.',
    },

    ctaTitle: 'Un projet gainable, un entretien ou un diagnostic PAC à Saint-Martin-de-Crau ?',
    ctaSubtitle:
      'Notre atelier de Miramas est à 15 minutes par la N113 : demandez votre visite technique gratuite à domicile ou bloquez directement votre entretien annuel à tarif fixe TTC.',

    nearbyCommunes: [
      { slug: 'entressen', name: 'Entressen', note: 'À 8 min sur l’axe direct N113 vers Miramas' },
      { slug: 'miramas', name: 'Miramas', note: 'Siège & atelier Air G Énergie à 15 min' },
      { slug: 'mouries', name: 'Mouriès', note: 'Piémont sud des Alpilles à 12 min par la D24' },
      { slug: 'istres', name: 'Istres', note: 'Axe N569 / Crau sud à 16 min' },
      { slug: 'eyguieres', name: 'Eyguières', note: 'Lisière Crau & Alpilles à 20 min' },
    ],

    relatedGuides: [
      {
        slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
        title: 'Disjonction, code erreur ou manque de froid : la vraie méthode de diagnostic frigoriste',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Climatisation gainable multizone Airzone : fonctionnement, reprise et budget réel',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Entretien préventif ou curatif vapeur 100 °C : pourquoi laver ses filtres ne suffit pas',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Décret 2020-912 : obligations d’entretien et attestation Cerfa dès 4 kW',
      },
    ],

    faq: [
      {
        q: 'En combien de temps intervenez-vous à Saint-Martin-de-Crau depuis votre atelier de Miramas ?',
        a: 'Par la voie rapide N568 / N113 en traversant Entressen, il nous faut exactement 15 minutes pour rejoindre le centre de Saint-Martin-de-Crau, Cabane Vieille, Dynamite ou Écopôle, et environ 20 minutes pour les mas isolés de Caphan. Nous planifions les visites techniques gratuites et les entretiens généralement sous 48 à 72 heures ouvrées.',
      },
      {
        q: 'Ma pompe à chaleur triphasée fait sauter le courant par temps froid et humide en Crau : que vérifier ?',
        a: 'Regardez d’abord quel organe a basculé au tableau : si c’est l’interrupteur différentiel 30 mA, il s’agit d’une fuite de courant vers la terre (humidité dans un bornier extérieur, résistance de dégivrage ou ventilateur). Si c’est le disjoncteur divisionnaire ou le compteur Linky qui coupe par dépassement, il s’agit d’une surcharge ou d’un déséquilibre entre vos trois phases. Appelez-nous au 04 13 41 49 01 : nous faisons toujours ce premier tri gratuitement avec vous au téléphone avant tout déplacement (forfait diagnostic sur site avec rapport assurance : 100 € TTC).',
      },
      {
        q: 'Quel budget prévoir pour installer un gainable multizone Airzone dans une villa de 130 m² à Saint-Martin-de-Crau ?',
        a: 'Pour une villa familiale de 110 à 160 m² avec combles accessibles, fourniture et pose complète d’un gainable Inverter de grande marque (Mitsubishi Electric, Daikin, Heiwa, Panasonic), réseau aéraulique isolé, reprise calibrée et régulation pièce par pièce Airzone ou Koolnova, l’investissement se situe généralement entre 10 000 € et 20 000 € TTC selon le nombre de zones et la complexité du bâti.',
      },
      {
        q: 'Quels sont vos tarifs TTC d’entretien de climatisation et de PAC à Saint-Martin-de-Crau (13310) ?',
        a: 'Tous nos prix TTC incluent le déplacement à Saint-Martin-de-Crau et l’attestation Cerfa (Décret 2020-912) : 156 € TTC pour un mono-split en préventif, 192 € TTC en curatif vapeur sèche 100 °C, 165 € TTC pour une console, 180 € TTC pour une cassette 4 voies, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 380 € TTC pour un tri-split, 174 € TTC pour un ballon thermodynamique et 230 € TTC pour une VMC.',
      },
      {
        q: 'Comment protégez-vous l’unité extérieure contre le Mistral violent en plaine de Crau ?',
        a: 'Nous évitons toute pose plein nord-ouest face au flux libre qui freinerait le ventilateur. Nous privilégions les façades abritées (est ou sud ombragé), fixons le châssis sur plots lourds et silentblocs haute densité pour éliminer les vibrations, surélevons l’appareil pour permettre l’écoulement des eaux de dégivrage hivernal et gainons intégralement le calorifuge contre les UV et les oiseaux.',
      },
      {
        q: 'Assurez-vous la maintenance des climatisations de bureaux et entrepôts sur la zone Écopôle ?',
        a: 'Oui, nous accompagnons les entreprises, bureaux d’exploitation et commerces de Saint-Martin-de-Crau et d’Écopôle sur leurs cassettes 4 voies (180 € TTC l’unité) et leurs systèmes centralisés VRV / DRV (remise automatique de -20 % sur les parcs multi-unités), avec nettoyage complet hors horaires critiques et délivrance des attestations réglementaires Cerfa pour votre registre de sécurité.',
      },
    ],
  },

  lambesc: {
    slug: 'lambesc',
    name: 'Lambesc',
    zip: '13410',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '25 min depuis Miramas',
    isMajorPole: true,
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Climatisation Lambesc (13410) : Grand Froid, AirQ & Gainable',
    metaDesc:
      'Gelées à -6 °C, pollens de pins et étés à 38 °C à Lambesc : pose de gainable Airzone AirQ, PAC réversible grand froid et entretien annuel TTC en ligne.',
    heroEyebrow: 'Carrefour Côtes & Trévaresse • Cuvette continentale & pinèdes du Pays d’Aix',
    h1: 'Confort Thermique 4 Saisons & Filtration AirQ dans les Villas et Bastides de Lambesc (13410)',
    summaryCapsule:
      'À 25 minutes de notre atelier de Miramas par Pelissanne et la D15/N7, Air G Énergie (SIREN 909 266 256, +215 avis Google 5/5, Expert Vérifié Gainable.fr, capacité fluides frigorigènes et décennale) accompagne les foyers de Lambesc (13410 — centre ancien XVIIe, Saint-Estève, Fedon, Coussou, Suès, coteaux viticoles) face aux fortes amplitudes thermiques locales : pompes à chaleur air-air à maintien de puissance par gelées à -6 °C, gainables Airzone avec purification AirQ anti-pollens et entretien TTC réservable en ligne dès 156 € TTC.',
    intro:
      'Trait d’union naturel entre le massif des Côtes, le plateau volcanique de la Trévaresse et la route d’Aix-en-Provence, Lambesc possède une identité architecturale et climatique très marquée. Autour de son centre historique remarquable ponctué d’hôtels particuliers des XVIIe et XVIIIe siècles en pierre blonde et du pavillon de Bidaine, la commune s’est développée en vastes quartiers résidentiels boisés de pins d’Alep, de chênes et de cyprès — vers Saint-Estève, Fedon, Suès ou le vallon de Coussou — où prédominent les villas familiales de 110 à 180 m² et les bastides rénovées.',
    introSecond:
      'Or, tout habitant de Lambesc le constate dès son premier hiver sur place : la topographie en cuvette abritée de la mer crée un microclimat nettement plus continental que sur le littoral. Les inversions thermiques nocturnes y provoquent des gelées blanches fréquentes entre -4 °C et -6 °C de décembre à février, tandis qu’en juillet-août l’air chaud stagne sous les pinèdes à plus de 38 °C, précédé au printemps par d’épais nuages de pollens jaunes. Choisir et régler une climatisation réversible à Lambesc exige donc une vraie expertise de chauffagiste-frigoriste, bien loin des dimensionnements standards de bord de mer.',

    heroFigure: {
      src: '/images/seo-2027/lambesc-pinede-airq-qualite-air-famille.webp',
      alt: 'Intérieur familial paisible dans une villa sous les pins à Lambesc équipée d’un gainable Airzone avec contrôle qualité d’air AirQ',
      caption:
        'Confort quatre saisons dans les collines boisées de Lambesc : température stable été comme hiver et surveillance continue des pollens et particules via l’écosystème Airzone AirQ.',
    },

    keyMetrics: [
      { label: 'Accès depuis Miramas', value: '25 min via Pelissanne / N7' },
      { label: 'Amplitude locale maîtrisée', value: 'Gelées -6 °C hiver / +38 °C été' },
      { label: 'Spécialité air intérieur', value: 'Gainable Airzone + AirQ + VMC' },
      { label: 'Forfaits entretien fixes', value: 'Dès 156 € TTC en ligne' },
    ],

    subpageHooks: {
      gainableTitle: 'Gainable Multizone Airzone & Purification AirQ à Lambesc (13410)',
      gainableSummary:
        'Installation sous combles pour villas de Saint-Estève, Suès et Fedon : régulation pièce par pièce, modules AirQ Sensor / AirQ Box contre les pollens de pins et cyprès, enveloppe de 10 000 € à 20 000 € TTC.',
      entretienTitle: 'Entretien Climatisation, PAC Air/Eau & VMC à Lambesc',
      entretienSummary:
        'Tarifs officiels TTC affichés en ligne avec attestation Cerfa : mono-split 156 € TTC, vapeur sèche 100 °C 192 € TTC, gainable 220 € TTC, VMC 230 € TTC, PAC Air/Eau 270 € TTC.',
    },

    localTable: {
      title: 'Solutions thermiques et qualité d’air par quartier à Lambesc (13410)',
      subtitle:
        'Recommandations techniques Air G Énergie croisant l’amplitude hivernale de la cuvette lambescaine, l’exposition aux pollens et la géométrie du bâti.',
      headers: [
        'Quartier & typologie à Lambesc',
        'Défi thermique ou aéraulique majeur',
        'Configuration préconisée sur mesure',
        'Tarifs TTC de référence Air G Énergie',
      ],
      rows: [
        [
          'Collines boisées (Saint-Estève, Fedon, Suès, Val de Cuech)',
          'Forte charge en pollens de pins/cyprès au printemps + étés étouffants sans brise nocturne sous la canopée',
          'Gainable multizone Airzone avec module d’ionisation AirQ Box au plénum + entretien régulier de la VMC du logement',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien Gainable : 220 € TTC • VMC : 230 € TTC',
        ],
        [
          'Fonds de vallon & plaine agricole (Coussou, Bertoire, axe N7)',
          'Inversions thermiques hivernales (-4 °C à -6 °C) et brouillards givrants sollicitant fortement les cycles de dégivrage',
          'PAC Air/Air à maintien de puissance grand froid (Mitsubishi Hyper Heating, Heiwa Yéti, Daikin Perfera) sur châssis rehaussé',
          'Entretien Bi-split : 270 € TTC • Tri-split : 380 € TTC • PAC Air/Eau : 270 € TTC',
        ],
        [
          'Centre historique XVIIe–XVIIIe (autour de l’église & hôtels particuliers)',
          'Façades patrimoniales en pierre calcaire, absence de combles accessibles dans les étages intermédiaires',
          'Consoles basses double flux remplaçant d’anciens convecteurs ou gainable extra-plat en faux-plafond de couloir avec groupe sur cour',
          'Entretien Console : 165 € TTC • Mono-split : 156 € TTC • Curatif vapeur 100 °C : 192 € TTC',
        ],
        [
          'Villas récentes RT 2012 / RE 2020 (lotissements périphériques)',
          'Surchauffe de soirée par inertie thermique des baies sud-ouest + plancher chauffant parfois déjà présent au RDC',
          'Couplage intelligent : maintien du plancher chauffant RDC + gainable Airzone dédié à l’étage et au rafraîchissement d’été',
          'Entretien PAC Air/Eau : 270 € TTC • Ballon thermodynamique : 174 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Microclimat continental de Lambesc',
        h2: 'Gelées matinales à -6 °C et canicules à +38 °C : pourquoi la puissance à -7 °C compte plus que l’étiquette nominale',
        paragraphs: [
          'Beaucoup de devis remis dans le Pays d’Aix se contentent d’additionner des ratios sommaires de 100 W par mètre carré en regardant uniquement la puissance nominale affichée sur catalogue, laquelle est mesurée en laboratoire à +7 °C extérieur ! À Lambesc, entre le pied de la chaîne des Côtes et le vallon de la Touloubre, cette approche montre très vite ses limites : lorsqu’il fait -5 °C avec 85 % d’humidité relative à 7 heures du matin en janvier vers Coussou ou Bertoire, une climatisation d’entrée de gamme mal sélectionnée peut perdre 30 à 40 % de sa capacité calorifique réelle exactement au moment où votre maison a le plus besoin de calories.',
          'Lors de notre étude thermique à domicile, nous dimensionnons votre installation de chauffage réversible sur la puissance réellement délivrée à basse température (-5 °C / -7 °C) et non sur la seule valeur à +7 °C. Nous orientons nos clients lambescains vers des gammes reconnues pour leur tenue thermodynamique hivernale — telles que les technologies Hyper Heating chez Mitsubishi Electric (gammes MSZ-AY, MSZ-LN ou gainables Power Inverter / Zubadan selon besoin), la gamme Yéti chez Heiwa ou les séries Perfera chez Daikin — capables de maintenir leur puissance nominale sans s’essouffler dans des dégivrages interminables.',
          'À l’inverse, dès la mi-juin, la même cuvette lambescaine accumule une chaleur lourde qui peine à s’évacuer la nuit, particulièrement lors des séquences caniculaires prolongées de deux à trois semaines. Dans les villas bien isolées des années 2005 à 2025, la chaleur entrée par les vitrages dans l’après-midi reste piégée et ressort par déphasage des cloisons vers 22 heures. Associer des protections solaires extérieures (volets, brise-soleil) à une régulation Inverter fine maintenue autour de 25 °C en continu consomme beaucoup moins d’électricité que de rallumer l’appareil à plein régime dans une maison montée à 30 °C.',
        ],
        bullets: [
          'Sélection sur courbes constructeurs officielles à -7 °C extérieur et +35/+40 °C été, adaptée à l’altitude et à l’encaissement de votre terrain.',
          'Pose du groupe extérieur sur plots surélevés avec évacuation gravitaire hors gel pour éviter toute prise en glace du bac inférieur.',
          'Prise en compte systématique de vos travaux d’isolation prévus (menuiseries, combles) pour ne jamais surdimensionner le compresseur.',
        ],
      },
      {
        eyebrow: 'Pinèdes, cyprès & allergies respiratoires',
        h2: 'Pollens à Lambesc : combiner intelligemment gainable Airzone, modules AirQ et VMC entretenue',
        paragraphs: [
          'Vivre entouré de pins, de cyprès, de chênes et d’oliviers dans les collines de Saint-Estève, Fedon ou Suès offre un cadre de vie exceptionnel, mais transforme chaque fin d’hiver et chaque printemps en épreuve pour les enfants et adultes sensibles aux pollens et aux poussières fines. Lors de nos visites à Lambesc, de nombreuses familles nous demandent comment purifier l’air de leur villa tout en la climatisant de manière invisible. En tant qu’artisans rigoureux, nous tenons à expliquer clairement la différence fondamentale entre quatre fonctions complémentaires : la mesure, la filtration, le traitement par ionisation et le renouvellement d’air neuf.',
          'Sur une installation gainable multizone Airzone logée dans vos combles perdus, nous pouvons intégrer directement sur le plénum motorisé l’écosystème dédié à la qualité de l’air intérieur : d’une part la sonde AirQ Sensor, qui mesure en continu le taux de CO₂, les particules fines PM2,5 et PM10, les composés organiques volatils (COV) et l’hygrométrie directement dans votre application Airzone Cloud ; d’autre part le module AirQ Box, un dispositif d’ionisation intégré au plénum qui agglomère et neutralise une part importante des particules en suspension, pollens de cyprès, poussières et odeurs domestiques sans ajouter de perte de charge excessive dans les gaines.',
          'Attention toutefois à une vérité physique que nous rappelons systématiquement : un gainable ou un split mural fonctionne en recyclage de l’air intérieur ; il n’apporte pas d’air neuf et ne doit jamais être confondu avec un dispositif médical ni remplacer votre VMC ! Trop de propriétaires bouchent les entrées d’air au-dessus de leurs fenêtres en hiver en pensant économiser du chauffage : c’est une erreur grave qui fait exploser l’humidité, le CO₂ et les moisissures. À Lambesc, le duo gagnant associe une VMC saine (que nous entretenons intégralement pour 230 € TTC) à un gainable Airzone bien filtré, complété par dix minutes d’aération quotidienne hors pics polliniques.',
        ],
        figure: {
          src: '/images/seo-2027/gainable-plenum-airzone-combles.webp',
          alt: 'Plénum motorisé Airzone et gaines aérauliques isolées installés proprement dans les combles d’une villa du Pays d’Aix',
          caption:
            'Montage soigné d’un réseau gainable Airzone en combles perdus : plénum motorisé accessible, gaines suspendues sans coudes écrasés et logement prévu pour le traitement AirQ.',
        },
        imageSide: 'right',
        highlightBox: {
          title: 'Vigilance aéraulique sur les filtres haute efficacité',
          text: 'Vouloir plaquer un filtre trop dense non prévu par le constructeur sur une grille de reprise étroite étouffe le ventilateur du gainable et fait chuter la pression disponible. Nous dimensionnons toujours une surface libre de reprise généreuse, facile à dépoussiérer tous les 3 mois sans monter dans les combles.',
        },
      },
      {
        eyebrow: 'Bâti ancien & villas à étage',
        h2: 'Intégration architecturale du centre historique XVIIe aux bastides familiales de la Trévaresse',
        paragraphs: [
          'Lambesc présente deux visages architecturaux qui demandent des savoir-faire distincts. Dans les villas à étage de 130 à 180 m² bâties sur les coteaux, nous concevons très régulièrement des installations hybrides particulièrement appréciées : si votre rez-de-chaussée bénéficie déjà d’un plancher chauffant hydraulique alimenté par une pompe à chaleur Air/Eau (dont nous assurons l’entretien annuel à 270 € TTC), rien ne vous oblige à tout casser ! Nous installons un réseau gainable Airzone silencieux dans les combles de l’étage pour climatiser et chauffer chaque chambre au demi-degré près, complété si besoin par une diffusion discrète dédiée au rafraîchissement d’été de la pièce de vie.',
          'Dans le cœur historique de Lambesc, autour de l’église Notre-Dame-de-l’Assomption et des rues bordées de façades en pierre de taille, la problématique change du tout au tout : pas de groupe extérieur visible sur rue, passages de murs épais de 60 centimètres en moellons calcaires et planchers bois intermédiaires interdisant le passage par des combles. Ici, la console basse double flux constitue souvent une merveilleuse alternative : posée en allège à la place d’un vieux radiateur électrique, elle souffle au ras du plancher en hiver pour un confort pieds chauds incomparable et vers le haut en été.',
          'Dans tous les cas, nos règles de pose frigorifique restent inflexibles : respect scrupuleux de la longueur minimale de liaison cuivre imposée par les constructeurs (2 à 3 mètres minimum sur nombre d’unités Daikin ou Mitsubishi pour absorber les pulsations acoustiques du fluide, sans jamais enrouler une couronne disgracieuse derrière l’unité extérieure qui nuirait au retour d’huile), tirage au vide profond vérifié au vacuomètre et test réel d’écoulement des condensats avant de refermer le moindre habillage.',
        ],
        bullets: [
          'Investissement repère pour un gainable multizone complet en villa à Lambesc : 10 000 € à 20 000 € TTC selon surface, zoning et options AirQ.',
          'Réglage fin de la pression statique disponible (en Pa) d’après les pertes de charge réelles du réseau aéraulique pour éliminer tout souffle audible la nuit.',
          'Garantie Décennale, Responsabilité Civile Pro et attestation officielle de capacité fluides frigorigènes engagées en direct sans sous-traitant.',
        ],
      },
      {
        eyebrow: 'Transparence TTC & réservation en ligne',
        h2: 'Entretien annuel turbine, vapeur sèche 100 °C et pré-diagnostic gratuit par téléphone',
        paragraphs: [
          'À Lambesc, le jaune des pollens de pins au printemps puis les poussières sèches de l’été finissent inévitablement par traverser le premier tamis des filtres et se coller sur l’échangeur humide ainsi que sur la turbine cylindrique de soufflage. Au bout de deux saisons complètes chaud/froid sans démontage professionnel, la couche organique accumulée dans le bac à condensats freine l’air de 25 %, force le compresseur à consommer davantage et diffuse des odeurs désagréables dès les premières chaleurs de juin.',
          'Plutôt que d’imposer des contrats opaques à reconduction tacite ou des devis à géométrie variable selon l’adresse, Air G Énergie affiche publiquement sa grille tarifaire officielle TTC, identique à Lambesc comme à Miramas et réservable en deux minutes sur notre calendrier en ligne. Sous bâche de protection étanche en split mural, ou avec inspection complète des combles et relevé de température différentielle ΔT avant/après en gainable, nous nettoyons l’échangeur, la turbine, la ligne de condensats, resserrons les connexions hors tension et délivrons l’attestation Cerfa exigée par le Décret 2020-912.',
          'Et si votre installation tombe en panne un soir de gelée blanche ou en plein mois d’août ? Notre philosophie d’artisan reste la même depuis le premier jour : appelez-nous au 04 13 41 49 01. Nous prenons cinq minutes gratuitement avec vous au téléphone pour vérifier le code défaut, le mode de la télécommande ou distinguer un simple cycle normal de dégivrage extérieur d’une vraie avarie. Si nous pouvons vous dépanner à distance pour zéro euro, nous le faisons avec plaisir ; sinon, notre forfait diagnostic sur place avec rapport officiel assurance est fixé à 100 € TTC.',
        ],
        figure: {
          src: '/images/city-maintenance/img-4.webp',
          alt: 'Technicien frigoriste Air G Énergie réalisant le nettoyage approfondi et le contrôle technique d’une unité intérieure de climatisation',
          caption:
            'Entretien complet Air G Énergie à Lambesc : dépose des carters, désinfection de la batterie et de la turbine encrassée par les pollens de pin, et contrôle d’écoulement.',
        },
        imageSide: 'left',
        bullets: [
          'Splits & consoles TTC : Mono-split préventif 156 € TTC | Curatif vapeur sèche 100 °C 192 € TTC | Console 165 € TTC | Bi-split 270 € TTC | Tri-split 380 € TTC.',
          'Gainable & régulation : Entretien Gainable & Airzone 220 € TTC | Reprogrammation thermostat / passerelle Airzone 200 € TTC.',
          'Hydraulique, ECS & ventilation : PAC Air/Eau 270 € TTC | Ballon thermodynamique 174 € TTC | Entretien VMC simple ou double flux 230 € TTC.',
          'Commerces & cabinets de Lambesc : Cassette 4 voies 180 € TTC | Systèmes VRV / DRV avec remise -20 %.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain résolu • Collines de Saint-Estève à Lambesc',
      title: 'Gainable bruyant la nuit et crises d’allergie printanières dans une villa de 145 m²',
      sectorAndBuilding:
        'Villa provençale de 145 m² sous pinède dans le secteur Saint-Estève à Lambesc (13410), équipée quatre ans plus tôt d’un gainable 10 kW dont les propriétaires se plaignaient d’un sifflement dans les chambres et d’air étouffant en avril.',
      clientObservation:
        'Dès que deux chambres fermaient leurs portes et que le salon arrivait à température, la bouche de la suite parentale sifflait au point d’obliger le couple à couper la climatisation la nuit, tout en subissant de fortes allergies aux pollens de cyprès.',
      technicalDiagnosis:
        'Notre contrôle aéraulique dans les combles a mis en évidence trois défauts classiques : une grille de reprise centrale trop petite (400 × 400 mm encrassée) générant une survitesse frontale, une pression statique ventilateur bloquée au maximum sans coordination avec la fermeture des volets, et une VMC simple flux dont le caisson n’avait jamais été nettoyé en neuf ans.',
      solutionDelivered:
        'Remplacement de la reprise par un plénum de retour largement dimensionné avec filtre accessible sans outil, paramétrage précis de la pression statique et reprogrammation de la régulation Airzone avec ajout d’un module d’ionisation AirQ Box sur le plénum de soufflage, suivi de l’entretien complet de la VMC.',
      artisanTakeaway:
        'Un bon gainable s’oublie totalement à l’oreille : quand on dimensionne la surface libre réelle de reprise et qu’on entretient la VMC en parallèle, le silence et la qualité d’air changent du jour au lendemain.',
    },

    ctaTitle: 'Étude gainable gratuite ou entretien réservable en ligne à Lambesc (13410)',
    ctaSubtitle:
      'À 25 minutes de notre atelier de Miramas, Maroan Gharib et son équipe vous conseillent sans discours commercial forcé et interviennent à prix TTC affichés.',

    nearbyCommunes: [
      { slug: 'pelissanne', name: 'Pélissanne', note: 'À 12 min à l’ouest vers Salon et Miramas' },
      { slug: 'mallemort', name: 'Mallemort', note: 'À 14 min au nord par la chaîne des Côtes' },
      { slug: 'senas', name: 'Sénas', note: 'Val de Durance à 16 min par la N7' },
      { slug: 'eguilles', name: 'Éguilles', note: 'À 15 min à l’est sur la route d’Aix-en-Provence' },
      { slug: 'salon-de-provence', name: 'Salon-de-Provence', note: 'Pôle salonnais à 16 min' },
    ],

    relatedGuides: [
      {
        slug: 'climatisation-vmc-aeration-hiver-entrees-air-bouchees',
        title: 'Climatisation, pollens et VMC : pourquoi ne jamais boucher ses entrées d’air',
      },
      {
        slug: 'reprise-air-pression-statique-gainable-souffle-mal',
        title: 'Reprise d’air et pression statique : pourquoi un gainable siffle ou souffle mal',
      },
      {
        slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
        title: 'Grille officielle des prix d’entretien climatisation et PAC dans le 13',
      },
      {
        slug: 'entretien-pompe-a-chaleur-air-eau-bouches-du-rhone',
        title: 'Entretien annuel de pompe à chaleur Air/Eau : points de contrôle et longévité',
      },
    ],

    faq: [
      {
        q: 'Quelle climatisation réversible choisir à Lambesc pour supporter les gelées matinales à -5 °C ou -6 °C ?',
        a: 'Dans la cuvette de Lambesc où le gel matinal est bien plus fréquent que sur la côte, il faut impérativement vérifier la puissance calorifique maintenue à -7 °C et non la seule puissance catalogue à +7 °C. Nous recommandons des machines à haut maintien de puissance (Mitsubishi Electric Hyper Heating / Power Inverter, Heiwa Yéti, Daikin Perfera) posées sur supports rehaussés pour évacuer librement les eaux de dégivrage.',
      },
      {
        q: 'Les modules Airzone AirQ Box et AirQ Sensor sont-ils efficaces contre les pollens de pins et de cyprès à Lambesc ?',
        a: 'Oui, ils apportent un vrai confort quotidien dans les quartiers boisés (Saint-Estève, Suès, Fedon) : AirQ Sensor surveille en temps réel les particules PM2,5/PM10, le CO₂ et les COV dans l’application Airzone Cloud, tandis qu’AirQ Box ionise le flux d’air dans le plénum pour neutraliser poussières et pollens en suspension. Ils complètent — sans jamais la remplacer — une VMC bien entretenue (forfait VMC : 230 € TTC).',
      },
      {
        q: 'Combien coûte l’entretien d’une climatisation, d’un gainable ou d’une PAC à Lambesc (13410) ?',
        a: 'Nos tarifs fixes TTC incluent le déplacement à Lambesc et l’attestation réglementaire Cerfa (Décret 2020-912) : 156 € TTC pour un mono-split préventif, 192 € TTC en curatif vapeur sèche 100 °C, 165 € TTC pour une console, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 380 € TTC pour un tri-split et 174 € TTC pour un ballon thermodynamique.',
      },
      {
        q: 'Ma maison à Lambesc a déjà un plancher chauffant au rez-de-chaussée : comment climatiser l’étage et le séjour ?',
        a: 'C’est l’une des configurations les plus pertinentes techniquement : vous conservez la douceur hivernale de votre plancher chauffant au rez-de-chaussée, et nous installons un gainable multizone Airzone dans les combles de l’étage pour chauffer et rafraîchir chaque chambre individuellement, complété par une bouche ou une unité dédiée au rafraîchissement estival du séjour.',
      },
      {
        q: 'Ma climatisation souffle de l’air frais pendant 5 minutes en plein hiver par matinée givrée à Lambesc : est-ce une panne ?',
        a: 'Très souvent non : par matinée froide et humide (-3 °C à +2 °C), le groupe extérieur givre et inverse temporairement son cycle pendant 4 à 8 minutes pour dégivrer sa batterie externe (un voyant clignote parfois et de la vapeur blanche s’échappe dehors). En cas de doute, appelez-nous au 04 13 41 49 01 : nous vérifions gratuitement avec vous au téléphone avant de planifier un diagnostic à 100 € TTC.',
      },
      {
        q: 'Travaillez-vous sans sous-traitance sur Lambesc et quelles garanties présentez-vous ?',
        a: 'Air G Énergie (SIREN 909 266 256, atelier à Miramas à 25 minutes) intervient à 100 % avec sa propre équipe dirigée par Maroan Gharib. Nous détenons l’attestation réglementaire de capacité fluides frigorigènes, une assurance Responsabilité Civile et Garantie Décennale à jour, le label Expert Vérifié Gainable.fr et plus de 215 avis clients 5/5 sur Google.',
      },
    ],
  },

  ventabren: {
    slug: 'ventabren',
    name: 'Ventabren',
    zip: '13122',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '22 min depuis Miramas',
    layoutVariant: 'heritage-stone',

    metaTitle: 'Villas en Restanques à Ventabren : Gainable & Clim Design',
    metaDesc:
      'Spécialiste climatisation à Ventabren (13122) : bilans solaires pour grandes baies vitrées, liaisons frigorifiques en restanques et entretien dès 156 € TTC.',
    heroEyebrow: 'Crêtes de Roquefavour & Vallée de l’Arc • Villas panoramiques en restanques',
    h1: 'Maîtriser les Apports Solaires & le Dénivelé Frigorifique des Villas Perchées de Ventabren',
    summaryCapsule:
      'Situé à 22 minutes de Ventabren par La Fare-les-Oliviers et Coudoux (D19/D10), Air G Énergie (SIREN 909 266 256, +215 avis Google 5/5, Expert Vérifié Gainable.fr, capacité fluides frigorigènes et garantie décennale) conçoit et entretient les systèmes de climatisation réversible et gainables multizones Airzone des maisons perchées du vieux village, de L’Héritière, des Batailles et du vallon de Roquefavour, avec maintenance annuelle dès 156 € TTC.',
    intro:
      'Couronnée par les ruines du château de la Reine Jeanne et célèbre dans toute la Provence pour l’aqueduc monumental de Roquefavour qui enjambe les gorges de l’Arc en contrebas, Ventabren offre des panoramas spectaculaires orientés plein sud et sud-ouest vers l’étang de Berre. De L’Héritière au quartier des Batailles, en passant par les coteaux boisés descendant vers Roquefavour et les ruelles caladées du village historique, l’habitat ventabrennais se compose en grande majorité de villas d’architecte bâties sur terrains en restanques et de maisons en pierre rénovées.',
    introSecond:
      'Pour profiter de cette vue dominante, les séjours contemporains de Ventabren s’ouvrent largement par des baies vitrées à galandage de quatre à huit mètres linéaires tournées vers le soleil couchant. Magnifique en février, cette architecture vitrée génère en été une charge thermique solaire considérable qui met en échec n’importe quel dimensionnement approximatif au mètre carré. Ajoutez à cela des terrains étagés sur plusieurs niveaux où le local technique se situe parfois six mètres plus bas que les combles, et vous comprenez pourquoi chaque chantier à Ventabren exige un vrai calcul de frigoriste.',

    heroFigure: {
      src: '/images/city-comfort.webp',
      alt: 'Séjour contemporain avec larges baies vitrées panoramiques dans une villa de Ventabren bénéficiant d’une climatisation douce et invisible',
      caption:
        'Dans les villas panoramiques de Ventabren ouvertes sud-ouest, contrer le rayonnement vitré sans courant d’air froid impose un placement précis des diffuseurs et une régulation Inverter continue.',
    },

    keyMetrics: [
      { label: 'Temps de route Miramas', value: '22 min (axe D19 / Coudoux)' },
      { label: 'Expertise spécifique', value: 'Baies sud-ouest & restanques' },
      { label: 'Gainable clé en main', value: '10 000 € à 20 000 € TTC' },
      { label: 'Entretien certifié Cerfa', value: 'Dès 156 € TTC (Vapeur 192 €)' },
    ],

    localTable: {
      title: 'Réponses techniques aux configurations de terrain de Ventabren (13122)',
      subtitle:
        'Analyse Air G Énergie des contraintes thermiques et frigorifiques rencontrées sur les crêtes et coteaux ventabrennais.',
      headers: [
        'Secteur & architecture à Ventabren',
        'Contrainte physique dominante',
        'Ingénierie Air G Énergie mise en œuvre',
        'Budget pose ou entretien TTC',
      ],
      rows: [
        [
          'Villas d’architecte en restanques (L’Héritière, Les Batailles)',
          'Baies vitrées panoramiques sud-ouest + dénivelé vertical important entre terrasse basse et combles',
          'Gainable Airzone à diffuseurs linéaires en rideau devant vitrages + calcul strict de dénivelé cuivre et appoint R32 pesé',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien annuel : 220 € TTC',
        ],
        [
          'Maisons familiales sur demi-niveaux (coteaux sud & pinèdes)',
          'Stratification thermique entre séjour cathédrale et chambres hautes surchauffées à 22h30',
          'Zoning indépendant pièce par pièce (Airzone / Koolnova) ou couplage console/split bas + gainable coin nuit',
          'Entretien Bi-split : 270 € TTC • Tri-split : 380 € TTC • Reprogrammation : 200 € TTC',
        ],
        [
          'Vieux village perché en pierre (autour du château)',
          'Interdiction esthétique en façade sur ruelle, murs calcaires épais, évacuation des condensats délicate',
          'Groupe dissimulé en cour ou soupirail ventilé, consoles basses ou splits compacts à évacuation gravitaire contrôlée',
          'Entretien Mono-split : 156 € TTC • Console : 165 € TTC • Curatif vapeur : 192 € TTC',
        ],
        [
          'Propriétés du vallon de Roquefavour & vallée de l’Arc',
          'Humidité matinale près de l’Arc l’hiver + accumulation de pollens d’oliviers et de pins au printemps',
          'PAC Air/Eau ou Air/Air haute performance hivernale + entretien VMC et désinfection batterie/turbine annuelle',
          'Entretien PAC Air/Eau : 270 € TTC • Ballon thermo : 174 € TTC • VMC : 230 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Bilan thermique vitré & inertie du soir',
        h2: 'Grandes baies panoramiques sud-ouest à Ventabren : résoudre le paradoxe de la maison isolée brûlante à 22h',
        paragraphs: [
          'Sur les pentes ensoleillées de L’Héritière ou des Batailles, de nombreux propriétaires d’habitations récentes (RT 2012, RE 2020 ou rénovations haut de gamme) nous appellent surpris : « Notre maison est parfaitement isolée, pourtant à 22h30 il fait encore 28,5 °C dans les chambres et le salon ! » L’explication tient en deux lois physiques simples : l’effet de serre solaire à travers les grands vitrages orientés vers l’étang de Berre en fin d’après-midi, combiné à l’inertie et au déphasage thermique des dalles et doublages.',
          'Une excellente isolation thermique freine les échanges de chaleur dans les deux sens. Dès que le rayonnement rasant de 16h–20h traverse une baie sud-ouest dépourvue d’ombrage extérieur, des milliers de watts s’accumulent dans le carrelage, la chape et les murs intérieurs. Lorsque la nuit tombe et que les nuits tropicales provençales restent bloquées au-dessus de 22 ou 24 °C pendant des vagues de chaleur de deux à trois semaines, ouvrir les fenêtres ne suffit plus à décharger la maçonnerie. La chaleur ressort lentement vers l’intérieur toute la soirée.',
          'Lors de notre visite technique gratuite à Ventabren, nous ne vendons jamais de la surpuissance aveugle : nous calculons d’abord les apports solaires réels selon le facteur solaire de vos vitrages, vos casquettes architecturales ou brise-soleil orientables (BSO) et vos éventuels travaux à venir. En plaçant des grilles de soufflage double déflexion ou des fentes linéaires à proximité des baies vitrées — sans jamais diriger le jet sur le canapé ni la tête de lit —, une machine Inverter A+++ maintenue sobrement à 25 °C neutralise la charge thermique au fil de l’eau avec une consommation électrique minimale.',
        ],
        bullets: [
          'Prise en compte du volume réel en m³ sur les séjours déplafonnés ou cathédrales typiques des villas ventabrennaises.',
          'Conseil global d’artisan : associer protections solaires extérieures + surventilation nocturne hors canicule + maintien Inverter doux.',
          'Intégration de diffuseurs linéaires discrets qui épousent les lignes épurées des plafonds contemporains.',
        ],
      },
      {
        eyebrow: 'Règles de l’art sur terrains en restanques',
        h2: 'Dénivelés frigorifiques, retour d’huile compresseur et appoint R32 pesé au gramme près',
        paragraphs: [
          'Construire à flanc de colline à Ventabren signifie presque toujours gérer deux ou trois restanques successives. Pour préserver la tranquillité visuelle et acoustique de la terrasse piscine et des voisins immédiats, l’emplacement idéal du groupe extérieur se trouve fréquemment en contrebas d’un mur de soutènement, sur un pignon nord encaissé ou près du garage inférieur, tandis que le caisson gainable ou les unités murales des chambres se situent un ou deux niveaux plus haut.',
          'C’est exactement là que l’œil et la rigueur d’un véritable frigoriste certifié font toute la différence avec une pose improvisée. Sur un circuit frigorifique où le fluide R32 transporte en permanence un brouillard d’huile indispensable à la lubrification du compresseur, un dénivelé vertical de 5 à 15 mètres et une longueur développée de 18 à 30 mètres doivent impérativement respecter l’abaque constructeur (Mitsubishi Electric, Daikin, Panasonic, Heiwa) : diamètres de tubes cuivre exacts, rayons de cintrage larges à la cintreuse mécanique pour limiter les pertes de charge, et respect de la longueur minimale sur les liaisons courtes afin d’éviter toute résonance vibratoire (sans jamais laisser une couronne de cuivre enroulée derrière l’unité extérieure).',
          'Au-delà de la longueur préchargée d’usine (souvent 7,5 à 15 mètres selon les châssis), chaque mètre supplémentaire de tube liquide exige un appoint de fluide frigorigène calculé en grammes par mètre et injecté à la balance électronique de précision après épreuve d’étanchéité à l’azote sec et tirage au vide profond vérifié au vacuomètre. Trop peu de fluide fait chuter le rendement et surchauffer le compresseur ; trop de fluide noie le cycle thermodynamique. Chez Air G Énergie, chaque gramme est consigné sur votre fiche de mise en service.',
        ],
        figure: {
          src: '/images/real-install-roof-action.webp',
          alt: 'Artisan frigoriste Air G Énergie intervenant en toiture et façade de villa provençale pour un passage frigorifique technique soigné',
          caption:
            'Intervention technique sur villa perchée : passage de liaisons cuivre calorifugées haute densité, maîtrise des dénivelés en restanque et protection durable contre les UV.',
        },
        imageSide: 'right',
        highlightBox: {
          title: 'Attestation de capacité & Garantie Décennale en direct',
          text: 'Air G Énergie (SIREN 909 266 256) intervient exclusivement avec ses propres techniciens qualifiés, couverts par notre Attestation réglementaire de capacité à la manipulation des fluides frigorigènes et notre Garantie Décennale.',
        },
      },
      {
        eyebrow: 'Aéraulique silencieuse & maisons à demi-niveaux',
        h2: 'Gainable multizone Airzone ou Koolnova : équilibrer le confort entre espace jour et suites parentales',
        paragraphs: [
          'Les villas ventabrennaises épousent souvent la pente naturelle du rocher par un jeu de demi-niveaux : entrée intermédiaire, grand séjour-cuisine ouvert sur la terrasse panoramique quelques marches plus bas, et aile nuit perchée au demi-étage supérieur sous combles. Avec un unique split mural posé dans l’escalier comme on le voit parfois hélas, l’air frais descend vers le point bas l’été tandis que l’air chaud grimpe au plafond l’hiver, laissant les chambres inconfortables.',
          'Le gainable multizone équipé d’un plénum motorisé Airzone ou Koolnova résout définitivement cette dissymétrie architecturale. Chaque chambre, le bureau de télétravail et la pièce de réception possèdent leur propre sonde de température et leur registre motorisé. À 15 heures, lorsque le soleil tape fort sur la façade sud-ouest du salon alors que les chambres orientées à l’est restent fraîches, le système concentre le débit aéraulique sur le séjour et réduit la vitesse du compresseur dès la consigne atteinte.',
          'Nous accordons un soin particulier au dimensionnement de la reprise d’air en surface libre réelle et au paramétrage de la pression statique disponible (en Pascals) via la passerelle constructeur officielle. Ainsi, la nuit, lorsqu’une seule suite parentale reste active à 24,5 °C pendant que tout le reste de la villa est coupé, le ventilateur adapte son régime sans provoquer le moindre bruit d’air aux grilles et le retour d’air s’effectue sans contrainte grâce au détalonnage vérifié des portes intérieures.',
        ],
        figure: {
          src: '/images/city-gainable/img-4.webp',
          alt: 'Finition épurée de grilles de climatisation gainable intégrées au plafond d’une maison contemporaine du Pays d’Aix',
          caption:
            'Esthétique irréprochable du gainable multizone dans une villa de standing : aucune unité murale apparente, valorisation patrimoniale immédiate et régulation pièce par pièce.',
        },
        imageSide: 'left',
        bullets: [
          'Enveloppe budgétaire transparente pour un gainable multizone complet posé dans les règles de l’art : 10 000 € à 20 000 € TTC.',
          'Accès technique préservé dans les combles au filtre, au bac à condensats et à l’électronique pour faciliter l’entretien sur 15 ans.',
          'Option multisplit design (Daikin Emura/Stylish, Mitsubishi MSZ-LN) lorsque l’absence totale de combles en toit-terrasse béton l’impose.',
        ],
      },
      {
        eyebrow: 'Entretien réglementaire & dépannage honnête',
        h2: 'Maintenance annuelle dès 156 € TTC à Ventabren : préserver rendement, silence et garantie',
        paragraphs: [
          'Sur les hauteurs ventées de Ventabren, entourées de garrigue, de pins d’Alep et d’oliveraies, les groupes extérieurs brassent des milliers de mètres cubes d’air chargé de poussières calcaires et de pollens résineux, tandis que les unités intérieures condensent l’humidité estivale pendant quatre mois avant d’assurer le chauffage tout l’hiver. Sans nettoyage complet de la batterie et de la turbine tangentielle (ou du réseau gainable), un biofilm invisible réduit l’échange thermique, augmente la consommation électrique de 20 à 30 % et finit par boucher le conduit d’évacuation des condensats au risque de tacher un plafond en placo.',
          'Conformément au Décret n° 2020-912 (obligatoire tous les deux ans dès 4 kW, et vivement recommandé chaque année sous climat provençal sollicité été comme hiver), nous intervenons à Ventabren selon notre barème officiel TTC fixe, réservable en direct sur notre site : 156 € TTC pour un mono-split en préventif, 192 € TTC en nettoyage curatif à la vapeur sèche 100 °C pour remettre à neuf une unité oubliée depuis plusieurs étés, 220 € TTC pour un gainable Airzone complet avec relevé de ΔT avant/après, ou 270 € TTC pour un bi-split ou une PAC Air/Eau, attestation Cerfa incluse.',
          'En cas d’arrêt inopiné ou d’alerte sur votre thermostat, gardez le réflexe artisan : un coup de fil au 04 13 41 49 01 ne vous coûte rien. Nous vérifions d’abord avec vous par téléphone les paramètres simples (mode maître/esclave sur un multisplit, piles ou canal radio d’un thermostat Airzone, filtre colmaté) afin de vous éviter un déplacement payant si la panne n’en est pas une. Si une recherche instrumentée de fuite frigorifique à l’azote ou de panne électronique s’impose, notre diagnostic sur site avec rapport écrit assurance est facturé 100 € TTC.',
        ],
        bullets: [
          'Mono-split préventif : 156 € TTC | Curatif vapeur sèche 100 °C : 192 € TTC | Console : 165 € TTC | Cassette 4 voies : 180 € TTC.',
          'Bi-split : 270 € TTC | Tri-split : 380 € TTC | Gainable & Airzone : 220 € TTC | Reprogrammation thermostat/gainable : 200 € TTC.',
          'PAC Air/Eau : 270 € TTC | Ballon thermodynamique : 174 € TTC | Entretien annuel VMC : 230 € TTC.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Étude & chantier réel • Coteaux des Batailles à Ventabren',
      title: 'Villa panoramique sur trois restanques avec salon vitré sud-ouest de 65 m²',
      sectorAndBuilding:
        'Villa contemporaine de 165 m² quartier Les Batailles à Ventabren (13122), salon-séjour avec 7 mètres de baies vitrées face à la vallée de l’Arc et local extérieur situé en restanque inférieure (6,5 m de dénivelé).',
      clientObservation:
        'Les propriétaires craignaient à la fois de défigurer leur façade terrasse avec un bloc moteur apparent, de subir du bruit près de la piscine et de ne jamais réussir à rafraîchir le séjour après 17h en juillet.',
      technicalDiagnosis:
        'Calcul thermique complet pièce par pièce intégrant le facteur solaire des vitrages sud-ouest avec BSO, et dimensionnement frigorifique d’une liaison cuivre de 21 mètres avec 6,5 mètres de dénivelé positif vers les combles de l’aile nuit.',
      solutionDelivered:
        'Implantation du groupe extérieur en restanque technique nord totalement invisible depuis la piscine, réseau gainable multizone Airzone 5 zones avec deux diffuseurs linéaires balayant le rideau vitré du séjour, cintrage mécanique grand rayon, tirage au vide profond et appoint R32 pesé au gramme près sur balance électronique.',
      artisanTakeaway:
        'Sur un terrain en restanques avec vue panoramique, la réussite se joue avant le premier coup de perceuse : dans le calcul solaire des vitrages et la géométrie exacte du tracé frigorifique.',
    },

    ctaTitle: 'Confiez votre villa à Ventabren à un artisan frigoriste à 22 minutes',
    ctaSubtitle:
      'Étude thermique gratuite sur place pour votre projet gainable ou split, ou réservation immédiate en ligne de votre entretien annuel à tarif fixe TTC.',

    nearbyCommunes: [
      { slug: 'coudoux', name: 'Coudoux', note: 'À 6 min à l’ouest au pied du coteau' },
      { slug: 'velaux', name: 'Velaux', note: 'À 7 min au sud-ouest dans la vallée de l’Arc' },
      { slug: 'eguilles', name: 'Éguilles', note: 'À 9 min à l’est sur la crête vers Aix' },
      { slug: 'aix-en-provence', name: 'Aix-en-Provence', note: 'Les Milles / La Duranne à 12 min' },
      { slug: 'la-fare-les-oliviers', name: 'La Fare-les-Oliviers', note: 'Axe direct vers Miramas à 10 min' },
    ],

    relatedGuides: [
      {
        slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
        title: 'Pourquoi une villa très bien isolée reste chaude à 22h l’été en Provence',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Gainable multizone Airzone : aéraulique, grilles linéaires et budget réel',
      },
      {
        slug: 'entretien-climatisation-gainable-airzone-combles',
        title: 'Comment s’entretient réellement un gainable Airzone en combles ?',
      },
      {
        slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
        title: 'Circuit frigorifique, appoint de charge et recherche de fuite à l’azote',
      },
    ],

    faq: [
      {
        q: 'Peut-on installer le groupe extérieur en contrebas d’une restanque loin de la maison à Ventabren ?',
        a: 'Oui, c’est même une excellente solution pour préserver l’esthétique et le calme absolu de votre terrasse à Ventabren, à condition de respecter strictement les longueurs maximales et le dénivelé vertical autorisés par le constructeur (souvent jusqu’à 20–30 m de liaison et 10–15 m de dénivelé sur les gammes gainables Mitsubishi Electric ou Daikin), de dimensionner les diamètres cuivre sans piège parasite et de peser l’appoint de fluide R32 au gramme près.',
      },
      {
        q: 'Comment éviter que les grandes baies vitrées sud-ouest de ma villa à Ventabren ne fassent exploser la puissance de clim ?',
        a: 'La clé consiste à coupler vos protections solaires extérieures (BSO, casquettes béton, stores verticaux) qui bloquent le rayonnement direct avant le vitrage avec une régulation Inverter maintenue à une consigne sobre (25 °C) dès le début d’après-midi. Lors de notre visite gratuite, nous calculons les apports vitrés réels pour installer la juste puissance, sans surdimensionnement coûteux.',
      },
      {
        q: 'Quel est le prix d’un entretien annuel de climatisation ou de gainable à Ventabren (13122) ?',
        a: 'Déplacement à Ventabren (L’Héritière, Les Batailles, Roquefavour, village) et attestation Cerfa inclus : 156 € TTC pour un mono-split préventif, 192 € TTC en curatif vapeur sèche 100 °C, 165 € TTC pour une console, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 380 € TTC pour un tri-split et 230 € TTC pour l’entretien complet de votre VMC.',
      },
      {
        q: 'Peut-on climatiser une maison en pierre dans le vieux village perché de Ventabren sans unité en façade ?',
        a: 'Tout à fait. Dans le centre ancien perché, nous étudions systématiquement une implantation invisible depuis la rue (cour intérieure aérée, toiture encaissée non visible, soupirail grand débit) associée à des consoles basses remplaçant les anciens convecteurs ou à un gainable compact dissimulé en faux-plafond.',
      },
      {
        q: 'Combien coûte l’installation complète d’un gainable multizone Airzone dans une villa de Ventabren ?',
        a: 'Selon la surface habitable (110 à 200 m²), le nombre de zones motorisées indépendantes, le choix de diffuseurs linéaires architecturaux et la longueur des liaisons frigorifiques en restanques, l’enveloppe complète fourniture et pose chez Air G Énergie se situe généralement entre 10 000 € et 20 000 € TTC.',
      },
      {
        q: 'Mon multisplit clignote ou ne fait plus de froid sur une seule chambre : pourquoi ?',
        a: 'Sur un multisplit, la cause numéro un au printemps est un conflit de mode (une télécommande restée en chauffage « Soleil » dans le bureau pendant qu’on demande du froid « Flocon » dans la chambre). Appelez-nous au 04 13 41 49 01 : nous vérifions ce point gratuitement avec vous en 3 minutes avant d’envisager un diagnostic technique sur site (100 € TTC).',
      },
    ],
  },

  eguilles: {
    slug: 'eguilles',
    name: 'Éguilles',
    zip: '13510',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '26 min depuis Miramas',
    layoutVariant: 'heritage-stone',

    metaTitle: 'Gainable ou Multisplit Design à Éguilles (13510) | Air G',
    metaDesc:
      'Artisan climaticien à Éguilles (300 m d’altitude) : comparatif gainable Airzone, splits design Mitsubishi/Daikin, pose acoustique et entretien dès 156 € TTC.',
    heroEyebrow: 'Balcon du Pays d’Aix à 300 m d’altitude • Bastides, restanques & pierre sèche',
    h1: 'Climatisation Réversible sur le Balcon d’Éguilles : Arbitrer entre Gainable Invisible et Multisplit Design',
    summaryCapsule:
      'À 26 minutes de notre atelier de Miramas, Air G Énergie (SIREN 909 266 256, +215 avis Google 5/5, Expert Vérifié Gainable.fr, attestation capacité fluides frigorigènes et garantie décennale) conseille et équipe les propriétaires d’Éguilles (13510 — Les Figons, Les Lampis, Rastel, Bel-Air, cœur historique en pierre) en gainable multizone Airzone, multisplits design ultra-silencieux et consoles basses, avec maintenance annuelle fixe dès 156 € TTC.',
    intro:
      'Perché à près de 300 mètres d’altitude à quelques minutes à l’ouest d’Aix-en-Provence, Éguilles est l’un des villages résidentiels les plus recherchés du Pays d’Aix. Ses cabanons en pierre sèche (« bories »), son centre ancien groupé autour du château et ses quartiers verdoyants — Les Figons, Les Lampis, Rastel ou les hauteurs dominant la Touloubre — abritent un parc immobilier exigeant, mêlant bastides familiales aux plafonds à poutres apparentes, villas contemporaines avec piscine et maisons de village en calcaire.',
    introSecond:
      'À 300 mètres d’altitude sur un plateau exposé à tous les vents, le climat éguillien demande une double vigilance technique : l’hiver, le refroidissement éolien sous Mistral et les nuits claires font descendre le thermomètre bien plus bas qu’en centre-ville d’Aix ou sur le pourtour de l’étang de Berre ; l’été, le calme absolu des soirées sur les terrasses des Figons ou des Lampis interdit formellement tout groupe extérieur bruyant ou vibrant. Chez Air G Énergie, nous commençons chaque étude par un arbitrage transparent entre gainable invisible, multisplit design haut de gamme et console basse.',

    heroFigure: {
      src: '/images/city-reversible/img-9.webp',
      alt: 'Unité intérieure de climatisation réversible design intégrée avec élégance dans une demeure lumineuse sur les hauteurs d’Éguilles',
      caption:
        'Dans les villas d’Éguilles aux plafonds rampants à poutres apparentes sans combles perdus, les gammes murales design assurent un confort quatre saisons sous 19 dB(A).',
    },

    keyMetrics: [
      { label: 'Altitude du plateau', value: '~300 m (plateau venté & gélif)' },
      { label: 'Trajet atelier Miramas', value: '26 min (axe D10 / N7)' },
      { label: 'Priorité voisinage', value: 'Implantation acoustique < 45 dB' },
      { label: 'Entretien TTC en ligne', value: 'Dès 156 € TTC (Cerfa inclus)' },
    ],

    localTable: {
      title: 'Gainable, Multisplit Design ou Console : quel choix pour votre maison à Éguilles (13510) ?',
      subtitle:
        'Comparatif honnête établi par Maroan Gharib selon la charpente, l’esthétique intérieure et l’enveloppe budgétaire constatée sur Éguilles.',
      headers: [
        'Solution climatique',
        'Idéal pour quel bâti à Éguilles ?',
        'Atouts techniques & points de vigilance',
        'Repères de budget & entretien TTC',
      ],
      rows: [
        [
          'Gainable multizone Airzone / Koolnova',
          'Villas avec combles perdus accessibles ou création de faux-plafond (Les Figons, Les Lampis, Rastel)',
          'Esthétique 100 % invisible, silence royal, valorisation patrimoniale ; exige une reprise calibrée et une pression statique réglée',
          'Pose complète : 10 000 € à 20 000 € TTC • Entretien annuel : 220 € TTC',
        ],
        [
          'Multisplit Design (Mitsubishi MSZ-LN, Daikin Emura / Stylish, Panasonic Etherea)',
          'Maisons à plafonds cathédrale, poutres apparentes ou toit-terrasse sans plénum disponible',
          'Finitions mates/texturées, capteurs thermiques intelligents, 19 dB(A) en mode nuit ; calcul de simultanéité et mode chaud/froid commun',
          'Entretien Bi-split : 270 € TTC • Tri-split : 380 € TTC • Mono-split : 156 € TTC',
        ],
        [
          'Console basse double flux',
          'Maisons de pierre du centre ancien d’Éguilles ou combles aménagés sous rampants bas',
          'Remplace idéalement un radiateur électrique sous fenêtre, soufflage au sol très doux en chauffage par matinées gélives à 300 m',
          'Entretien Console : 165 € TTC • Curatif vapeur sèche 100 °C : 192 € TTC',
        ],
        [
          'Couplage PAC Air/Eau existante + Gainable étage',
          'Grandes bastides familiales déjà dotées d’un plancher chauffant hydraulique au rez-de-chaussée',
          'Conserve le rayonnement doux du plancher l’hiver en bas et apporte un froid sec + chauffage réactif dans les chambres à l’étage',
          'Entretien PAC Air/Eau : 270 € TTC • Gainable : 220 € TTC • Ballon : 174 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Conseil d’artisan sans parti pris',
        h2: 'Gainable invisible, multisplit design ou console basse : choisir selon votre charpente réelle à Éguilles',
        paragraphs: [
          'Lorsqu’un propriétaire nous reçoit aux Figons, aux Lampis ou près du centre d’Éguilles, il arrive fréquemment avec deux devis contradictoires : l’un voulant absolument lui vendre un gainable en cassant des plafonds à poutres provençales magnifiques, l’autre lui proposant quatre splits blancs basiques faute de savoir dimensionner un réseau aéraulique. Notre démarche d’artisan frigoriste consiste au contraire à laisser parler votre architecture et l’usage quotidien de votre famille.',
          'Dès lors que votre villa dispose de combles accessibles au-dessus des chambres ou d’un couloir central permettant de créer un faux-plafond discret de 25 à 30 centimètres, la climatisation gainable multizone Airzone ou Koolnova (10 000 € à 20 000 € TTC en installation complète) reste inégalée : un seul groupe extérieur, zéro appareil accroché aux murs, un thermostat indépendant par chambre et une plus-value immobilière évidente sur un marché résidentiel aussi prisé qu’Éguilles.',
          'En revanche, lorsque votre salon s’ouvre sous une charpente traditionnelle à chevrons apparents ou sous une dalle béton sans réserve de hauteur, forcer un gainable n’a aucun sens. C’est là que les unités murales architecturales haut de gamme — Mitsubishi Electric MSZ-LN (blanc perle, noir onyx), Daikin Emura ou Stylish, Panasonic Etherea — ou les consoles basses posées en allège délivrent un confort exceptionnel à 19 dB(A), avec détection de présence pour dévier le souffle loin des occupants et des performances SCOP remarquables sur un plateau culminant à 300 mètres.',
        ],
        bullets: [
          'Calcul précis du coefficient de simultanéité sur les multisplits (2 à 5 unités) pour ne pas surpayer l’abonnement électrique.',
          'Explication claire de la règle du mode commun en multisplit (toutes les unités reliées au même groupe fonctionnent ensemble en chaud OU en froid).',
          'Écoute préalable de vos projets de rénovation thermique (menuiseries, toiture) afin d’ajuster la puissance au watt près.',
        ],
      },
      {
        eyebrow: 'Plateau venté à 300 m & tranquillité des terrasses',
        h2: 'Maîtrise acoustique vis-à-vis du voisinage et tenue en chauffage hivernal sur les crêtes éguilliennes',
        paragraphs: [
          'À Éguilles, l’implantation du groupe extérieur est un sujet aussi sensible que le choix des unités intérieures. Sur les parcelles arborées en restanques de Rastel ou des Figons, le mur pignon le plus pratique pour votre maison donne parfois à huit mètres de la terrasse d’été ou de la fenêtre de chambre de votre voisin, dans un environnement nocturne où le bruit de fond ambiant descend sous les 30 décibels. De plus, une paroi en pierre ou un mur de clôture face au ventilateur peut créer une réverbération acoustique désagréable.',
          'Lors du relevé technique sur site, nous étudions systématiquement la propagation sonore et la rose des vents sur le plateau : éloignement des limites séparatives sensibles, découplage vibratoire par plots caoutchouc haute densité ou support au sol désolidarisé de la façade (afin qu’aucune vibration basse fréquence ne se transmette dans les murs d’une chambre), activation éventuelle du mode silence nocturne constructeur et respect absolu des longueurs minimales de cuivre (2 à 3 mètres minimum selon notice Daikin ou Mitsubishi) sans boucles enroulées à l’arrière.',
          'Côté chauffage, les 300 mètres d’altitude d’Éguilles exposent directement les maisons au Mistral glacial venu du nord-ouest et aux gelées hivernales. Nous sélectionnons des groupes thermodynamiques à haut rendement basse température, abrités du vent frontal pour préserver leur coefficient de performance (COP) et dotés d’une gestion intelligente du dégivrage afin que votre pompe à chaleur reste économique et réactive de novembre à fin mars.',
        ],
        figure: {
          src: '/images/heat-pump.webp',
          alt: 'Groupe extérieur de pompe à chaleur réversible installé avec plots antivibratiles et dégagement aéraulique optimal près d’une villa',
          caption:
            'Intégration acoustique d’une unité extérieure : désolidarisation vibratoire, dégagement d’air respecté pour éviter le recyclage thermique et discrétion vis-à-vis des terrasses.',
        },
        imageSide: 'right',
        highlightBox: {
          title: 'Pourquoi bannir les couronnes de cuivre derrière le groupe extérieur',
          text: 'Certains poseurs enroulent l’excédent de couronne cuivre derrière l’unité pour atteindre les 3 mètres minimaux constructeur. Mal orientée, cette boucle crée un piège à huile et amplifie les vibrations mécaniques. Nous privilégions toujours un cheminement rectiligne et cintré proprement.',
        },
      },
      {
        eyebrow: 'Savoir-faire frigorifique & aéraulique',
        h2: 'Mise en service instrumentée : l’exigence invisible qui protège votre compresseur pendant quinze ans',
        paragraphs: [
          'Entre deux installations équipées exactement de la même référence Mitsubishi Electric, Daikin ou Heiwa, pourquoi l’une tourne-t-elle silencieusement pendant quinze ans tandis que l’autre perd en rendement, fuit ou grille son compresseur au bout de cinq étés ? Dans 90 % des cas que nous expertisons en dépannage dans le Pays d’Aix, l’origine remonte au jour de la pose et à une mise en service écourtée.',
          'Sur chaque chantier à Éguilles, Air G Énergie applique le protocole frigorifique complet sans raccourci : ébavurage tête en bas des tubes cuivre qualité frigorifique pour qu’aucun copeau métallique n’entre dans le détendeur électronique, dudgeons calibrés à la clé dynamométrique, mise sous pression d’azote sec pour valider l’étanchéité absolue des raccords Flare, puis tirage au vide profond contrôlé au vacuomètre électronique afin d’éliminer toute trace d’humidité incondensable susceptible d’oxyder l’huile du compresseur.',
          'Sur les réseaux gainables, cette même rigueur s’étend aux combles : gaines isolées suspendues sans écrasement pour respecter la loi de débit P ≈ 0,34 × Q × ΔT, étanchéité soignée des piquages au mastic-bande aluminium pour ne jamais souffler d’air frais inutilement sous les tuiles, dimensionnement silencieux de la reprise filtrée et réglage sur mesure de la pression statique disponible avec la régulation Airzone ou Koolnova.',
        ],
        bullets: [
          'Test réel d’écoulement d’eau dans chaque bac à condensats avant fin de chantier (privilégiant toujours l’écoulement gravitaire naturel).',
          'Pose de pompes de relevage ultra-silencieuses avec accès de visite immédiat uniquement lorsque la gravité est physiquement impossible.',
          'Remise des explications complètes d’utilisation (programmation, nettoyage trimestriel des filtres, bonnes consignes été/hiver).',
        ],
      },
      {
        eyebrow: 'Entretien préventif, vapeur 100 °C & VMC',
        h2: 'Tarifs officiels TTC d’entretien annuel à Éguilles : turbine propre, air sain et attestation Cerfa',
        paragraphs: [
          'Sur le plateau boisé d’Éguilles, les pollens printaniers de pins, de chênes et d’oliviers s’ajoutent aux poussières estivales. Même lorsque vous rincez consciencieusement vos pré-filtres tous les mois, de fines particules organiques viennent adhérer au film d’eau de condensation sur la batterie froide et sur les ailettes étroites de la turbine tangentielle. Résultat au bout de dix-huit à vingt-quatre mois : le souffle perd sa portée, le bruit d’air augmente alors même que le débit baisse, et la consommation électrique s’alourdit de 20 à 30 %.',
          'Notre visite annuelle d’entretien à Éguilles remet l’appareil à ses performances d’origine tout en répondant à l’obligation légale du Décret 2020-912 (systèmes de 4 à 70 kW, attestation Cerfa remise sous 15 jours). Sous bâche de récupération murale étanche, nous nettoyons et désinfectons l’échangeur, la turbine et le bac à condensats — avec notre traitement curatif à la vapeur sèche à 100 °C (192 € TTC) lorsque l’appareil n’a pas vu de technicien depuis deux à quatre ans —, vérifions l’absence de micro-fuite, dépoussiérons le condenseur extérieur et resserrons les borniers électriques.',
          'Tous nos forfaits TTC incluent le déplacement sur Éguilles et sont réservables directement en ligne. Et parce qu’une climatisation recycle l’air de la pièce sans renouveler l’oxygène, nous pouvons également profiter de notre venue pour réaliser l’entretien complet de votre VMC simple ou double flux (bouches, caisson moteur, conduits accessibles) au tarif clair de 230 € TTC.',
        ],
        figure: {
          src: '/images/city-maintenance/img-5.webp',
          alt: 'Intervention de maintenance préventive et contrôle sanitaire sur un système de climatisation résidentiel par Air G Énergie',
          caption:
            'Maintenance préventive et curative à Éguilles : nettoyage profond de l’échangeur et de la turbine, contrôle des températures de soufflage ΔT et délivrance du Cerfa.',
        },
        imageSide: 'left',
        bullets: [
          'Entretien Mono-split préventif : 156 € TTC | Curatif vapeur sèche 100 °C : 192 € TTC | Console : 165 € TTC | Cassette 4 voies : 180 € TTC.',
          'Bi-split : 270 € TTC | Tri-split : 380 € TTC | Gainable & Airzone : 220 € TTC | PAC Air/Eau : 270 € TTC | Ballon thermodynamique : 174 € TTC.',
          'Diagnostic panne sur site & rapport officiel assurance : 100 € TTC (toujours précédé d’un pré-diagnostic téléphonique gratuit au 04 13 41 49 01).',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Arbitrage technique réel • Quartier Les Figons à Éguilles',
      title: 'Bastide de 155 m² mêlant séjour à poutres apparentes et aile nuit sous combles',
      sectorAndBuilding:
        'Bastide familiale de 155 m² aux Figons à Éguilles (13510) : vaste séjour-cuisine de 58 m² sous charpente provençale apparente sans combles, et aile de trois chambres disposant de combles perdus à fermettes.',
      clientObservation:
        'Les propriétaires refusaient catégoriquement de coffrer les poutres anciennes de leur salon pour passer des gaines, mais ne voulaient aucun appareil visible dans les chambres.',
      technicalDiagnosis:
        'Relevé thermique et architectural complet : plutôt que d’imposer une solution unique inadaptée à l’une des deux ailes, nous avons conçu une architecture mixte équilibrée acoustiquement et esthétiquement.',
      solutionDelivered:
        'Côté nuit : installation d’un gainable compact ultra-silencieux avec régulation Airzone 3 zones dans les combles perdus et reprise filtrée dans le dégagement. Côté séjour à poutres : pose d’une unité murale design haut rendement à finition mate texturée positionnée en pignon discret, les deux groupes extérieurs étant regroupés sur dalle antivibratile derrière le mur nord du garage, inaudibles depuis la terrasse.',
      artisanTakeaway:
        'Le bon artisan ne plaque jamais une recette toute faite sur une maison de caractère : on adapte la technologie à la charpente de chaque volume, jamais l’inverse.',
    },

    ctaTitle: 'Besoin d’un avis honnête entre gainable et multisplit à Éguilles (13510) ?',
    ctaSubtitle:
      'Visite technique gratuite à domicile à 26 minutes de notre atelier de Miramas, ou réservation directe en ligne de votre entretien annuel TTC.',

    nearbyCommunes: [
      { slug: 'ventabren', name: 'Ventabren', note: 'À 9 min à l’ouest sur la crête' },
      { slug: 'aix-en-provence', name: 'Aix-en-Provence', note: 'Centre, Jas de Bouffan & Les Milles à 10 min' },
      { slug: 'puyricard', name: 'Puyricard', note: 'Plateau nord d’Aix & Couteron à 12 min' },
      { slug: 'lambesc', name: 'Lambesc', note: 'À 15 min au nord-ouest par la N7' },
      { slug: 'coudoux', name: 'Coudoux', note: 'Vallée de l’Arc à 12 min' },
    ],

    relatedGuides: [
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Split, multisplit, console ou gainable : comparatif complet Mitsubishi, Daikin et Heiwa',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Gainable multizone Airzone : confort invisible, reprise d’air et budget',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Entretien préventif vs curatif vapeur sèche 100 °C : quand faut-il décaper la turbine ?',
      },
      {
        slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
        title: 'Tous nos tarifs TTC d’entretien climatisation, PAC et VMC dans le 13',
      },
    ],

    faq: [
      {
        q: 'Vaut-il mieux installer un gainable ou un multisplit design dans une villa à Éguilles ?',
        a: 'Si vous disposez de combles perdus accessibles au-dessus des pièces, le gainable multizone Airzone (10 000 € à 20 000 € TTC posé) offre une discrétion absolue et valorise fortement les villas d’Éguilles. En revanche, si vos plafonds sont rampants avec poutres apparentes ou sous dalle béton sans faux-plafond possible, un multisplit design (Mitsubishi Electric MSZ-LN, Daikin Emura/Stylish, Panasonic Etherea) ou des consoles basses offrent un excellent confort acoustique (dès 19 dB(A)) avec un budget et des travaux plus légers.',
      },
      {
        q: 'Comment garantissez-vous que le groupe extérieur ne gênera ni notre terrasse ni nos voisins à Éguilles ?',
        a: 'Nous sélectionnons sur place un emplacement éloigné des chambres et terrasses mitoyennes, évitons les angles clos réverbérants en pierre, découplons le groupe sur plots antivibratiles haute densité (de préférence sur socle au sol désolidarisé du mur porteur), respectons les longueurs minimales de cuivre constructeur et paramétrons si besoin la réduction sonore nocturne.',
      },
      {
        q: 'Quels sont vos tarifs TTC d’entretien de climatisation à Éguilles (13510) ?',
        a: 'Tous nos forfaits TTC sont fixes, déplacement à Éguilles et attestation Cerfa (Décret 2020-912) compris : 156 € TTC (mono-split préventif), 192 € TTC (curatif vapeur sèche 100 °C), 165 € TTC (console basse), 180 € TTC (cassette 4 voies), 220 € TTC (gainable Airzone), 270 € TTC (bi-split ou PAC Air/Eau), 380 € TTC (tri-split), 174 € TTC (ballon thermodynamique) et 230 € TTC (VMC).',
      },
      {
        q: 'À 300 mètres d’altitude à Éguilles, une climatisation réversible suffit-elle comme chauffage principal l’hiver ?',
        a: 'Oui, à condition d’être dimensionnée sur la puissance réellement fournie par temps froid (-5 °C / -7 °C) et non sur un simple ratio d’été. Avec des gammes performantes à basse température correctement abritées du Mistral, une pompe à chaleur air-air chauffe très économiquement une villa éguillienne tout l’hiver.',
      },
      {
        q: 'Quand faut-il choisir le forfait curatif vapeur sèche 100 °C (192 € TTC) plutôt que le préventif (156 € TTC) ?',
        a: 'Si votre split a été entretenu par un professionnel il y a moins de 12 à 18 mois, le forfait préventif à 156 € TTC suffit parfaitement. En revanche, si vous venez d’acheter une maison à Éguilles dont les climatisations n’ont pas été démontées depuis 2 à 4 ans, ou si vous voyez des dépôts noirs sur la turbine et sentez une odeur d’humidité, le décapage à la vapeur sèche 100 °C (192 € TTC) remet la volute et la batterie à neuf.',
      },
      {
        q: 'Quelles sont les qualifications officielles d’Air G Énergie pour intervenir chez moi ?',
        a: 'Basée à Miramas (SIREN 909 266 256), notre entreprise dirigée par Maroan Gharib possède l’Attestation réglementaire de capacité à la manipulation des fluides frigorigènes, une assurance Responsabilité Civile et Garantie Décennale complète, le label Expert Vérifié Gainable.fr et plus de 215 avis Google notés 5/5.',
      },
    ],
  },

  puyricard: {
    slug: 'puyricard',
    name: 'Puyricard',
    zip: '13540',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '32 min depuis Miramas',
    isMajorPole: true,
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Ingénierie Gainable & Bastides à Puyricard (13540) | Air G',
    metaDesc:
      'Étude aéraulique sur mesure à Puyricard (Couteron, Lignane) : double réseau gainable Airzone, couplage plancher chauffant et maintenance certifiée dès 156 €.',
    heroEyebrow: 'Plateau Nord d’Aix-en-Provence • Grandes bastides, Couteron & domaines viticoles',
    h1: 'Architecture Aéraulique & Gainable Multizone Haute Discrétion pour les Bastides de Puyricard',
    summaryCapsule:
      'À 32 minutes de notre atelier de Miramas, Air G Énergie (SIREN 909 266 256, Expert Vérifié Gainable.fr, +215 avis Google 5/5, capacité fluides frigorigènes et garantie décennale) déploie une ingénierie aéraulique sur mesure pour les bastides aixoises, propriétés familiales et domaines de Puyricard (13540 — bourg, Couteron, Lignane, Pontès, La Rostolane, Célony) : double réseau gainable Airzone, couplage PAC Air/Eau + gainable étage et maintenance annuelle certifiée dès 156 € TTC.',
    intro:
      'Au nord d’Aix-en-Provence, entre les vignobles des coteaux d’Aix, les allées de platanes centenaires menant aux bastides historiques du XVIIe et du XVIIIe siècle et les hameaux résidentiels de Couteron, Lignane, Pontès ou La Rostolane, le plateau de Puyricard incarne l’art de vivre aixois dans toute son exigence architecturale. Ici, les surfaces habitables dépassent très fréquemment 150 à 250 m² répartis sur deux ou trois niveaux, avec de hautes fenêtres à meneaux ou de vastes extensions contemporaines ouvertes sur des parcs arborés.',
    introSecond:
      'Climatiser une grande bastide ou une villa de maître à Puyricard ne s’improvise jamais avec un unique caisson gainable poussé à fond au milieu d’un grenier. Sur de tels volumes, une erreur de dimensionnement aéraulique se paie cash : courant d’air bruyant dans le couloir central, chambres d’extrémité sous-alimentées, ou incompatibilité de communication entre le plénum de zoning et la carte constructeur. Maroan Gharib aborde chaque propriété puyricardenne comme un bureau d’études terrain : calcul thermique, bilan de débits sensibles, double reprise silencieuse et équilibrage de pression statique.',

    heroFigure: {
      src: '/images/seo-2027/bastide-aix-puyricard-gainable.webp',
      alt: 'Bastide provençale de caractère sur le plateau de Puyricard équipée d’une climatisation gainable multizone totalement invisible',
      caption:
        'Sur les bastides et grandes demeures de Puyricard et Couteron, le gainable multizone préserve l’intégrité des façades et des volumes intérieurs tout en régulant chaque pièce au demi-degré.',
    },

    keyMetrics: [
      { label: 'Bâti de référence', value: 'Bastides & villas 140–250 m²+' },
      { label: 'Label métier vérifié', value: 'Expert Vérifié Gainable.fr' },
      { label: 'Aéraulique silence', value: 'Double reprise & Pa calibrés' },
      { label: 'Maintenance TTC fixe', value: 'Gainable 220 € / PAC 270 € TTC' },
    ],

    subpageHooks: {
      gainableTitle: 'Étude & Pose de Gainable Multizone Haute Couture à Puyricard (13540)',
      gainableSummary:
        'Double réseau RDC/Étage ou gainable dédié coin nuit en complément de plancher chauffant pour bastides de Puyricard, Couteron et Lignane : passerelles officielles Airzone et budget clair (10 000 € à 20 000 € TTC par réseau selon ampleur).',
      entretienTitle: 'Maintenance Annuelle Gainables, PAC Air/Eau & Domaines à Puyricard',
      entretienSummary:
        'Contrôle ΔT soufflage/reprise, nettoyage échangeurs et turbines, inspection combles et remise Cerfa Décret 2020-912 : gainable 220 € TTC, PAC Air/Eau 270 € TTC, split 156 € TTC, VMC 230 € TTC.',
    },

    localTable: {
      title: 'Architectures climatiques pour les grandes demeures du plateau de Puyricard (13540)',
      subtitle:
        'Stratégies de zonage thermique et acoustique conçues par Air G Énergie pour les surfaces de 140 à 250 m² et plus.',
      headers: [
        'Configuration immobilière à Puyricard',
        'Enjeu technique sur grands volumes',
        'Architecture aéraulique & hydraulique Air G Énergie',
        'Repères tarifaires TTC officiels',
      ],
      rows: [
        [
          'Villa ou bastide R+1 avec plancher chauffant RDC (La Rostolane, Célony, Pontès)',
          'RDC déjà chauffé confortablement l’hiver mais étouffant l’été ; chambres de l’étage chaudes en juillet et fraîches en mi-saison',
          'Maintien de la PAC Air/Eau existante en bas + gainable multizone Airzone sous combles pour toutes les chambres (et appointing froid RDC)',
          'Gainable : 10 000 € à 20 000 € TTC • Entretien Gainable : 220 € TTC • PAC Air/Eau : 270 € TTC',
        ],
        [
          'Grande propriété 180–260 m² sans chauffage central moderne (Couteron, Lignane)',
          'Un seul gros gainable de 16 kW créerait des gaines trop longues (> 12 m), des pertes de charge et un brassage bruyant',
          'Scission intelligente en 2 réseaux gainables indépendants (zone Jour / zone Nuit ou Aile Est / Aile Ouest) à faible vitesse d’air',
          'Devis détaillé sur étude aéraulique • Entretien 220 € TTC par réseau gainable',
        ],
        [
          'Bastide historique XVIIIe à plafonds hauts (3,20 m – 3,60 m)',
          'Volumes en m³ très supérieurs à la surface au sol, impossibilité de percer les corniches ou façades nobles',
          'Gainable hydraulique ou détente directe logé en combles/placards techniques, soufflage discret en allège ou imposte et groupes déportés au jardin',
          'Diagnostic/reprogrammation Airzone : 200 € TTC • Entretien Console : 165 € TTC',
        ],
        [
          'Chais, caveaux de dégustation & bureaux de domaines viticoles',
          'Stabilité hygrométrique et thermique l’été, accueil du public en silence, conformité réglementaire Décret 2020-912',
          'Gainables haute pression, cassettes 4 voies ou systèmes VRV/DRV avec maintenance annuelle planifiée avant vendanges',
          'Cassette 4 voies : 180 € TTC • Parc VRV / DRV : remise -20 % multi-unités',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Ingénierie des grandes surfaces (140–250 m²)',
        h2: 'Pourquoi diviser en deux réseaux gainables ou coupler PAC Air/Eau + gainable surclasse un gros caisson unique',
        paragraphs: [
          'Sur le plateau de Puyricard, de Couteron à Lignane, l’erreur de conception la plus fréquente que nous rencontrons lors de nos audits de reprise de chantier consiste à vouloir traiter une bastide entière de 200 ou 230 m² avec une unique grosse machine gainable de 14 ou 16 kW perchée au centre des combles. Sur le papier, la puissance en kilowatts semble y être ; dans la vraie vie, dérouler des gaines souples de quatorze mètres pour atteindre le salon du rez-de-chaussée d’un côté et cinq chambres de l’autre oblige à pousser le ventilateur à haute pression, génère des pertes thermiques en combles et empêche une modulation fine lorsqu’une seule chambre de 14 m² demande 24 °C la nuit.',
          'Chez Air G Énergie — labellisé Expert Vérifié Gainable.fr —, nous raisonnons en ingénieurs fluides de terrain. Au-delà de 150 à 160 m² ou sur une maison R+1 complexe, deux architectures nobles surclassent de loin le mono-réseau géant : soit la séparation en deux unités gainables de moyenne puissance (par exemple un réseau dédié aux réceptions de jour et un réseau ultra-silencieux dédié aux suites de nuit, offrant redondance et plage de modulation Inverter très basse), soit le couplage hybride avec votre installation hydraulique.',
          'Beaucoup de belles villas puyricardennes disposent en effet d’un plancher chauffant sur pompe à chaleur Air/Eau au rez-de-chaussée. Plutôt que de le condamner, nous préservons cet excellent émetteur hivernal (et assurons sa révision annuelle à 270 € TTC) tout en implantant un gainable multizone Airzone à l’étage qui traite chaque chambre été comme hiver et délivre, si nécessaire, un appoint de déshumidification et de fraîcheur discret vers le volume de vie inférieur.',
        ],
        bullets: [
          'Plage de modulation Inverter préservée : une unité moyenne descend beaucoup plus bas en puissance minimale qu’un groupe de 16 kW sans faire de courts-cycles.',
          'Longueurs de gaines aérauliques maîtrisées (idéalement sous 6 à 8 mètres par branche) pour réduire les pertes de charge et les déperditions sous toiture.',
          'Continuité de confort : sur deux réseaux indépendants, toute la demeure n’est jamais immobilisée simultanément lors d’un entretien.',
        ],
      },
      {
        eyebrow: 'Physique aéraulique & silence absolu',
        h2: 'Loi de débit P ≈ 0,34 × Q × ΔT, double reprise filtrée et réglage précis des Pascals (Pa)',
        paragraphs: [
          'Le secret d’un gainable que l’on n’entend absolument pas dans une chambre de bastide à minuit réside intégralement dans le calcul aéraulique. La physique de la climatisation nous enseigne que la puissance sensible transportée par l’air obéit au repère fondamental P ≈ 0,34 × Q × ΔT, où Q représente le débit d’air en m³/h et ΔT l’écart de température entre la reprise et le soufflage en Kelvins. Pour délivrer 10 kW de froid sensible dans une propriété de Puyricard, l’unité intérieure doit brasser environ 1 600 à 2 000 m³/h d’air.',
          'Or, si l’installateur tente de faire aspirer 1 800 m³/h à travers une seule grille de reprise standard de 600 × 400 mm posée au plafond d’un couloir, la catastrophe acoustique est garantie : une fois déduits le cadre, l’inclinaison des ailettes et la résistance du média filtrant, la surface libre réelle chute de près de moitié ! La vitesse frontale de l’air dépasse alors 3,5 m/s et transforme la grille en sifflet permanent. Sur les grands gainables de Puyricard, nous installons systématiquement une reprise grand format ou une double reprise filtrée (voire des reprises décentralisées) maintenant une vitesse frontale feutrée, complétée par la vérification du détalonnage des portes pleines en bois massif ou par des grilles de transfert acoustiques.',
          'Enfin, nous vérifions référence par référence la compatibilité de la passerelle de communication constructeur (Mitsubishi Electric, Daikin, Panasonic, Atlantic, Heiwa, Toshiba, Hitachi) avec la centrale Airzone ou Koolnova, puis nous ajustons la pression statique disponible du ventilateur (par exemple 80, 100 ou 140 Pa selon la courbe ventilateur et la perte de charge réelle calculée du réseau — jamais une valeur copiée au hasard !). Quand quatre volets motorisés se ferment, le moteur adapte son couple sans sifflement.',
        ],
        figure: {
          src: '/images/seo-2027/reprise-air-couloir-thermostat-airzone.webp',
          alt: 'Grille de reprise d’air largement dimensionnée en couloir et thermostat mural Airzone dans une villa soignée du Pays d’Aix',
          caption:
            'Le cœur acoustique d’un gainable réussi à Puyricard : une surface libre réelle de reprise généreuse, un filtre accessible sans outil et un thermostat Airzone communicant.',
        },
        imageSide: 'right',
        highlightBox: {
          title: 'Qualité d’air sur le plateau agricole & arboré : option AirQ',
          text: 'Entre les pollens de cyprès, de platanes, d’oliviers et les poussières agricoles d’été sur Puyricard, intégrer les modules Airzone AirQ Sensor et AirQ Box directement sur le plénum permet de surveiller CO₂/PM2,5 et d’ioniser les allergènes en complément de votre VMC.',
        },
      },
      {
        eyebrow: 'Accessibilité maintenance dès la conception',
        h2: 'Poser un gainable pensé pour durer vingt ans : suspension des gaines, accès au bac et dissimulation extérieure',
        paragraphs: [
          'Une belle installation ne se juge pas seulement aux grilles alignées au cordeau dans le plafond en plâtre ; elle se juge surtout lorsqu’on ouvre la trappe des combles cinq ans plus tard. Trop souvent, nous découvrons lors d’appels de dépannage des gaines souples jetées à même la laine de verre soufflée, écrasées par un passage de pied, des coudes à 90° pincés qui tuent le débit d’une chambre d’enfant, ou pire encore : une unité intérieure posée à quatre mètres de la trappe sans aucun plancher de circulation pour nettoyer le bac à condensats !',
          'Sur chaque chantier Air G Énergie à Puyricard, Couteron ou La Rostolane, nous construisons un local combles propre, lisible et maintenable : caisson gainable posé ou suspendu sur silentblocs de découplage, gaines isolées maintenues par sangles larges sans écrasement pour préserver le diamètre intérieur, pente gravitaire constante et siphon réglementaire sur l’évacuation des condensats afin d’éviter toute aspiration d’air parasite par dépression du ventilateur, et accès permanent dégagé face à la trappe électronique et au bac.',
          'À l’extérieur, pour respecter l’esthétique des parcs et bastides aixoises, nous déportons volontiers les groupes thermodynamiques derrière une haie persistante ventilée, un muret technique maçonné à distance des terrasses ou un pignon de dépendance, en recalculant précisément les sections de cuivre et l’appoint de fluide R32 pesé à la balance électronique.',
        ],
        figure: {
          src: '/images/real-gainable-unit-floor.webp',
          alt: 'Unité intérieure de climatisation gainable posée sur support stable et accessible lors d’un chantier Air G Énergie',
          caption:
            'Pose rigoureuse d’un caisson gainable par Air G Énergie : stabilité antivibratile, dégagement latéral conservé pour le SAV futur et raccordements frigorifiques et condensats accessibles.',
        },
        imageSide: 'left',
        bullets: [
          'Budget constaté pour une installation gainable multizone complète par réseau : 10 000 € à 20 000 € TTC selon puissance, zoning et finitions.',
          'Possibilité de gainable hydraulique (eau glacée / eau chaude sur PAC Air/Eau) sur les rénovations lourdes le justifiant.',
          'Garantie Décennale, RC Pro et mise en service assurée personnellement par notre équipe de Miramas (zéro sous-traitance).',
        ],
      },
      {
        eyebrow: 'Suivi annuel & remise à niveau Airzone',
        h2: 'Entretien complet gainable, PAC Air/Eau, reprogrammation Airzone et domaines viticoles à prix TTC fixes',
        paragraphs: [
          'Même le gainable le mieux conçu du Pays d’Aix a besoin d’un suivi régulier : sur le plateau de Puyricard, plus frais l’hiver que le centre d’Aix (-4 °C fréquents la nuit dans les vallons de Couteron et Lignane) et très chaud l’été, les machines totalisent souvent plus de 2 200 heures de marche annuelle. Si le propriétaire dépoussière ou lave son filtre de reprise tous les trimestres, un technicien frigoriste doit inspecter annuellement la batterie en combles, désinfecter le bac à condensats, tester les servomoteurs de volets Airzone, relever le ΔT avant/après et sceller les passages de câbles extérieurs contre les rongeurs et fourmis.',
          'Nous intervenons également très souvent à Puyricard pour remettre en ordre des installations gainables existantes déréglées (perte de liaison radio des thermostats, passerelle constructeur mal configurée, volets inversés) grâce à notre forfait dédié de reprogrammation thermostat / gainable Airzone à 200 € TTC. Et pour les propriétés équipées à la fois d’une PAC Air/Eau, d’un ballon thermodynamique, d’une VMC et d’un gainable, nous regroupons l’ensemble des maintenances lors d’un seul rendez-vous annuel.',
          'Tous nos tarifs TTC sont affichés publiquement et incluent la remise sous quinze jours de l’attestation réglementaire Cerfa (Décret 2020-912), aussi bien pour les particuliers que pour les chais, bureaux et commerces du bourg de Puyricard.',
        ],
        bullets: [
          'Gainable & Airzone : 220 € TTC | Reprogrammation thermostat / système gainable : 200 € TTC | Entretien VMC : 230 € TTC.',
          'PAC Air/Eau : 270 € TTC | Ballon thermodynamique : 174 € TTC | Mono-split : 156 € TTC (Curatif vapeur 100 °C : 192 € TTC).',
          'Bi-split : 270 € TTC | Tri-split : 380 € TTC | Console : 165 € TTC | Cassette 4 voies : 180 € TTC | Parc VRV/DRV : -20 %.',
          'Pré-diagnostic téléphonique gratuit au 04 13 41 49 01 • Diagnostic panne sur site & rapport écrit assurance : 100 € TTC.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Rééquilibrage aéraulique • Hameau de Couteron à Puyricard',
      title: 'Sauvetage acoustique d’un gainable 12 kW sur une propriété de 195 m²',
      sectorAndBuilding:
        'Villa d’inspiration bastide de 195 m² près de Couteron (Puyricard, 13540), équipée par un précédent prestataire d’un gainable Daikin 12 kW avec plénum motorisé 6 zones.',
      clientObservation:
        'Souffle très bruyant dans le couloir de l’étage, portes de chambres qui claquaient ou résistaient à l’ouverture quand la clim tournait, et chambre d’amis au bout de l’aile ouest qui restait à 27,5 °C en août.',
      technicalDiagnosis:
        'Relevé complet en combles : une seule grille de reprise 500 × 300 mm encrassée pour 2 100 m³/h nominaux, portes intérieures pleines affleurant le parquet à 2 mm (zéro retour d’air portes fermées = chambres mises en surpression !), une gaine souple de 200 mm écrasée derrière une ferme de charpente vers la chambre ouest et une pression statique réglée à l’aveugle à 140 Pa au lieu du point de fonctionnement réel du réseau.',
      solutionDelivered:
        'Création d’une double reprise filtrée basse vitesse répartie entre palier et dégagement, reprise de suspension de la gaine pincée, détalonnage menuisé discret de 15 mm sous les portes de chambres et recalibrage complet de la courbe de pression statique et de la passerelle Airzone.',
      artisanTakeaway:
        'Sur un gainable, on ne peut pas souffler dans une chambre fermée plus d’air qu’on ne lui permet d’en ressortir : le chemin du retour d’air vaut 50 % de la performance finale.',
    },

    ctaTitle: 'Étude aéraulique de votre bastide ou entretien annuel à Puyricard (13540)',
    ctaSubtitle:
      'Échangez directement avec un artisan Expert Vérifié Gainable.fr (+215 avis 5/5) pour une visite gratuite sur Puyricard, Couteron et Lignane, ou réservez votre entretien en ligne.',

    nearbyCommunes: [
      { slug: 'aix-en-provence', name: 'Aix-en-Provence', note: 'Centre historique & Pinchinats à 10 min au sud' },
      { slug: 'eguilles', name: 'Éguilles', note: 'À 12 min au sud-ouest par Célony' },
      { slug: 'lambesc', name: 'Lambesc', note: 'À 16 min à l’ouest par Rognes / N7' },
      { slug: 'ventabren', name: 'Ventabren', note: 'Crêtes du Pays d’Aix à 18 min' },
    ],

    relatedGuides: [
      {
        slug: 'reprise-air-pression-statique-gainable-souffle-mal',
        title: 'Reprise d’air, détalonnage et pression statique (Pa) : l’ingénierie d’un gainable silencieux',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Climatisation gainable multizone Airzone : fonctionnement, passerelles et budget',
      },
      {
        slug: 'entretien-climatisation-gainable-airzone-combles',
        title: 'Entretien annuel d’un gainable Airzone en combles : protocole complet Air G Énergie',
      },
      {
        slug: 'entretien-pompe-a-chaleur-air-eau-bouches-du-rhone',
        title: 'Entretien PAC Air/Eau sur plancher chauffant : protéger le compresseur et l’hydraulique',
      },
    ],

    faq: [
      {
        q: 'Comment climatiser une grande bastide de 180 à 250 m² à Puyricard sans bruit ni grilles disgracieuses ?',
        a: 'Sur de tels volumes à Puyricard, Couteron ou Lignane, nous évitons le caisson unique surdimensionné au profit soit de deux réseaux gainables indépendants (séparant par exemple réceptions RDC et chambres d’étage), soit d’un couplage avec votre plancher chauffant existant. En dimensionnant une double reprise filtrée à basse vitesse frontale et des diffuseurs linéaires discrets, l’installation devient inaudible et esthétiquement invisible.',
      },
      {
        q: 'Quel budget prévoir pour une installation gainable multizone Airzone à Puyricard (13540) ?',
        a: 'Pour un réseau gainable multizone complet (groupe Inverter haute performance Mitsubishi Electric, Daikin, Panasonic ou Heiwa, plénum motorisé Airzone ou Koolnova, passerelle constructeur, thermostats par pièce et réseau aéraulique isolé suspendu), l’enveloppe constatée se situe entre 10 000 € et 20 000 € TTC selon la surface couverte, le nombre de zones et les contraintes d’accès en bastide.',
      },
      {
        q: 'Intervenez-vous pour reprogrammer ou rééquilibrer un gainable Airzone mal réglé que vous n’avez pas posé ?',
        a: 'Oui. Si vos thermostats Airzone ont perdu leur appairage, si la passerelle constructeur affiche une erreur de communication ou si le ventilateur siffle à la fermeture des volets, nous proposons un forfait dédié de reprogrammation thermostat / gainable Airzone à 200 € TTC, ainsi qu’un diagnostic technique complet à 100 € TTC si une modification aéraulique est requise.',
      },
      {
        q: 'Combien coûte l’entretien annuel d’un gainable et d’une PAC Air/Eau lors d’une visite à Puyricard ?',
        a: 'Nos tarifs officiels TTC déplacement et attestation Cerfa inclus sont fixes : 220 € TTC pour l’entretien complet d’un gainable Airzone en combles (avec relevé ΔT avant/après), 270 € TTC pour une pompe à chaleur Air/Eau, 174 € TTC pour un ballon thermodynamique, 230 € TTC pour une VMC, 156 € TTC pour un mono-split (192 € TTC en vapeur 100 °C) et 270 € TTC pour un bi-split.',
      },
      {
        q: 'À quelle fréquence un propriétaire de gainable à Puyricard doit-il nettoyer son filtre de reprise entre deux visites ?',
        a: 'Nous recommandons de dépoussiérer à l’aspirateur ou de laver à l’eau tiède votre filtre de grille de reprise tous les 3 mois environ (et systématiquement après la saison des pollens de pins et platanes de mai), en le laissant sécher avant remise en place. Une fois par an, notre technicien prend le relais dans les combles sur l’échangeur, le bac à condensats, l’électronique et les volets motorisés.',
      },
      {
        q: 'Pourquoi le détalonnage des portes en bois massif est-il important avec un gainable ?',
        a: 'Dans les bastides aixoises aux portes anciennes ajustées au ras des tomettes ou du parquet, souffler 250 m³/h d’air frais dans une chambre porte fermée sans passage de retour met la pièce en légère surpression et freine le débit entrant ! Un détalonnage discret de 10 à 15 mm sous la porte — ou une grille de transfert acoustique en cloison — garantit une boucle aéraulique fluide vers la reprise centrale.',
      },
    ],
  },

  'aix-en-provence': {
    slug: 'aix-en-provence',
    name: 'Aix-en-Provence',
    zip: '13100',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '30 min depuis Miramas',
    isMajorPole: true,
    layoutVariant: 'urban-pole',

    metaTitle: 'Clim Appartement Ancien, Villa & Pro Aix-en-Provence (13)',
    metaDesc:
      'Gainable extra-plat sans combles en centre historique d’Aix-en-Provence, villas (Luynes, Les Milles) et maintenance pro VRV/cassettes. Artisan +215 avis 5★.',
    heroEyebrow: 'Métropole du Pays d’Aix • Quartier Mazarin, villas périphériques & pôle tertiaire',
    h1: 'Climatiser Aix-en-Provence : Gainable en Imposte d’Appartement Ancien, Villas & Parc Tertiaire',
    summaryCapsule:
      'À 30 minutes de Miramas par l’A8 et la D9, Air G Énergie (SIREN 909 266 256, +215 avis Google 5/5, Expert Vérifié Gainable.fr, capacité fluides frigorigènes et garantie décennale) intervient dans tout Aix-en-Provence (13090 / 13100 — Quartier Mazarin, Cours Mirabeau, La Torse, Val Saint-André, Les Pinchinats, Jas de Bouffan, Luynes, Les Milles, La Duranne) pour la création de gainables extra-plats sans combles, l’équipement de villas familiales et la maintenance B2B/résidentielle dès 156 € TTC.',
    intro:
      'Travailler comme artisan frigoriste à Aix-en-Provence exige de maîtriser trois univers techniques radicalement différents à quelques kilomètres d’intervalle. Au cœur du centre sauvegardé — du quartier Mazarin aux rues entourant le Cours Mirabeau, la place des Prêcheurs ou Saint-Sauveur —, il faut climatiser de grands appartements bourgeois à gypseries, moulures et cheminées de marbre dépourvus du moindre comble perdu, dans le strict respect du règlement de copropriété et de l’esthétique des cours intérieures.',
    introSecond:
      'Dès que l’on rejoint la couronne résidentielle — La Torse, le Val Saint-André, le chemin des Pinchinats, Luynes, Les Milles ou les hauteurs récentes de La Duranne —, on retrouve les problématiques des villas provençales et contemporaines frappées par l’îlot de chaleur de la cuvette de l’Arc (+39 °C l’été et gelées marquées l’hiver dans les fonds de vallon des Milles). Enfin, sur le pôle d’activités d’Aix-les-Milles, de La Pioline et dans les cabinets libéraux du centre-ville, les dirigeants attendent un partenaire réactif pour l’entretien réglementaire Cerfa de leurs cassettes 4 voies et réseaux VRV/DRV.',

    heroFigure: {
      src: '/images/aix-cours-mirabeau.webp',
      alt: 'Perspective architecturale emblématique du Cours Mirabeau et des façades en pierre blonde du centre historique d’Aix-en-Provence',
      caption:
        'Du secteur sauvegardé autour du Cours Mirabeau jusqu’aux villas de Luynes, La Duranne et Les Milles, chaque quartier aixois impose une intégration technique sur mesure.',
    },

    keyMetrics: [
      { label: 'Couverture Pays d’Aix', value: '13100, 13090, Luynes & Les Milles' },
      { label: 'Spécialité centre ancien', value: 'Gainable extra-plat en imposte' },
      { label: 'Tertiaire & cabinets', value: 'Cassettes 180 € / VRV -20 %' },
      { label: 'Satisfaction vérifiée', value: '+215 avis Google (5/5)' },
    ],

    subpageHooks: {
      gainableTitle: 'Gainable Extra-Plat d’Appartement & Villas Airzone à Aix-en-Provence',
      gainableSummary:
        'Intégration en faux-plafond de couloir avec soufflage en imposte pour appartements à moulures du centre d’Aix, et réseaux multizones Airzone en combles pour villas (10 000 € à 20 000 € TTC).',
      entretienTitle: 'Entretien Climatisation Particuliers, Cabinets & Bureaux Aix-en-Provence',
      entretienSummary:
        'Forfaits TTC affichés avec Cerfa Décret 2020-912 : mono-split 156 € TTC, vapeur 100 °C 192 € TTC, cassette 4 voies 180 € TTC, gainable 220 € TTC, VRV/DRV -20 %.',
    },

    localTable: {
      title: 'Solutions climatiques par typologie urbaine et résidentielle à Aix-en-Provence',
      subtitle:
        'Guide de choix technique Air G Énergie adapté aux contraintes de copropriété, aux villas des villages aixois et aux locaux professionnels.',
      headers: [
        'Secteur aixois & type de bien',
        'Contrainte architecturale ou réglementaire',
        'Solution d’intégration Air G Énergie',
        'Repères tarifaires TTC officiels',
      ],
      rows: [
        [
          'Appartements anciens à moulures (Mazarin, Mirabeau, Cardeurs, Opéra)',
          'Zéro comble accessible, corniches en plâtre intouchables, interdiction en façade rue, vote AG syndic requis',
          'Gainable extra-plat (20 cm d’épaisseur) en faux-plafond du couloir central, soufflage en imposte au-dessus des portes, groupe sur cour/courette ventilée',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien annuel : 220 € TTC',
        ],
        [
          'Résidences années 1960–2015 (La Torse, Val Saint-André, Jas de Bouffan, Cuques)',
          'Balcons ou loggias profondes, recherche de silence nocturne vis-à-vis des voisins d’immeuble et évacuation condensats',
          'Mono-split ou multisplit ultra-silencieux (Daikin Perfera/Stylish, Mitsubishi MSZ-AY/LN) posé au sol sur loggia désolidarisée',
          'Entretien Mono-split : 156 € TTC • Bi-split : 270 € TTC • Tri-split : 380 € TTC',
        ],
        [
          'Villas & bastides (Luynes, Les Milles, La Duranne, Les Pinchinats, Célony)',
          'Surchauffe d’été en cuvette de l’Arc + brouillards givrants l’hiver près de l’Arc aux Milles et à Luynes',
          'Gainable multizone Airzone en combles (option AirQ anti-pollens) ou couplage PAC Air/Eau + gainable étage',
          'Gainable : 10 000 € à 20 000 € TTC • Entretien PAC Air/Eau : 270 € TTC • VMC : 230 € TTC',
        ],
        [
          'Bureaux, commerces & professions libérales (Pôle d’Activités Les Milles, Pioline, centre)',
          'Continuité d’exploitation, hygiène de l’air en salle d’attente/open-space, registre obligatoire Décret 2020-912',
          'Cassettes 4 voies, plafonniers et réseaux VRV/DRV entretenus à tarif dégressif avec délivrance Cerfa sous 15 jours',
          'Cassette 4 voies : 180 € TTC • Curatif vapeur : 192 € TTC • VRV/DRV : -20 %',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Rénovation haut de gamme sans combles',
        h2: 'Appartements anciens à moulures d’Aix-en-Provence : l’art du gainable extra-plat en couloir central',
        paragraphs: [
          'Comment climatiser un appartement haussmannien ou dix-huitième de 110 m² près du Cours Mirabeau, de la rue d’Italie ou de la fontaine des Quatre-Dauphins sans poser le moindre split plastique au-dessus d’une cheminée en marbre ni abîmer les rosaces et corniches d’origine ? La réponse technique la plus élégante porte un nom : le gainable extra-plat en faux-plafond de dégagement avec soufflage horizontal en imposte.',
          'Puisque ces appartements bourgeois bénéficient presque toujours de hauteurs sous plafond généreuses (3,00 m à 3,60 m) et d’un couloir ou vestibule central qui distribue le salon et les chambres, nous abaissons uniquement le plafond de ce couloir sur 22 à 26 centimètres pour y dissimuler une unité gainable slim sur plots antivibratiles et son plénum motorisé Airzone. Aucune gaine ne traverse les plafonds moulurés des pièces nobles : nous découpons proprement, dans l’imposte maçonnée juste au-dessus de chaque porte de chambre et du séjour, une grille linéaire double déflexion peinte ton sur ton qui projette l’air frais ou chaud vers la fenêtre opposée.',
          'En rénovation d’appartement aixois, deux points techniques supplémentaires sont décisifs et jamais bâclés chez Air G Énergie : d’abord le dossier technique destiné au syndic et à l’assemblée générale de copropriété (niveau de pression acoustique certifié en dB(A), emplacement discret sur cour intérieure aérée, balcon filant ou toiture-terrasse technique autorisée) ; ensuite la gestion des eaux de condensation. Dès que possible, nous raccordons les condensats en gravitaire naturel avec siphon anti-odeur vers une évacuation d’eaux usées. Si une pompe de relevage est indispensable, nous sélectionnons un modèle déporté ultra-silencieux posé sur berceau acoustique avec trappe de visite accessible, afin que vous n’entendiez aucun bourdonnement à trois heures du matin.',
        ],
        figure: {
          src: '/images/seo-2027/aix-appartement-moulures-imposte-gainable.webp',
          alt: 'Appartement aixois ancien avec moulures préservées climatisé par grille linéaire discrète en imposte au-dessus de la porte depuis un couloir',
          caption:
            'Intégration patrimoniale en appartement ancien à Aix-en-Provence : faux-plafond limité au couloir central, soufflage discret en imposte et moulures historiques 100 % intactes.',
        },
        imageSide: 'right',
        bullets: [
          'Trappe de visite affleurante dimensionnée au millimètre sous le caisson pour permettre le nettoyage futur du filtre, de la batterie et du bac à condensats.',
          'Détalonnage discret des portes anciennes ou grille de transfert basse pour assurer le retour aéraulique vers la reprise du couloir sans courant d’air.',
          'Accompagnement technique complet pour fournir à votre syndic aixois les fiches acoustiques et visuelles nécessaires avant travaux.',
        ],
      },
      {
        eyebrow: 'Luynes, Les Milles, La Duranne & Pinchinats',
        h2: 'Villas de la couronne aixoise : vaincre l’îlot de chaleur de la vallée de l’Arc et les brouillards givrants',
        paragraphs: [
          'Dès que l’on quitte les boulevards circulaires pour gagner les maisons individuelles de Luynes, des Milles, du Jas de Bouffan, de La Duranne, du Val Saint-André ou des Pinchinats, le comportement climatique du bassin aixois révèle toute sa rudesse. Encaissée entre le massif de la Sainte-Victoire à l’est et le plateau de l’Arbois à l’ouest, la vallée de l’Arc agit en été comme un piège radiatif où le vent marin pénètre peu : lors des longues vagues de chaleur estivales, le mercure grimpe régulièrement à 38–40 °C l’après-midi et l’asphalte maintient des nuits étouffantes.',
          'À l’inverse, de novembre à février, l’humidité de la rivière de l’Arc autour des Milles, du Pont de l’Arc et de Luynes provoque des brouillards givrants matinaux entre -3 °C et -6 °C qui mettent à rude épreuve les pompes à chaleur mal choisies. Lors de notre étude thermique gratuite sur place, nous évaluons simultanément l’inertie estivale de vos façades sud-ouest (notamment dans les villas récentes RT 2012 / RE 2020 de La Duranne qui restent chaudes à 22h30 faute de décharge nocturne) et le maintien de puissance calorifique à -7 °C.',
          'Selon l’agencement de votre villa et vos projets d’isolation à venir, nous dimensionnons soit un réseau gainable multizone Airzone en combles perdus (10 000 € à 20 000 € TTC clé en main, avec option AirQ Box contre les pollens de platanes et cyprès très denses à Aix), soit un multisplit Inverter très haute efficacité (Mitsubishi Electric, Daikin, Heiwa, Panasonic) installé dans les strictes règles de l’art frigorifique : longueurs minimales respectées sans couronnes de cuivre bâclées, épreuve azote, tirage au vide profond et appoint R32 pesé.',
        ],
        highlightBox: {
          title: 'Écouter avant de chiffrer : la marque de fabrique Air G Énergie',
          text: 'Vous remplacez vos menuiseries ou refaites l’isolation de toiture de votre maison à Luynes dans l’année ? Nous intégrons ce gain thermique dès aujourd’hui dans notre calcul pour vous éviter d’acheter une machine trop puissante qui fonctionnerait en courts-cycles.',
        },
      },
      {
        eyebrow: 'Pôle d’Activités Aix-les-Milles, Pioline & cabinets',
        h2: 'Maintenance B2B des bureaux, commerces et professions médicales : cassettes 4 voies, VRV/DRV et Cerfa',
        paragraphs: [
          'Aix-en-Provence abrite l’un des bassins tertiaires les plus dynamiques du Sud avec le Pôle d’Activités d’Aix-les-Milles, la zone commerciale de La Pioline, les études notariales et cabinets d’avocats du centre-ville ainsi que de nombreux pôles médicaux et dentaires. Dans un open-space, une boutique ou une salle de soin accueillant du public toute la journée, une climatisation encrassée ou en rideau en plein mois de juillet coûte immédiatement en productivité, en chiffre d’affaires et en confort sanitaire.',
          'Sur les plafonds démontables en dalles 600 × 600 mm très répandus dans le tertiaire aixois, la cassette 4 voies et les unités raccordées sur réseau centralisé VRV / DRV travaillent dix à douze heures par jour et intègrent presque toutes une pompe de relevage interne des condensats avec flotteur. Faute d’entretien annuel, les boues gélatineuses ("biofilm") bloquent ce flotteur, déclenchent un code défaut général ou provoquent un débordement sur les dalles acoustiques et le matériel informatique, tout en plaçant l’exploitant hors-la-loi vis-à-vis du Décret n° 2020-912 (obligatoire dès 4 kW).',
          'Air G Énergie propose aux professionnels aixois une tarification limpide sans frais cachés : 180 € TTC par cassette 4 voies nettoyée et désinfectée intégralement (échangeur, turbine centrifuge, bac, crépine de pompe de relevage et test sécurité flotteur), et une remise directe de -20 % sur nos tarifs unitaires pour les parcs tertiaires VRV / DRV multi-unités. Vous recevez sous quinze jours vos attestations réglementaires Cerfa prêtes à archiver dans votre registre de sécurité.',
        ],
        figure: {
          src: '/images/ceiling-ac.webp',
          alt: 'Cassette de climatisation plafonnière 4 voies intégrée dans un espace professionnel de bureaux climatisé dans le Pays d’Aix',
          caption:
            'Maintenance tertiaire sur Aix-les-Milles, La Pioline et le centre-ville : nettoyage complet des cassettes 4 voies (180 € TTC) et parcs VRV/DRV (-20 %) avec attestation Cerfa.',
        },
        imageSide: 'left',
        bullets: [
          'Cassette 4 voies : 180 € TTC | Gainable tertiaire ou résidentiel : 220 € TTC | Parc multi-unités VRV / DRV : remise -20 %.',
          'Intervention ponctuelle et propre, adaptée aux contraintes d’ouverture des cabinets médicaux, commerces et bureaux.',
          'Contrôle d’étanchéité frigorifique au détecteur électronique certifié par un opérateur titulaire de l’attestation de capacité.',
        ],
      },
      {
        eyebrow: 'Entretien résidentiel & dépannage réactif',
        h2: 'Grille officielle TTC réservable en ligne et pré-diagnostic téléphonique gratuit au 04 13 41 49 01',
        paragraphs: [
          'Que vous habitiez un T3 à La Torse ou une maison familiale aux Milles, la règle physique reste identique : rincer les filtres tamis retient les grosses peluches, mais n’empêche jamais l’humidité de condensation estivale de coller les poussières urbaines et pollens sur les ailettes de l’échangeur ni sur la turbine de soufflage. En deux ans sans nettoyage professionnel sous bâche, le débit chute, la consommation électrique grimpe de 20 à 30 % et la qualité de l’air respiré se dégrade.',
          'Nos forfaits d’entretien TTC à Aix-en-Provence sont fixes, transparents et réservables directement en ligne : 156 € TTC pour un mono-split en entretien préventif, 192 € TTC en décapage curatif à la vapeur sèche 100 °C (idéal lors de l’emménagement dans un appartement ou une maison dont la clim n’a pas été révisée depuis plusieurs années), 165 € TTC pour une console, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 380 € TTC pour un tri-split et 230 € TTC pour l’entretien complet de votre VMC.',
          'Et en cas de panne ? Nous refusons la pratique consistant à facturer un déplacement plein tarif pour appuyer sur deux boutons de télécommande ou recharger illégalement du gaz dans un circuit fuyard ! Appelez-nous d’abord au 04 13 41 49 01 : nous réalisons gratuitement un pré-diagnostic téléphonique. Si une expertise sur site est nécessaire, notre forfait diagnostic panne avec recherche réelle de la cause et rapport écrit officiel assurance est à 100 € TTC.',
        ],
        figure: {
          src: '/images/hero-maintenance.webp',
          alt: 'Frigoriste Air G Énergie effectuant la maintenance complète, la désinfection et les relevés techniques sur une climatisation',
          caption:
            'Protocole d’entretien Air G Énergie à Aix-en-Provence : nettoyage batterie et turbine, contrôle condensats, mesures électriques/thermiques et remise de l’attestation Cerfa.',
        },
        imageSide: 'right',
        bullets: [
          'Zéro recharge de fluide à l’aveugle : un circuit étanche ne consomme jamais son gaz ; toute baisse impose une recherche de fuite à l’azote.',
          'Reprogrammation complète thermostat / passerelle gainable Airzone déréglée : forfait clair à 200 € TTC.',
          'Artisan indépendant noté 5/5 sur plus de 215 avis Google vérifiés, sans sous-traitance commerciale.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Réalisation centre ancien • Aix-en-Provence (13100)',
      title: 'Gainable extra-plat invisible dans un appartement bourgeois de 115 m² avec moulures',
      sectorAndBuilding:
        'Appartement ancien au 2e étage à proximité du quartier Mazarin à Aix-en-Provence (115 m², hauteur sous plafond 3,35 m, corniches moulurées en plâtre dans le double séjour et les trois chambres, petite cour technique arrière ventilée).',
      clientObservation:
        'Les propriétaires souffraient de nuits à 29 °C chaque été en centre-ville mais refusaient toute goulotte apparente et tout split mural dénaturant leurs moulures, tout en devant obtenir l’accord du syndic.',
      technicalDiagnosis:
        'Étude du couloir central de 7,5 mètres desservant l’ensemble des pièces : possibilité de créer un faux-plafond acoustique abaissé à 2,65 m intégrant un caisson gainable extra-plat de 200 mm d’épaisseur avec plénum motorisé Airzone 4 zones, et évacuation gravitaire directe vers la colonne salle d’eau.',
      solutionDelivered:
        'Fourniture du dossier acoustique complet validé en AG de copropriété, pose du groupe extérieur ultra-silencieux sur cour arrière intérieure sur silentblocs, soufflage par grilles linéaires peintes dans les impostes au-dessus des portes, reprise filtrée affleurante avec trappe de maintenance totale et aucune moulure touchée.',
      artisanTakeaway:
        'Dans l’ancien aixois, le couloir central est votre meilleur allié : en soufflant depuis l’imposte au-dessus des portes et en soignant l’écoulement gravitaire, on obtient un confort moderne sans trahir deux siècles d’architecture.',
    },

    verifiedLocalReview: {
      author: 'Michel Arnoux',
      context: 'Aix-en-Provence • Pose Climatisation Multi-Split (Avis Google 5★)',
      text: "Professionnalisme, ponctualité et réactivité. Installation d'une climatisation multisplit dans notre maison. Travail de grande qualité et suivi après-vente très sérieux.",
    },

    ctaTitle: 'Projet climatisation, gainable d’appartement ou maintenance pro à Aix-en-Provence ?',
    ctaSubtitle:
      'Demandez votre visite technique gratuite à domicile ou dans vos bureaux aixois, ou réservez directement votre entretien annuel TTC sur notre calendrier en ligne.',

    nearbyCommunes: [
      { slug: 'puyricard', name: 'Puyricard', note: 'Bastides & plateau nord d’Aix à 10 min' },
      { slug: 'eguilles', name: 'Éguilles', note: 'Balcon ouest du Pays d’Aix à 10 min' },
      { slug: 'ventabren', name: 'Ventabren', note: 'Crêtes de Roquefavour à 14 min des Milles' },
      { slug: 'cabries', name: 'Cabriès', note: 'Calas & sud Pays d’Aix à 14 min par la D9/A51' },
      { slug: 'velaux', name: 'Velaux', note: 'Vallée de l’Arc ouest à 18 min' },
    ],

    relatedGuides: [
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Gainable multizone Airzone en villa ou appartement : fonctionnement et budget',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Décret 2020-912 : obligations d’entretien climatisation pour particuliers et bureaux',
      },
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Comment choisir entre multisplit mural, console basse et gainable ?',
      },
      {
        slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
        title: 'Diagnostic panne, pompe de relevage et recherche de fuite frigorifique',
      },
    ],

    faq: [
      {
        q: 'Comment installer une climatisation dans un appartement ancien du centre d’Aix-en-Provence sans combles ni splits aux murs ?',
        a: 'Nous utilisons la hauteur sous plafond du couloir central (souvent > 3 m dans l’ancien aixois) pour créer un faux-plafond discret logeant un gainable extra-plat (environ 20 cm d’épaisseur) et sa régulation Airzone. L’air est soufflé dans le séjour et les chambres par d’élégantes grilles linéaires posées en imposte juste au-dessus des portes : vos plafonds à moulures restent 100 % intacts.',
      },
      {
        q: 'Faut-il une autorisation de copropriété (syndic) pour poser un groupe extérieur en appartement à Aix-en-Provence ?',
        a: 'Dès lors que l’unité extérieure touche aux parties communes ou modifie l’aspect extérieur de l’immeuble (même sur cour intérieure ou en loggia visible), l’accord de l’assemblée générale de copropriété est requis — et en secteur sauvegardé, une déclaration préalable en mairie peut s’appliquer si visible. Nous préparons avec vous tous les éléments techniques et acoustiques (dB(A)) demandés par votre syndic.',
      },
      {
        q: 'Quels sont vos tarifs TTC d’entretien à Aix-en-Provence pour les particuliers et les bureaux ?',
        a: 'Déplacement sur Aix-en-Provence (centre, Torse, Luynes, Les Milles, La Duranne) et attestation Cerfa inclus : 156 € TTC (mono-split préventif), 192 € TTC (curatif vapeur sèche 100 °C), 165 € TTC (console), 180 € TTC (cassette 4 voies bureaux/commerces), 220 € TTC (gainable Airzone), 270 € TTC (bi-split ou PAC Air/Eau), 380 € TTC (tri-split), 230 € TTC (VMC) et -20 % de remise sur les parcs tertiaires VRV / DRV.',
      },
      {
        q: 'Pourquoi ma climatisation d’appartement ou ma cassette de bureau fuit-elle de l’eau au plafond l’été ?',
        a: 'Dans la majorité des cas, le bac à condensats ou la crépine de la mini-pompe de relevage est colmaté par le biofilm gélatineux qui se forme au contact de l’eau de condensation et des poussières, bloquant le flotteur ou le siphon. Un entretien complet avec débouchage, désinfection de la batterie/turbine et test de la sécurité pompe résout durablement le problème.',
      },
      {
        q: 'Quel délai pour une visite de devis gratuit ou un dépannage sur Aix-en-Provence, Luynes ou Les Milles ?',
        a: 'Nous sommes à 30 minutes par l’axe rapide A8/D9 : nos visites techniques gratuites et nos entretiens réservés en ligne sont généralement planifiés sous 48 à 72 heures ouvrées. En cas de panne, appelez-nous au 04 13 41 49 01 pour un pré-diagnostic gratuit immédiat au téléphone (forfait diagnostic sur place avec rapport écrit assurance : 100 € TTC).',
      },
      {
        q: 'Travaillez-vous avec des sous-traitants sur Aix-en-Provence ?',
        a: 'Jamais. Air G Énergie (SIREN 909 266 256) réalise chaque étude, installation et maintenance avec sa propre équipe salariée et son dirigeant Maroan Gharib, couvert par notre Attestation officielle de capacité fluides frigorigènes, notre Garantie Décennale, le label Expert Vérifié Gainable.fr et plus de 215 avis clients 5/5.',
      },
    ],
  },

  cabries: {
    slug: 'cabries',
    name: 'Cabriès',
    zip: '13480',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '30 min depuis Miramas',
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Rénovation Clim, Gainable & Vapeur 100 °C Cabriès - Calas',
    metaDesc:
      'Climatisation réversible, étude post-isolation, entretien vapeur 100 °C (192 € TTC) et VMC à Cabriès, Calas (13480) et Plan de Campagne par Air G Énergie.',
    heroEyebrow: 'Piton de Cabriès, Domaine de Calas & Plan de Campagne • Villas arborées & tertiaire',
    h1: 'Climatisation Réversible, Désinfection Vapeur & Renouvellement d’Air à Cabriès et Calas (13480)',
    summaryCapsule:
      'À 30 minutes de notre atelier de Miramas via la D9 et l’Arbois, Air G Énergie (SIREN 909 266 256, +215 avis Google 5/5, Expert Vérifié Gainable.fr, capacité fluides frigorigènes et garantie décennale) intervient sur toute la commune de Cabriès (13480 — piton villageois, Domaine de Calas, Trébillane, Le Verger, Plan de Campagne nord) pour le dimensionnement juste en rénovation thermique, la pose de gainables Airzone et splits réversibles, le décapage vapeur sèche 100 °C (192 € TTC), l’entretien VMC (230 € TTC) et la maintenance commerciale.',
    intro:
      'Entre le piton rocheux médiéval de Cabriès qui veille face à Sainte-Victoire, les immenses lotissements résidentiels sous pinède de Calas et de Trébillane nés dans les années 1970 et continuellement modernisés depuis, et la bordure nord du vaste pôle commercial de Plan de Campagne, le code postal 13480 réunit l’un des parcs pavillonnaires et commerciaux les plus vivants du sud du Pays d’Aix.',
    introSecond:
      'À Calas et Trébillane en particulier, nous rencontrons quotidiennement deux situations très concrètes : d’une part des familles qui rachètent et rénovent une villa des années 1975–2005 (isolation des combles, remplacement des menuiseries, abandon du vieux chauffage électrique ou fioul) et doivent impérativement éviter le piège d’une climatisation surdimensionnée ; d’autre part des propriétaires dont les splits ou le gainable existants tournent depuis trois ou quatre ans sous les pins sans vrai nettoyage de turbine, au détriment de l’air respiré par les enfants et de la facture EDF.',

    heroFigure: {
      src: '/images/city-installation.webp',
      alt: 'Installation soignée d’une climatisation réversible haute efficacité dans une villa familiale rénovée du secteur Cabriès - Calas',
      caption:
        'Rénovation climatique d’une maison familiale à Cabriès - Calas : dimensionnement calé sur l’isolation réelle du bâti, finitions propres et performance Inverter été comme hiver.',
    },

    keyMetrics: [
      { label: 'Secteurs couverts 13480', value: 'Cabriès, Calas, Trébillane & Pros' },
      { label: 'Spécialité rénovation', value: 'Étude thermique avant/après isolation' },
      { label: 'Remise à neuf hygiène', value: 'Curatif vapeur 100 °C (192 € TTC)' },
      { label: 'Air sain complet', value: 'Entretien VMC annuel 230 € TTC' },
    ],

    localTable: {
      title: 'Solutions climatiques sur mesure pour Cabriès, Calas et Plan de Campagne (13480)',
      subtitle:
        'Diagnostic terrain Air G Énergie adapté à l’âge des villas de Calas, au village perché et aux enseignes professionnelles.',
      headers: [
        'Secteur & typologie sur 13480',
        'Problématique technique fréquente',
        'Préconisation artisanale Air G Énergie',
        'Tarifs TTC pose ou maintenance',
      ],
      rows: [
        [
          'Villas 1975–2000 en rénovation (Domaine de Calas, Trébillane, Le Verger)',
          'Isolation toiture/fenêtres récente ou prévue sous 6 mois ; remplacement de convecteurs énergivores',
          'Étude thermique anticipant le futur niveau d’isolation + gainable multizone Airzone en combles ou multisplit Inverter',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien Gainable : 220 € TTC',
        ],
        [
          'Villas récentes 2005–2025 sous pinède (Calas, coteaux de l’Arbois)',
          'Inertie chaude à 22h l’été + climatisations existantes encrassées par pollens de pins et humidité',
          'Remise à neuf curative vapeur sèche 100 °C des splits oubliés + révision complète de la VMC du foyer',
          'Curatif vapeur 100 °C : 192 € TTC • Préventif : 156 € TTC • VMC : 230 € TTC',
        ],
        [
          'Vieux village perché de Cabriès (piton historique)',
          'Rues étroites en pierre, exposition directe aux vents sur le piton, contraintes esthétiques de façade',
          'Consoles basses double flux ou splits compacts reliés à un groupe dissimulé en cour ou terrasse encaissée',
          'Entretien Console : 165 € TTC • Bi-split : 270 € TTC • Tri-split : 380 € TTC',
        ],
        [
          'Commerces, showrooms & bureaux (secteur Plan de Campagne / D6)',
          'Portes ouvertes fréquemment au public, poussières commerciales intenses, conformité Décret 2020-912 obligatoire',
          'Entretien planifié des cassettes 4 voies, gainables commerciaux et réseaux VRV/DRV avec remise Cerfa sous 15 jours',
          'Cassette 4 voies : 180 € TTC • Parc VRV / DRV : remise -20 % multi-unités',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Rénovation des villas de Calas (1975–2015)',
        h2: 'Isoler dans 6 mois change tout : pourquoi ne jamais surdimensionner votre future pompe à chaleur',
        paragraphs: [
          'Dans le Domaine de Calas et à Trébillane, un grand nombre de transactions immobilières portent sur de belles villas familiales construites entre 1975 et 2005 sur des parcelles boisées de 800 à 1 500 m². Lorsqu’un jeune couple reprend l’une de ces maisons, le programme de travaux comprend presque toujours le soufflage d’une nouvelle laine minérale ou ouate en combles, le passage en double vitrage performant à contrôle solaire et l’installation d’une climatisation réversible en remplacement d’anciens radiateurs électriques ou d’une vieille chaudière.',
          'C’est à cet instant précis qu’une erreur coûteuse guette le propriétaire pressé : si un commercial chiffre la puissance de climatisation et de chauffage sur l’état non isolé de la maison sans vous interroger sur vos travaux prévus au semestre suivant, vous allez vous retrouver avec une machine surdimensionnée de 30 à 40 % ! Or, en thermodynamique Inverter, le surdimensionnement est l’ennemi du confort et de la longévité : le compresseur atteint sa consigne trop brutalement, s’arrête sans avoir eu le temps de déshumidifier l’air lourd d’été, redémarre dix minutes plus tard (courts-cycles usants) et vous coûte plus cher à l’achat comme en abonnement électrique.',
          'Chez Air G Énergie, notre philosophie tient en une phrase : écouter avant de chiffrer. Nous modélisons votre maison dans sa configuration isolée définitive, vérifions l’accessibilité de vos combles pour un éventuel gainable multizone Airzone (10 000 € à 20 000 € TTC posé, valorisant puissamment votre bien à Calas) ou calculons au plus juste la simultanéité d’un multisplit Mitsubishi Electric, Daikin ou Heiwa posé dans le respect absolu des longueurs minimales de cuivre et du tirage au vide.',
        ],
        figure: {
          src: '/images/ac-unit.webp',
          alt: 'Unité murale de climatisation réversible Inverter moderne installée proprement pour chauffer et rafraîchir un séjour de villa',
          caption:
            'Dimensionnée sur les déperditions réelles après isolation, une unité Inverter moderne régule en douceur à bas régime électrique sans jamais créer de courts-cycles.',
        },
        imageSide: 'right',
        bullets: [
          'Bilan pièce par pièce tenant compte de l’orientation sous les pins, des baies vitrées ouest et de l’épaisseur d’isolant prévue.',
          'Possibilité sur villa R+1 de conserver un plancher chauffant hydraulique en bas (entretien PAC Air/Eau : 270 € TTC) et de poser un gainable Airzone en haut.',
          'Respect strict de l’acoustique extérieure vis-à-vis des jardins voisins dans les lotissements calmes de Calas.',
        ],
      },
      {
        eyebrow: 'Remise à neuf hygiénique sous les pins',
        h2: 'Climatisations oubliées depuis 2 à 4 ans à Cabriès : la puissance du décapage curatif vapeur sèche 100 °C',
        paragraphs: [
          'Lorsque vous emménagez dans une villa déjà équipée à Calas ou Cabriès — ou lorsque le rythme de la vie familiale a fait repousser l’entretien pendant trois étés —, un coup d’œil à la lampe torche à travers le volet de soufflage révèle presque toujours le même spectacle : malgré des filtres d’apparence propres, les centaines de petites ailettes de la turbine cylindrique noire sont tapissées d’une croûte grisâtre mêlant poussières domestiques, résidus de pollens de pins du parc de Trébillane et moisissures nourries par la condensation d’été.',
          'Face à cet encrassement profond, pulvériser un simple spray parfumé en surface est totalement illusoire : non seulement l’odeur de moisi revient dès la semaine suivante, mais le balourd et l’obstruction des aubes de la turbine amputent le débit d’air d’un tiers, forçant l’appareil à consommer 20 à 30 % d’électricité en plus pour rafraîchir le salon. C’est précisément pour ces machines délaissées de deux à quatre ans que nous avons mis en place notre forfait curatif à la vapeur sèche haute pression à 100 °C (192 € TTC sur mono-split).',
          'Équipé d’une bâche de recueil étanche qui protège intégralement votre peinture murale et votre sol, notre technicien démonte l’habillage, applique un dégraissant-désinfectant homologué puis projette la vapeur sèche à 100 °C au cœur de la batterie à ailettes, de la turbine tangentielle et du bac à condensats. Toute la charge organique est décollée thermiquement et évacuée dans le seau de récupération : l’unité retrouve son souffle neuf, son silence originel et une hygiène irréprochable, avant de repasser les années suivantes sur le simple forfait préventif annuel à 156 € TTC.',
        ],
        highlightBox: {
          title: 'Quand choisir 156 € TTC (préventif) ou 192 € TTC (curatif vapeur 100 °C) ?',
          text: 'Entretien réalisé chaque année sans odeur ni dépôt noir sur le rouleau de soufflage : choisissez le préventif à 156 € TTC. Achat immobilier récent, oubli de plus de 24 mois, odeur humide au démarrage ou souffle affaibli : réservez directement le curatif vapeur sèche 100 °C à 192 € TTC.',
        },
      },
      {
        eyebrow: 'Santé respiratoire de toute la famille',
        h2: 'Climatisation + VMC + entrées d’air : l’équilibre indispensable pour un air intérieur sain en hiver comme en été',
        paragraphs: [
          'En intervenant dans les maisons familiales de Cabriès et Calas, nous constatons chaque hiver une erreur de bonne foi qui dégrade la santé du logement : pour « éviter que le froid n’entre » ou parce qu’ils chauffent désormais avec leur climatisation réversible, certains occupants scotchent les réglettes d’entrée d’air situées en haut de leurs fenêtres ou débranchent le disjoncteur de leur VMC dans les combles !',
          'Il est essentiel de comprendre qu’un split mural comme un gainable fonctionnent à 100 % en circuit fermé : ils prennent l’air de la maison, le chauffent ou le refroidissent sur l’échangeur et le renvoient dans la pièce, sans amener un seul litre d’oxygène neuf ni évacuer la vapeur d’eau des douches, de la cuisine et de la respiration nocturne. En bouchant vos entrées d’air ou en laissant tourner une VMC encrassée, le taux de CO₂ grimpe dans les chambres d’enfants, les COV stagnent et des points de rosée noircissent les angles des salles d’eau.',
          'Air G Énergie assure donc en parallèle l’entretien complet de votre VMC simple ou double flux (dépoussiérage de la roue du caisson moteur en combles, nettoyage des bouches d’extraction cuisine/sanitaires, vérification de la dépression et des entrées d’air) au forfait fixe de 230 € TTC. Et sur un projet de gainable neuf Airzone, nous pouvons compléter ce renouvellement d’air par les modules AirQ Sensor et AirQ Box pour surveiller en direct la qualité d’air et ioniser les pollens printaniers.',
        ],
        figure: {
          src: '/images/hero-technician.webp',
          alt: 'Artisan technicien frigoriste Air G Énergie lors d’un contrôle technique rigoureux sur l’équipement climatique d’un client',
          caption:
            'Pédagogie et rigueur d’artisan sur le terrain à Cabriès : vérification complète du cycle thermodynamique, de l’hygiène aéraulique et conseils concrets d’utilisation.',
        },
        imageSide: 'left',
        bullets: [
          'Ne jamais obstruer les mortaises d’entrée d’air des menuiseries et conserver au moins 10 minutes d’aération quotidienne (recommandation Santé publique France).',
          'Entretien annuel complet VMC simple ou double flux à Cabriès - Calas : 230 € TTC déplacement inclus.',
          'Entretien ballon thermodynamique (souvent couplé à l’air ambiant du garage) : 174 € TTC.',
        ],
      },
      {
        eyebrow: 'Enseignes & bureaux secteur Plan de Campagne',
        h2: 'Maintenance professionnelle Décret 2020-912 et dépannage franc pour commerces et particuliers',
        paragraphs: [
          'La commune de Cabriès englobe la partie nord de Plan de Campagne, plus vaste zone commerciale de France, ainsi que de nombreux bureaux, cabinets médicaux et commerces de proximité le long de la D6 et au centre commercial de Calas. Dans une boutique soumise aux ouvertures de portes permanentes et à un flux continu de visiteurs, les filtres et batteries des cassettes 4 voies et gainables commerciaux s’encrassent deux fois plus vite qu’en habitat individuel.',
          'Pour permettre aux gérants et responsables techniques de respecter sereinement le Décret n° 2020-912 (contrôle obligatoire tous les deux ans maximum dès 4 kW, fortement conseillé chaque année en usage commercial intensif), nous appliquons une grille claire : 180 € TTC par cassette 4 voies, 220 € TTC par gainable et -20 % de remise immédiate sur les systèmes multi-unités VRV / DRV, avec envoi systématique des attestations réglementaires Cerfa sous quinze jours.',
          'Enfin, qu’il s’agisse d’un magasin à Plan de Campagne ou d’une villa à Trébillane, notre éthique en dépannage ne varie jamais : un appel au 04 13 41 49 01 donne toujours lieu à un pré-diagnostic téléphonique gratuit pour écarter une erreur de manipulation, un disjoncteur abaissé ou un conflit de mode sans vous facturer un centime. Si une recherche de panne ou de fuite à l’azote sec est requise sur place, notre forfait diagnostic avec rapport écrit pour assurance est de 100 € TTC.',
        ],
        bullets: [
          'Mono-split préventif : 156 € TTC | Curatif vapeur sèche 100 °C : 192 € TTC | Console : 165 € TTC | Bi-split : 270 € TTC | Tri-split : 380 € TTC.',
          'Gainable & Airzone : 220 € TTC | Reprogrammation Airzone : 200 € TTC | PAC Air/Eau : 270 € TTC | Ballon thermodynamique : 174 € TTC.',
          'Cassette 4 voies pro : 180 € TTC | Systèmes VRV / DRV : remise -20 % | Diagnostic panne & rapport assurance : 100 € TTC.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Rénovation & remise en santé • Domaine de Calas (13480)',
      title: 'Remise à neuf vapeur 100 °C, révision VMC et ajout d’un gainable coin nuit après isolation',
      sectorAndBuilding:
        'Villa familiale de 138 m² bâtie en 1986 au Domaine de Calas (Cabriès, 13480) récemment acquise par un couple avec deux enfants : un mono-split de 5 kW datant de 4 ans équipait déjà le salon, combles tout juste ré-isolés en 36 cm de laine minérale.',
      clientObservation:
        'Le split existant du salon dégageait une forte odeur de cave humide au démarrage, les chambres du fond restaient à 28 °C en juillet et de la buée persistait sur les fenêtres des salles de bain l’hiver.',
      technicalDiagnosis:
        'Inspection complète : turbine du split existant colmatée par 4 ans de biofilm sans démontage, caisson de VMC simple flux dans les combles saturé de poussière avec une gaine déboîtée, et besoin thermique des 3 chambres désormais très modéré grâce aux nouveaux 36 cm d’isolant en toiture.',
      solutionDelivered:
        'Décapage curatif à la vapeur sèche 100 °C du split du séjour (redevenu silencieux et totalement inodore), remise en état et nettoyage complet de la VMC, puis installation d’un petit gainable compact Inverter Airzone 3 zones parfaitement ajusté aux faibles déperditions post-isolation pour l’aile nuit.',
      artisanTakeaway:
        'Rénover intelligemment à Calas, c’est ne rien jeter de ce qui marche encore après un vrai décapage vapeur 100 °C, soigner la VMC et dimensionner la nouvelle machine sur l’isolation neuve.',
    },

    ctaTitle: 'Étude gratuite à Cabriès - Calas ou réservation en ligne d’entretien vapeur / VMC',
    ctaSubtitle:
      'À 30 minutes de notre atelier de Miramas, profitez de conseils d’artisan honnêtes et de tarifs TTC affichés d’avance pour votre villa ou votre commerce.',

    nearbyCommunes: [
      { slug: 'aix-en-provence', name: 'Aix-en-Provence', note: 'Les Milles & La Duranne à 10 min au nord' },
      { slug: 'velaux', name: 'Velaux', note: 'À 16 min au nord-ouest par le plateau de l’Arbois' },
      { slug: 'ventabren', name: 'Ventabren', note: 'Roquefavour & crêtes à 15 min par la D65' },
      { slug: 'eguilles', name: 'Éguilles', note: 'Pays d’Aix ouest à 18 min' },
    ],

    relatedGuides: [
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Entretien préventif (156 €) vs curatif vapeur sèche 100 °C (192 €) : le guide complet',
      },
      {
        slug: 'climatisation-vmc-aeration-hiver-entrees-air-bouchees',
        title: 'Climatisation réversible et VMC : les erreurs à éviter pour garder un air sain',
      },
      {
        slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
        title: 'Travaux d’isolation, inertie d’été et juste dimensionnement en Provence',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Commerces & particuliers : tout savoir sur le Décret 2020-912 et le Cerfa',
      },
    ],

    faq: [
      {
        q: 'Nous allons isoler les combles et changer les fenêtres de notre villa à Calas : faut-il attendre avant de chiffrer la climatisation ?',
        a: 'Au contraire, faites-nous intervenir pendant la phase de préparation ! Lors de notre visite gratuite à Calas ou Cabriès, nous prenons en compte les performances de vos futures menuiseries et de votre isolation de toiture afin de dimensionner dès maintenant la puissance exacte post-travaux (et de coordonner proprement les passages de gaines ou de cuivres avant vos finitions de peinture).',
      },
      {
        q: 'En quoi consiste votre entretien curatif vapeur sèche 100 °C à 192 € TTC à Cabriès ?',
        a: 'Idéal pour une climatisation non entretenue depuis 2 à 4 ans ou lors d’un achat immobilier à Cabriès/Calas, il comprend la pose d’une bâche murale étanche, le démontage des carters, un traitement biocide/dégraissant homologué et le décapage thermique à la vapeur sèche 100 °C de l’échangeur, de la turbine tangentielle et du bac à condensats, éliminant biofilm, moisissures et odeurs sans agresser l’électronique.',
      },
      {
        q: 'Quels sont tous vos tarifs TTC d’entretien sur Cabriès, Calas et Plan de Campagne (13480) ?',
        a: 'Déplacement sur 13480 et attestation Cerfa inclus : 156 € TTC (mono-split préventif), 192 € TTC (mono-split curatif vapeur 100 °C), 165 € TTC (console), 180 € TTC (cassette 4 voies commerce/bureau), 220 € TTC (gainable Airzone), 270 € TTC (bi-split ou PAC Air/Eau), 380 € TTC (tri-split), 174 € TTC (ballon thermodynamique), 230 € TTC (entretien complet VMC) et -20 % sur les systèmes tertiaires VRV / DRV.',
      },
      {
        q: 'Pourquoi proposez-vous l’entretien de la VMC (230 € TTC) en même temps que la climatisation ?',
        a: 'Parce qu’une climatisation recycle l’air ambiant sans jamais apporter d’air neuf ni extraire l’humidité des salles d’eau. Une VMC encrassée dans les combles fait augmenter l’humidité, le CO₂ et les polluants intérieurs (et représente même un risque d’échauffement moteur si la turbine est bloquée). Entretenir le duo clim + VMC garantit un foyer sain toute l’année.',
      },
      {
        q: 'Intervenez-vous pour les magasins et bureaux de Plan de Campagne côté Cabriès ?',
        a: 'Oui, nous assurons l’entretien réglementaire Décret 2020-912 (remise d’attestation Cerfa sous 15 jours) et le dépannage des cassettes 4 voies (180 € TTC), gainables commerciaux (220 € TTC) et parcs VRV/DRV (-20 %) des enseignes, showrooms et bureaux du secteur Plan de Campagne / Cabriès.',
      },
      {
        q: 'Comment fonctionne votre diagnostic de panne si ma climatisation s’arrête ?',
        a: 'Appelez-nous d’abord au 04 13 41 49 01 : Maroan Gharib ou un technicien frigoriste réalise gratuitement avec vous un pré-diagnostic téléphonique de 5 minutes pour éliminer toute fausse panne (réglage télécommande, mode conflit multisplit, cycle normal de dégivrage). Si un déplacement technique instrumenté est requis, notre forfait diagnostic sur site avec rapport officiel assurance est fixé à 100 € TTC.',
      },
    ],
  },
};
