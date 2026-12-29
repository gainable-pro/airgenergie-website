import type { CityContent } from './cities-types';

export const CITIES_SALON_CRAU: Record<string, CityContent> = {
  'salon-de-provence': {
    slug: 'salon-de-provence',
    name: 'Salon-de-Provence',
    zip: '13300',
    sectorLabel: 'Bassin Salonnais & Crau',
    travelTime: '10 min depuis Miramas (D16 / D569)',
    isMajorPole: true,
    layoutVariant: 'urban-pole',

    metaTitle: 'Clim Gainable & Frigoriste Salon-de-Provence (13300) | Air G',
    metaDesc:
      'À 10 min de Salon-de-Provence (13300), Air G Énergie pose gainables sans combles ou Airzone, splits et cassettes, entretien dès 156 € TTC (+215 avis 5★).',
    heroEyebrow: 'Capitale du Pays Salonnais • Atelier Air G Énergie à 10 min (Miramas)',
    h1: 'Génie Climatique à Salon-de-Provence (13300) : Gainable en Appartement ou Villa, Copropriétés & Maintenance',
    summaryCapsule:
      'Implantée à dix minutes à Miramas (SIREN 909 266 256), l’équipe de frigoristes Air G Énergie dirigée par Maroan Gharib (+215 avis Google 5/5, Expert Vérifié Gainable.fr, attestation réglementaire de capacité fluides frigorigènes et garantie décennale) intervient dans tout Salon-de-Provence (13300 — cours Gimon, Victor-Hugo et Camille-Pelletan, Michelet, Les Canourgues, Bel-Air, Viougues, Lurian, Les Bressons, Les Gabins et Crau salonnaise) pour l’intégration de gainables en faux-plafond ou en combles Airzone, la pose frigorifique en copropriété ou commerce, et l’entretien certifié dès 156 € TTC.',
    intro:
      'Carrefour historique entre la plaine caillouteuse de la Crau, le massif des Costes et le Val de Durance, Salon-de-Provence réunit sur une seule commune toutes les architectures urbaines et résidentielles des Bouches-du-Rhône. À quelques pas de la Fontaine Moussue et du château de l’Empéri, les grands immeubles bourgeois bordant les cours Gimon, Victor-Hugo et Camille-Pelletan offrent de superbes appartements traversants à plus de trois mètres dix sous plafond, tandis que les copropriétés de Michelet ou des Canourgues exigent le strict respect des règlements de façade et d’acoustique voisinage. Plus à l’extérieur, les quartiers arborés de Bel-Air, Viougues, Lurian, Les Bressons ou Les Gabins abritent des villas familiales soumises à une amplitude thermique marquée entre étés caniculaires et Mistral hivernal.',
    introSecond:
      'Lorsqu’un propriétaire ou un commerçant salonnais nous sollicite, nous refusons la logique du vendeur de cartons qui chiffre une puissance arbitraire au mètre carré en quinze minutes. Avant de parler de marque ou de devis, nous inspectons la géométrie réelle de votre logement : hauteur disponible dans le couloir central pour un éventuel faux-plafond technique, charpente des combles, emplacement discret et ventilé pour le groupe extérieur, projets d’isolation prévus dans les mois à venir et habitudes de vie du foyer. C’est cette méthode d’artisan frigoriste à dix minutes de chez vous qui garantit un confort silencieux pendant quinze ans.',

    heroFigure: {
      src: '/images/salon-fontaine-moussue.webp',
      alt: 'Centre historique de Salon-de-Provence autour de la Fontaine Moussue où Air G Énergie installe et entretient des climatisations discrètes',
      caption:
        'Intervention à 10 minutes de notre atelier de Miramas sur tout Salon-de-Provence : appartements anciens des cours, copropriétés, commerces et villas de Viougues à Lurian.',
    },

    keyMetrics: [
      { label: 'Proximité atelier Miramas', value: '10 min (liaison directe D16)' },
      { label: 'Savoir-faire urbain & villa', value: 'Faux-plafond sans combles & Airzone' },
      { label: 'Forfaits entretien TTC', value: 'Split 156 € • Gainable 220 € • Cassette 180 €' },
      { label: 'Confiance vérifiée', value: '+215 avis Google (5/5)' },
    ],

    subpageHooks: {
      gainableTitle: 'Climatisation Gainable à Salon-de-Provence : Faux-Plafond Urbain & Villas Airzone',
      gainableSummary:
        'Intégration extra-plate sans combles dans le couloir des appartements haussmanniens des cours ou réseau multizone Airzone/Koolnova à Viougues, Bel-Air et Lurian (10 000 € à 20 000 € TTC).',
      entretienTitle: 'Entretien Climatisation, Gainable & Cassettes Commerces à Salon (13300)',
      entretienSummary:
        'Décontamination turbine et échangeur, contrôle ΔT et remise de l’attestation Cerfa Décret 2020-912 : mono-split 156 € TTC, vapeur 100 °C 192 € TTC, gainable 220 € TTC, cassette 4 voies 180 € TTC.',
    },

    localTable: {
      title: 'Solutions climatiques par typologie d’habitat à Salon-de-Provence (13300)',
      subtitle:
        'Recommandations techniques de notre bureau d’études de Miramas adaptées aux contraintes d’urbanisme, de syndic et de bâti du bassin salonnais.',
      headers: [
        'Quartier & typologie salonnaise',
        'Contrainte architecturale ou thermique',
        'Préconisation technique Air G Énergie',
        'Repères tarifaires TTC publics',
      ],
      rows: [
        [
          'Grands appartements anciens (Cours Gimon, Victor-Hugo, Camille-Pelletan)',
          'Absence de combles, moulures en séjour, belle hauteur sous plafond (3,00 à 3,40 m) dans le dégagement central',
          'Gainable extra-plat logé en faux-plafond de couloir soufflant au-dessus des portes avec groupe sur cour ou loggia autorisée',
          'Gainable clé en main : 10 000 € à 20 000 € TTC • Entretien annuel : 220 € TTC',
        ],
        [
          'Villas individuelles (Bel-Air, Viougues, Lurian, Les Bressons, Les Gabins)',
          'Fort ensoleillement ouest, nuits étouffantes par inertie des dalles et besoin de piloter 4 à 6 pièces séparément',
          'Gainable multizone en combles avec plénum motorisé Airzone ou Koolnova, reprise calibrée et équilibrage de pression statique',
          'Installation complète : 10 000 € à 20 000 € TTC • Reprogrammation Airzone : 200 € TTC',
        ],
        [
          'Résidences & copropriétés (Michelet, Les Canourgues, Monaque, Crau salonnaise)',
          'Respect strict du règlement de copropriété, intégration discrète sur balcon profond et gestion rigoureuse des condensats',
          'Monosplit ou multisplit Inverter ultra-silencieux (Mitsubishi MSZ-AY/LN, Daikin Perfera) avec longueurs cuivre conformes',
          'Entretien mono-split : 156 € TTC • Curatif vapeur 100 °C : 192 € TTC • Bi-split : 270 € TTC',
        ],
        [
          'Boutiques du centre, cabinets médicaux & bureaux (Les Roquassiers, La Gandonne)',
          'Flux continu de clientèle ou patients, apports internes d’éclairage et conformité obligatoire au Décret n° 2020-912',
          'Cassettes plafonnières 4 voies à brassage doux 360° ou réseau tertiaire VRV/DRV avec registre d’entretien Cerfa à jour',
          'Entretien cassette 4 voies : 180 € TTC • Parc tertiaire VRV / DRV : remise -20 %',
        ],
        [
          'Maisons rénovées sur PAC hydraulique (route de Pélissanne, Crau sud)',
          'Chauffage central ou plancher chauffant existant nécessitant un suivi annuel de pression, filtre magnétique et échangeur',
          'Maintenance complète PAC Air/Eau et ballon thermodynamique, ou ajout d’un gainable dédié au confort d’été des chambres',
          'Entretien PAC Air/Eau : 270 € TTC • Ballon thermodynamique : 174 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Rénovation urbaine & villas salonnaises',
        h2: 'Gainable sans combles dans les appartements des cours ou multizone Airzone à Viougues et Bel-Air',
        paragraphs: [
          'On croit souvent à tort que la climatisation gainable est réservée aux villas neuves dotées de grands combles perdus. Or, dans les appartements bourgeois de cent à cent soixante mètres carrés qui entourent les cours Gimon, Victor-Hugo, Carnot ou Camille-Pelletan à Salon-de-Provence, l’architecture du XIXe et du début du XXe siècle offre un atout remarquable : des hauteurs sous plafond dépassant fréquemment trois mètres dix et un long couloir central distribuant le salon et les chambres. Lors d’une rénovation intérieure, il suffit d’abaisser ce seul plafond de couloir de vingt-cinq à trente centimètres pour y dissimuler une unité gainable basse pression extra-plate.',
          'Grâce à cette intégration chirurgicale, vous préservez intégralement les corniches, rosaces et volumes des pièces nobles : aucune cassette ni aucun split mural ne vient dénaturer vos murs. Le soufflage s’effectue horizontalement par d’élégantes grilles linéaires ou double déflexion encastrées dans l’imposte au-dessus de chaque porte, orientées vers les fenêtres pour casser les apports thermiques. Nous réservons systématiquement dans le faux-plafond une trappe de visite affleurante donnant un accès total au filtre, au bac à condensats, à la pompe de relevage silencieuse et à la carte électronique pour que la maintenance future reste simple et propre.',
          'Dans les villas familiales de Bel-Air, Viougues, Lurian, Les Bressons ou Les Gabins, nous déployons l’architecture multizone complète en combles avec plénum motorisé Airzone ou Koolnova couplé par passerelle officielle aux groupes Daikin, Mitsubishi Electric, Heiwa, Panasonic ou Atlantic. Chaque chambre règle sa consigne au demi-degré près sur son thermostat mural ou via l’application smartphone, tandis que nous dimensionnons la grille de reprise en surface libre réelle et le détalonnage des portes afin d’éliminer tout bruit d’air la nuit. Selon la surface, le nombre de zones et les finitions de plâtrerie éventuelles, l’enveloppe globale d’un gainable complet chez Air G Énergie s’établit entre 10 000 € et 20 000 € TTC.',
        ],
        figure: {
          src: '/images/seo-2027/salon-haussmann-gainable-couloir.webp',
          alt: 'Intégration d’une climatisation gainable invisible en faux-plafond de couloir dans un grand appartement ancien rénové à Salon-de-Provence',
          caption:
            'Gainable sans combles en faux-plafond de dégagement à Salon-de-Provence : moulures du séjour préservées, soufflage linéaire au-dessus des portes et trappe technique invisible.',
        },
        imageSide: 'right',
        bullets: [
          'Zéro unité murale apparente : valorisation patrimoniale immédiate à la revente d’un appartement de caractère ou d’une villa salonnaise.',
          'Calcul rigoureux du débit sensible (P ≈ 0,34 × Q × ΔT) et de la vitesse frontale aux grilles pour un silence nocturne inférieur à 22 dB(A).',
          'Vérification systématique par référence exacte de la compatibilité entre la platine de l’unité intérieure et la passerelle de régulation Airzone/Koolnova.',
        ],
      },
      {
        eyebrow: 'Exigence frigorifique & copropriétés',
        h2: 'Tirage au vide au vacuomètre, longueurs minimales de cuivre et règles de syndic à Salon-de-Provence',
        paragraphs: [
          'Installer un monosplit ou un multisplit dans une résidence de Michelet, des Canourgues, des Allées de Craponne ou de Monaque exige autant de rigueur administrative que de maîtrise frigorifique. Côté copropriété, nous accompagnons nos clients dès la visite gratuite pour préparer un dossier technique clair destiné au syndic et à l’assemblée générale : implantation masquée du groupe extérieur au sol d’une loggia ou d’un balcon profond derrière garde-corps, plots antivibratiles haute densité supprimant toute transmission solidienne dans la dalle béton, goulottes teintées ton pierre et récupération intégrale des eaux de condensation sans jamais laisser goutter un drain en façade.',
          'Sur ce type de pose balcon-séjour « dos à dos » où l’unité intérieure et le groupe extérieur ne sont parfois séparés que d’un mur de quarante centimètres, nous constatons régulièrement sur d’anciens chantiers tiers une erreur technique majeure : le raccordement direct avec quatre-vingts centimètres de cuivre, ou à l’inverse une couronne de tube enroulée en boucle verticale derrière le groupe extérieur ! Or, les notices techniques constructeurs (notamment chez Daikin ou Mitsubishi Electric sur de nombreuses références 2,5 à 3,5 kW) imposent une longueur minimale de liaison frigorifique — souvent 2 à 3 mètres — pour amortir les pulsations de gaz et éviter qu’une résonance sourde ne se propage dans la chambre.',
          'Plutôt que de former des boucles verticales anarchiques qui créent des contraintes mécaniques et peuvent gêner le retour d’huile vers le compresseur, nos frigoristes tracent un cheminement horizontal propre et continu sous calorifuge classé anti-UV. Chaque mise en service suit ensuite notre protocole intangible : contrôle d’étanchéité sous pression d’azote sec, tirage au vide profond contrôlé au vacuomètre électronique en microns (seul moyen physique d’extraire toute trace d’humidité incondensable qui acidifierait l’huile du compresseur) et contrôle sur balance électronique de la charge exacte en fluide R32.',
        ],
        figure: {
          src: '/images/seo-2027/frigoriste-tirage-au-vide-vacuometre.webp',
          alt: 'Frigoriste Air G Énergie contrôlant le tirage au vide profond d’un circuit de climatisation au vacuomètre électronique numérique',
          caption:
            'Mise en service contrôlée au vacuomètre numérique : descendre sous le seuil d’évaporation de l’humidité dans les tubes cuivre protège le compresseur pour 15 ans.',
        },
        imageSide: 'left',
        highlightBox: {
          title: 'Honnêteté en dépannage : notre règle des 5 minutes gratuites au 04 13 41 49 01',
          text: 'Une climatisation qui clignote ou semble souffler tiède à Salon-de-Provence n’est pas forcément en panne grave : mode télécommande déréglé sur un maître/esclave multisplit, cycle normal de dégivrage par matinée froide en Crau ou filtre colmaté se résolvent souvent par téléphone. Nous posons toujours ces questions gratuitement avant de déclencher un diagnostic sur place (100 € TTC avec rapport officiel assurance).',
        },
      },
      {
        eyebrow: 'Tertiaire, boutiques & professions libérales',
        h2: 'Cassettes 4 voies et systèmes VRV/DRV pour les commerces, cabinets médicaux et bureaux salonnais',
        paragraphs: [
          'Pôle commercial et médical majeur entre Aix, Arles et l’Étang de Berre, Salon-de-Provence compte des centaines de boutiques le long des rues piétonnes de l’Horloge et des Frères-Kennedy, de cabinets médicaux, dentaires ou kinésithérapiques autour du boulevard de la République, ainsi que d’agences et bureaux tertiaires vers La Gandonne, Les Roquassiers et la route d’Arles. Dans un local recevant du public, un simple split mural sous-dimensionné braqué vers la salle d’attente ou la caisse crée un inconfort immédiat : courant d’air glacé sur la nuque d’un patient et zone étouffante à six mètres.',
          'Pour les surfaces commerciales et tertiaires équipées de dalles de faux-plafond 600 × 600 mm ou de plénums placo, nous dimensionnons des cassettes plafonnières 4 voies à soufflage périphérique 360° (Mitsubishi Electric, Daikin, Toshiba, Panasonic) ou des plafonniers grande portée. Le brassage par effet Coanda longe le plafond avant de redescendre doucement dans toute la pièce, compensant instantanément les apports thermiques liés à l’ouverture répétée de la porte d’entrée, aux vitrines plein soleil et à l’éclairage professionnel, tout en assurant un chauffage réactif dès l’ouverture à 8h en hiver.',
          'Sur le plan réglementaire, les chefs d’entreprise et gestionnaires salonnais sont directement concernés par le Décret n° 2020-912 du 28 juillet 2020 rendant obligatoire l’entretien périodique des systèmes thermodynamiques de 4 à 70 kW par un opérateur qualifié, complété au-delà de certains seuils de charge par le contrôle d’étanchéité F-Gas. Grâce à notre proximité à dix minutes de Salon, nous intervenons tôt le matin ou sur créneau convenu afin de ne jamais perturber vos consultations ou vos ventes, avec un forfait transparent à 180 € TTC par cassette 4 voies et une remise automatique de -20 % sur les ensembles multi-unités VRV / DRV.',
        ],
        figure: {
          src: '/images/cassette-ac.webp',
          alt: 'Cassette de climatisation plafonnière 4 voies installée et entretenue dans un local professionnel et commercial du bassin salonnais',
          caption:
            'Diffusion homogène à 360° par cassette 4 voies pour boutiques, cabinets médicaux et bureaux de Salon-de-Provence : confort sans courant d’air direct et entretien à 180 € TTC.',
        },
        imageSide: 'right',
        bullets: [
          'Forfait entretien Cassette 4 voies : 180 € TTC incluant nettoyage pompe de relevage, bac à condensats, turbine centrifuge et batterie.',
          'Remise -20 % appliquée sur les parcs tertiaires multi-unités VRV / DRV pour commerces, agences et plateaux de bureaux salonnais.',
          'Délivrance sous 15 jours de l’attestation réglementaire Cerfa exigée par votre bailleur commercial ou votre assureur multirisque.',
        ],
      },
      {
        eyebrow: 'Hygiène aéraulique & tarifs publics',
        h2: 'Entretien climatisation à Salon-de-Provence dès 156 € TTC : pourquoi rincer les filtres ne nettoie jamais la turbine',
        paragraphs: [
          'Dans la cuvette de Salon-de-Provence, une pompe à chaleur air-air travaille presque dix mois sur douze : en rafraîchissement continu lors des longues vagues de chaleur estivales (jusqu’à 23 jours consécutifs relevés par Météo-France durant l’été 2026), puis en chauffage quotidien dès les premiers coups de Mistral de novembre. Beaucoup d’utilisateurs consciencieux aspirent leurs pré-filtres tous les deux mois et pensent leur appareil propre. Pourtant, les particules microniques de poussière urbaine, de suies routières proches de l’échangeur A7/A54 et de pollens de platanes ou de cyprès traversent les mailles et viennent coller sur les ailettes humides de l’évaporateur.',
          'En mode froid, cette humidité de condensation descend dans le bac de récupération et forme avec les poussières un biofilm organique qui tapisse chaque aube de la turbine tangentielle de soufflage. Résultat physique : le rouleau tourne toujours à la même vitesse électrique, mais ses petites pales comblées de dépôt gras « patinent » dans l’air sans le projeter. Vous perdez jusqu’à 40 % de portée d’air, votre consommation électrique grimpe de 20 à 30 %, des odeurs de cave humide apparaissent à l’allumage et les boues finissent par boucher l’évacuation jusqu’au débordement d’eau sur votre parquet ou votre mur peint.',
          'Nos techniciens réalisent à Salon-de-Provence un véritable lavage intégral sous bâche étanche de collecte : dépose des carters, pulvérisation d’un détergent-désinfectant fongicide et bactéricide homologué pour le contact alimentaire/intérieur, rinçage basse pression de la turbine et du bac, test d’écoulement et relevé du différentiel de température (ΔT) soufflage/reprise. Et si vous venez d’acheter un appartement ou une villa dont les splits n’ont pas vu un professionnel depuis trois ou quatre ans, notre forfait curatif à la vapeur sèche haute température à 100 °C (192 € TTC) dissout thermiquement les croûtes de moisissures sans projection chimique agressive.',
        ],
        bullets: [
          'Mono-split préventif complet : 156 € TTC | Remise à neuf curative vapeur sèche 100 °C : 192 € TTC | Console basse : 165 € TTC.',
          'Bi-split : 270 € TTC | Tri-split : 380 € TTC | Gainable & vérification volets Airzone : 220 € TTC.',
          'PAC Air/Eau : 270 € TTC | Ballon thermodynamique : 174 € TTC | Entretien caisson & bouches VMC : 230 € TTC.',
          'Réservation directe en ligne 24h/24 à prix fixe TTC sans attente téléphonique, déplacement à Salon-de-Provence (13300) inclus.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Chantier & diagnostic réel • Salon-de-Provence (13300)',
      title: 'Intégration d’un gainable silencieux sans combles dans un T4 haussmannien proche du cours Gimon',
      sectorAndBuilding:
        'Appartement ancien traversant de 118 m² au 2e étage d’un immeuble en pierre de taille près du cours Gimon à Salon-de-Provence, plafonds à 3,25 m avec corniches moulurées et loggia technique donnant sur cour intérieure.',
      clientObservation:
        'Les propriétaires rénovaient entièrement l’appartement mais refusaient catégoriquement des splits muraux visibles au-dessus des boiseries du double séjour et craignaient de déranger les voisins de la cour intérieure par le bruit d’un groupe extérieur.',
      technicalDiagnosis:
        'Lors de notre visite technique avant fermeture des cloisons, nous avons relevé un couloir central de 6,80 m de long sur 1,35 m de large desservant le séjour, la cuisine et les trois chambres, ainsi qu’une loggia ventilée sur cour permettant de poser le groupe au sol derrière muret maçonné avec 7,5 m de liaison frigorifique.',
      solutionDelivered:
        'Pose d’une unité gainable compacte extra-plate (245 mm de hauteur) sur tiges filetées et silentblocs dans un faux-plafond acoustique limité au couloir, diffusion par grilles linéaires affleurantes au-dessus des portes avec régulation multizone Airzone, reprise filtrée grand format à ouverture aimantée pour l’accès maintenance, plots antivibratiles sous groupe extérieur et mise en service au vacuomètre.',
      artisanTakeaway:
        'Dans l’ancien salonnais, anticiper la visite du frigoriste avant l’intervention du plaquiste permet d’obtenir un confort gainable 100 % invisible sans toucher à une seule moulure historique.',
    },

    verifiedLocalReview: {
      author: 'Sébastien Perczak',
      context: 'Salon-de-Provence • Pose Pompe à Chaleur Gainable (Avis Google 5★)',
      text: "Équipe au top pour l'installation de notre pompe à chaleur gainable. Ponctuels, discrets et un chantier rendu impeccable. Conseils précieux pour l'utilisation et les économies d'énergie au quotidien.",
    },

    ctaTitle: 'Étude gainable ou split gratuite sur place, ou entretien immédiat à Salon-de-Provence',
    ctaSubtitle:
      'Basés à 10 minutes à Miramas, Maroan Gharib et son équipe se déplacent dans tous les quartiers de Salon (13300) pour chiffrer votre projet au juste prix ou entretenir votre installation à tarif public fixe.',

    nearbyCommunes: [
      { slug: 'pelissanne', name: 'Pélissanne', note: 'Commune limitrophe à l’est (5 min par D17)' },
      { slug: 'grans', name: 'Grans', note: 'Voisin direct à l’ouest le long de la Touloubre (5 min)' },
      { slug: 'lancon-provence', name: 'Lançon-Provence', note: 'Coteaux sud du bassin salonnais (8 min)' },
      { slug: 'miramas', name: 'Miramas', note: 'Siège & atelier Air G Énergie à 10 min' },
      { slug: 'eyguieres', name: 'Eyguières', note: 'Piémont des Alpilles au nord-ouest (10 min)' },
    ],

    relatedGuides: [
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Climatisation gainable multizone Airzone : fonctionnement, faux-plafond et budget réel',
      },
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Split, multisplit ou console : comparer Mitsubishi Electric, Daikin et Heiwa',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Décret 2020-912 : obligations légales d’entretien et attestation Cerfa dès 4 kW',
      },
      {
        slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
        title: 'Grille officielle 2026 des tarifs TTC d’entretien climatisation, gainable et PAC',
      },
    ],

    faq: [
      {
        q: 'Quelles démarches faut-il prévoir en copropriété à Salon-de-Provence (Michelet, Canourgues, centre) avant de poser une clim ?',
        a: 'Dès lors que le groupe extérieur est posé sur un balcon, une loggia ou une façade visible constituant une partie commune ou modifiant l’aspect extérieur de l’immeuble, l’accord préalable de l’assemblée générale des copropriétaires (et parfois une déclaration préalable en mairie en secteur protégé du centre ancien) est requis. Lors de notre visite gratuite, nous vous fournissons la fiche acoustique certifiée en dB(A), l’implantation masquée derrière garde-corps et la solution de gestion propre des condensats pour faciliter la validation par votre syndic.',
      },
      {
        q: 'Peut-on vraiment installer une climatisation gainable sans combles dans un appartement ancien autour des cours de Salon ?',
        a: 'Oui, c’est l’une de nos spécialités en rénovation urbaine. Lorsque le couloir central d’un appartement haussmannien ou bourgeois présente 2,85 m à 3,30 m sous plafond, nous créons un faux-plafond technique de 25 à 30 cm uniquement dans cette zone de circulation. L’unité extra-plate souffle latéralement au-dessus des portes de chaque chambre et du séjour sans abaisser vos plafonds moulurés, avec une trappe discrète conservant l’accès intégral pour la maintenance.',
      },
      {
        q: 'Pourquoi refusez-vous les poses « dos à dos » avec 60 cm de tube cuivre ou une boucle enroulée derrière le groupe extérieur ?',
        a: 'Parce que la plupart des constructeurs sérieux (Daikin, Mitsubishi Electric, Panasonic…) imposent une longueur minimale de liaison frigorifique — souvent 2 à 3 mètres selon la puissance — pour amortir les vibrations de détente du gaz et éviter un bourdonnement sourd la nuit dans la pièce. Quant aux couronnes verticales improvisées derrière le groupe, elles fragilisent le cuivre et peuvent piéger l’huile frigorifique : nous réalisons toujours un cheminement horizontal soigné conforme à la notice constructeur.',
      },
      {
        q: 'Combien coûte l’entretien annuel d’une climatisation ou d’un gainable à Salon-de-Provence (13300) ?',
        a: 'Nos tarifs TTC sont publics, fixes et incluent le déplacement dans tout Salon-de-Provence ainsi que l’attestation Cerfa conforme au Décret 2020-912 : 156 € TTC pour un mono-split préventif, 192 € TTC pour une décontamination curative à la vapeur sèche 100 °C, 165 € TTC pour une console, 180 € TTC pour une cassette 4 voies de commerce, 220 € TTC pour un gainable avec contrôle Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, et 380 € TTC pour un tri-split.',
      },
      {
        q: 'Quel budget global faut-il compter pour équiper une villa à Viougues, Bel-Air ou Lurian en gainable multizone ?',
        a: 'Pour une villa salonnaise de 100 à 160 m² équipée d’un gainable réversible complet (groupe extérieur Inverter haute efficacité, unité intérieure, réseau de gaines isolées et suspendues, grilles de soufflage et de reprise dimensionnée, plénum motorisé Airzone ou Koolnova avec thermostats pièce par pièce et mise en service au vacuomètre), l’investissement constaté chez Air G Énergie se situe généralement entre 10 000 € et 20 000 € TTC selon le nombre de zones et l’accessibilité.',
      },
      {
        q: 'Sous quel délai intervenez-vous à Salon-de-Provence en cas de panne ou de code erreur sur ma climatisation ?',
        a: 'Notre atelier étant situé à seulement 10 minutes à Miramas, nous sommes particulièrement réactifs sur Salon. Dès votre appel au 04 13 41 49 01, un frigoriste réalise gratuitement avec vous un pré-diagnostic téléphonique de 5 minutes (code défaut, disjoncteur, mode, dégivrage) pour vous dépanner sans frais si c’est possible. Si une intervention instrumentée sur site s’impose, notre forfait diagnostic complet avec rapport officiel pour votre assurance est fixé à 100 € TTC.',
      },
    ],
  },

  pelissanne: {
    slug: 'pelissanne',
    name: 'Pélissanne',
    zip: '13330',
    sectorLabel: 'Bassin Salonnais & Crau',
    travelTime: '14 min depuis Miramas (via Salon / D17)',
    isMajorPole: true,
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Gainable Étage, Airzone & Pollens à Pélissanne (13330)',
    metaDesc:
      'Villas R+1 aux Enjouvènes et Plan de Clavel à Pélissanne (13330) : couplage plancher chauffant + gainable Airzone, filtration AirQ et entretien dès 156 €.',
    heroEyebrow: 'Vallée de la Touloubre & Massif des Costes • Frigoriste à 14 min',
    h1: 'Villas Familiales de Pélissanne (13330) : Gainable d’Étage Airzone, Équilibrage Aéraulique & Filtration Pollens',
    summaryCapsule:
      'À 14 minutes de notre atelier de Miramas (SIREN 909 266 256), Air G Énergie (+215 avis Google 5/5, Expert Vérifié Gainable.fr, attestation de capacité fluides frigorigènes et garantie décennale) accompagne les propriétaires de Pélissanne (13330 — Les Enjouvènes, Plan de Clavel, Saint-Laurent, bords de la Touloubre, centre ancien place Cabardel et coteaux vers La Barben et Aurons) pour le couplage plancher chauffant + gainable d’étage Airzone, l’équilibrage aéraulique précis en Pascals, la filtration des pollens des Costes et la maintenance dès 156 € TTC.',
    intro:
      'Traversée par le ruban frais de la Touloubre et adossée aux premiers reliefs boisés du massif des Costes en direction d’Aurons et de La Barben, Pélissanne s’est imposée comme l’une des communes résidentielles les plus recherchées du Pays Salonnais. Des quartiers verdoyants des Enjouvènes, du Plan de Clavel et de Saint-Laurent jusqu’aux ruelles en pierre entourant la place Cabardel et le moulin Jean-Bertrand, l’habitat pélissannais se compose majoritairement de villas familiales soignées, souvent bâties sur deux niveaux ou en demi-niveaux entourés de pins, de cyprès et d’oliviers.',
    introSecond:
      'Abritée des brises de l’Étang de Berre par les collines de Lançon, la cuvette de Pélissanne concentre la chaleur dès la fin mai et subit au printemps d’intenses épisodes polliniques descendus des Costes. Sur le terrain, nous rencontrons quotidiennement deux profils de propriétaires pélissannais : ceux dont la villa possède un excellent plancher chauffant au rez-de-chaussée mais des chambres d’étage invivables à 29 °C l’été, et ceux qui ont fait poser un gainable par un généraliste et subissent depuis des sifflements dans les grilles ou un manque d’air dans la suite parentale. Notre métier d’artisan aéraulicien et frigoriste consiste à calculer ce que d’autres improvisent.',

    heroFigure: {
      src: '/images/seo-2027/pelissanne-villa-etage-plancher-gainable.webp',
      alt: 'Villa provençale à étage à Pélissanne combinant plancher chauffant au rez-de-chaussée et climatisation gainable Airzone dans les chambres',
      caption:
        'Configuration hybride idéale dans les villas R+1 de Pélissanne (Enjouvènes, Plan de Clavel) : plancher hydraulique conservé en bas et gainable multizone Airzone sous combles à l’étage.',
    },

    keyMetrics: [
      { label: 'Temps d’accès atelier', value: '14 min depuis Miramas' },
      { label: 'Architecture phare 13330', value: 'Duo Plancher RDC + Gainable R+1' },
      { label: 'Maîtrise aéraulique', value: 'Réglage courbe Pa & reprise libre' },
      { label: 'Entretien tarif public', value: 'Split 156 € • Gainable 220 € • PAC 270 €' },
    ],

    subpageHooks: {
      gainableTitle: 'Gainable Multizone Airzone & Équilibrage Aéraulique à Pélissanne (13330)',
      gainableSummary:
        'Étude aéraulique complète pour villas plain-pied ou R+1 des Enjouvènes et de Saint-Laurent : calcul de reprise en surface libre, réglage de pression statique et option AirQ anti-pollens.',
      entretienTitle: 'Entretien Climatisation, Gainable Airzone & PAC Air/Eau à Pélissanne',
      entretienSummary:
        'Maintenance annuelle certifiée Décret 2020-912 avec contrôle ΔT, lavage turbine et vérification des volets motorisés : mono-split 156 € TTC, gainable 220 € TTC, PAC Air/Eau 270 € TTC.',
    },

    localTable: {
      title: 'Configurations thermiques rencontrées par Air G Énergie à Pélissanne (13330)',
      subtitle:
        'Analyse comparative selon l’architecture de votre maison pélissannaise, son système de chauffage existant et son exposition végétale.',
      headers: [
        'Secteur de Pélissanne & bâti',
        'Problématique thermique ou confort',
        'Solution d’ingénierie Air G Énergie',
        'Budget pose ou forfait entretien TTC',
      ],
      rows: [
        [
          'Villas R+1 récentes ou années 2000 (Plan de Clavel, Les Enjouvènes)',
          'Plancher chauffant parfait l’hiver au RDC, mais étage des chambres étouffant l’été sous les tuiles',
          'Maintien du plancher chauffant en bas + pose d’un gainable Airzone 3 ou 4 zones dans les combles de l’étage (et appoint séjour si souhaité)',
          'Gainable sur mesure : 10 000 € à 20 000 € TTC • Entretien PAC + Gainable sur devis groupé',
        ],
        [
          'Grandes villas plain-pied sous pinède (axe La Barben, route d’Aurons, Saint-Laurent)',
          'Surchauffe uniforme des 120–160 m² + fortes allergies familiales aux pollens de cyprès et de pins au printemps',
          'Gainable intégral 5 à 6 zones Airzone ou Koolnova avec modules Airzone AirQ Sensor & AirQ Box intégrés au plénum',
          'Gainable multizone : 10 000 € à 20 000 € TTC • Entretien annuel Gainable : 220 € TTC',
        ],
        [
          'Gainables existants bruyants ou mal équilibrés (tous lotissements 13330)',
          'Sifflement aux bouches quand 2 chambres ferment, ou chambre du fond qui ne refroidit jamais',
          'Audit aéraulique : redimensionnement de la reprise en surface libre, détalonnage portes et paramétrage précis de la pression statique (Pa)',
          'Reprogrammation & réglage thermostat / Airzone : 200 € TTC • Diagnostic complet : 100 € TTC',
        ],
        [
          'Maisons de village en pierre (Place Cabardel, bords de Touloubre, centre ancien)',
          'Zéro combles accessibles, murs porteurs épais et cours intérieures étroites proches des voisins',
          'Consoles basses double flux remplaçant les convecteurs ou splits compacts ultra-silencieux (Daikin Stylish/Perfera, Mitsubishi MSZ-AY/LN)',
          'Entretien console : 165 € TTC • Mono-split : 156 € TTC • Vapeur 100 °C : 192 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Spécialité villas R+1 pélissannaises',
        h2: 'Conserver son plancher chauffant au rez-de-chaussée et installer un gainable Airzone à l’étage : l’alliance gagnante',
        paragraphs: [
          'Dans les quartiers pavillonnaires des Enjouvènes, du Plan de Clavel ou de Saint-Laurent à Pélissanne, de nombreuses maisons familiales construites entre 1995 et aujourd’hui sont équipées d’un plancher chauffant hydraulique au rez-de-chaussée (alimenté par une pompe à chaleur air-eau ou une chaudière) et de simples radiateurs électriques dans les chambres de l’étage. En hiver, le confort du rez-de-chaussée est irréprochable ; mais dès le mois de juin, la chaleur monte par la cage d’escalier et s’ajoute au rayonnement des tuiles pour piéger 28 à 30 °C dans les chambres d’enfants à 22h30.',
          'Faut-il pour autant tout casser ou condamner son plancher chauffant ? Absolument pas. En tant que frigoristes et plombiers-chauffagistes, nous conseillons à Pélissanne une approche hybride pleine de bon sens : vous conservez l’inertie douce de votre plancher chauffant au rez-de-chaussée pour l’hiver, et nous logeons une unité gainable compacte dans les combles perdus de l’étage avec un plénum motorisé Airzone desservant chaque chambre et le bureau. Et si votre séjour du bas manque de fraîcheur en juillet-août — car un plancher dit « rafraîchissant » reste limité par le point de rosée pour ne pas condenser sur le carrelage — nous pouvons soit prévoir une descente aéraulique discrète dans un placard d’étage pour souffler au salon, soit associer un split design dédié à la pièce de vie.',
          'Côté budget, nous jouons cartes sur table dès le premier rendez-vous. Chez Air G Énergie, une installation gainable multizone complète réalisée dans les règles de l’art se situe généralement entre 10 000 € et 20 000 € TTC selon que l’on traite uniquement un étage de trois chambres ou une villa entière de 150 m² en six zones, selon la gamme retenue (Mitsubishi Electric, Daikin, Heiwa, Atlantic, Panasonic) et selon l’accessibilité de la charpente. Cet investissement supprime vos vieux convecteurs d’étage l’hiver, offre un sommeil parfait l’été et valorise durablement votre patrimoine immobilier à Pélissanne.',
        ],
        figure: {
          src: '/images/real-thermostat-airzone.webp',
          alt: 'Thermostat mural connecté Airzone installé par Air G Énergie permettant de régler au demi-degré près chaque chambre d’une villa',
          caption:
            'Pilotage pièce par pièce Airzone dans une villa familiale : 24,5 °C au salon, 21 °C dans la chambre parentale et coupure automatique des pièces inoccupées.',
        },
        imageSide: 'right',
        bullets: [
          'Étude thermique préalable tenant compte de vos projets d’isolation (soufflage de laine en combles ou menuiseries prévus sous 6 à 12 mois).',
          'Possibilité de gainable hydraulique sur réseau d’eau glacée/chaude lorsque la PAC air-eau existante et le calorifugeage anti-condensation s’y prêtent.',
          'Pilotage unifié sur smartphone via Airzone Cloud avec programmation horaire différenciée semaine / week-end.',
        ],
      },
      {
        eyebrow: 'Aéraulique de précision & silence nocturne',
        h2: 'Reprise libre, détalonnage et pression statique (Pa) : pourquoi tant de gainables soufflent mal ou sifflent',
        paragraphs: [
          'La climatisation gainable est surnommée à juste titre la « Rolls du confort », mais une Rolls dont on néglige les calculs aérauliques devient vite bruyante ou inefficace. Tout repose sur une loi physique simple que nous expliquons volontiers à nos clients de Pélissanne : la puissance sensible transportée par l’air répond à la relation P ≈ 0,34 × Q (débit en m³/h) × ΔT (écart de température). Pour rafraîchir efficacement un séjour vitré plein sud sans projeter un jet glacial désagréable, l’unité doit brasser un volume d’air précis — souvent entre 800 et 1 400 m³/h — qui doit impérativement pouvoir revenir vers la machine !',
          'L’erreur numéro un que nous corrigeons lors de nos diagnostics concerne la grille de reprise dans le couloir. Un installateur pressé découpe une grille nominale de 600 × 400 mm en pensant disposer de 0,24 m² d’ouverture : en réalité, une fois retranchés le cadre, l’inclinaison des ailettes porte-filtre et la perte de charge du média filtrant, la surface libre réelle tombe presque de moitié ! L’air accélère alors brutalement à travers la grille en générant un bruit d’aspiration permanent, exactement comme un aspirateur dont on bouche à moitié le tube. De même, si les portes des chambres ne sont pas détalonnées (1,5 à 2 cm sous porte) ou équipées d’un transfert acoustique, fermer la porte la nuit met la chambre en légère surpression et bloque l’entrée de l’air frais.',
          'Le second secret réside dans le réglage de la pression statique disponible du ventilateur, exprimée en Pascals (Pa). Lorsqu’un système Airzone ferme trois volets motorisés sur cinq parce que les chambres ont atteint leur consigne, la résistance aéraulique du réseau change instantanément. Sur une intervention récente en villa, le client se plaignait d’un manque de souffle dans les chambres éloignées : après mesure des longueurs de gaines, des coudes et lecture de la courbe aéraulique constructeur, nous avons paramétré la pression statique disponible à 140 Pa — valeur issue du calcul réel de ce réseau précis, et non un chiffre magique à plaquer au hasard car surgonfler aveuglément la pression sur un réseau court créerait des sifflements insupportables aux volets !',
        ],
        figure: {
          src: '/images/city-gainable/img-2.webp',
          alt: 'Intégration soignée de diffuseurs de climatisation gainable au plafond d’une maison contemporaine du secteur de Pélissanne',
          caption:
            'Implantation des grilles double déflexion près des baies vitrées sans jamais souffler directement sur le lit ou le canapé, avec reprise centrale calibrée en surface libre.',
        },
        imageSide: 'left',
        highlightBox: {
          title: 'Votre gainable actuel siffle ou manque de débit à Pélissanne ?',
          text: 'Avant d’accuser le compresseur ou de remplacer l’appareil, demandez notre intervention de reprogrammation et d’équilibrage thermostat / plénum Airzone (forfait 200 € TTC) ou un diagnostic aéraulique complet (100 € TTC) : un simple ajustement de courbe en Pascals et un contrôle des gaines écrasées transforment souvent l’installation.',
        },
      },
      {
        eyebrow: 'Massif des Costes, cyprès & pins',
        h2: 'Allergies printanières à Pélissanne : distinguer filtration gainable, Airzone AirQ et renouvellement VMC',
        paragraphs: [
          'Quiconque habite Pélissanne, entre les haies de cyprès coupe-vent de la plaine, les pinèdes montant vers La Barben et Aurons et les oliveraies des Costes, connaît le nuage jaune qui recouvre les terrasses et les voitures de février à juin. Pour les enfants et adultes allergiques aux pollens de cupressacées, de pins, d’oliviers ou de graminées, aérer grand ouvert l’après-midi par jour de Mistral revient à faire entrer les allergènes directement sur la literie.',
          'Sur un réseau gainable neuf ou compatible, l’écosystème Airzone AirQ apporte une réponse technique documentée et très appréciée de nos clients pélissannais, à condition d’en expliquer honnêtement le rôle exact. Nous distinguons toujours quatre fonctions complémentaires : la mesure, la filtration mécanique, le traitement par ionisation et le renouvellement d’air neuf. Le capteur mural AirQ Sensor surveille en continu dans l’application Airzone Cloud le taux de CO₂, l’humidité relative, les composés organiques volatils (COV) et les particules fines PM₂,₅ / PM₁₀. Associé au plénum de soufflage, le module AirQ Box diffuse par ionisation bipolaire contrôlée des ions qui agglomèrent les particules fines, poussières, pollens en suspension et odeurs afin qu’elles soient plus facilement piégées.',
          'En artisans rigoureux, nous tenons toutefois un discours sans surpromesse marketing : un module AirQ Box n’est pas un appareil médical stérilisateur anti-virus et ne remplace jamais l’apport d’oxygène neuf assuré par votre VMC ! De même, nous déconseillons formellement aux bricoleurs de plaquer un filtre épais de très haute classe type HEPA derrière une grille de reprise résidentielle non prévue à cet effet : la perte de charge supplémentaire étoufferait le débit d’air de l’unité intérieure, ferait givrer la batterie en été et grillerait prématurément le moteur de ventilation.',
        ],
        bullets: [
          'Entretien trimestriel simple par l’occupant : dépoussiérage ou lavage à l’eau tiède du filtre de reprise tous les 3 mois environ.',
          'Option AirQ Sensor + AirQ Box chiffrée en toute transparence lors de votre étude gainable à Pélissanne si le foyer compte des personnes sensibles.',
          'Contrôle systématique de la libre circulation entre entrées d’air des menuiseries et bouches d’extraction VMC pour un air sain toute l’année.',
        ],
      },
      {
        eyebrow: 'Centre ancien & maintenance annuelle',
        h2: 'Maisons de la place Cabardel et entretien certifié dès 156 € TTC sur tout Pélissanne',
        paragraphs: [
          'Dans le cœur historique de Pélissanne, autour de la place Cabardel, du beffroi, de la rue Carnot et des berges de la Touloubre, l’architecture de maisons de village étroites sur deux ou trois étages sans combles continus appelle d’autres solutions que le gainable. Nous y installons avec grand soin des consoles basses double flux — remarquables en rénovation pour reprendre exactement l’emplacement d’un ancien radiateur électrique sous fenêtre et chauffer dès le ras du sol en hiver — ou des splits muraux compacts aux finitions mates (Daikin Emura/Stylish, Mitsubishi MSZ-LN ou MSZ-AY), raccordés en respectant scrupuleusement les longueurs minimales de cuivre constructeur et le tirage au vide profond.',
          'Une fois votre équipement en service, sa longévité et sa sobriété électrique dépendent directement de son hygiène interne. Si le Décret n° 2020-912 fixe l’obligation légale maximale à deux ans pour les systèmes de 4 à 70 kW avec remise d’attestation Cerfa, l’utilisation bi-saisonnière à Pélissanne (froid continu de juin à septembre + chauffage de novembre à mars au contact des pollens des Costes) rend la visite annuelle indispensable pour éviter les 20 à 30 % de surconsommation d’une turbine encrassée.',
          'Contrairement aux sociétés qui masquent leurs prix derrière un formulaire de rappel commercial, Air G Énergie affiche publiquement l’intégralité de sa grille TTC déplacement compris à Pélissanne (13330). Lors de l’entretien d’un gainable à 220 € TTC, notre frigoriste monte dans vos combles ou ouvre la trappe technique, mesure le ΔT soufflage/reprise avant et après nettoyage, désinfecte l’échangeur et le bac à condensats, teste le bon fonctionnement de chaque volet motorisé Airzone, resserre les connexions électriques hors tension et vérifie l’absence d’intrusion d’insectes dans le groupe extérieur.',
        ],
        figure: {
          src: '/images/maintenance/img-2.webp',
          alt: 'Technicien frigoriste Air G Énergie effectuant l’entretien annuel minutieux et le contrôle technique d’une climatisation en villa',
          caption:
            'Maintenance préventive et curative à Pélissanne : nettoyage complet batterie et turbine, test d’évacuation des condensats, mesure du ΔT et attestation Cerfa sous 15 jours.',
        },
        imageSide: 'right',
        bullets: [
          'Splits & consoles : Mono-split préventif 156 € TTC | Curatif vapeur sèche 100 °C 192 € TTC | Console 165 € TTC | Bi-split 270 € TTC | Tri-split 380 € TTC.',
          'Gainable & régulation : Entretien complet Gainable & Airzone 220 € TTC | Reprogrammation thermostat / gainable 200 € TTC.',
          'Hydraulique & ventilation : Entretien PAC Air/Eau 270 € TTC | Ballon thermodynamique 174 € TTC | Entretien VMC simple ou double flux 230 € TTC.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain résolu • Pélissanne — Les Enjouvènes (13330)',
      title: 'Équilibrage aéraulique à 140 Pa et suppression des sifflements sur un gainable 5 zones',
      sectorAndBuilding:
        'Villa familiale R+1 de 142 m² dans le secteur des Enjouvènes à Pélissanne, équipée deux ans plus tôt par un tiers d’un gainable 10 kW en combles avec plénum motorisé 5 zones.',
      clientObservation:
        'Dès que deux chambres atteignaient leur température la nuit et fermaient leurs volets motorisés, un sifflement aigu réveillait les enfants dans la troisième chambre, tandis que la suite parentale en bout de réseau restait à 26,5 °C.',
      technicalDiagnosis:
        'L’inspection en combles a mis en évidence trois défauts typiques : une gaine souple de diamètre 160 mm écrasée par un coude à 90° trop serré vers la suite parentale, une grille de reprise centrale trop petite dont le filtre colmaté bridait la surface libre, et une pression statique laissée au réglage usine bas sans adaptation à la longueur réelle du réseau.',
      solutionDelivered:
        'Reprise de la suspension de la gaine terminale à grand rayon de courbure, remplacement du caisson de reprise par une grille haute section libre avec porte-filtre accessible, détalonnage de deux portes de chambres à 18 mm et paramétrage de la pression statique disponible à 140 Pa conformément à la courbe ventilateur constructeur et aux pertes de charge mesurées.',
      artisanTakeaway:
        'Un gainable qui souffle mal n’est presque jamais une machine défectueuse : c’est un réseau aéraulique dont on a oublié de calculer la reprise et d’ajuster la courbe en Pascals.',
    },

    ctaTitle: 'Besoin d’un chiffrage gainable R+1, d’un réglage Airzone ou d’un entretien à Pélissanne ?',
    ctaSubtitle:
      'Nos frigoristes arrivent en 14 minutes depuis Miramas : planifiez votre étude thermique gratuite à domicile ou réservez en direct votre créneau d’entretien annuel à prix fixe TTC.',

    nearbyCommunes: [
      { slug: 'salon-de-provence', name: 'Salon-de-Provence', note: 'Commune limitrophe à l’ouest (5 min)' },
      { slug: 'lancon-provence', name: 'Lançon-Provence', note: 'À 8 min au sud vers Sibourg' },
      { slug: 'lambesc', name: 'Lambesc', note: 'À 12 min à l’est par le massif des Costes (D15)' },
      { slug: 'la-fare-les-oliviers', name: 'La Fare-les-Oliviers', note: 'Liaison sud-est vers la vallée de l’Arc' },
      { slug: 'grans', name: 'Grans', note: 'Vallée aval de la Touloubre à 10 min' },
    ],

    relatedGuides: [
      {
        slug: 'reprise-air-pression-statique-gainable-souffle-mal',
        title: 'Reprise d’air et pression statique (Pa) : pourquoi un gainable siffle ou souffle mal',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Gainable multizone Airzone en villa : fonctionnement, combles et budget 10 000–20 000 €',
      },
      {
        slug: 'entretien-pompe-a-chaleur-air-eau-bouches-du-rhone',
        title: 'Entretien PAC Air/Eau et complémentarité avec un plancher chauffant en Provence',
      },
      {
        slug: 'entretien-climatisation-gainable-airzone-combles',
        title: 'Comment entretenir un gainable Airzone en combles : filtres, condensats et ΔT',
      },
    ],

    faq: [
      {
        q: 'Ma villa à Pélissanne a déjà un plancher chauffant au rez-de-chaussée : comment climatiser l’étage sans doublon coûteux ?',
        a: 'C’est l’une des meilleures configurations techniques qui soient ! Vous gardez votre plancher chauffant hydraulique au rez-de-chaussée pour l’hiver, et nous installons un gainable multizone Airzone dans les combles de l’étage pour chauffer et rafraîchir indépendamment chaque chambre. Si le séjour du bas surchauffe aussi en juillet-août, nous étudions soit une bouche dédiée descendant par un coffrage discret, soit un monosplit silencieux en complément.',
      },
      {
        q: 'Quel budget réel faut-il prévoir pour une climatisation gainable complète à Pélissanne (13330) ?',
        a: 'Selon qu’il s’agit d’équiper uniquement un coin nuit d’étage (3 zones) ou l’intégralité d’une villa de 120 à 170 m² (5 à 7 zones régulées Airzone ou Koolnova), avec le choix de la marque (Daikin, Mitsubishi Electric, Heiwa, Atlantic, Panasonic) et les travaux de diffusion, l’enveloppe complète posée et mise en service chez Air G Énergie se situe entre 10 000 € et 20 000 € TTC.',
      },
      {
        q: 'Faut-il régler tous les gainables à 140 Pa de pression statique pour qu’ils soufflent mieux ?',
        a: 'Non, surtout pas au hasard ! La valeur de 140 Pa correspondait au point de fonctionnement exact calculé d’après la courbe ventilateur et les pertes de charge d’une villa précise à long réseau. Sur un réseau court à gaines larges, monter aveuglément à 140 Pa provoquerait une survitesse d’air et du bruit dans les chambres. Chaque gainable doit être paramétré sur mesure lors de la mise en service ou d’un forfait réglage (200 € TTC).',
      },
      {
        q: 'Les options Airzone AirQ Box et AirQ Sensor sont-elles efficaces contre les pollens des Costes à Pélissanne ?',
        a: 'Oui, en complément d’un filtre de reprise propre et d’une VMC fonctionnelle. Installé dans la maison, l’AirQ Sensor mesure en temps réel particules fines (PM2.5/PM10), COV, CO₂ et humidité, tandis que l’AirQ Box intégré au plénum utilise l’ionisation pour réduire les poussières et pollens (cyprès, pins, oliviers) en suspension dans l’air brassé — sans perte de charge excessive sur le ventilateur.',
      },
      {
        q: 'Quels sont vos tarifs TTC d’entretien à Pélissanne et vers la route d’Aurons ou de La Barben ?',
        a: 'Nos tarifs fixes TTC incluent le déplacement sur toute la commune de Pélissanne (13330) et la remise de l’attestation Cerfa Décret 2020-912 : 156 € TTC pour un mono-split préventif, 192 € TTC en curatif vapeur sèche 100 °C, 165 € TTC pour une console, 220 € TTC pour un gainable avec Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 174 € TTC pour un ballon thermodynamique et 230 € TTC pour une VMC.',
      },
      {
        q: 'À quel rythme dois-je nettoyer moi-même le filtre de mon gainable entre deux visites annuelles Air G Énergie ?',
        a: 'À Pélissanne, nous recommandons d’ouvrir votre grille de reprise centrale environ tous les 3 mois (notamment fin mai après la grosse saison des pollens de pins et de cyprès, puis fin septembre après l’été) pour aspirer et rincer le filtre lavable à l’eau claire, bien le sécher avant remise en place, puis de nous confier la révision technique annuelle complète en combles (220 € TTC).',
      },
    ],
  },

  'lancon-provence': {
    slug: 'lancon-provence',
    name: 'Lançon-Provence',
    zip: '13680',
    sectorLabel: 'Bassin Salonnais & Crau',
    travelTime: '14 min depuis Miramas (D19 / D113)',
    isMajorPole: true,
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Réseaux Combles, Mistral & Clim à Lançon-Provence (13680)',
    metaDesc:
      'Du village perché au Val de Sibourg à Lançon-Provence (13680) : ingénierie des gaines en combles à +55 °C, pose anti-Mistral et entretien dès 156 € TTC.',
    heroEyebrow: 'Piton Calcaire, Garrigues & Val de Sibourg • Atelier à 14 min',
    h1: 'Ingénierie Climatique à Lançon-Provence & Val de Sibourg : Combles Surchauffés, Tenue au Mistral & Entretien',
    summaryCapsule:
      'À 14 minutes de notre atelier de Miramas (SIREN 909 266 256), Maroan Gharib et les frigoristes Air G Énergie (+215 avis Google 5/5, Expert Vérifié Gainable.fr, capacité fluides frigorigènes et garantie décennale) interviennent sur l’ensemble du vaste territoire de Lançon-Provence (13680 — bourg historique perché, Les Baïsses, Le Pommier, Bel-Air, Boucasson, domaines viticoles et hameau du Val de Sibourg) pour concevoir des réseaux gainables Airzone isolés contre les combles à +55 °C, ancrer durablement vos groupes face au Mistral et assurer l’entretien certifié dès 156 € TTC.',
    intro:
      'Avec plus de six mille huit cents hectares étirés entre les collines dominant l’Étang de Berre, le piton rocheux des ruines du château et les pinèdes orientales du Val de Sibourg à la frontière de Coudoux, Lançon-Provence est l’une des communes les plus étendues et les plus contrastées du Pays Salonnais. On y passe en quelques kilomètres des maisons en pierre calcaire serrées autour des remparts anciens aux grands lotissements pavillonnaires des Baïsses, du Pommier ou de Bel-Air, sans oublier les bastides et domaines viticoles isolés au milieu des garrigues de thym et d’oliviers.',
    introSecond:
      'Ce relief dégagé sur plateau calcaire soumet les habitations lançonnaises à une double contrainte physique redoutable pour une climatisation mal posée. En été, l’absence d’ombre portée fait monter l’air sous les tuiles canal des combles perdus à plus de 55 °C dès 13h, mettant à rude épreuve l’isolation des gaines aérauliques. En hiver, le Mistral balaye de plein fouet le plateau de Sibourg et les crêtes des Baïsses, refroidissant brutalement les façades nord-ouest et sollicitant les cycles de dégivrage des pompes à chaleur. Chez Air G Énergie, chaque chantier lançonnais est dimensionné et mis en œuvre pour encaisser ces deux extrêmes sans broncher.',

    heroFigure: {
      src: '/images/seo-2027/lancon-combles-isolation-gaines-tendues.webp',
      alt: 'Réseau de gaines aérauliques sur-isolées et tendues sans écrasement dans les combles d’une villa à Lançon-Provence par Air G Énergie',
      caption:
        'Ingénierie des combles perdus sous tuiles canal à Lançon-Provence : gaines isolées tendues en courbe douce, colliers étanches et unité suspendue sur silentblocs.',
    },

    keyMetrics: [
      { label: 'Couverture 13680', value: 'Bourg, Baïsses & Val de Sibourg (0 € sup.)' },
      { label: 'Liaison depuis Miramas', value: '14 min par D113 / D19' },
      { label: 'Spécialité combles +55 °C', value: 'Gaines tendues isolées & silentblocs' },
      { label: 'Maintenance TTC fixe', value: 'Split 156 € • Vapeur 192 € • Gainable 220 €' },
    ],

    subpageHooks: {
      gainableTitle: 'Gainable Multizone en Combles Chauffés à +55 °C à Lançon & Val de Sibourg',
      gainableSummary:
        'Pose sous charpente fermettes aux Baïsses, Pommier et Sibourg : gaines sur-isolées tendues sans coudes écrasés, plénums étanches Airzone/Koolnova et accès maintenance réservé.',
      entretienTitle: 'Entretien Climatisation & Dépoussiérage Calcaire à Lançon-Provence (13680)',
      entretienSummary:
        'Nettoyage complet échangeur extérieur exposé aux poussières calcaires du plateau, désinfection turbine ou vapeur 100 °C et Cerfa Décret 2020-912 dès 156 € TTC.',
    },

    localTable: {
      title: 'Solutions climatiques adaptées aux micro-secteurs de Lançon-Provence (13680)',
      subtitle:
        'Grille d’analyse terrain de nos frigoristes tenant compte de l’exposition au Mistral, de la nature des toitures et de l’éloignement des hameaux.',
      headers: [
        'Secteur lançonnais & habitat',
        'Contrainte thermique, éolienne ou poussières',
        'Mise en œuvre recommandée par Air G Énergie',
        'Repères tarifaires TTC (déplacement inclus)',
      ],
      rows: [
        [
          'Villas pavillonnaires (Les Baïsses, Le Pommier, Bel-Air, Boucasson)',
          'Combles perdus à fermettes atteignant +55 °C en juillet-août, risque élevé de pertes thermiques et de condensation sur gaines bas de gamme',
          'Gainable multizone Airzone (4 à 6 zones) avec gaines sur-isolées suspendues, plénums étanchéifiés au mastic/bande alu et reprise centrale calibrée',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien annuel : 220 € TTC',
        ],
        [
          'Hameau & pinèdes du Val de Sibourg (axe Coudoux / D10)',
          'Amplitude thermique marquée, fortes rafales sur le plateau et dépôts printaniers abondants de pollens de pins et poussières blanches',
          'Gainable Airzone avec option AirQ Box ou multisplit Inverter haut rendement (SCOP > 4,5) + nettoyage annuel approfondi des batteries',
          'Bi-split entretien : 270 € TTC • Tri-split : 380 € TTC • Gainable : 220 € TTC',
        ],
        [
          'Village historique perché (autour du château, ruelles anciennes)',
          'Maisons en pierre sur plusieurs niveaux étroits sans combles, façades soumises aux règles esthétiques et au vent',
          'Consoles basses double flux en remplacement de convecteurs ou splits muraux compacts avec groupe abrité en cour ou toiture-terrasse discrète',
          'Entretien console : 165 € TTC • Mono-split : 156 € TTC • Vapeur 100 °C : 192 € TTC',
        ],
        [
          'Domaines viticoles, chais climatisés & bastides rurales (plaine et garrigue)',
          'Longues liaisons frigorifiques, exposition plein vent nord-ouest, alimentation parfois en bout de ligne ou triphasée',
          'Pompes à chaleur grande puissance Mitsubishi Electric / Daikin sur dalle béton lestée anti-Mistral, contrôle azote et appoint R32 pesé au gramme',
          'Entretien PAC Air/Eau : 270 € TTC • Diagnostic panne & rapport : 100 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Ingénierie sous toiture provençale',
        h2: 'Combles perdus à +55 °C l’été à Lançon : isolation des gaines, tension sans écrasement et suspension sur silentblocs',
        paragraphs: [
          'Dans les villas des Baïsses, du Pommier, de Bel-Air ou du Val de Sibourg, tout se joue là où le propriétaire ne monte presque jamais : sous la charpente des combles perdus. En plein mois de juillet à Lançon-Provence, sous des tuiles canal chauffées à blanc du matin au soir, la température de l’air dans le comble non ventilé grimpe couramment entre 50 °C et 58 °C, alors même que l’air soufflé à l’intérieur de vos gaines circule à 14 °C ou 15 °C ! Cet écart thermique de plus de quarante degrés pardonne zéro bricolage : si un poseur utilise de la gaine souple premier prix à faible épaisseur de laine de verre ou laisse une déchirure sur le pare-vapeur au niveau d’un piquage, deux phénomènes destructeurs apparaissent immédiatement.',
          'D’abord, votre air frais se réchauffe de trois à quatre degrés avant même d’atteindre la grille de la chambre en bout de maison, forçant le compresseur à tourner à plein régime pour un résultat décevant. Pis encore, l’air brûlant et humide du comble condense au contact de la paroi froide mal isolée, créant à terme des auréoles jaunâtres sur votre plafond en plaques de plâtre ! Chez Air G Énergie, nous mettons en œuvre des conduits aérauliques à isolation renforcée haute densité, emmanchés sur les viroles des plénums de soufflage et de reprise avec double serrage mécanique et étanchéité intégrale au ruban aluminium haute tenue thermique.',
          'Tout aussi décisive est la géométrie mécanique du réseau. Une gaine souple jetée en vrac à même la laine soufflée en formant des « S » paresseux ou écrasée derrière une contrefiche de fermette perd jusqu’à 50 % de son débit aéraulique par pertes de charge singulières. Nos compagnons tendent et suspendent chaque artère par sangles larges afin de dessiner des courbes amples et fluides, suspendent l’unité intérieure sur tiges filetées découplées par silentblocs caoutchouc pour qu’aucune vibration ne descende dans l’ossature métallique du plafond des chambres, et aménagent un platelage d’accès sécurisé jusqu’au filtre, au bac à condensats et au boîtier électronique.',
        ],
        figure: {
          src: '/images/real-gainable-ducts-attic.webp',
          alt: 'Pose professionnelle d’un réseau de climatisation gainable suspendu et isolé sous charpente de combles perdus par Air G Énergie',
          caption:
            'Réseau gainable en combles réalisé dans les règles de l’art : conduits isolés maintenus hors compression, rayons de courbure ouverts et accès permanent aux organes de maintenance.',
        },
        imageSide: 'right',
        bullets: [
          'Zéro gaine écrasée ni coude pincé à 90° : préservation intégrale du débit sensible (P ≈ 0,34 × Q × ΔT) jusqu’aux chambres les plus éloignées.',
          'Étanchéité soignée des plénums motorisés Airzone ou Koolnova pour interdire toute aspiration d’air poussiéreux à +55 °C issu des combles.',
          'Budget transparent pour un gainable multizone complet posé sous garantie décennale : 10 000 € à 20 000 € TTC selon surface et nombre de zones.',
        ],
      },
      {
        eyebrow: 'Plateau de Sibourg & village perché',
        h2: 'Tenue face au Mistral et chauffage hivernal haute performance du vieux Lançon jusqu’aux domaines',
        paragraphs: [
          'Sur les hauteurs du village historique de Lançon-Provence comme sur le plateau ouvert menant au Val de Sibourg, le Mistral d’hiver souffle régulièrement en rafales de 80 à 100 km/h par des températures matinales proches de 0 °C ou négatives. Pour une pompe à chaleur air-air réversible utilisée comme chauffage principal, l’emplacement et l’orientation de l’unité extérieure changent radicalement le rendement réel et la consommation électrique de décembre à février. Un groupe posé en plein courant d’air perpendiculaire aux vents dominants voit son ventilateur freiné — voire entraîné à contresens à l’arrêt, ce qui fatigue le moteur brushless au démarrage — et son échangeur givrer beaucoup plus vite.',
          'Lors de notre visite technique gratuite à Lançon ou à Sibourg, nous sélectionnons systématiquement une façade abritée ou une orientation tangentielle au couloir de vent, sur équerres renforcées ou longrines béton au sol munies d’amortisseurs antivibratiles résistants au gel et aux UV, en laissant un dégagement libre sous le châssis pour l’écoulement des eaux de dégivrage. Côté machines, nous orientons nos clients vers des séries éprouvées pour leur maintien de puissance calorifique à basse température (Mitsubishi Electric MSZ-AY, MSZ-LN ou technologies Hyper Heating, Daikin Perfera, Heiwa gamme résidentielle ou Yéti), en regardant la vraie puissance restituée à -5 °C et non la seule étiquette commerciale à +7 °C.',
          'Dans les maisons anciennes en pierre du vieux village perché autour de l’église Saint-Cyr-et-Sainte-Julitte, où l’absence de combles interdit le gainable, nous réalisons des intégrations sur mesure par consoles basses ou splits muraux sobres. Même lorsque la configuration impose de placer le groupe extérieur très près en cour intérieure ou au contraire à quinze mètres sur une terrasse discrète, nous appliquons strictement les abaques frigorifiques constructeurs : respect de la longueur minimale de cuivre (sans jamais rouler une couronne disgracieuse derrière l’appareil), respect des dénivelés maximaux, tirage au vide profond et appoint de fluide pesé sur balance.',
        ],
        figure: {
          src: '/images/city-reversible/img-4.webp',
          alt: 'Intérieur chaleureux d’une maison provençale équipée d’une climatisation réversible silencieuse pour le chauffage d’hiver et la fraîcheur d’été',
          caption:
            'Chauffage thermodynamique réactif face au Mistral hivernal et rafraîchissement feutré l’été : une solution quatre saisons sobre pour les maisons de Lançon et Sibourg.',
        },
        imageSide: 'left',
        highlightBox: {
          title: 'Zéro supplément kilométrique jusqu’au Val de Sibourg (13680)',
          text: 'Que vous habitiez au pied des remparts de Lançon, aux Baïsses ou tout à l’est au Val de Sibourg près de Coudoux, nos visites d’étude sont 100 % gratuites et nos forfaits d’entretien TTC en ligne s’appliquent exactement au même tarif fixe, déplacement compris.',
        },
      },
      {
        eyebrow: 'Poussières calcaires des garrigues & pollens',
        h2: 'Entretien préventif ou curatif vapeur 100 °C : préserver vos échangeurs des poussières blanches de Lançon',
        paragraphs: [
          'L’environnement minéral et végétal de Lançon-Provence laisse une signature très reconnaissable lorsque nos techniciens ouvrent les groupes extérieurs et les unités intérieures de la commune : une fine poudre calcaire blanchâtre arrachée aux pistes, carrières et garrigues sèches par le Mistral, mêlée dès le mois de mars à la résine pollinique collante des pins d’Alep et des cyprès qui bordent Sibourg et la D19. Sur la batterie extérieure à ailettes aluminium, ce mélange forme au fil des mois un feutre isolant qui gêne le rejet de chaleur en été et accélère la prise en glace en hiver.',
          'À l’intérieur de la maison, même si vous rincez consciencieusement vos filtres tamis sous l’eau claire, les particules les plus fines franchissent la maille et s’agglomèrent sur la batterie humide et sur la roue de la turbine tangentielle. Quand cette turbine s’encrasse, le débit d’air s’effondre, le niveau sonore augmente en vitesse 3 sans rafraîchir davantage, la consommation électrique dérive de +20 à +30 % et le bac à condensats finit par s’obstruer de boues gélatineuses. Bien que le Décret n° 2020-912 n’impose la visite réglementaire que tous les deux ans pour les systèmes de 4 à 70 kW, un cycle annuel demeure le meilleur calcul économique sous notre climat provençal.',
          'Nous avons structuré deux niveaux d’intervention clairs et sans surprise pour les foyers lançonnais : l’entretien annuel préventif complet sous bâche étanche (156 € TTC pour un mono-split, 220 € TTC pour un gainable avec vérification complète du réseau en combles et des moteurs Airzone), et la remise à niveau curative à la vapeur sèche sous pression à 100 °C (192 € TTC sur split mural) destinée aux appareils restés deux à quatre ans sans lavage interne dont la turbine présente des dépôts noirs incrustés. Chaque intervention s’achève par un relevé du ΔT et l’envoi de votre attestation Cerfa officielle sous quinze jours.',
        ],
        bullets: [
          'Mono-split préventif : 156 € TTC | Curatif vapeur sèche 100 °C : 192 € TTC | Console basse : 165 € TTC | Cassette 4 voies : 180 € TTC.',
          'Multi-unités & réseaux : Bi-split 270 € TTC | Tri-split 380 € TTC | Gainable & Airzone en combles 220 € TTC.',
          'Équipements complémentaires de la villa : PAC Air/Eau 270 € TTC | Ballon thermodynamique 174 € TTC | Entretien VMC 230 € TTC.',
        ],
      },
      {
        eyebrow: 'Diagnostic frigorifique & éthique d’artisan',
        h2: 'Panne de froid ou suspicion de fuite à Lançon-Provence : interdiction absolue des recharges de gaz à l’aveugle',
        paragraphs: [
          'Chaque début d’été à Lançon-Provence, nous sommes appelés par des propriétaires à qui l’on a proposé deux années de suite une « petite recharge de gaz de printemps » parce que leur climatisation ne faisait plus assez de froid. Disons les choses avec la franchise d’un frigoriste titulaire de l’attestation officielle de capacité à la manipulation des fluides frigorigènes : un circuit frigorifique étanche fonctionne en boucle fermée hermétique, exactement comme votre réfrigérateur domestique. Il n’use et ne consomme jamais son fluide au fil des saisons ! S’il manque 400 grammes de R32 ou de R410A, c’est qu’il existe une micro-fuite mécanique.',
          'Recharger en fluide frigorigène sans rechercher ni supprimer la fuite est non seulement interdit par la réglementation environnementale européenne F-Gas, mais c’est aussi jeter l’argent du client par la fenêtre tout en faisant courir un risque au compresseur (qui perd au passage une partie de son huile de lubrification). Notre protocole de recherche de fuite commence par l’écoute des symptômes, puis l’inspection des raccords dudgeons (évasements du cuivre souvent trop serrés ou fissurés par les dilatations thermiques), le passage du détecteur électronique homologué contrôlé annuellement, l’application de solution moussante et la mise sous épreuve de pression d’azote sec.',
          'Et parce que la moitié des appels de dépannage ne relèvent pas d’une fuite de gaz mais d’un condensateur fatigué, d’une sonde CTN qui dérive, d’une pompe de relevage encrassée ou d’un simple conflit de mode sur une télécommande multisplit, nous appliquons toujours notre filtre d’honnêteté au 04 13 41 49 01 : cinq minutes de questions gratuites au téléphone avec un vrai technicien avant d’engager le moindre déplacement. Si une venue instrumentée est requise à Lançon ou au Val de Sibourg, notre forfait diagnostic panne avec rapport écrit valable pour votre assurance habitation est plafonné à 100 € TTC.',
        ],
        highlightBox: {
          title: 'Vous prévoyez de refaire l’isolation de vos combles aux Baïsses ou à Sibourg ?',
          text: 'Parlez-en impérativement lors de notre visite gratuite ! Souffler 35 cm d’isolant neuf sous une toiture lançonnaise réduit fortement les charges thermiques d’été et d’hiver : nous anticipons cette baisse dans notre calcul pour ne jamais vous survendre une machine trop puissante qui fonctionnerait en courts-cycles.',
        },
      },
    ],

    fieldCaseStudy: {
      badge: 'Intervention réelle • Lançon-Provence — Val de Sibourg (13680)',
      title: 'Reprise d’un réseau gainable posé à même la laine soufflée qui perdait 4 °C dans les combles',
      sectorAndBuilding:
        'Villa plain-pied de 128 m² sous pinède au Val de Sibourg (Lançon-Provence), charpente fermettes sous tuiles canal plein sud, équipée quatre ans plus tôt d’un gainable 9 kW.',
      clientObservation:
        'En plein mois d’août par 37 °C dehors, la machine tournait sans arrêt de midi à minuit mais l’air sortait à peine frais (21 °C aux grilles des chambres du fond) et une tache d’humidité venait d’apparaître au plafond du couloir.',
      technicalDiagnosis:
        'Montés dans les combles où il régnait 53 °C, nos techniciens ont découvert des gaines faiblement isolées enfouies et écrasées sous des planches de stockage, un manchon partiellement déboîté sur le plénum de soufflage qui soufflait 20 % de l’air glacé directement dans les combles — provoquant par condensation la tache sur le placo ! — et un filtre de reprise jamais nettoyé faute de trappe pratique.',
      solutionDelivered:
        'Remplacement des tronçons abîmés par des gaines haute isolation suspendues sur sangles hors encombrement, réfection étanche de tous les piquages du plénum au collier + bande alu haute température, nettoyage désinfectant complet de la batterie (ΔT passé de 7 K à 13,5 K au soufflage) et création d’un cheminement sécurisé vers le filtre.',
      artisanTakeaway:
        'Sous un toit provençal à +55 °C, la qualité du réseau de gaines et l’étanchéité du plénum comptent tout autant que le logo de la marque collé sur le groupe extérieur.',
    },

    ctaTitle: 'Projet gainable, split anti-Mistral ou entretien annuel à Lançon-Provence & Sibourg ?',
    ctaSubtitle:
      'À 14 minutes depuis Miramas sans aucun supplément de déplacement jusqu’au Val de Sibourg : demandez votre étude gratuite sur place ou réservez votre entretien TTC en ligne.',

    nearbyCommunes: [
      { slug: 'salon-de-provence', name: 'Salon-de-Provence', note: 'À 8 min au nord par la D113' },
      { slug: 'pelissanne', name: 'Pélissanne', note: 'À 8 min au nord-est' },
      { slug: 'la-fare-les-oliviers', name: 'La Fare-les-Oliviers', note: 'À 7 min au sud dans la vallée de l’Arc (D19)' },
      { slug: 'coudoux', name: 'Coudoux', note: 'Commune limitrophe immédiate du Val de Sibourg (5 min)' },
      { slug: 'cornillon-confoux', name: 'Cornillon-Confoux', note: 'Collines voisines à l’ouest vers Miramas (10 min)' },
    ],

    relatedGuides: [
      {
        slug: 'entretien-climatisation-gainable-airzone-combles',
        title: 'Entretien d’un gainable Airzone en combles : filtres, étanchéité des gaines et condensats',
      },
      {
        slug: 'reprise-air-pression-statique-gainable-souffle-mal',
        title: 'Pertes de charge, reprise d’air et pression statique : optimiser un réseau gainable',
      },
      {
        slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
        title: 'Manque de froid ou panne clim : pourquoi on ne recharge jamais sans chercher la fuite',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Entretien préventif (156 €) vs curatif vapeur sèche 100 °C (192 €) : quand choisir lequel ?',
      },
    ],

    faq: [
      {
        q: 'Intervenez-vous au Val de Sibourg et dans les domaines isolés de Lançon-Provence au même prix qu’au centre ?',
        a: 'Oui, sans aucune exception. Le Val de Sibourg comme l’ensemble des écarts et domaines viticoles du code postal 13680 bénéficient exactement des mêmes visites d’étude gratuites et des mêmes forfaits d’entretien TTC affichés en ligne (dès 156 € TTC pour un mono-split et 220 € TTC pour un gainable), déplacement intégralement inclus.',
      },
      {
        q: 'Pourquoi insistez-vous autant sur l’isolation et la tension des gaines dans les combles à Lançon-Provence ?',
        a: 'Parce qu’en été, la température sous les tuiles d’une villa aux Baïsses ou à Sibourg dépasse fréquemment 55 °C. Une gaine mal isolée réchauffe l’air frais en chemin et condense de l’eau sur vos plafonds placo, tandis qu’une gaine molle formant des coudes écrasés détruit le débit d’air et rend les chambres du fond étouffantes. Tendre, isoler et suspendre le réseau fait toute la différence sur 15 ans.',
      },
      {
        q: 'Comment protégez-vous le groupe extérieur contre les violentes rafales de Mistral sur le plateau de Lançon ?',
        a: 'Nous évitons de placer l’hélice face au vent dominant nord-ouest, nous ancrons l’unité sur châssis rigide ou longrines lestées avec plots antivibratiles haute densité, nous surélevons le châssis pour évacuer librement l’eau des cycles de dégivrage hivernaux sans prise en glace, et nous protégeons continuellement le calorifuge des liaisons cuivre contre les UV.',
      },
      {
        q: 'Ma climatisation souffle moins froid après plusieurs années : pouvez-vous simplement remettre du gaz ?',
        a: 'Non, et méfiez-vous de quiconque vous le propose sans contrôle ! Un circuit frigorifique fermé ne consomme jamais son gaz : s’il manque du fluide, il y a une fuite (souvent sur un raccord dudgeon) que la loi F-Gas oblige à localiser au détecteur électronique / azote sec et à réparer avant toute charge pesée. Souvent d’ailleurs, la baisse de froid vient simplement d’une turbine encrassée résolue par un entretien curatif (192 € TTC).',
      },
      {
        q: 'Quel est le tarif TTC d’un entretien annuel de climatisation ou de gainable à Lançon-Provence (13680) ?',
        a: 'Nos forfaits publics TTC incluent le déplacement et l’attestation Cerfa Décret 2020-912 : 156 € TTC pour un mono-split préventif, 192 € TTC pour un décapage curatif vapeur sèche 100 °C, 165 € TTC pour une console basse, 220 € TTC pour un gainable avec contrôle Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 380 € TTC pour un tri-split et 230 € TTC pour une VMC.',
      },
      {
        q: 'Quel budget prévoir pour installer un gainable multizone Airzone dans une villa de 110 à 150 m² aux Baïsses ou à Sibourg ?',
        a: 'Pour une installation complète clé en main (groupe extérieur Inverter Daikin, Mitsubishi Electric, Heiwa ou Atlantic, unité intérieure sur silentblocs, plénum motorisé Airzone ou Koolnova avec thermostats dans chaque pièce, réseau de gaines isolées suspendues, grilles et mise en service au vacuomètre), comptez en règle générale entre 10 000 € et 20 000 € TTC selon le nombre de zones et la complexité des combles.',
      },
    ],
  },

  'la-fare-les-oliviers': {
    slug: 'la-fare-les-oliviers',
    name: 'La Fare-les-Oliviers',
    zip: '13580',
    sectorLabel: 'Bassin Salonnais & Crau',
    travelTime: '16 min depuis Miramas (D19 / D10)',
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Inertie d’Été & Clim Inverter La Fare-les-Oliviers (13580)',
    metaDesc:
      'Maisons RT 2012 étouffantes le soir à La Fare-les-Oliviers (13580) ? Déphasage thermique, pose Inverter A+++ silencieuse et entretien annuel dès 156 € TTC.',
    heroEyebrow: 'Coteaux Plein Sud & Basse Vallée de l’Arc • Frigoriste à 16 min',
    h1: 'Coteaux Plein Sud à La Fare-les-Oliviers (13580) : Vaincre la Surchauffe Nocturne des Maisons Isolées',
    summaryCapsule:
      'À 16 minutes de notre atelier de Miramas (SIREN 909 266 256), Air G Énergie (+215 avis Google 5/5, Expert Vérifié Gainable.fr, attestation de capacité fluides frigorigènes et garantie décennale) intervient sur tous les coteaux et quartiers de La Fare-les-Oliviers (13580 — Les Gramenières, Sainte-Rosalie, Le Castellas, centre-village, Les Barjaquets et route de Coudoux) pour résoudre la surchauffe vespérale des maisons isolées grâce à une climatisation Inverter A+++ ou un gainable Airzone sobrement dimensionnés, et assurer l’entretien annuel dès 156 € TTC.',
    intro:
      'Étagée en amphithéâtre naturel face au plein sud entre ses collines d’oliviers et les rives de l’Arc, avec des vues dégagées qui filent vers l’Étang de Berre, La Fare-les-Oliviers jouit d’un ensoleillement parmi les plus généreux des Bouches-du-Rhône. Des villas en restanques des Gramenières et du Castellas jusqu’aux lotissements familiaux de Sainte-Rosalie, des Barjaquets et de la route de Coudoux, les habitations farencques ont été conçues pour capter cette lumière méditerranéenne par de larges baies vitrées ouvrant sur terrasses et piscines.',
    introSecond:
      'Mais cette exposition royale plein sud révèle chaque été un paradoxe que nous décrivent des dizaines de familles à La Fare-les-Oliviers : même dans une villa récente conforme à la RT 2012 ou soigneusement rénovée avec double vitrage et combles isolés, le thermomètre intérieur grimpe inexorablement à 28 ou 29,5 °C à 22h30 dans les chambres des enfants et des aînés ! Comprendre physiquement pourquoi l’isolation seule ne fabrique jamais de froid lors d’une canicule provençale de trois semaines est le point de départ de toutes nos études thermiques gratuites sur place.',

    heroFigure: {
      src: '/images/seo-2027/villa-provence-inertie-confort-soir.webp',
      alt: 'Villa provençale bien isolée exposée plein sud conservant une fraîcheur sereine en soirée grâce à une climatisation Inverter sobrement régulée',
      caption:
        'Sur les coteaux plein sud de La Fare-les-Oliviers (Les Gramenières, Sainte-Rosalie), associer protections solaires et maintien Inverter A+++ élimine le pic d’étuve de 22h30.',
    },

    keyMetrics: [
      { label: 'Accès depuis Miramas', value: '16 min par Lançon & D19' },
      { label: 'Expertise thermique', value: 'Déphasage RT 2012 & coteaux sud' },
      { label: 'Silence nocturne', value: 'Splits 19 dB(A) & pose en restanques' },
      { label: 'Entretien public TTC', value: 'Split 156 € • Vapeur 192 € • Gainable 220 €' },
    ],

    localTable: {
      title: 'Adapter le rafraîchissement et le chauffage aux quartiers de La Fare-les-Oliviers (13580)',
      subtitle:
        'Recommandations terrain de Maroan Gharib selon la pente du terrain, la norme d’isolation du bâti et l’exposition aux apports solaires.',
      headers: [
        'Secteur farenc & typologie de maison',
        'Phénomène thermique constaté à 22h30',
        'Réponse technique Air G Énergie',
        'Budget pose ou forfait maintenance TTC',
      ],
      rows: [
        [
          'Villas récentes RT 2012 / rénovées (Sainte-Rosalie, route de Coudoux)',
          'Enveloppe très étanche qui piège les apports solaires et internes : restitution par inertie le soir sans refroidissement nocturne possible',
          'Multisplit Inverter A+++ faible puissance modulante (Mitsubishi MSZ-AY/LN, Daikin Perfera) ou gainable Airzone régulé à 25–26 °C stables',
          'Gainable : 10 000 € à 20 000 € TTC • Entretien bi-split : 270 € TTC • Tri-split : 380 € TTC',
        ],
        [
          'Villas sur terrains en restanques (Les Gramenières, pentes du Castellas)',
          'Réverbération minérale intense sur les terrasses sud + proximité acoustique directe avec les voisins en surplomb ou en contrebas',
          'Gainable combles perdus ou splits silencieux avec implantation acoustique latérale du groupe extérieur sur plots haute densité + mode nuit',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien Gainable Airzone : 220 € TTC',
        ],
        [
          'Maisons de village & centre ancien de La Fare (autour du pavillon et cours)',
          'Murs anciens à fort déphasage qui finissent par saturer après 10 jours de nuits tropicales consécutives (> 22 °C)',
          'Monosplit séjour + chambres ou consoles basses compactes respectant les longueurs minimales cuivre constructeur et l’esthétique de façade',
          'Entretien mono-split : 156 € TTC • Console : 165 € TTC • Curatif vapeur 100 °C : 192 € TTC',
        ],
        [
          'Foyers équipés de PAC hydraulique ou ballon thermodynamique (Les Barjaquets, rives de l’Arc)',
          'Besoin d’un suivi régulier de l’échangeur exposé aux pollens d’oliviers de mai-juin et d’une vérification réglementaire Cerfa',
          'Visite annuelle préventive incluant nettoyage batterie, contrôle pressions/sécurités et nettoyage VMC pour préserver la qualité d’air',
          'Entretien PAC Air/Eau : 270 € TTC • Ballon thermo : 174 € TTC • VMC : 230 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Physique du bâtiment en Provence',
        h2: 'Pourquoi une maison bien isolée RT 2012 aux Gramenières ou à Sainte-Rosalie reste étouffante à 22h30',
        paragraphs: [
          'C’est la question que nous posent presque tous les propriétaires de maisons récentes ou fraîchement isolées à La Fare-les-Oliviers : « Nous avons trente centimètres d’isolant au plafond et des menuiseries neuves, pourquoi fait-il encore 28,5 °C dans les chambres à onze heures du soir en août ? » La réponse tient en deux lois physiques incontournables : le déphasage thermique et l’absence de soupape nocturne lors des canicules modernes dans le Sud. Une isolation performante n’est pas un producteur de fraîcheur ; c’est un ralentisseur de flux thermique qui agit exactement dans les deux sens.',
          'Tout au long d’une journée ensoleillée sur les coteaux plein sud de La Fare, la chaleur pénètre malgré tout à pas feutrés : rayonnement diffus à travers les vitrages, ouverture ponctuelle sur la terrasse, cuisson des repas, électroménager, présence humaine (environ 80 à 100 W par personne au repos) et onde thermique qui traverse lentement la toiture et les murs en huit à douze heures. C’est ce fameux déphasage qui fait que l’onde de chaleur de 15h achève de traverser la paroi pour rayonner vers l’intérieur… précisément entre 21h30 et minuit, au moment du coucher !',
          'Autrefois, ouvrir grand les fenêtres la nuit suffisait à décharger cette inertie. Mais les relevés officiels de Météo-France démontrent l’allongement spectaculaire des épisodes caniculaires dans notre région : l’été 2026 a ainsi été marqué par trois vagues de chaleur nationales successives de 14, 16 puis 23 jours consécutifs entre le 28 juillet et le 19 août (dans un climat méridional dont le record national officiel atteint 46,0 °C à Vérargues), accompagnées dans la basse vallée de l’Arc de nuits tropicales où l’air extérieur stagne encore à 24 ou 25 °C à minuit. Sans vent frais nocturne, l’isolation très étanche d’une maison RT 2012 agit alors comme une bouteille Thermos et retient prisonnières les calories accumulées jour après jour.',
        ],
        highlightBox: {
          title: 'Sommeil réparateur des enfants et des seniors : la règle des 25–26 °C stables',
          text: 'L’objectif sanitaire et énergétique n’est jamais de glacer une maison à 19 °C par 38 °C extérieur ! Maintenir une consigne douce et constante de 25 à 26 °C avec une déshumidification naturelle de l’air suffit à abaisser la température ressentie, protéger le sommeil profond des plus jeunes comme des aînés et diviser la consommation électrique.',
        },
      },
      {
        eyebrow: 'Sobriété Inverter & terrains en restanques',
        h2: 'Associer protections solaires et maintien Inverter A+++ (Mitsubishi Electric, Daikin) sans gêner le voisinage',
        paragraphs: [
          'Un bon artisan climaticien commence toujours par valoriser le bon sens passif avant la puissance machine. À La Fare-les-Oliviers, la stratégie la plus économique repose sur un trio complémentaire : fermer les volets battants, volets roulants ou brise-soleil orientables (BSO) sur les façades sud et ouest dès que le soleil tape sur les vitrages, pratiquer une surventilation traversante tôt le matin entre 5h30 et 7h30 lorsque l’air de la vallée de l’Arc descend enfin sous 21 °C, puis laisser votre pompe à chaleur air-air Inverter A+++ maintenir tranquillement le cap à 25 °C pendant l’après-midi et la soirée.',
          'Pourquoi le maintien continu à bas régime consomme-t-il moins que d’allumer sa climatisation à fond à 21h dans une maison montée à 30 °C ? Parce qu’à 21h, ce n’est plus seulement l’air de la chambre qui est à 30 °C, mais les tonnes de plâtre, de dalle béton et de mobilier qui rayonnent comme un radiateur ! Le compresseur doit alors hurler à 100 % de sa puissance pendant trois heures avec un rendement dégradé. À l’inverse, un split haut de gamme comme le Mitsubishi Electric MSZ-AY ou MSZ-LN, ou le Daikin Perfera / Stylish, module sa fréquence Inverter à 20 ou 25 % de charge en silence (dès 19 dB(A) en chambre, plus discret qu’un chuchotement) en ne consommant parfois que 200 à 350 watts électriques pour neutraliser les apports au fil de l’eau.',
          'Sur les parcelles en restanques des Gramenières ou du Castellas, où votre mur pignon surplombe parfois directement la terrasse ou la chambre d’un voisin, nous traitons l’implantation extérieure avec un soin particulier : proscription des poses résonnantes face à un mur réflecteur étroit, supports désolidarisés sur plots amortisseurs haute densité, respect impératif des 2 à 3 mètres minimaux de liaison cuivre constructeur pour supprimer toute vibration fluidique, tirage au vide profond contrôlé et activation possible du mode abaissement acoustique nocturne.',
        ],
        figure: {
          src: '/images/real-split-mural-daikin.webp',
          alt: 'Unité murale de climatisation réversible Daikin installée proprement par Air G Énergie dans une pièce de vie lumineuse de villa provençale',
          caption:
            'Pose soignée d’un mural Inverter A+++ par Air G Énergie : intégration sans goulotte disgracieuse, silence 19 dB(A) pour le sommeil et chauffage hivernal économique.',
        },
        imageSide: 'right',
        bullets: [
          'Étude thermique pièce par pièce (orientation sud/ouest, surface vitrée réelle, cuisine ouverte) loin des ratios approximatifs au m².',
          'Prise en compte immédiate de vos travaux d’isolation programmés dans les 6 à 12 mois pour ne jamais surdimensionner le groupe.',
          'Chauffage d’hiver ultra-réactif lors des matinées fraîches et humides de la vallée de l’Arc avec un SCOP supérieur à 4,5.',
        ],
      },
      {
        eyebrow: 'Confort invisible & pollens d’oliviers',
        h2: 'Gainable multizone Airzone à La Fare-les-Oliviers : zéro split mural et air filtré au printemps',
        paragraphs: [
          'Pour les villas familiales de 100 à 160 m² dotées de combles perdus à Sainte-Rosalie, sur la route de Coudoux ou vers Les Barjaquets, la climatisation gainable multizone constitue la solution la plus élégante et la plus homogène. Toute la machinerie est dissimulée sous toiture sur suspensions antivibratiles ; seules des grilles linéaires ou double déflexion affleurent au plafond face aux baies vitrées, associées à un plénum motorisé Airzone ou Koolnova qui offre à chaque membre de la famille son propre thermostat mural et le pilotage sur smartphone.',
          'Comme nous le détaillons lors de chaque visite technique à La Fare-les-Oliviers, la réussite d’un gainable tient à la rigueur de son dimensionnement aéraulique : calcul de la reprise centrale en surface libre réelle (pour éviter tout bruit d’aspiration dans le couloir), détalonnage des portes intérieures permettant le retour d’air portes fermées la nuit, gaines isolées tendues sans écrasement sous les fermettes chauffées par le soleil du sud, et réglage fin de la pression statique disponible en Pascals selon les pertes de charge réelles du réseau.',
          'Fidèle à son nom et à son blason, La Fare-les-Oliviers baigne en mai et juin dans le pollen d’olivier — particulièrement allergisant en Provence juste après la saison des cyprès de mars. Garder une maison tempérée fenêtres fermées aux heures venteuses de l’après-midi soulage déjà considérablement les personnes sensibles ; et pour aller plus loin sur un réseau gainable Airzone compatible, nous pouvons intégrer au plénum le module d’ionisation AirQ Box piloté par la sonde AirQ Sensor afin d’agglomérer pollens et particules fines en suspension, en complément naturel de votre VMC. Comptez entre 10 000 € et 20 000 € TTC pour une installation gainable multizone complète réalisée sous garantie décennale.',
        ],
        bullets: [
          'Valorisation esthétique et immobilière majeure sur le marché résidentiel prisé de la basse vallée de l’Arc.',
          'Configuration mixte tout à fait possible sur villa à étage : maintien du plancher chauffant au RDC et gainable Airzone pour les chambres du haut.',
          'Accès permanent réservé au filtre de reprise, au bac à condensats et aux platines électroniques pour un suivi simple.',
        ],
      },
      {
        eyebrow: 'Tarifs transparents & Décret 2020-912',
        h2: 'Entretien annuel turbine, vapeur sèche 100 °C et dépannage honnête à 16 minutes de Miramas',
        paragraphs: [
          'Entre les pollens gras d’oliviers au printemps, l’humidité matinale remontant de la rivière Arc et de l’Étang de Berre tout proche, et l’usage combiné été/hiver, l’échangeur interne et la turbine cylindrique d’une climatisation à La Fare-les-Oliviers accumulent inévitablement un biofilm invisible derrière les filtres tamis. Si l’on se contente de passer les filtres sous le robinet pendant trois ans sans jamais laver la turbine ni désinfecter le bac à condensats, l’air pulsé dans les chambres perd son débit, se charge de spores de moisissures et alourdit la facture électrique de 20 à 30 %.',
          'Nos techniciens interviennent en seize minutes depuis notre atelier de Miramas avec tout l’outillage de décontamination sous bâche de récupération étanche : démontage complet de l’habillage, protection de vos murs peints, lavage fongicide-bactéricide homologué de la batterie et de la turbine (ou décapage curatif à la vapeur sèche 100 °C à 192 € TTC lorsque l’appareil est fortement encrassé), débouchage et test du circuit des condensats, brossage de l’unité extérieure et mesure du ΔT de performance. Vous recevez sous quinze jours votre attestation Cerfa conforme au Décret n° 2020-912.',
          'En cas de dysfonctionnement, de voyant clignotant ou d’écoulement d’eau en plein mois de juillet à La Fare-les-Oliviers, notre philosophie d’artisan ne varie jamais : appelez-nous d’abord au 04 13 41 49 01. En cinq minutes d’échange gratuit, nous écartons ensemble les fausses pannes que vous pouvez résoudre sans débourser un euro. Et lorsqu’un diagnostic frigorifique ou électronique sur site est indispensable, notre forfait déplacement + recherche de panne + rapport officiel pour assurance est affiché clairement à 100 € TTC.',
        ],
        figure: {
          src: '/images/city-maintenance/img-2.webp',
          alt: 'Entretien professionnel et contrôle d’hygiène interne d’une unité de climatisation murale par un frigoriste Air G Énergie',
          caption:
            'Lavage complet sous bâche de l’échangeur et de la turbine tangentielle à La Fare-les-Oliviers : retrouver 100 % du débit d’air silencieux dès 156 € TTC.',
        },
        imageSide: 'left',
        bullets: [
          'Forfaits fixes TTC déplacement inclus à La Fare (13580) : Mono-split préventif 156 € TTC | Curatif vapeur 100 °C 192 € TTC | Console 165 € TTC.',
          'Multi-splits & gainables : Bi-split 270 € TTC | Tri-split 380 € TTC | Gainable & Airzone 220 € TTC | Reprogrammation Airzone 200 € TTC.',
          'Chauffage & air neuf : PAC Air/Eau 270 € TTC | Ballon thermodynamique 174 € TTC | Entretien caisson VMC 230 € TTC | Cassette commerce 180 € TTC.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Retour d’étude réelle • La Fare-les-Oliviers — Sainte-Rosalie (13580)',
      title: 'Rafraîchissement ultra-silencieux d’une villa RT 2012 qui montait à 29 °C chaque soir d’août',
      sectorAndBuilding:
        'Villa contemporaine RT 2012 de 115 m² construite en 2018 dans le secteur Sainte-Rosalie à La Fare-les-Oliviers, séjour cathédrale vitré plein sud et trois chambres d’enfants orientées sud-ouest.',
      clientObservation:
        'Malgré une isolation récente irréprochable, la famille ne dormait plus lors des longues vagues de chaleur de plus de quinze jours : les chambres restaient à 28,5–29 °C à 23h, et un commercial leur avait chiffré un multisplit surdimensionné de 12 kW très bruyant.',
      technicalDiagnosis:
        'Notre bilan thermique pièce par pièce a montré qu’une enveloppe RT 2012 bien protégée par ses volets roulants en journée n’avait nullement besoin de 12 kW (qui auraient provoqué des courts-cycles incessants et des courants d’air froids), mais d’une puissance modulante finement répartie capable de décharger en douceur l’inertie des dalles dès 15h.',
      solutionDelivered:
        'Installation d’un système Inverter A+++ haut rendement de 6,8 kW nominaux (gamme ultra-silencieuse 19 dB(A) dans les chambres), groupe extérieur posé sur le pignon est ombragé loin de la terrasse voisine sur plots antivibratiles, liaisons cuivre respectant les 3 m minimaux constructeur et programmation d’un maintien doux à 25 °C l’après-midi.',
      artisanTakeaway:
        'Dans une maison bien isolée à La Fare-les-Oliviers, surdimensionner est une faute : une machine plus sobre qui module en continu consomme moins, fait moins de bruit et supprime l’étuve de 22h30.',
    },

    ctaTitle: 'Retrouvez des soirées fraîches et silencieuses à La Fare-les-Oliviers dès cet été',
    ctaSubtitle:
      'À 16 minutes de notre atelier de Miramas : demandez votre bilan thermique gratuit à domicile ou réservez directement en ligne votre entretien annuel dès 156 € TTC.',

    nearbyCommunes: [
      { slug: 'coudoux', name: 'Coudoux', note: 'Voisin direct à 4 min à l’est sur la D19' },
      { slug: 'velaux', name: 'Velaux', note: 'À 7 min au sud-est dans la vallée de l’Arc' },
      { slug: 'lancon-provence', name: 'Lançon-Provence', note: 'À 7 min au nord vers Salon' },
      { slug: 'pelissanne', name: 'Pélissanne', note: 'À 13 min au nord par la D19 / D17' },
      { slug: 'saint-chamas', name: 'Saint-Chamas', note: 'Rive nord de l’Étang de Berre à 12 min (D10)' },
    ],

    relatedGuides: [
      {
        slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
        title: 'Pourquoi une maison bien isolée reste chaude à 22h30 l’été en Provence (déphasage & inertie)',
      },
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Choisir un split ou multisplit silencieux : comparatif Mitsubishi Electric, Daikin et Heiwa',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Turbine encrassée : différence entre entretien préventif (156 €) et vapeur 100 °C (192 €)',
      },
      {
        slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
        title: 'Tous nos tarifs officiels TTC 2026 d’entretien climatisation, gainable et PAC dans le 13',
      },
    ],

    faq: [
      {
        q: 'Pourquoi ma maison récente très bien isolée à La Fare-les-Oliviers est-elle plus chaude à 22h30 que dehors ?',
        a: 'Parce que l’isolation ralentit les échanges dans les deux sens ! Pendant une vague de chaleur de deux à trois semaines accompagnée de nuits tropicales (> 22–24 °C), la chaleur entrée par les vitrages sud, la cuisine et l’onde thermique déphasée de la toiture s’accumule dans la masse des dalles et ressort le soir sans pouvoir s’évacuer. Associer vos volets le jour et un maintien Inverter sobre à 25–26 °C casse cette accumulation.',
      },
      {
        q: 'Vaut-il mieux allumer la climatisation à fond à 21h avant de dormir ou la laisser maintenir 25–26 °C l’après-midi ?',
        a: 'En période de canicule sur un coteau plein sud, maintenir tranquillement 25 à 26 °C dès le milieu de journée (volets fermés au soleil) est nettement plus confortable et souvent plus sobre ! À 21h, les murs et plafonds saturés à 29 °C rayonnent toute la nuit et forcent l’appareil à tourner à 100 % dans le bruit, alors qu’en maintien l’Inverter ronronne à très basse puissance.',
      },
      {
        q: 'Mon terrain aux Gramenières est en restanques très proche des voisins : le groupe extérieur risque-t-il de gêner ?',
        a: 'Nous étudions systématiquement la propagation acoustique sur les terrains en terrasses de La Fare : choix d’un pignon latéral dégagé hors axe des chambres voisines, plots antivibratiles haute densité, respect strict des longueurs minimales de cuivre constructeur (zéro résonance) et sélection d’unités extérieures à bas niveau sonore disposant d’un mode silence nocturne.',
      },
      {
        q: 'Combien coûte l’entretien annuel d’une climatisation ou d’un gainable à La Fare-les-Oliviers (13580) ?',
        a: 'Nos tarifs TTC sont fixes, affichés en ligne et incluent le déplacement depuis Miramas ainsi que l’attestation Cerfa Décret 2020-912 : 156 € TTC pour un mono-split préventif, 192 € TTC en nettoyage curatif vapeur sèche 100 °C, 165 € TTC pour une console, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau et 380 € TTC pour un tri-split.',
      },
      {
        q: 'Une climatisation bien entretenue soulage-t-elle les allergies aux pollens d’oliviers en mai-juin à La Fare ?',
        a: 'Oui : elle vous permet de conserver vos baies fermées lors des après-midis venteux chargés de pollens d’oliviers et de cyprès tout en filtrant l’air recyclé (à condition que la turbine et les filtres soient lavés chaque année, et que votre VMC assure un renouvellement d’air maîtrisé). Sur un gainable Airzone, nous pouvons également ajouter l’option d’ionisation AirQ Box.',
      },
      {
        q: 'Quel budget prévoir pour installer une climatisation réversible ou un gainable dans une villa à La Fare-les-Oliviers ?',
        a: 'Tout dépend de l’architecture choisie après notre visite gratuite : un monosplit ou multisplit mural représente la solution au budget le plus maîtrisé sans gros travaux, tandis qu’un gainable multizone invisible complet avec régulation pièce par pièce Airzone se situe généralement entre 10 000 € et 20 000 € TTC selon la surface, le nombre de zones et la marque retenue.',
      },
    ],
  },

  coudoux: {
    slug: 'coudoux',
    name: 'Coudoux',
    zip: '13111',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '19 min depuis Miramas (D19 / Vallée de l’Arc)',
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Autoconsommation Solaire & PAC Air-Air à Coudoux (13111)',
    metaDesc:
      'Valorisez vos panneaux solaires à Coudoux (13111) : pré-rafraîchissement Inverter A+++, calcul réel SEER/SCOP, silence en lotissement et entretien 156 € TTC.',
    heroEyebrow: 'Collines d’Oliviers & Vallée de l’Arc • Frigoriste à 19 min',
    h1: 'Climatisation Réversible & Toitures Photovoltaïques à Coudoux (13111) : Rendement SEER/SCOP & Discrétion Acoustique',
    summaryCapsule:
      'À 19 minutes de notre atelier de Miramas (SIREN 909 266 256), Maroan Gharib et l’équipe Air G Énergie (+215 avis Google 5/5, Expert Vérifié Gainable.fr, capacité fluides frigorigènes et garantie décennale) accompagnent les propriétaires de Coudoux (13111 — Maubequi, Petit Coudoux, Grand Coudoux, Ventadouïro et coteaux vers Ventabren) pour synchroniser climatisation réversible Inverter A+++ ou gainable Airzone avec l’autoconsommation solaire photovoltaïque, garantir une discrétion acoustique exemplaire en lotissement et assurer l’entretien annuel dès 156 € TTC.',
    intro:
      'Nichée au calme entre les oliveraies du canal de Marseille, la vallée de l’Arc et la limite occidentale du Pays d’Aix, Coudoux présente l’un des parcs pavillonnaires les plus homogènes et les mieux entretenus du secteur. Du Petit Coudoux au Grand Coudoux en passant par les quartiers résidentiels paisibles de Maubequi et de Ventadouïro, la commune se compose quasi exclusivement de maisons individuelles familiales aux toitures en tuiles bien dégagées vers le sud — ce qui explique pourquoi tant de foyers coudoucens ont déjà franchi le pas des panneaux solaires photovoltaïques en autoconsommation.',
    introSecond:
      'Or, quiconque observe la courbe de production de son onduleur photovoltaïque à Coudoux entre mai et septembre constate le même phénomène : entre 12h et 17h, les panneaux produisent souvent 2 à 5 kW d’électricité excédentaire revendue à bas prix au réseau, exactement au moment où le soleil tape le plus fort sur la maison ! En dimensionnant une pompe à chaleur air-air Inverter ou un gainable Airzone à haut coefficient saisonnier (SEER / SCOP), vous transformez ces kilowattheures solaires d’après-midi en réserve de fraîcheur stockée dans la masse de votre villa, avec un réalisme d’artisan sans jamais vous vendre de promesses miracles.',

    heroFigure: {
      src: '/images/seo-2027/coudoux-toiture-solaire-pac-autoconsommation.webp',
      alt: 'Villa provençale à Coudoux équipée de panneaux solaires photovoltaïques couplés à une pompe à chaleur air-air réversible sobre',
      caption:
        'Synchronisation naturelle à Coudoux (Maubequi, Ventadouïro) : le pic d’ensoleillement photovoltaïque de 12h–17h coïncide exactement avec le besoin de rafraîchissement Inverter.',
    },

    keyMetrics: [
      { label: 'Liaison atelier Miramas', value: '19 min par Lançon & La Fare (D19)' },
      { label: 'Synergie énergétique', value: 'Autoconsommation PV 12h–17h & SEER > 8' },
      { label: 'Acoustique lotissement', value: 'Plots haute densité & mode nuit' },
      { label: 'Forfaits entretien TTC', value: 'Split 156 € • Gainable 220 € • PAC 270 €' },
    ],

    localTable: {
      title: 'Solutions climatiques & énergétiques adaptées aux villas de Coudoux (13111)',
      subtitle:
        'Comparatif établi par Air G Énergie selon l’équipement photovoltaïque, l’architecture des combles et la proximité du voisinage.',
      headers: [
        'Secteur coudoucen & profil de maison',
        'Objectif énergétique ou confort recherché',
        'Architecture préconisée par Air G Énergie',
        'Repères budgétaires & entretien TTC',
      ],
      rows: [
        [
          'Villas avec panneaux photovoltaïques (Maubequi, Ventadouïro, coteaux sud)',
          'Absorber le surplus solaire de 12h à 17h pour pré-rafraîchir les dalles et alléger la consommation nocturne sur le réseau',
          'Gainable Airzone Cloud programmable ou multisplit Inverter A+++ (SEER 8 à 9) piloté sur plages horaires d’ensoleillement',
          'Gainable complet : 10 000 € à 20 000 € TTC • Entretien annuel : 220 € TTC',
        ],
        [
          'Pavillons familiaux calmes en lotissement (Petit Coudoux, Grand Coudoux)',
          'Parcelle mitoyenne exigeant zéro nuisance sonore vers la terrasse voisine et zéro appareil voyant au salon',
          'Gainable en combles perdus sur silentblocs ou splits muraux ultra-silencieux (Mitsubishi MSZ-AY/LN, Daikin Perfera) + mode silence extérieur',
          'Entretien mono-split : 156 € TTC • Bi-split : 270 € TTC • Tri-split : 380 € TTC',
        ],
        [
          'Maisons années 1980–1990 chauffées par radiateurs électriques',
          'Diviser par 3 à 4 la facture de chauffage d’octobre à avril tout en gagnant le confort d’été lors des canicules de 20 jours',
          'Pompe à chaleur air-air réversible haut SCOP (> 4,5) ou consoles basses double flux reprenant l’emplacement des convecteurs',
          'Entretien console : 165 € TTC • Décontamination vapeur 100 °C : 192 € TTC',
        ],
        [
          'Villas sur PAC hydraulique & eau chaude thermodynamique (tout 13111)',
          'Maintenir le rendement COP initial et délivrer l’attestation Cerfa obligatoire Décret n° 2020-912',
          'Révision complète PAC Air/Eau, nettoyage échangeur extérieur, contrôle ballon thermodynamique et réseau VMC',
          'Entretien PAC Air/Eau : 270 € TTC • Ballon thermo : 174 € TTC • VMC : 230 € TTC',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Photovoltaïque & inertie du bâti',
        h2: 'Autoconsommation solaire et climatisation à Coudoux : pré-rafraîchir la maison entre 12h et 17h avec réalisme',
        paragraphs: [
          'Contrairement au chauffage d’hiver — qui réclame le plus de puissance à 7h du matin et à 20h par temps couvert lorsque les panneaux produisent peu — la climatisation estivale est le compagnon physique idéal du photovoltaïque en Provence : plus le soleil darde verticalement sur les tuiles de Maubequi ou de Ventadouïro, plus votre maison subit d’apports thermiques… et plus votre toiture solaire délivre d’ampères gratuits ! Pourtant, beaucoup de foyers équipés de 3 ou 6 kWc laissent leur climatisation éteinte tout l’après-midi par réflexe d’économie, réinjectent leur surplus solaire à tarif modique sur Enedis, puis allument la clim à plein régime à 20h30 en achetant 100 % des kilowattheures au tarif plein du soir.',
          'La méthode que nous paramétrons avec nos clients coudoucens sur leurs thermostats connectés (Airzone Cloud, MELCloud Mitsubishi, Onecta Daikin) tire intelligemment parti de l’inertie thermique de la maçonnerie. En programmant un rafraîchissement doux et progressif à 24 °C entre 12h00 et 17h00 — volets sud mi-clos pour bloquer le rayonnement direct — une pompe à chaleur Inverter modulante n’absorbe souvent que 500 à 900 watts électriques continus, intégralement couverts par vos panneaux solaires. Pendant cinq heures, vos dalles, cloisons et plafonds se déchargent de leurs calories sans vous coûter un centime sur le réseau.',
          'Nous gardons toutefois le parler vrai d’un artisan honnête : sans batterie de stockage domestique dimensionnée à part, vos panneaux ne feront jamais tourner gratuitement la climatisation à minuit ! Mais parce que la masse de la maison aura été pré-rafraîchie gratuitement tout l’après-midi, il ne suffira plus le soir, lors des nuits tropicales d’août, que d’un filet de maintien minimaliste à 25,5 ou 26 °C absorbant 200 à 300 watts pour dormir au frais jusqu’au matin.',
        ],
        highlightBox: {
          title: 'Isolation prévue + photovoltaïque : le duo à nous signaler avant chiffrage',
          text: 'Si vous prévoyez de renforcer l’isolation de vos combles à Coudoux dans les prochains mois, l’inertie fraîche stockée l’après-midi grâce à vos panneaux solaires tiendra encore beaucoup plus longtemps en soirée : nous ajustons dès le départ la puissance frigorifique à la baisse pour coller à votre futur talon solaire.',
        },
      },
      {
        eyebrow: 'Pédagogie énergétique sans jargon flou',
        h2: 'Comprendre vraiment le SEER et le SCOP : calcul concret en kWh pour une villa de 120 m² à Coudoux',
        paragraphs: [
          'Sur les brochures commerciales, les sigles A++, A+++, SEER et SCOP s’alignent souvent sans que personne ne prenne cinq minutes pour traduire ce qu’ils représentent réellement sur votre compteur Linky à Coudoux. Le SEER (Seasonal Energy Efficiency Ratio) mesure le rendement saisonnier en mode refroidissement sur tout un été type, en tenant compte des longues heures où le compresseur Inverter tourne à charge partielle ; le SCOP (Seasonal Coefficient of Performance) mesure exactement la même performance saisonnière sur toute la saison de chauffage hivernal.',
          'Faisons un calcul concret et vérifiable pour une villa familiale bien tenue de 120 m² à Petit Coudoux ou Maubequi. Supposons que lors d’une journée chaude de juillet, votre maison nécessite d’évacuer 18 kWh de chaleur thermique cumulée sur dix heures de fonctionnement pour rester paisiblement à 25 °C. Avec une pompe à chaleur air-air performante affichant un SEER de 8,5 (comme certaines unités Mitsubishi Electric MSZ-AY/LN ou Daikin Perfera), la machine déplace en moyenne 8,5 kWh de chaleur pour 1 seul kWh d’électricité consommé : vos dix heures de fraîcheur n’auront donc consommé qu’environ 18 / 8,5 ≈ 2,1 kWh d’électricité sur la journée — et quasi zéro sur votre facture si cette consommation a eu lieu sous production photovoltaïque !',
          'En hiver, dans la vallée de l’Arc où les matinées de janvier descendent régulièrement autour de 0 à -3 °C avant un après-midi ensoleillé à +12 °C, un système réversible doté d’un SCOP de 4,6 restituera en moyenne 4,6 kWh de chaleur dans votre séjour pour 1 kWh électrique facturé, là où un radiateur électrique à inertie même très coûteux plafonnera toujours physiquement à 1 kWh de chaleur pour 1 kWh payé (COP de 1). C’est cette physique thermodynamique réelle, vérifiée lors de notre étude thermique pièce par pièce sans promesse fantaisiste, qui rentabilise une installation soignée.',
        ],
        figure: {
          src: '/images/pac-air-air.webp',
          alt: 'Système de pompe à chaleur air-air réversible haute efficacité saisonnière installé par Air G Énergie dans les Bouches-du-Rhône',
          caption:
            'Technologie Inverter haut rendement (SEER > 8 / SCOP > 4,5) : déplacer les calories au lieu de chauffer par résistance divise par trois le besoin électrique.',
        },
        imageSide: 'right',
        bullets: [
          'Sélection rigoureuse parmi les gammes éprouvées : Mitsubishi Electric (MSZ-HR, AY, LN), Daikin (Sensira, Perfera, Stylish), Heiwa, Panasonic, Atlantic.',
          'Mise en service frigorifique certifiée : épreuve azote, tirage au vide profond contrôlé et respect absolu des longueurs minimales de cuivre.',
          'Préservation du SEER/SCOP d’origine dans le temps grâce au maintien d’échangeurs et de turbines parfaitement propres.',
        ],
      },
      {
        eyebrow: 'Sérénité en lotissement résidentiel',
        h2: 'Gainable invisible Airzone et implantation acoustique irréprochable vis-à-vis des voisins à Coudoux',
        paragraphs: [
          'Coudoux est un village où l’on vient chercher la tranquillité : le soir d’été, les fenêtres voisines sont ouvertes et les repas se prolongent sur les terrasses. Rien n’est plus désagréable dans un lotissement calme de Ventadouïro ou du Grand Coudoux qu’un groupe extérieur bas de gamme fixé à même un mur creux en parpaings qui transmet un ronronnement grave de 50 Hz jusque dans la chambre d’à côté. En tant qu’artisans locaux soucieux de la paix du voisinage autant que de votre confort, nous traitons l’acoustique extérieure dès la première visite gratuite.',
          'Concrètement, nous évitons toute pose en couloir étroit réverbérant entre deux pignons mitoyens lorsque le jardin ou un pignon dégagé offre une meilleure dissipation acoustique ; nous découplons systématiquement le groupe sur plots caoutchouc ou supports au sol haute densité ; nous proscrivons les liaisons cuivre trop courtes (< 2–3 m selon notice constructeur) ou enroulées en boucles vibrantes ; et nous activons sur demande la fonction de limitation acoustique nocturne disponible sur les groupes Inverter modernes.',
          'À l’intérieur des villas coudoucennes à charpente fermettes, la climatisation gainable multizone Airzone ou Koolnova demeure le choix roi : plus aucune unité plastique au-dessus des baies ou des têtes de lit, uniquement des grilles de soufflage affleurantes au plafond et une reprise centrale largement dimensionnée en surface libre réelle pour que l’air glisse sans aucun sifflement. Chaque chambre règle sa consigne indépendamment, tandis que l’équilibrage de la pression statique du ventilateur (en Pascals) garantit un souffle constant même lorsque trois pièces sur cinq sont coupées. Pour un gainable complet clé en main posé sous décennale, comptez entre 10 000 € et 20 000 € TTC selon surface et nombre de zones.',
        ],
        figure: {
          src: '/images/real-grille-gainable.webp',
          alt: 'Grille de soufflage de climatisation gainable discrètement intégrée au plafond blanc d’une villa résidentielle par Air G Énergie',
          caption:
            'Finition intérieure d’un gainable Air G Énergie : seule une élégante grille de diffusion affleure au plafond, sans bruit de souffle grâce au calcul précis de la reprise.',
        },
        imageSide: 'left',
        bullets: [
          'Compatible villa R+1 avec plancher chauffant existant au RDC : gainable Airzone dédié à l’étage pour le confort nocturne d’été.',
          'Option Airzone AirQ Sensor & AirQ Box intégrable au plénum pour filtrer et réduire les pollens d’oliviers et de pins très présents autour de Coudoux.',
          'Chemin d’accès et trappe réservés en combles pour l’inspection annuelle du bac à condensats et du filtre.',
        ],
      },
      {
        eyebrow: 'Maintenance certifiée à 19 minutes',
        h2: 'Entretien annuel à prix fixe TTC à Coudoux : garder un rendement A+++ réel année après année',
        paragraphs: [
          'Un excellent SEER de 8,5 affiché sur l’étiquette énergétique d’une climatisation neuve n’est valable qu’à une condition physique élémentaire : que l’air traverse librement les ailettes de l’évaporateur intérieur, les pales de la turbine tangentielle et le condenseur extérieur ! À Coudoux, entre les pollens printaniers des collines d’oliviers et du canal de Marseille, la poussière sèche d’été et l’humidité de condensation sur la batterie froide, un feutre organique encrasse progressivement la roue de soufflage derrière les filtres tamis. Dès la deuxième ou troisième saison sans nettoyage interne, la machine doit tourner trente minutes de plus par heure pour le même résultat, engloutissant jusqu’à 25 % d’électricité supplémentaire.',
          'Pour respecter l’obligation du Décret n° 2020-912 (entretien obligatoire tous les 2 ans maximum pour les installations de 4 à 70 kW avec remise d’attestation Cerfa) et surtout préserver votre confort 4 saisons en Provence, nous recommandons une révision complète chaque année. Nos frigoristes viennent de Miramas en dix-neuf minutes par la D19 et réalisent un nettoyage méthodique sous bâche de lavage — ou à la vapeur sèche 100 °C en curatif (192 € TTC) si l’appareil n’a pas été ouvert depuis longtemps — avec désinfection homologuée, test des condensats, brossage du groupe extérieur et mesure du ΔT avant/après.',
          'Toute notre grille tarifaire TTC est publique et réservable en direct sur notre calendrier en ligne, déplacement à Coudoux (13111) inclus. Et si votre pompe à chaleur affiche un défaut ou disjoncte, appelez-nous d’abord au 04 13 41 49 01 : un technicien prend gratuitement cinq minutes au téléphone pour vérifier avec vous les points simples avant tout déplacement facturé (forfait diagnostic complet sur site avec rapport assurance : 100 € TTC).',
        ],
        bullets: [
          'Forfaits splits & consoles TTC : Mono-split préventif 156 € TTC | Curatif vapeur sèche 100 °C 192 € TTC | Console basse 165 € TTC.',
          'Multi-splits & gainables TTC : Bi-split 270 € TTC | Tri-split 380 € TTC | Gainable & Airzone 220 € TTC | Reprogrammation Airzone 200 € TTC.',
          'Équipements PAC & air sain TTC : PAC Air/Eau 270 € TTC | Ballon thermodynamique 174 € TTC | Entretien complet VMC 230 € TTC.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Réalisation locale • Coudoux — Secteur Maubequi (13111)',
      title: 'Couplage d’un gainable Airzone 5 zones avec une toiture photovoltaïque 6 kWc en autoconsommation',
      sectorAndBuilding:
        'Villa plain-pied de 134 m² construite en 2006 dans le quartier de Maubequi à Coudoux, équipée d’une centrale photovoltaïque de 6 kWc plein sud et chauffée jusque-là par des radiateurs électriques.',
      clientObservation:
        'Les propriétaires réinjectaient chaque après-midi d’été plus de 18 kWh solaires quasi gratuitement sur le réseau tout en souffrant de 28,5 °C dans le séjour et les chambres le soir, et souhaitaient réduire leur facture hivernale de convecteurs.',
      technicalDiagnosis:
        'Les combles à fermettes permettaient le passage fluide d’un réseau gainable suspendu à condition de redimensionner une trappe centrale pour loger une grille de reprise à haute surface libre réelle et d’implanter le groupe extérieur sur le pignon nord-est ombragé, à plus de 9 mètres de la limite séparative voisine.',
      solutionDelivered:
        'Pose d’un gainable Inverter haut rendement (SEER > 7,5 / SCOP > 4,4) sur silentblocs avec plénum motorisé Airzone Cloud 5 zones, équilibrage précis de la pression statique et programmation d’un scénario automatique « Surplus Solaire 12h30–17h00 » abaissant doucement l’inertie de la villa à 24 °C sur les kWh photovoltaïques gratuits.',
      artisanTakeaway:
        'À Coudoux, associer panneaux solaires existants et gainable Airzone bien programmé permet d’effacer l’essentiel du coût de rafraîchissement diurne tout en divisant la facture de chauffage d’hiver.',
    },

    ctaTitle: 'Optimisez le confort et l’autoconsommation de votre villa à Coudoux (13111)',
    ctaSubtitle:
      'À 19 minutes de notre atelier de Miramas : demandez votre étude thermique gratuite à domicile ou bloquez votre entretien annuel certifié à prix fixe TTC en ligne.',

    nearbyCommunes: [
      { slug: 'la-fare-les-oliviers', name: 'La Fare-les-Oliviers', note: 'Voisin immédiat à 4 min à l’ouest (D19)' },
      { slug: 'velaux', name: 'Velaux', note: 'À 5 min au sud dans la vallée de l’Arc' },
      { slug: 'ventabren', name: 'Ventabren', note: 'Collines voisines à 6 min à l’est vers Aix' },
      { slug: 'lancon-provence', name: 'Lançon-Provence', note: 'Val de Sibourg limitrophe à 5 min au nord' },
      { slug: 'eguilles', name: 'Éguilles', note: 'Plateau du Pays d’Aix à 12 min' },
    ],

    relatedGuides: [
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Rendement SEER / SCOP et silence : choisir entre Mitsubishi Electric, Daikin et Heiwa',
      },
      {
        slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
        title: 'Inertie thermique et surchauffe du soir en Provence : comment pré-rafraîchir sobrement',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Gainable multizone Airzone Cloud : programmation pièce par pièce et budget complet',
      },
      {
        slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
        title: 'Tarifs officiels TTC 2026 pour l’entretien de votre climatisation, PAC ou ballon à Coudoux',
      },
    ],

    faq: [
      {
        q: 'Mes panneaux solaires de 3 kWc ou 6 kWc à Coudoux suffisent-ils à alimenter une climatisation réversible ?',
        a: 'En journée ensoleillée entre 12h et 17h, tout à fait ! Contrairement à une idée reçue, une climatisation Inverter moderne en maintien de température n’appelle pas 3 000 W en permanence : elle module souvent entre 400 W et 1 100 W électriques, ce qu’une installation de 3 à 6 kWc couvre très aisément l’été. Cela permet de pré-rafraîchir la masse de la maison gratuitement avant la soirée (la nuit en revanche, sans batterie, le léger maintien bascule normalement sur le réseau).',
      },
      {
        q: 'Quelle économie réelle apporte un bon SCOP en remplacement de radiateurs électriques à Coudoux ?',
        a: 'Un radiateur électrique (même récent à cœur de fonte) a toujours un rendement de 1 pour 1 : 1 kWh payé = 1 kWh de chaleur. Une pompe à chaleur air-air réversible sérieuse dotée d’un SCOP de 4,3 à 4,7 restitue en moyenne sur l’hiver provençal plus de 4 kWh de chaleur pour 1 kWh électrique consommé, divisant considérablement le poste chauffage des pièces équipées.',
      },
      {
        q: 'Comment garantissez-vous le silence du groupe extérieur dans un lotissement calme comme Maubequi ou Ventadouïro ?',
        a: 'Nous sélectionnons des groupes extérieurs Inverter à très faible pression sonore, nous choisissons un emplacement dégagé évitant les effets d’écho face à la fenêtre d’un voisin, nous posons des supports antivibratiles haute densité, nous respectons les 2 à 3 m minimaux de tube cuivre constructeur pour éliminer les vibrations fluidiques et nous pouvons activer le mode silence nocturne.',
      },
      {
        q: 'Quel est le prix TTC d’un entretien annuel de climatisation, gainable ou PAC à Coudoux (13111) ?',
        a: 'Nos tarifs fixes TTC incluent le déplacement à Coudoux et l’attestation Cerfa Décret 2020-912 : 156 € TTC pour un mono-split préventif, 192 € TTC en nettoyage curatif vapeur sèche 100 °C, 165 € TTC pour une console, 220 € TTC pour un gainable & Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 174 € TTC pour un ballon thermodynamique et 230 € TTC pour une VMC.',
      },
      {
        q: 'Quel budget faut-il prévoir pour installer un gainable multizone Airzone dans une villa à Coudoux ?',
        a: 'Pour une villa coudoucenne de 100 à 160 m², l’installation complète d’un gainable réversible avec plénum motorisé Airzone ou Koolnova, thermostats connectés dans chaque pièce, réseau de gaines isolées et suspendues en combles, reprise calibrée et mise en service contrôlée se situe généralement entre 10 000 € et 20 000 € TTC selon le nombre de zones et la marque choisie.',
      },
      {
        q: 'Faites-vous un point gratuit au téléphone avant de facturer un déplacement de dépannage à Coudoux ?',
        a: 'Toujours ! Appelez notre atelier au 04 13 41 49 01 : un frigoriste vérifie gratuitement avec vous en 5 minutes le code erreur, le mode télécommande, les filtres et le tableau électrique. Si cela suffit à relancer la machine, vous économisez un déplacement. Si une intervention technique sur site est nécessaire, le forfait diagnostic avec rapport officiel assurance est fixe à 100 € TTC.',
      },
    ],
  },

  velaux: {
    slug: 'velaux',
    name: 'Velaux',
    zip: '13880',
    sectorLabel: "Pays d'Aix & Vallée de l'Arc",
    travelTime: '21 min depuis Miramas (D19 / D20)',
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Qualité d’Air, VMC & Climatisation sous Pinède à Velaux',
    metaDesc:
      'Sous les pins d’Alep à Velaux (13880) : duo clim réversible & VMC, alerte entrées d’air bouchées, entretien clim dès 156 € et VMC 230 € TTC (+215 avis).',
    heroEyebrow: 'Collines Boisées de Pins d’Alep & Vallée de l’Arc • Atelier à 21 min',
    h1: 'Climatisation, VMC & Air Sain sous les Pinèdes de Velaux (13880) : Recyclage, Renouvellement & Maintenance',
    summaryCapsule:
      'À 21 minutes de notre atelier de Miramas (SIREN 909 266 256), Maroan Gharib et les techniciens Air G Énergie (+215 avis Google 5/5, Expert Vérifié Gainable.fr, capacité fluides frigorigènes et garantie décennale) interviennent dans tout Velaux (13880 — vieux village perché autour de la tour, Bastide Neuve, La Verdière, Le Parterre, Les Fauvettes et Vallon des Brayes) pour installer vos climatisations réversibles et gainables Airzone, harmoniser le duo climatisation + VMC sous les pinèdes et assurer l’entretien conjoint clim (dès 156 € TTC) et VMC (230 € TTC).',
    intro:
      'Dominée par son village ancien en colline autour de l’oppidum de Roquepertuse et entourée de vastes boisements de pins d’Alep, de chênes verts et de garrigues, Velaux offre un cadre de vie verdoyant très apprécié entre l’Étang de Berre et Aix-en-Provence. Des grands quartiers pavillonnaires arborés de La Verdière, du Parterre et de la Bastide Neuve jusqu’aux maisons étagées du centre historique, l’habitat velauxien vit au contact direct de la pinède — avec son ombre agréable, mais aussi ses forts dépôts de pollens résineux au printemps, son humidité forestière d’automne et ses étés lourds sans brise au creux des vallons.',
    introSecond:
      'Sur le terrain à Velaux, cette proximité des arbres met en lumière une confusion fréquente que tout artisan sérieux se doit d’éclaircir avec pédagogie : beaucoup d’habitants pensent que leur climatisation « fait entrer de l’air neuf filtré de dehors » dans les chambres, et commettent l’erreur en hiver de scotcher les réglettes d’entrée d’air de leurs fenêtres ou de couper leur VMC pour ne pas sentir de filet frais ! Comprendre la différence vitale entre une climatisation qui recycle et une VMC qui renouvelle l’oxygène est la clé d’une maison à la fois tempérée, saine, sans moisissures et sobre en électricité.',

    heroFigure: {
      src: '/images/seo-2027/qualite-air-vmc-filtration-pollens.webp',
      alt: 'Maison familiale sous les pinèdes provençales bénéficiant d’une qualité d’air intérieur saine grâce au duo climatisation filtrée et VMC entretenue',
      caption:
        'Sous les pins d’Alep de Velaux (La Verdière, Bastide Neuve, Parterre) : la climatisation traite la température en recyclage, tandis que la VMC évacue humidité, CO₂ et polluants.',
    },

    keyMetrics: [
      { label: 'Intervention depuis Miramas', value: '21 min par La Fare & D20' },
      { label: 'Pédagogie air intérieur', value: 'Duo Clim (recyclage) + VMC (air neuf)' },
      { label: 'Entretien groupé malin', value: 'Clim dès 156 € • VMC combles 230 €' },
      { label: 'Dépannage éthique', value: 'Tri tél. 0 € • Diagnostic site 100 €' },
    ],

    localTable: {
      title: 'Génie climatique et qualité de l’air intérieur par secteur à Velaux (13880)',
      subtitle:
        'Synthèse technique Air G Énergie pour conjuguer confort thermique quatre saisons et hygiène aéraulique sous les collines boisées velauxiennes.',
      headers: [
        'Quartier de Velaux & typologie bâtie',
        'Enjeu thermique & qualité d’air sous pinède',
        'Solution recommandée par Air G Énergie',
        'Repères tarifaires TTC publics',
      ],
      rows: [
        [
          'Villas arborées sous pins d’Alep (La Verdière, Bastide Neuve, Vallon des Brayes)',
          'Forte charge de pollens de pin au printemps, chaleur étouffante en combles l’été et besoin de chauffage réactif l’hiver',
          'Gainable multizone Airzone (avec option AirQ Sensor / AirQ Box) + vérification complète du caisson VMC et des entrées d’air',
          'Gainable : 10 000 € à 20 000 € TTC • Entretien Gainable 220 € + VMC 230 € TTC',
        ],
        [
          'Lotissements familiaux & maisons R+1 (Le Parterre, Les Fauvettes, Plaine)',
          'Chambres humides ou confinées l’hiver (entrées d’air bouchées) et nuits d’août à 28 °C empêchant le sommeil',
          'Multisplit Inverter A+++ silencieux (Mitsubishi MSZ-AY/LN, Daikin Perfera) ou gainable d’étage + remise en service des réglettes d’air',
          'Entretien mono-split : 156 € TTC • Bi-split : 270 € TTC • Tri-split : 380 € TTC',
        ],
        [
          'Vieux village perché de Velaux (autour de la Tour-Musée et ruelles hautes)',
          'Murs anciens sans combles perdus, pièces parfois peu ventilées en rez-de-rue et contraintes de façade',
          'Consoles basses double flux ou splits compacts + diagnostic d’extraction VMC / déshumidification estivale',
          'Entretien console : 165 € TTC • Décontamination vapeur 100 °C : 192 € TTC',
        ],
        [
          'Bureaux, cabinets & commerces (zone de La Verdière, centre)',
          'Accueil du public exigeant renouvellement d’air hygiénique et conformité obligatoire au Décret n° 2020-912',
          'Cassettes 4 voies ou réseaux VRV/DRV avec maintenance annuelle désinfectante et délivrance du Cerfa réglementaire',
          'Cassette 4 voies : 180 € TTC • Parc tertiaire VRV / DRV : remise -20 %',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Vérité physique & santé de l’habitat',
        h2: 'Climatisation à recyclage vs VMC à renouvellement d’air : ne bouchez jamais vos entrées d’air de fenêtres l’hiver à Velaux !',
        paragraphs: [
          'Lors de nos visites d’entretien hivernal à La Verdière, au Parterre ou à la Bastide Neuve, nos techniciens lèvent systématiquement les yeux vers le haut des menuiseries PVC ou aluminium du salon et des chambres. Dans près d’une maison sur quatre, nous découvrons les réglettes d’entrée d’air bouchées par du ruban adhésif, du papier essuie-tout ou de la mousse, parfois accompagnées d’un disjoncteur de VMC volontairement coupé au tableau « pour éviter de faire entrer du froid et économiser du chauffage » ! Nous prenons alors le temps d’expliquer pourquoi ce réflexe abîme votre maison et dégrade l’air que respirent vos enfants.',
          'Première vérité fondamentale : une climatisation réversible résidentielle — qu’il s’agisse d’un split mural, d’une console ou d’un gainable Airzone — fonctionne à 100 % en recyclage d’air intérieur. Les deux tubes en cuivre isolés qui traversent votre mur ne transportent strictement aucun air extérieur, mais uniquement du fluide frigorigène liquide et gazeux en circuit hermétique ! Votre climatisation chauffe, refroidit, brasse et filtre l’air déjà présent dans la pièce, mais elle n’apporte pas une seule molécule d’oxygène neuf et n’évacue ni le CO₂ expiré la nuit, ni les COV du mobilier, ni les litres de vapeur d’eau produits par les douches, la cuisine et la respiration humaine.',
          'C’est votre VMC (Ventilation Mécanique Contrôlée, simple flux autoréglable, hygroréglable ou double flux) qui assure ce balayage vital : elle aspire l’air vicié et humide dans la cuisine, la salle de bain et les WC, créant une légère dépression qui fait entrer un filet d’air neuf sec par les entrées d’air des pièces de vie et des chambres. Si vous scotchez ces entrées d’air à Velaux sous prétexte qu’il fait 3 °C dehors, le moteur de VMC tourne à vide en forçant, l’humidité grimpe au-delà de 70 % — or un air humide est physiquement plus difficile et plus cher à chauffer qu’un air sec ! — des points noirs de moisissures apparaissent aux angles des plafonds froids et l’air intérieur se confine bien au-delà des seuils recommandés par Santé publique France (qui rappelle d’ailleurs la nécessité de conserver une VMC active 24h/24 et d’aérer grand ouvert au moins 10 minutes chaque jour, été comme hiver).',
        ],
        figure: {
          src: '/images/vmc-ventilation.webp',
          alt: 'Système de ventilation mécanique contrôlée VMC assurant le renouvellement continu de l’air neuf en complément d’une climatisation à Velaux',
          caption:
            'Complémentarité indispensable : ne jamais scotcher les entrées d’air de fenêtres ni couper la VMC, seule garante de l’évacuation du CO₂, de l’humidité et des moisissures.',
        },
        imageSide: 'right',
        highlightBox: {
          title: 'Astuce confort d’hiver Air G Énergie si une entrée d’air vous gêne',
          text: 'Si vous sentez un filet frais désagréable sous une menuiserie par jour de Mistral à Velaux, ne la scotchez jamais : faites vérifier si la réglette est montée à l’envers (le déflecteur doit diriger le jet vers le plafond où stagne l’air chaud de votre clim, et non vers le canapé !) ou passez sur des entrées d’air acoustiques hygroréglables.',
        },
      },
      {
        eyebrow: 'Confort 4 saisons sous les pins d’Alep',
        h2: 'Gainable Airzone (avec option AirQ) ou splits réversibles silencieux pour les villas et maisons de Velaux',
        paragraphs: [
          'Une fois le renouvellement d’air sain garanti par la VMC, le dimensionnement de votre système de chauffage et de rafraîchissement à Velaux suit notre méthode artisanale sur mesure. Dans les villas à combles perdus de Bastide Neuve, de La Verdière ou du Parterre, la climatisation gainable multizone Airzone ou Koolnova offre un confort acoustique et visuel inégalé : aucune unité murale apparente, une diffusion douce positionnée près des ouvertures vitrées sans souffler sur les lits, une grille de reprise calculée en surface libre réelle dans le dégagement, un détalonnage soigné des portes et un réglage précis de la pression statique disponible en Pascals.',
          'Pour les foyers velauxiens cernés par les pins d’Alep et les cyprès qui souffrent de rhinites printanières de mars à juin, le réseau gainable permet en outre d’intégrer au plénum l’option Airzone AirQ Sensor (mesure continue PM₂,₅, PM₁₀, CO₂, COV et humidité) et AirQ Box (ionisation réduisant les pollens et poussières fines brassés dans le volume habitable), sans jamais tomber dans le piège d’un filtre bricolé trop dense qui étoufferait le débit de la machine. Pour une installation gainable complète réalisée par nos soins, le budget constaté s’échelonne entre 10 000 € et 20 000 € TTC selon la surface, le nombre de zones régulées et la configuration (y compris en étage seul au-dessus d’un plancher chauffant conservé au RDC).',
          'Dans les maisons du vieux village perché de Velaux ou lorsque vous souhaitez équiper un séjour et deux ou trois chambres à budget maîtrisé sans travaux de faux-plafond, nous installons des monosplits, multisplits ou consoles basses parmi les références les plus fiables du marché (Mitsubishi Electric MSZ-HR, MSZ-AY, MSZ-LN ; Daikin Sensira, Perfera, Stylish ; Heiwa ; Panasonic ; Atlantic). Chaque pose respecte rigoureusement les longueurs minimales de cuivre constructeur sans boucles disgracieuses derrière le groupe, le calorifugeage anti-UV continu, l’épreuve d’étanchéité à l’azote et le tirage au vide profond au vacuomètre.',
        ],
        figure: {
          src: '/images/city-install/img-3.webp',
          alt: 'Installation soignée d’une climatisation réversible par les frigoristes Air G Énergie dans une maison résidentielle provençale arborée',
          caption:
            'Étude thermique pièce par pièce à Velaux : intégration soignée, respect des longueurs frigorifiques constructeur et prise en compte de vos futurs travaux d’isolation.',
        },
        imageSide: 'left',
        bullets: [
          'Écoute préalable de vos projets d’isolation à 6 ou 12 mois pour dimensionner au plus juste sans courts-cycles.',
          'Protection des groupes extérieurs installés sous pinède : dégagement supérieur facilitant l’enlèvement des aiguilles de pin.',
          'Garantie décennale et attestation officielle de capacité fluides frigorigènes Air G Énergie (SIREN 909 266 256).',
        ],
      },
      {
        eyebrow: 'Double hygiène aéraulique en combles',
        h2: 'L’entretien conjoint Climatisation (dès 156 € TTC) + Caisson VMC (230 € TTC) : le rendez-vous santé des maisons velauxiennes',
        paragraphs: [
          'Sous les pinèdes de Velaux, deux équipements travaillent main dans la main 365 jours par an et s’encrassent exactement pour les mêmes raisons : votre climatisation et votre caisson de VMC suspendu dans les combles ! Côté climatisation, les aiguilles de pin sèchent sur la grille arrière du groupe extérieur tandis qu’à l’intérieur, l’humidité de condensation estivale colle poussières et spores sur l’échangeur et sur la turbine cylindrique de soufflage. Sans lavage professionnel annuel (et conformément au Décret n° 2020-912 imposant le contrôle certifié Cerfa au maximum tous les 2 ans dès 4 kW), le débit baisse, l’odeur d’humide s’installe et la consommation grimpe de 20 à 30 %.',
          'Côté VMC, combien de propriétaires velauxiens savent dans quel état se trouve leur caisson d’extraction après cinq ou huit ans dans les combles ? Lorsque nous montons l’inspecter, nous trouvons très régulièrement une roue de ventilateur alourdie d’une gangue grasse de poussières et de vapeurs de cuisson (qui finit par gripper les roulements et constitue un vrai risque d’échauffement électrique), des bouches hygroréglables bloquées et parfois une gaine souple de salle de bain affaissée en point bas et remplie de trois litres d’eau de condensation stagnante qui bloque totalement l’aspiration !',
          'C’est pourquoi tant de nos clients à Velaux profitent de notre venue pour regrouper l’entretien annuel de leur climatisation (156 € TTC mono-split préventif, 192 € TTC curatif vapeur sèche 100 °C, 220 € TTC gainable & Airzone, 270 € TTC bi-split) et le forfait entretien complet VMC simple ou double flux à 230 € TTC : démontage et dégraissage de la turbine du caisson en combles, vérification de la tension des gaines sans poche d’eau, nettoyage et contrôle de débit des bouches cuisine/SDB/WC et vérification des entrées d’air des chambres.',
        ],
        bullets: [
          'Entretien Climatisation TTC : Mono-split 156 € | Vapeur sèche 100 °C 192 € | Console 165 € | Bi-split 270 € | Tri-split 380 €.',
          'Entretien Gainable & Airzone en combles : 220 € TTC (contrôle ΔT, désinfection batterie/bac, volets motorisés, serrage borniers).',
          'Entretien annuel VMC simple ou double flux : 230 € TTC | PAC Air/Eau : 270 € TTC | Ballon thermodynamique : 174 € TTC.',
          'Réservation directe en ligne à prix publics fixes, déplacement à Velaux (13880) et attestation Cerfa inclus.',
        ],
      },
      {
        eyebrow: 'Éthique artisanale & recherche de panne',
        h2: 'Dépannage climatisation à Velaux : 5 minutes gratuites au téléphone avant tout diagnostic sur site (100 € TTC)',
        paragraphs: [
          'Rien n’agace plus un propriétaire en panne de chauffage un soir de janvier ou de climatisation en plein mois de juillet que de payer un forfait déplacement au prix fort pour s’entendre dire en trois minutes qu’un bouton de télécommande était sur « Dry/Fan » ou qu’un cycle de dégivrage normal était en cours. Chez Air G Énergie, nous pratiquons le métier autrement : lorsque vous appelez le 04 13 41 49 01 depuis Velaux, vous parlez à une équipe technique qui vous pose gratuitement les vraies questions de premier secours (marque, référence, nombre de clignotements LED, état du différentiel 30 mA, conflit chaud/froid sur un multisplit). Si nous pouvons vous dépanner gratuitement à distance en cinq minutes, nous en sommes fiers.',
          'Lorsque la panne est bien réelle et nécessite l’intervention d’un frigoriste à Velaux — perte progressive de performance, disjonction franche, écoulement de condensats au mur ou code défaut électronique — notre forfait diagnostic complet sur site avec mesures électriques/frigorifiques et remise d’un rapport écrit officiel (accepté par les assurances habitation en cas de surtension d’orage) est fixé à 100 € TTC.',
          'Sur place, nous refusons tout changement de carte électronique au hasard et toute « recharge de gaz » illégale sans recherche de fuite : nous testons séparément vanne 4 voies, sondes thermistances, isolement compresseur et pompe de relevage, et toute suspicion de manque de fluide donne lieu à une recherche réglementaire au détecteur électronique homologué et sous pression d’azote sec afin de réparer durablement l’origine de la fuite.',
        ],
        highlightBox: {
          title: 'Conseil spécial pinèdes de Velaux après un orage d’automne ou le pollen de mai',
          text: 'Jetez deux fois par an un simple coup d’œil derrière votre groupe extérieur au jardin : retirer à la main les aiguilles de pin et feuilles coincées contre la grille arrière évite d’asphyxier le ventilateur en attendant notre nettoyage haute précision annuel.',
        },
      },
    ],

    fieldCaseStudy: {
      badge: 'Diagnostic croisé réel • Velaux — La Verdière (13880)',
      title: 'Suppression d’odeurs de moisi et d’humidité hivernale grâce au duo curatif vapeur 100 °C + remise à neuf VMC',
      sectorAndBuilding:
        'Villa familiale de 122 m² entourée de pins d’Alep dans le quartier de La Verdière à Velaux, chauffée et climatisée par un tri-split installé cinq ans plus tôt, avec VMC simple flux hygroréglable en combles.',
      clientObservation:
        'Les occupants se plaignaient d’une odeur tenace de sous-bois humide dès l’allumage des splits dans les chambres, de buée matinale au bas des fenêtres l’hiver et de maux de tête au réveil, pensant que la climatisation « fabriquait de l’humidité ».',
      technicalDiagnosis:
        'Notre visite a mis au jour deux problèmes conjugués : d’une part toutes les entrées d’air des fenêtres des chambres avaient été obstruées avec de la mousse deux hivers plus tôt et la gaine VMC de la salle de bain était déboîtée dans les combles (zéro extraction réelle !) ; d’autre part les trois turbines des splits n’avaient jamais été lavées en cinq ans et étaient tapissées de biofilm fongique nourri par cet air intérieur saturé à 74 % d’humidité.',
      solutionDelivered:
        'Décontamination curative complète des trois unités intérieures (turbines, batteries et bacs) et du groupe extérieur, remise en état intégrale du caisson et des manchons VMC en combles (forfait VMC 230 € TTC) et réouverture propre des entrées d’air des chambres : en 48 heures, l’hygrométrie intérieure est redescendue à 50 % et l’air soufflé a retrouvé une neutralité totale.',
      artisanTakeaway:
        'Une climatisation ne remplace jamais une VMC, et une maison dont on bouche les entrées d’air encrasse deux fois plus vite ses turbines de climatisation par excès d’humidité.',
    },

    ctaTitle: 'Installation réversible, entretien clim ou révision VMC à Velaux (13880) ?',
    ctaSubtitle:
      'Nos frigoristes arrivent en 21 minutes depuis Miramas : demandez votre étude gratuite à domicile ou réservez en ligne votre entretien climatisation et VMC à tarif fixe TTC.',

    nearbyCommunes: [
      { slug: 'coudoux', name: 'Coudoux', note: 'Commune voisine à 5 min au nord' },
      { slug: 'la-fare-les-oliviers', name: 'La Fare-les-Oliviers', note: 'À 7 min à l’ouest dans la vallée de l’Arc' },
      { slug: 'ventabren', name: 'Ventabren', note: 'À 7 min à l’est vers le Pays d’Aix (D10)' },
      { slug: 'lancon-provence', name: 'Lançon-Provence', note: 'Val de Sibourg & plateau à 10 min au nord' },
      { slug: 'cabries', name: 'Cabriès', note: 'Sud du Pays d’Aix à 18 min' },
    ],

    relatedGuides: [
      {
        slug: 'climatisation-vmc-aeration-hiver-entrees-air-bouchees',
        title: 'Climatisation & VMC en hiver : pourquoi il ne faut jamais boucher ses entrées d’air de fenêtres',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Odeur de moisi ou turbine encrassée : préventif (156 €) vs curatif vapeur 100 °C (192 €)',
      },
      {
        slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
        title: 'Diagnostic panne climatisation : recherche de fuite, sondes et pré-diagnostic gratuit',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Décret 2020-912 : tout comprendre sur l’entretien obligatoire et l’attestation Cerfa',
      },
    ],

    faq: [
      {
        q: 'Est-il vrai qu’une climatisation n’apporte aucun air neuf de l’extérieur dans la maison ?',
        a: 'Oui, c’est 100 % exact sur les climatisations résidentielles (splits, consoles et gainables) : seuls deux tubes de cuivre transportant le fluide frigorigène en circuit fermé relient l’intérieur et l’extérieur. L’appareil recycle, filtre et tempère l’air de la pièce. Le renouvellement en oxygène neuf et l’évacuation de l’humidité et du CO₂ sont assurés exclusivement par votre VMC et vos entrées d’air (complétés par 10 minutes d’aération quotidienne recommandées par Santé publique France).',
      },
      {
        q: 'Pourquoi est-ce une erreur de boucher les réglettes d’entrée d’air au-dessus des fenêtres en hiver à Velaux ?',
        a: 'Parce qu’en bloquant l’arrivée d’air sec, vous empêchez la VMC d’extraire la vapeur d’eau des douches, de la cuisine et de la respiration nocturne : l’air intérieur se charge d’humidité (plus coûteuse à chauffer !), de CO₂ et de polluants, des moisissures noires se développent sur les murs froids et dans la turbine de votre climatisation, et le moteur de VMC s’use prématurément en aspirant dans le vide.',
      },
      {
        q: 'Pouvez-vous entretenir en même temps ma climatisation et ma VMC lors d’un seul passage à Velaux (13880) ?',
        a: 'Oui, et c’est vivement conseillé pour les maisons entourées de pins à Velaux ! Vous pouvez réserver ensemble à tarifs publics fixes TTC l’entretien de votre climatisation (156 € TTC mono-split, 192 € TTC curatif vapeur 100 °C, 220 € TTC gainable Airzone, 270 € TTC bi-split, 380 € TTC tri-split) et l’entretien complet de votre VMC simple ou double flux en combles à 230 € TTC.',
      },
      {
        q: 'Les aiguilles et pollens de pins d’Alep à La Verdière ou Bastide Neuve abîment-ils le groupe extérieur ?',
        a: 'Les aiguilles de pin et chatons polliniques s’accumulent derrière le groupe extérieur contre les ailettes aluminium du condenseur, réduisant l’échange thermique, et peuvent boucher le trou d’évacuation des eaux de dégivrage sous le châssis en hiver. Un dégagement régulier autour de l’appareil et notre lavage annuel préservent le compresseur et le rendement saisonnier.',
      },
      {
        q: 'Quel budget prévoir pour installer une climatisation gainable multizone Airzone dans une villa à Velaux ?',
        a: 'Pour une villa velauxienne de 100 à 160 m² équipée d’un gainable réversible complet avec régulation pièce par pièce Airzone ou Koolnova, réseau de gaines isolées suspendues en combles, reprise calculée en surface libre réelle et mise en service contrôlée au vacuomètre (avec option AirQ anti-pollens disponible), le budget clé en main se situe généralement entre 10 000 € et 20 000 € TTC.',
      },
      {
        q: 'Comment fonctionne votre service de dépannage climatisation à Velaux en cas de panne ou de fuite ?',
        a: 'Vous appelez d’abord le 04 13 41 49 01 : un frigoriste réalise gratuitement avec vous un pré-diagnostic téléphonique de 5 minutes pour résoudre à distance tout blocage simple sans vous facturer un déplacement. Si une intervention technique sur place s’impose, notre forfait diagnostic instrumenté avec rapport officiel assurance est fixe à 100 € TTC, sans jamais pratiquer de recharge de gaz sauvage sans recherche de fuite.',
      },
    ],
  },
};
