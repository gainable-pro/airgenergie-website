import type { CityContent } from './cities-types';

export const CITIES_ETANG_MIRAMAS: Record<string, CityContent> = {
  miramas: {
    slug: 'miramas',
    name: 'Miramas',
    zip: '13140',
    sectorLabel: 'Miramas & Étang Ouest',
    travelTime: '0 à 6 min (siège social sur place)',
    isMajorPole: true,
    layoutVariant: 'urban-pole',

    metaTitle: 'Frigoriste à Miramas (13140) : Atelier Clim & Gainable Air G',
    metaDesc:
      'Siège Air G Énergie aux Bastides de Bauquières à Miramas : étude thermique, gainable Airzone, splits Daikin/Mitsubishi et entretien dès 156 € TTC.',
    heroEyebrow: 'Siège & Atelier • 3 rue du Pourra, Les Bastides de Bauquières (13140)',
    h1: 'Atelier Air G Énergie à Miramas (13140) : Étude Thermique, Gainable Multizone & Maintenance Frigoriste',
    summaryCapsule:
      'Installée au 3 rue du Pourra (Les Bastides de Bauquières, 13140 Miramas), la société Air G Énergie (SIREN 909 266 256, dirigée par Maroan Gharib, artisan frigoriste titulaire de l’attestation réglementaire de capacité fluides frigorigènes, Garantie Décennale, Expert Vérifié Gainable.fr et +215 avis Google 5/5) intervient en quelques minutes dans tous les quartiers miramasséens : gainable multizone Airzone/Koolnova, splits Mitsubishi Electric, Daikin, Heiwa ou Atlantic, dépannage honnête et entretien dès 156 € TTC.',
    intro:
      'Miramas n’est pas un simple point sur une carte commerciale pour notre équipe : c’est la commune où vivent nos véhicules, notre outillage frigorifique et notre atelier, au cœur du lotissement Les Bastides de Bauquières. Du centre-gare historique aux villas familiales de Chantegrive, de Taussane, de Saint-Suspi, de La Carraire ou du Mas Neuf, nous intervenons chaque semaine chez des voisins que nous croisons au quotidien. Cette proximité change radicalement notre manière d’exercer le métier de climaticien : ici, pas de commercial pressé qui vend un carton sur catalogue ni de sous-traitant inconnu envoyé le jour du chantier.',
    introSecond:
      'Avant de prononcer le moindre chiffre en kilowatts ou de suggérer une marque, nous prenons le temps d’écouter comment vit réellement votre foyer. Quelles chambres restent étouffantes à 22h30 après trois semaines de canicule ? Prévoyez-vous de souffler de la laine minérale dans vos combles ou de remplacer vos baies vitrées dans six mois ? Souffrez-vous d’allergies aux pollens de cyprès autour du golf de la Poudrerie ? C’est cette écoute technique préalable qui fait la différence entre une machine qui brasse de l’air et un confort silencieux pendant quinze ans.',

    heroFigure: {
      src: '/images/city-miramas-hero.webp',
      alt: 'Séjour lumineux d’une maison à Miramas équipé d’une climatisation réversible intégrée avec soin par Air G Énergie',
      caption:
        'Intervention à deux pas de notre atelier des Bastides de Bauquières (13140 Miramas) : intégration soignée, étude thermique pièce par pièce et mise en service contrôlée.',
    },

    keyMetrics: [
      { label: 'Atelier local', value: 'Bastides de Bauquières (13140)' },
      { label: 'Réactivité Miramas', value: 'Moins de 10 min de trajet' },
      { label: 'Entretien certifié', value: 'Dès 156 € TTC (Cerfa inclus)' },
      { label: 'Réputation vérifiée', value: '+215 avis Google (5/5)' },
    ],

    subpageHooks: {
      gainableTitle: 'Climatisation Gainable Multizone Airzone à Miramas',
      gainableSummary:
        'Dimensionnement aéraulique complet dans les combles à fermettes de Chantegrive, Taussane, Saint-Suspi et Bauquières : plénum motorisé Airzone ou Koolnova, calcul de reprise libre et équilibrage de pression statique.',
      entretienTitle: 'Entretien & Nettoyage Vapeur 100 °C de Climatisation à Miramas',
      entretienSummary:
        'Réservation directe en ligne avec créneau confirmé : mono-split préventif à 156 € TTC, décrassage curatif vapeur sèche 100 °C à 192 € TTC, gainable Airzone à 220 € TTC et attestation réglementaire Cerfa.',
    },

    localTable: {
      title: 'Typologies d’habitat à Miramas et préconisations thermiques de notre atelier',
      subtitle:
        'Chaque quartier miramasséen possède ses contraintes de charpente, d’inertie et de voisinage : voici nos arbitrages de terrain constatés au fil de nos chantiers sur le 13140.',
      headers: [
        'Secteur de Miramas',
        'Configuration du bâti',
        'Solution recommandée',
        'Vigilance technique Air G Énergie',
      ],
      rows: [
        [
          'Bastides de Bauquières, Taussane & Saint-Suspi',
          'Villas RT 2012 ou récentes très étanches, combles perdus à fermettes, baies sud-ouest',
          'Gainable multizone Airzone ou Koolnova (10 000 € à 20 000 € TTC selon zones)',
          'Maîtriser le déphasage thermique du soir sans surdimensionner, vérifier le détalonnage des portes et régler la pression statique',
        ],
        [
          'Chantegrive, Les Molières & Mas Neuf',
          'Pavillons des années 1975-2000, parfois chauffés par convecteurs ou plancher chauffant RDC',
          'Gainable coin nuit ou multisplit Inverter Mitsubishi MSZ-AY / Daikin Perfera',
          'Anticiper une isolation future des combles pour ne pas surcalibrer la puissance, protéger le groupe des rafales de Mistral',
        ],
        [
          'Centre-Gare, Avenue Charles de Gaulle & copropriétés',
          'Appartements traversants et maisons de ville mitoyennes sans combles accessibles',
          'Monosplit ou bi-split ultra-silencieux (Daikin Stylish, Mitsubishi LN, Heiwa) ou faux-plafond couloir',
          'Respect strict des longueurs minimales de cuivre constructeur sur balcon, plots antivibratiles et gestion propre des condensats',
        ],
        [
          'La Carraire, Zone des Molières & commerces',
          'Bureaux, cabinets médicaux, boutiques et locaux tertiaires à forte fréquentation',
          'Cassettes 4 voies, plafonniers ou réseau VRV/DRV (remise entretien -20 %)',
          'Équilibrage des flux hors postes de travail, entretien obligatoire Décret 2020-912 (4 à 70 kW) et traçabilité Cerfa',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Méthode d’artisan miramasséen',
        h2: 'Pourquoi une visite thermique aux Bastides, à Taussane ou à Chantegrive commence toujours par l’écoute du bâti',
        paragraphs: [
          'À Miramas, le climat combine deux extrêmes bien connus des habitants : la réverbération minérale venue de la plaine de la Crau toute proche et l’influence humide de la rive nord de l’Étang de Berre, suivies l’hiver par des couloirs de Mistral glacé. Lors des étés récents marqués par des vagues de chaleur durables — jusqu’à 23 jours consécutifs observés par Météo-France dans le Sud — même les villas récentes de Taussane, de Saint-Suspi ou des Bastides de Bauquières deviennent étouffantes après 21h30. L’explication est purement physique : une enveloppe conforme aux normes RT 2012 ou RE 2020 freine les échanges thermiques dans les deux sens. Dès que le rayonnement solaire traverse les vitrages ouest l’après-midi sans protection extérieure, les calories s’accumulent dans la dalle et les doublages puis ressortent en soirée par inertie thermique.',
          'Face à cet inconfort nocturne, le piège classique consiste à installer une puissance excessive « pour être tranquille ». Or un climatiseur surdimensionné refroidit l’air ambiant en quelques minutes, coupe son compresseur avant d’avoir déshumidifié la pièce, puis redémarre sans cesse en cycles courts énergivores et bruyants. Lors de notre étude gratuite à domicile sur Miramas, nous relevons vos surfaces vitrées, l’orientation exacte, l’épaisseur d’isolant en toiture et vos travaux prévus : si vous envisagez de rénover l’isolation des combles dans six mois, nous dimensionnons la machine pour le bâti isolé définitif et non à l’aveugle.',
          'Cette franchise vaut aussi sur le choix des marques. Nous ne sommes mariés à aucun grossiste unique : nous posons et entretenons quotidiennement Mitsubishi Electric (du MSZ-HR au cœur de gamme silencieux MSZ-AY jusqu’au design MSZ-LN), Daikin (Sensira, Perfera, Stylish, Emura), Heiwa pour les budgets maîtrisés exigeant une excellente fiabilité, ainsi qu’Atlantic, Panasonic, Toshiba ou Hitachi. Chaque gamme est choisie en fonction de votre usage réel — appoint d’été ou chauffage principal tout l’hiver — et de la disponibilité durable des pièces détachées.',
        ],
        bullets: [
          'Bilan thermique réel pièce par pièce tenant compte des apports solaires ouest, du nombre d’occupants et des travaux d’isolation programmés.',
          'Implantation extérieure étudiée pour préserver vos terrasses et vos voisins immédiats de toute nuisance sonore ou courant d’air chaud.',
          'Respect intégral des préconisations frigorifiques : longueurs minimales de liaison cuivre, tirage au vide profond au vacuomètre et épreuve sous azote sec.',
        ],
        figure: {
          src: '/images/seo-2027/miramas-villa-groupe-exterieur-discret.webp',
          alt: 'Groupe extérieur de climatisation posé discrètement sur plots antivibratiles contre le mur d’une villa contemporaine à Miramas',
          caption:
            'Pose extérieure soignée sur villa miramasséenne : plots amortisseurs haute densité, dégagement aéraulique respecté et liaisons protégées anti-UV.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Spécialité Expert Vérifié Gainable.fr',
        h2: 'Conception de réseaux gainables multizones Airzone et Koolnova dans les combles de Miramas',
        paragraphs: [
          'Une grande partie du parc pavillonnaire de Miramas — qu’il s’agisse des villas plain-pied de Chantegrive et du Mas Neuf ou des maisons à étage vers Saint-Suspi — dispose de combles perdus en charpente industrielle. C’est l’architecture idéale pour intégrer une climatisation gainable invisible, véritable référence du confort résidentiel. L’unité intérieure disparaît totalement au-dessus du plafond ou dans un faux-plafond de couloir ; seules demeurent visibles d’élégantes grilles de soufflage double déflexion ou linéaires et une reprise soigneusement intégrée. Enveloppe constatée à Miramas : généralement entre 10 000 € et 20 000 € TTC pour une installation complète multizone selon la surface, le nombre de pièces régulées et les finitions, avec une vraie plus-value patrimoniale à la revente.',
          'Là où beaucoup d’installations déçoivent faute de rigueur aéraulique, notre équipe applique la physique du bâtiment sans raccourci. La puissance sensible transportée par l’air suit la relation P ≈ 0,34 × Q (m³/h) × ΔT (K) : si la reprise d’air est sous-dimensionnée ou si une gaine souple est écrasée derrière une fermette, le débit Q s’effondre, la machine siffle et les chambres du fond restent tièdes. Nous calculons toujours la grille de reprise selon sa surface libre utile réelle (car les ailettes et le filtre retirent une part importante de la section nominale d’une grille 600 × 400 mm) et nous vérifions le retour d’air portes fermées par détalonnage de 1,5 à 2 cm ou grilles de transfert acoustiques.',
          'Côté régulation pièce par pièce, nous associons l’unité gainable à un plénum motorisé Airzone ou Koolnova interfacé via la passerelle constructeur vérifiée par référence exacte. Chaque chambre dispose de son thermostat indépendant (filaire ou radio) et du pilotage Airzone Cloud sur smartphone. Lors de la mise en service, nous réglons la pression statique disponible du ventilateur en fonction des pertes de charge réelles du réseau afin que la fermeture automatique de trois chambres sur quatre n’engendre jamais de bruit de souffle dans la dernière pièce ouverte.',
        ],
        highlightBox: {
          title: 'Pollens du parc de la Poudrerie : l’apport concret d’Airzone AirQ',
          text: 'Autour du golf, de Saint-Suspi et du parc de la Poudrerie, les pics printaniers de pollens de cyprès, de pins et d’oliviers gênent de nombreuses familles. Sur un réseau gainable compatible, nous pouvons intégrer la sonde AirQ Sensor (mesure continue CO₂, particules fines PM2,5/PM10, COV et humidité) et le caisson d’ionisation AirQ Box dans le plénum pour réduire poussières et allergènes en suspension — en complément indispensable d’une VMC entretenue qui assure seule le renouvellement d’air neuf.',
        },
        figure: {
          src: '/images/real-gainable-attic-install.webp',
          alt: 'Unité gainable et plénum motorisé suspendus avec gaines isolées tendues dans les combles d’une maison à Miramas',
          caption:
            'Chantier gainable Air G Énergie en combles perdus : réseau isolé suspendu sans coude écrasé et accès permanent préservé au filtre et au bac à condensats.',
        },
        imageSide: 'left',
      },
      {
        eyebrow: 'Dépannage honnête & rigueur frigorifique',
        h2: 'Diagnostic de panne à Miramas : pré-diagnostic gratuit par téléphone et chasse aux fuites sans recharge sauvage',
        paragraphs: [
          'Quand une climatisation s’arrête un soir de juillet à La Carraire ou un matin de Mistral glacial près de la gare de Miramas, l’angoisse du client est souvent double : avoir trop chaud ou trop froid, et craindre une facture opaque. Chez Air G Énergie, notre règle d’artisan voisin est intangible : avant de déclencher tout déplacement payant, appelez notre atelier au 04 13 41 49 01. En cinq minutes au téléphone, nous vérifions avec vous le code défaut affiché, le mode de la télécommande (un conflit maître/esclave sur un multisplit est très fréquent !), l’état des filtres ou la présence d’un simple cycle normal de dégivrage extérieur. Si nous pouvons vous dépanner gratuitement à distance, nous le faisons avec plaisir.',
          'Lorsqu’une vraie panne matérielle nécessite notre venue à domicile, nous appliquons un forfait transparent de diagnostic technique et rapport officiel assurance à 100 € TTC (ou 200 € TTC s’il s’agit d’une reprogrammation complète de système gainable / Airzone déconfiguré). Nous ne remplaçons jamais une carte électronique Inverter au hasard : chaque composant — sonde CTN, bobine de vanne 4 voies, moteur ventilateur DC, pompe de relevage, isolement électrique du compresseur — est testé au multimètre et aux manomètres.',
          'Surtout, rappelons une vérité technique fondamentale : un circuit frigorifique hermétique ne « consomme » jamais son gaz comme une voiture consomme du carburant. Si un confrère vous propose une simple « recharge de gaz » annuelle sans chercher pourquoi la charge a baissé, fuyez : c’est à la fois interdit par la réglementation environnementale sur les fluides frigorigènes et ruineux pour votre compresseur. Titulaires de l’attestation officielle de capacité, nous recherchons systématiquement l’origine exacte de la micro-fuite (dudgeon fissuré, écrou flare desserré par dilatation, brasure poreuse) au détecteur électronique homologué, à la solution moussante et par mise sous épreuve d’azote sec avant toute réparation durable.',
        ],
        figure: {
          src: '/images/seo-2027/diagnostic-frigoriste-manometre-fuite.webp',
          alt: 'Frigoriste Air G Énergie contrôlant les pressions au manomètre électronique sur un groupe extérieur lors d’un diagnostic à Miramas',
          caption:
            'Contrôle instrumental sur groupe extérieur à Miramas : mesure de surchauffe, test des sondes et contrôle d’étanchéité réglementaire sans jamais improviser une recharge.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Entretien réglementaire & hygiène de l’air',
        h2: 'Forfaits d’entretien TTC réservables en ligne à Miramas : turbine, vapeur sèche 100 °C et VMC',
        paragraphs: [
          'Dépoussiérer ses tamis tous les mois est un excellent réflexe que nous encourageons chez tous nos clients miramasséens — sur un gainable, laver ou aspirer le filtre de reprise tous les trois mois protège directement le débit d’air. Mais croire que cela suffit à entretenir une climatisation est une illusion coûteuse. Tout l’été, la vapeur d’eau contenue dans l’air condense sur la batterie froide de l’unité intérieure. Mêlée aux micro-poussières qui traversent le tamis, cette humidité forme un biofilm gras sur les ailettes de l’échangeur, dans le bac à condensats et surtout sur les pales de la turbine tangentielle. Résultat : la ventilation perd jusqu’à un tiers de sa portée, la consommation électrique grimpe de 20 à 30 % et des odeurs de moisi apparaissent au démarrage.',
          'Par ailleurs, le décret n° 2020-912 du 28 juillet 2020 rend obligatoire l’entretien par un professionnel qualifié au minimum tous les deux ans pour toute installation thermodynamique dont la puissance nominale est comprise entre 4 et 70 kW, avec remise d’une attestation officielle sous quinze jours. À Miramas, où les pompes à chaleur air-air assurent quatre mois de rafraîchissement intense ET cinq mois de chauffage hivernal sous le Mistral chargé de poussières, nous recommandons vivement une visite préventive annuelle.',
          'Pour vous éviter toute attente de devis, toute notre grille tarifaire TTC est publique et réservable en direct sur notre module en ligne : 156 € TTC pour l’entretien préventif complet d’un mono-split sous bâche de protection murale, 192 € TTC pour une remise à neuf curative à la vapeur sèche haute pression 100 °C (idéale sur un split non entretenu depuis deux à quatre ans), 165 € TTC sur console basse, 180 € TTC sur cassette 4 voies, 220 € TTC sur gainable & Airzone avec relevé du ΔT avant/après, 270 € TTC sur bi-split ou PAC Air/Eau, 380 € TTC sur tri-split, 174 € TTC sur ballon thermodynamique et 230 € TTC pour l’entretien complet de votre caisson de VMC.',
        ],
        bullets: [
          'Pose systématique d’une bâche de recueil étanche sur les splits muraux pour laver en profondeur la turbine et le bac sans salir vos peintures.',
          'Contrôle d’étanchéité du circuit frigorifique au détecteur électronique sensible, resserrage des borniers électriques hors tension et test d’écoulement des condensats.',
          'Remise systématique de votre rapport d’intervention détaillé et de l’attestation réglementaire Cerfa (Décret 2020-912) valable pour votre assurance habitation.',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain réel • Quartier Chantegrive (13140 Miramas)',
      title: 'Gainable bruyant et chambres du fond mal rafraîchies dans un pavillon de 118 m²',
      sectorAndBuilding:
        'Villa plain-pied des années 1990 à Chantegrive (Miramas), charpente fermettes, équipée trois ans plus tôt d’un gainable 7,1 kW avec 4 zones motorisées par une entreprise extérieure disparue.',
      clientObservation:
        'Sifflement aigu dans les bouches dès que deux chambres arrivaient à température la nuit, et écart de plus de 3 °C dans la suite parentale située en bout de couloir.',
      technicalDiagnosis:
        'Inspection complète en combles : grille de reprise centrale sous-dimensionnée (400 × 300 mm encrassée sans prise en compte de la perte de section libre), deux gaines souples écrasées sur des entraits de fermettes, portes de chambres non détalonnées (0,3 cm au sol) et pression statique laissée au réglage usine maximal sans adaptation à la courbe ventilateur.',
      solutionDelivered:
        'Création et pose d’un caisson de reprise élargi à haute surface libre avec filtre accessible depuis le dégagement, reprise du cheminement suspendu des gaines isolées, rabotage propre de 1,5 cm sous les portes des chambres, nettoyage complet de l’échangeur et recalibrage précis de la pression statique disponible et de la passerelle Airzone (forfait reprogrammation + maintenance).',
      artisanTakeaway:
        'Un gainable qui souffle mal ou qui siffle n’est presque jamais une « mauvaise marque » : 9 fois sur 10, c’est la reprise d’air et l’équilibrage aéraulique qui ont été bâclés à la pose.',
    },

    verifiedLocalReview: {
      author: 'Roxane Delaby',
      context: 'Miramas • Installation Climatisation Gainable (Avis Google 5★)',
      text: "Super intervention d'Air G Énergie ! Entreprise très professionnelle, réactive et un travail d'une grande propreté pour l'installation de notre climatisation. Je recommande vivement !",
    },

    ctaTitle: 'Besoin de votre artisan frigoriste voisin à Miramas (13140) ?',
    ctaSubtitle:
      'Étude thermique gratuite à domicile aux Bastides, Taussane, Chantegrive, Saint-Suspi ou centre-ville, pré-diagnostic panne gratuit au 04 13 41 49 01 et entretien réservable en ligne.',

    nearbyCommunes: [
      {
        slug: 'miramas-le-vieux',
        name: 'Miramas-le-Vieux',
        note: 'Village perché en pierre à 6 min : consoles basses et groupes dissimulés',
      },
      {
        slug: 'saint-chamas',
        name: 'Saint-Chamas',
        note: 'Rives de l’Étang de Berre à 8 min : protection air salin et nettoyage vapeur 100 °C',
      },
      {
        slug: 'grans',
        name: 'Grans',
        note: 'Vallée de la Touloubre à 8 min : mas rénovés et gainables Airzone en villa',
      },
      {
        slug: 'entressen',
        name: 'Entressen',
        note: 'Plaine de la Crau à 9 min : pavillons exposés au Mistral et PAC grand froid',
      },
      {
        slug: 'istres',
        name: 'Istres',
        note: 'Grand pôle voisin à 12 min : déshumidification, multisplits et entretien VMC',
      },
    ],

    relatedGuides: [
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Climatisation gainable multizone Airzone : fonctionnement, reprise et budget réel',
      },
      {
        slug: 'reprise-air-pression-statique-gainable-souffle-mal',
        title: 'Reprise d’air et pression statique : pourquoi un gainable souffle mal ou siffle',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Entretien préventif vs nettoyage curatif vapeur 100 °C : protéger la turbine',
      },
      {
        slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
        title: 'Panne climatisation, disjonction ou fuite de gaz : le vrai diagnostic frigoriste',
      },
    ],

    faq: [
      {
        q: 'Où se situe exactement l’atelier Air G Énergie à Miramas et peut-on vous joindre directement ?',
        a: 'Notre siège et notre atelier technique sont implantés au 3 rue du Pourra, Lotissement Les Bastides de Bauquières, 13140 Miramas (SIREN 909 266 256). Vous échangez en direct avec notre équipe au 04 13 41 49 01, sans plateforme téléphonique extérieure ni sous-traitance : Maroan Gharib supervise personnellement les études thermiques et les mises en service sur la commune.',
      },
      {
        q: 'Quel budget réel prévoir à Miramas pour un gainable multizone par rapport à des splits muraux ?',
        a: 'Tout dépend de l’architecture de votre logement et du niveau de finition souhaité. Un monosplit ou un multisplit mural de grande marque (Mitsubishi Electric, Daikin, Heiwa) constitue la solution au budget le plus maîtrisé pour traiter un séjour et une à trois chambres sans travaux de plafond. Pour une climatisation gainable invisible complète avec régulation pièce par pièce Airzone ou Koolnova dans une villa miramasséenne, l’enveloppe constatée se situe généralement entre 10 000 € et 20 000 € TTC selon la surface, le nombre de zones, l’accessibilité des combles et la gamme retenue.',
      },
      {
        q: 'Pourquoi ma maison récente bien isolée à Taussane ou Saint-Suspi reste-t-elle chaude à 23h en été ?',
        a: 'C’est le phénomène de déphasage et d’inertie thermique des constructions bien isolées (RT 2012 / RE 2020) : la chaleur solaire entrée par les baies vitrées dans l’après-midi est piégée à l’intérieur et restituée par les dalles et cloisons en soirée. En combinant protections solaires extérieures et rafraîchissement Inverter sobrement régulé autour de 25 °C constants, on empêche la masse du bâti de surchauffer sans surconsommer.',
      },
      {
        q: 'Comment réserver un entretien de climatisation à Miramas et quels sont vos tarifs exacts ?',
        a: 'Vous pouvez bloquer directement votre créneau sur notre page de réservation en ligne, sans attendre de devis, avec des tarifs fixes TTC déplacement et attestation Cerfa inclus : 156 € TTC pour un mono-split préventif, 192 € TTC en nettoyage curatif vapeur sèche 100 °C, 165 € TTC pour une console, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 380 € TTC pour un tri-split et 230 € TTC pour l’entretien annuel de votre VMC.',
      },
      {
        q: 'Facturez-vous systématiquement un déplacement si ma clim affiche un voyant clignotant à Miramas ?',
        a: 'Non, jamais sans un pré-diagnostic gratuit par téléphone au préalable ! Nous vérifions d’abord ensemble par téléphone s’il ne s’agit pas d’un cycle normal de dégivrage hivernal, d’une inversion de mode chaud/froid sur une télécommande multisplit ou d’une réinitialisation secteur. Si une recherche de panne instrumentée sur place est réellement nécessaire, notre forfait diagnostic complet avec rapport officiel assurance est fixé à 100 € TTC.',
      },
      {
        q: 'Quelles garanties officielles présente Air G Énergie pour mes travaux de climatisation ?',
        a: 'Air G Énergie dispose de l’attestation réglementaire officielle de capacité à la manipulation des fluides frigorigènes, d’une assurance Responsabilité Civile Professionnelle et Garantie Décennale à jour, du label national Expert Vérifié Gainable.fr après audit technique et de plus de 215 avis clients vérifiés notés 5/5 sur Google.',
      },
    ],
  },

  'miramas-le-vieux': {
    slug: 'miramas-le-vieux',
    name: 'Miramas-le-Vieux',
    zip: '13140',
    sectorLabel: 'Miramas & Étang Ouest',
    travelTime: '6 min depuis notre atelier',
    layoutVariant: 'heritage-stone',

    metaTitle: 'Miramas-le-Vieux : Climatisation Discrète en Bâti de Pierre',
    metaDesc:
      'Intégration climatique sans unité en façade à Miramas-le-Vieux : consoles basses, inertie des murs en pierre et groupes cachés en cour intérieure.',
    heroEyebrow: 'Patrimoine perché & pierre calcaire • À 6 min de notre atelier',
    h1: "Confort d'Été et Chauffage Discret dans les Maisons en Pierre de Miramas-le-Vieux",
    summaryCapsule:
      'Perché sur son éperon calcaire dominant l’Étang de Berre à seulement 6 minutes de notre atelier de Miramas, le village historique de Miramas-le-Vieux impose une approche artisanale hors norme : zéro groupe extérieur en façade sur ruelle, respect absolu de la pierre apparente, consoles basses double flux remplaçant les vieux convecteurs sans saignée destructrice et maîtrise de l’inertie minérale lors des canicules prolongées (+215 avis Google 5/5, Garantie Décennale).',
    intro:
      'Quiconque a déjà flâné entre les vestiges du château, la rue Frédéric Mistral et les placettes pavées de Miramas-le-Vieux comprend en un coup d’œil qu’on n’y travaille pas comme dans un lotissement neuf. Sur ce site classé et protégé où chaque perspective sur l’Étang de Berre fait la fierté des habitants, plaquer un condenseur métallique sur une façade en pierre ou tirer une goulotte plastique brillante le long d’un linteau centenaire serait une faute professionnelle autant qu’une infraction aux règles patrimoniales.',
    introSecond:
      'Parce que notre atelier se situe juste en contrebas aux Bastides de Bauquières, nous connaissons intimement les maisons de village et les bastides du pied du rocher vers Saint- Léger et Couvent. Ici, une étude sérieuse commence par chercher où l’air extérieur pourra respirer en toute invisibilité — cour intérieure, soupirail ventilé, terrasse encaissée derrière un muret en pierre sèche — avant de dessiner le moindre tracé frigorifique.',

    heroFigure: {
      src: '/images/seo-2027/console-basse-pierre-village-provence.webp',
      alt: 'Console basse de climatisation réversible intégrée au pied d’un mur ancien en pierre calcaire dans une maison de village provençale',
      caption:
        'Intégration patrimoniale en bâti ancien : la console basse remplace un ancien radiateur électrique sous allège tout en préservant les voûtes et les pierres apparentes.',
    },

    keyMetrics: [
      { label: 'Proximité atelier', value: '6 min depuis Bauquières' },
      { label: 'Spécialité bâti', value: 'Pierre de 60 cm & zéro façade rue' },
      { label: 'Entretien console', value: '165 € TTC (split 156 € TTC)' },
      { label: 'Qualification', value: 'Capacité fluides & Décennale' },
    ],

    localTable: {
      title: 'Solutions d’intégration thermique adaptées au bâti ancien de Miramas-le-Vieux',
      subtitle:
        'Concilier règles d’urbanisme patrimonial, épaisseur des murs en moellons calcaires et calme absolu des ruelles piétonnes demande une sélection matérielle chirurgicale.',
      headers: [
        'Configuration au village',
        'Contrainte architecturale',
        'Équipement préconisé',
        'Mise en œuvre artisanale Air G Énergie',
      ],
      rows: [
        [
          'Maison de ruelle sur 2 ou 3 niveaux avec cour intérieure',
          'Plafonds à poutres ou voûtes, interdiction totale d’unité en façade sur voie publique',
          'Consoles basses double flux (Daikin Perfera Console ou Mitsubishi Electric)',
          'Reprise de l’alimentation des anciens convecteurs, groupe posé au sol en cour ventilée sur plots amortisseurs avec cache respirant',
        ],
        [
          'Dernier étage sous rampants exposés sud-ouest face à l’Étang',
          'Surchauffe intense de la toiture tuiles en juillet-août, faible hauteur d’allège',
          'Gainable compact dissimulé en placard technique ou faux-plafond de palier',
          'Grilles sobres teintées dans le ton de l’enduit chaux, évacuation gravitaire des condensats intégrée sans pompe bruyante la nuit',
        ],
        [
          'Bastide en pierre au pied de la colline et abords boisés',
          'Grands volumes anciens frais en juin mais humides à l’intersaison et coûteux à chauffer',
          'Système mixte : consoles au rez-de-chaussée voûté + gainable Airzone à l’étage rénové',
          'Carottage diamant propre en mur de 60 cm avec fourreau incliné et rebouchage mortier chaux-sable assorti',
        ],
        [
          'Rez-de-chaussée semi-enterré sur roche calcaire',
          'Remontées d’humidité capillaire et sensation de paroi froide en hiver',
          'Console réversible à soufflage bas + maintien impératif d’une aération permanente',
          'Déshumidification douce l’été et balayage d’air chaud au ras du dallage l’hiver sans jamais obturer les entrées d’air naturel',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Thermique de la pierre ancienne',
        h2: 'Pourquoi les murs de 60 cm de Miramas-le-Vieux finissent par accumuler la chaleur lors des canicules de trois semaines',
        paragraphs: [
          'Les propriétaires nouvellement installés à Miramas-le-Vieux entendent souvent dire qu’une vieille maison en pierre « n’a jamais besoin de climatisation ». C’était vrai il y a trente ans, lorsque les coups de chaud provençaux duraient trois ou quatre jours avant un orage ou un coup de Mistral rafraîchissant. Mais la réalité météorologique mesurée dans les Bouches-du-Rhône a profondément changé : avec des séquences caniculaires qui s’étirent désormais sur 14, 16 voire 23 jours consécutifs comme lors du grand épisode de fin juillet à mi-août, accompagnées de nuits tropicales où l’air au-dessus de l’Étang de Berre reste bloqué à 24 °C, l’inertie des murs épais finit par se retourner contre les occupants.',
          'Pendant la première semaine, le calcaire absorbe effectivement les calories. Mais une fois la masse minérale montée à 28 ou 29 °C à cœur — en particulier sous les toitures en tuiles canal dépourvues de lame d’air ventilée — la maison se transforme en accumulateur thermique qui rayonne jour et nuit, rendant l’aération nocturne impuissante. À l’inverse, dès novembre, arracher deux degrés à ces mêmes murs froids avec de vieux radiateurs électriques « grille-pain » engloutit une quantité d’électricité considérable pour un confort très médiocre.',
          'Une pompe à chaleur air-air Inverter finement dimensionnée résout cette double équation avec une grande sobriété. En été, il ne s’agit pas de glacer la maison à 19 °C, mais de maintenir une consigne stable de 25 à 26 °C en continu pendant les épisodes longs afin d’extraire l’humidité lourde venue de l’étang et d’empêcher la pierre de saturer en chaleur. En hiver, son coefficient de performance élevé délivre une chaleur enveloppante trois à quatre fois plus économe qu’un convecteur direct.',
        ],
        highlightBox: {
          title: 'Conseil d’expert sur le bâti ancien : ne bloquez jamais la respiration des murs',
          text: 'Dans les maisons en pierre de Miramas-le-Vieux bâties directement sur le rocher calcaire, l’équilibre hygrométrique est vital. Une climatisation recycle et traite la température de l’air intérieur, mais elle ne remplace jamais le renouvellement d’air neuf. En hiver, ne bouchez jamais vos grilles d’aération ou réglettes de menuiseries pour couper le Mistral : vous piégeriez la vapeur d’eau domestique et le CO₂, favorisant condensation et salpêtre derrière les meubles.',
        },
      },
      {
        eyebrow: 'Esthétique intérieure & zéro saignée',
        h2: 'La console basse double flux : l’alliée naturelle des voûtes, poutres anciennes et enduits à la chaux',
        paragraphs: [
          'Dans la majorité des salons et chambres de Miramas-le-Vieux, fixer un split mural blanc à deux mètres vingt du sol au milieu d’un mur en moellons rejointoyés ou juste sous une poutre ancienne en bois massif brise l’harmonie visuelle de la pièce. C’est pourquoi, lorsque l’absence de combles interdit le gainable, nous orientons très souvent nos clients du vieux village vers la console basse double flux (comme la Daikin Perfera Console ou la console compacte Mitsubishi Electric).',
          'Posée en partie basse du mur — généralement sous une fenêtre ou à l’exact emplacement d’un ancien convecteur électrique déposé — la console s’intègre à hauteur du mobilier avec une discrétion remarquable. Sur le plan technique, cet emplacement bas présente deux atouts décisifs en rénovation patrimoniale : d’une part, les liaisons frigorifiques et l’évacuation gravitaire des condensats traversent directement vers la cour ou le vide sanitaire arrière sans aucune goulotte verticale apparente ; d’autre part, en mode chauffage hivernal, la double diffusion simultanée vers le haut et au ras du sol casse immédiatement l’effet de sol froid sur les tomettes en terre cuite ou les dalles de travertin.',
          'Lorsque l’étage fait l’objet d’une rénovation complète sous toiture, nous savons également concevoir des micro-réseaux gainables ultra-compacts logés dans la partie haute d’un placard maçonné ou d’un couloir central. Deux ou trois chambres bénéficient alors d’un soufflage silencieux par de fines grilles peintes à la teinte du mur, sans le moindre appareil visible.',
        ],
        bullets: [
          'Carottage propre à la couronne diamant dans les murs anciens de 50 à 80 cm d’épaisseur, sans éclatement de l’enduit intérieur ni des pierres extérieures.',
          'Pente gravitaire contrôlée au niveau laser dans toute la traversée de maçonnerie pour éviter les pompes de relevage dont le ronronnement s’entend la nuit.',
          'Protection intégrale des sols anciens (terres cuites, parquets, pierres naturelles) et aspiration à la source tout au long de l’intervention.',
        ],
        figure: {
          src: '/images/city-reversible/img-3.webp',
          alt: 'Intérieur soigné d’une demeure rénovée avec climatisation réversible discrète préservant la décoration et la luminosité',
          caption:
            'Confort quatre saisons en rénovation de caractère : diffusion douce, maintien d’une hygrométrie saine et intégration respectueuse des volumes existants.',
        },
        imageSide: 'left',
      },
      {
        eyebrow: 'Urbanisme patrimonial & silence nocturne',
        h2: 'Dissimuler le groupe extérieur en cour, terrasse basse ou loggia sans étouffer le condenseur',
        paragraphs: [
          'À Miramas-le-Vieux, la réussite d’un projet se joue à 80 % sur l’emplacement du groupe extérieur. Entre le périmètre patrimonial strict, l’étroitesse des ruelles piétonnes qui répercutent le moindre bruit par réverbération sur la pierre et la légitime tranquillité des voisins prenant le frais le soir, nous refusons catégoriquement les poses « faciles » en aplomb de rue. Lors de notre visite gratuite de faisabilité, nous explorons chaque recoin privé : cour intérieure fermée, terrasse encaissée côté jardin, niche maçonnée sous escalier extérieur ou loggia ventilée.',
          'Attention toutefois à une erreur fréquente lorsque l’on cherche à cacher une unité extérieure derrière un coffrage maçonné ou dans un renfoncement trop étroit : le recyclage d’air chaud. Pour évacuer les calories de votre maison en plein mois d’août, un groupe extérieur brasse environ 1 800 à 2 500 m³/h d’air. Si cet air chaud rejeté rebondit contre un muret situé à trente centimètres et retourne immédiatement dans la grille d’aspiration arrière, la haute pression frigorifique s’envole, le rendement chute brutalement et le compresseur se met en sécurité.',
          'Nous validons donc systématiquement les côtes de dégagement constructeur et installons, lorsque la vue depuis une terrasse le demande, des caches-groupes à lames persiennées orientées en bois naturel ou aluminium thermolaqué ton pierre qui laissent respirer librement le flux d’air. Combinés à des plots antivibratiles haute densité et au mode silence nocturne abaissant la pression sonore autour de 40 à 43 dB(A), ces aménagements rendent l’installation quasiment imperceptible.',
        ],
        figure: {
          src: '/images/real-outdoor-cover-side.webp',
          alt: 'Cache-climatisation à lames persiennées dissimulant proprement un groupe extérieur sur une terrasse en pierre sans bloquer le flux d’air',
          caption:
            'Dissimulation visuelle et acoustique du groupe extérieur : habillage persienné à grand passage d’air libre évitant toute surchauffe par recyclage thermique.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Suivi à 6 minutes du village',
        h2: 'Maintenance annuelle soignée, accès en ruelle étroite et tarifs TTC transparents',
        paragraphs: [
          'Faire intervenir un prestataire venu de loin dans le centre perché de Miramas-le-Vieux tourne vite au casse-tête logistique : stationnement réglementé aux entrées du village, portage du matériel à pied dans les calades pentues et techniciens pressés d’écourter la visite. En étant basés à six minutes de route à Miramas même, nous intervenons au village avec légèreté, ponctualité et tout le matériel portatif adapté aux accès piétons.',
          'Sur les consoles basses comme sur les splits et petits gainables, l’entretien annuel est indispensable pour conserver des performances optimales et une hygiène irréprochable. Au ras du sol, une console aspire davantage de fibres textiles et de poussières fines qu’une unité haute ; combinées à l’humidité estivale de l’étang tout proche, ces particules encrassent rapidement la turbine et le bac de récupération des condensats. Lors de notre passage, nous démontons l’habillage avec soin, protégeons vos enduits à la chaux et vos plinthes, lavons et désinfectons l’échangeur et la turbine (y compris à la vapeur sèche 100 °C en cas d’encrassement ancien) et contrôlons l’absence de micro-fuite frigorifique.',
          'Nos tarifs publics s’appliquent sans aucun supplément « accès village » : 165 € TTC pour l’entretien complet d’une console basse, 156 € TTC pour un mono-split préventif (192 € TTC en curatif vapeur 100 °C), 220 € TTC pour un gainable, 270 € TTC pour un bi-split ou une PAC Air/Eau, avec remise de l’attestation réglementaire Cerfa conforme au Décret 2020-912.',
        ],
        bullets: [
          'Intervention ponctuelle depuis notre atelier voisin sans frais de déplacement majorés.',
          'Respect scrupuleux des démarches préalables : nous vous fournissons les fiches techniques acoustiques et visuelles nécessaires si votre dossier requiert une déclaration en mairie.',
          'Pré-diagnostic téléphonique gratuit au 04 13 41 49 01 avant tout déplacement de dépannage (forfait diagnostic panne sur site : 100 € TTC).',
        ],
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain réel • Cœur historique de Miramas-le-Vieux (13140)',
      title: 'Rafraîchir et chauffer une maison en pierre sur deux niveaux sans aucune unité visible depuis la ruelle',
      sectorAndBuilding:
        'Maison de village en moellons calcaires de 85 m² avec salon voûté au rez-de-chaussée, deux chambres sous rampants à l’étage et petite cour intérieure close de 9 m² à l’arrière.',
      clientObservation:
        'Chambres sous toiture atteignant 30,5 °C début août malgré les volets bois fermés toute la journée, et factures d’électricité hivernales très lourdes avec trois vieux radiateurs à inertie.',
      technicalDiagnosis:
        'Impossibilité absolue de poser quoi que ce soit sur la façade avant classée ni de créer un faux-plafond dans le séjour voûté. En revanche, la cour arrière disposait d’une ouverture franche vers le jardin voisin permettant une évacuation naturelle de l’air chaud sans résonance acoustique.',
      solutionDelivered:
        'Installation d’un groupe multisplit Mitsubishi Electric ultra-silencieux posé sur socle amortisseur au fond de la cour derrière un habillage bois persienné démontable, alimentant une console basse double flux au rez-de-chaussée (sur l’arrivée électrique d’un ancien radiateur, zéro saignée visible) et deux unités compactes mates à l’étage via passage discret en placard.',
      artisanTakeaway:
        'Dans un village classé en pierre, on ne force jamais la maison à s’adapter au climatiseur : c’est le cheminement frigorifique qui doit épouser l’architecture ancienne.',
    },

    ctaTitle: 'Projet en maison de pierre à Miramas-le-Vieux ?',
    ctaSubtitle:
      'Visite de faisabilité patrimoniale et acoustique gratuite à 6 minutes de notre atelier, ou réservation directe en ligne de votre entretien annuel.',

    nearbyCommunes: [
      {
        slug: 'miramas',
        name: 'Miramas',
        note: 'Siège et atelier Air G Énergie aux Bastides de Bauquières (6 min)',
      },
      {
        slug: 'saint-chamas',
        name: 'Saint-Chamas',
        note: 'Commune littorale voisine le long de la corniche de l’Étang de Berre (7 min)',
      },
      {
        slug: 'cornillon-confoux',
        name: 'Cornillon-Confoux',
        note: 'Autre village perché en pierre calcaire et pinèdes à 9 min',
      },
      {
        slug: 'grans',
        name: 'Grans',
        note: 'Mas et propriétés arborées de la vallée de la Touloubre à 10 min',
      },
    ],

    relatedGuides: [
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Console basse, split mural ou multisplit : quelle solution choisir en rénovation ?',
      },
      {
        slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
        title: 'Inertie thermique des murs et canicules durables en Provence : comprendre et agir',
      },
      {
        slug: 'climatisation-vmc-aeration-hiver-entrees-air-bouchees',
        title: 'Climatisation, humidité et aération l’hiver : pourquoi ne jamais boucher les entrées d’air',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Entretien obligatoire Décret 2020-912 (4 à 70 kW) et remise de l’attestation Cerfa',
      },
    ],

    faq: [
      {
        q: 'Est-il autorisé d’installer une climatisation dans le village perché de Miramas-le-Vieux ?',
        a: 'Oui, à condition de respecter strictement les règles d’urbanisme et de protection patrimoniale du site : aucune unité extérieure ni goulotte technique ne doit être visible sur une façade donnant sur les ruelles ou l’espace public. L’intégration réussit lorsque le logement dispose d’une cour intérieure, d’une terrasse encaissée masquée par un garde-corps plein ou d’un espace arrière ventilé. Lors de notre visite gratuite, nous vérifions d’emblée cette faisabilité réelle.',
      },
      {
        q: 'Que faites-vous si aucune solution extérieure n’est techniquement viable dans ma maison de village ?',
        a: 'Nous vous le disons franchement dès la visite technique, sans rien vous vendre de bancal. Installer un groupe extérieur dans une cave fermée sans débit d’air suffisant ou à cinquante centimètres de la fenêtre d’un voisin conduirait à des pannes à répétition et à un conflit de voisinage. Notre réputation à 6 minutes du village repose sur ce conseil honnête.',
      },
      {
        q: 'Pourquoi recommandez-vous si souvent la console basse plutôt qu’un split mural dans le bâti en pierre ?',
        a: 'La console basse se fixe au bas du mur comme un radiateur traditionnel : elle préserve intégralement l’esthétique des voûtes, des poutres apparentes et des hauts murs en pierre, permet de traverser le mur au niveau du sol sans goulotte montante et diffuse en hiver une nappe d’air chaud au ras des tomettes ou de la pierre, bien plus agréable qu’un soufflage depuis le plafond.',
      },
      {
        q: 'Comment percez-vous un mur ancien de 60 ou 70 cm sans abîmer les pierres ni l’enduit à la chaux ?',
        a: 'Nous utilisons un carottage rotatif au diamant sans percussion violente, avec aspiration continue des poussières et léger angle descendant contrôlé vers l’extérieur pour garantir l’écoulement gravitaire naturel des condensats. Le fourreau est ensuite isolé, étanchéifié contre les insectes et rebouché proprement dans le respect du parement.',
      },
      {
        q: 'Combien coûte l’entretien annuel d’une console basse ou d’un split à Miramas-le-Vieux ?',
        a: 'Nos forfaits fixes TTC incluent le déplacement jusqu’au village et la remise de l’attestation réglementaire Cerfa : 165 € TTC pour une console basse, 156 € TTC pour un mono-split en entretien préventif, 192 € TTC en nettoyage curatif à la vapeur sèche 100 °C, 220 € TTC pour un gainable et 270 € TTC pour un bi-split.',
      },
      {
        q: 'Le bruit du groupe extérieur risque-t-il de gêner mes voisins dans le calme nocturne du vieux village ?',
        a: 'Nous sélectionnons pour Miramas-le-Vieux des groupes Inverter haute efficacité (Mitsubishi Electric, Daikin) dotés d’un mode silence nocturne abaissant sensiblement la vitesse du ventilateur et du compresseur la nuit, posés sur plots antivibratiles découplés de la maçonnerie afin qu’aucune vibration solidienne ne se transmette dans les murs mitoyens en pierre.',
      },
    ],
  },

  grans: {
    slug: 'grans',
    name: 'Grans',
    zip: '13450',
    sectorLabel: 'Miramas & Étang Ouest',
    travelTime: '8 min par la D19 depuis Miramas',
    layoutVariant: 'villa-pinewood',

    metaTitle: 'Gainable Airzone & Confort Thermique en Villa à Grans (13450)',
    metaDesc:
      'Villas et mas de la Touloubre à Grans (13450) : gainable sur mesure, couplage plancher chauffant, filtration pollens AirQ et entretien dès 156 € TTC.',
    heroEyebrow: 'Vallée de la Touloubre, Petite Crau & mas arborés • À 8 min',
    h1: "Solutions Gainables Invisibles, Mas Rénovés & Qualité d'Air dans la Vallée de Grans (13450)",
    summaryCapsule:
      'À 8 minutes de notre atelier de Miramas par la D19, Air G Énergie (Maroan Gharib, frigoriste certifié, Garantie Décennale, Expert Vérifié Gainable.fr et +215 avis Google 5/5) accompagne les propriétaires de villas et de mas à Grans (13450 — Mary-Rose, Petite Crau, bords de Touloubre, route de Cornillon) : intégration de diffuseurs linéaires le long des poutres, couplage plancher chauffant + gainable Airzone, traitement des pollens AirQ et maintenance dès 156 € TTC.',
    intro:
      'Avec ses berges verdoyantes le long de la Touloubre, son parc Mary-Rose et ses grandes parcelles arborées qui s’étendent vers la Petite Crau, Pont de Rhaud ou la route de Cornillon, Grans cultive un art de vivre résidentiel rare entre Salon-de-Provence et l’Étang de Berre. L’habitat y est composé en grande majorité de belles villas familiales, de bastides rénovées à poutres apparentes et de propriétés contemporaines ouvertes sur des jardins plantés de pins, de platanes, d’oliviers et de haies de cyprès.',
    introSecond:
      'Dans ces demeures aux volumes généreux, nos clients gransois expriment presque toujours une double exigence : ne défigurer ni la charpente apparente d’un séjour cathédrale ni les façades enduites donnant sur la piscine, tout en obtenant un confort thermique homogène et un air intérieur purifié lors des fortes pollinisations printanières de la vallée.',

    heroFigure: {
      src: '/images/seo-2027/grans-mas-poutres-diffuseur-lineaire.webp',
      alt: 'Séjour d’un mas rénové à Grans avec poutres en bois apparentes et diffuseur linéaire discret intégré en soffite placo',
      caption:
        'Intégration architecturale dans un mas gransois : création d’un soffite discret à diffuseurs linéaires épousant les poutres anciennes sans aucun bloc mural apparent.',
    },

    keyMetrics: [
      { label: 'Temps d’accès', value: '8 min via la D19' },
      { label: 'Architecture phare', value: 'Gainable Airzone & soffite poutres' },
      { label: 'Entretien gainable', value: '220 € TTC (PAC Air/Eau 270 €)' },
      { label: 'Label métier', value: 'Expert Vérifié Gainable.fr' },
    ],

    localTable: {
      title: 'Configurations résidentielles à Grans (13450) et arbitrages techniques Air G Énergie',
      subtitle:
        'Du mas ancien proche de la Touloubre aux grandes villas à étage de la Petite Crau, nous adaptons la technologie thermodynamique au système de chauffage déjà en place.',
      headers: [
        'Secteur & type de bien à Grans',
        'Existant thermique fréquent',
        'Architecture recommandée',
        'Point d’attention du frigoriste',
      ],
      rows: [
        [
          'Villas à étage (Petite Crau, route de Salon, Les Coussouls)',
          'Plancher chauffant hydraulique au RDC mais chambres de l’étage brûlantes l’été',
          'Conservation du plancher RDC + gainable Airzone dédié à l’étage (et appoint séjour si souhaité)',
          'Éviter toute dépense inutile au RDC l’hiver tout en offrant un contrôle au demi-degré par chambre nuit et jour',
        ],
        [
          'Mas rénovés à charpente apparente (bords de Touloubre, route de Cornillon)',
          'Absence de combles perdus au-dessus du salon cathédrale, murs épais',
          'Gainable logé en buanderie/cellier ou couloir avec soufflage par diffuseurs linéaires en soffite',
          'Calcul précis de la portée du jet d’air (effet Coanda) pour baigner tout le volume sans courant d’air sur le canapé',
        ],
        [
          'Grandes propriétés équipées d’une PAC Air/Eau récente',
          'Production d’eau chaude/glacée existante avec ventilo-convecteurs vieillissants',
          'Étude comparative honnête : gainable hydraulique sur réseau d’eau vs gainable air-air autonome',
          'Vérifier l’isolation anti-condensation intégrale des tuyauteries d’eau glacée avant d’utiliser un réseau hydraulique en froid',
        ],
        [
          'Pavillons plain-pied autour du village et du parc Mary-Rose',
          'Chauffage électrique direct + forte exposition aux pollens et à la rosée matinale',
          'Gainable multizone avec AirQ Box/Sensor ou multisplit Daikin Perfera / Mitsubishi LN',
          'Surélévation du groupe extérieur hors d’eau de dégivrage et nettoyage annuel des batteries chargées en pollen végétal',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Architectures hybrides & mas rénovés',
        h2: 'Coupler un plancher chauffant existant avec un gainable Airzone ou intégrer des diffuseurs linéaires sous poutres',
        paragraphs: [
          'À Grans, nous rencontrons très régulièrement des villas construites entre 1995 et 2018 déjà dotées d’un plancher chauffant au rez-de-chaussée alimenté par une pompe à chaleur Air/Eau, tandis que l’étage des chambres a été équipé de simples radiateurs électriques. En hiver, le confort du rez-de-chaussée est irréprochable ; mais dès le mois de juin, les chambres sous toiture accumulent la chaleur de la plaine salonnaise sans aucun moyen de rafraîchissement efficace (un plancher dit « rafraîchissant » restant très limité par le point de rosée pour ne pas condenser sur le carrelage). Plutôt que de tout remplacer, l’arbitrage d’artisan le plus intelligent consiste à conserver votre plancher chauffant bas et à installer un réseau gainable multizone Airzone dans les combles de l’étage, éventuellement complété d’une bouche discrète surplombant la pièce de vie pour casser les pics caniculaires.',
          'Autre cas typique des propriétés gransoises proches de la Touloubre ou de la route de Cornillon : le mas provençal rénové dont le séjour arbore de magnifiques poutres apparentes sans faux-plafond intégral. Beaucoup de propriétaires pensent à tort que le gainable leur est interdit. En réalité, il suffit souvent d’adosser l’unité gainable dans le faux-plafond du dégagement adjacent, de la buanderie ou d’un dressing, puis de créer un discret coffrage périphérique (soffite en plaques de plâtre) intégrant des diffuseurs linéaires à fentes fines. L’œil ne voit qu’une ligne architecturale épurée qui souligne le mur en pierre ou l’enduit taloché, tandis que la veine d’air glisse en douceur dans le volume.',
          'Lorsqu’une propriété dispose déjà d’une puissante PAC Air/Eau récente, certains clients nous interrogent aussi sur le gainable hydraulique (alimenté en eau chaude et eau glacée) par rapport au gainable air-air à détente directe. Nous étudions les deux options en toute transparence : si le gainable hydraulique évite un second groupe extérieur, il exige des conduites d’eau glacée parfaitement calorifugées sans le moindre pont thermique sous peine de condensation dans les plafonds. Dans bien des rénovations, un gainable air-air Inverter indépendant offre une réactivité supérieure, une déshumidification plus fine et une redondance précieuse en cas de maintenance sur la chaufferie.',
        ],
        bullets: [
          'Enveloppe budgétaire constatée sur les villas de Grans pour un gainable multizone complet clé en main : 10 000 € à 20 000 € TTC selon surface, nombre de zones motorisées et travaux de soffite éventuels.',
          'Positionnement des diffuseurs étudié par rapport aux grandes baies vitrées sud et ouest pour neutraliser la paroi chaude à la source sans souffler sur la table ou les lits.',
          'Dimensionnement rigoureux de la reprise en surface libre utile et réglage sur mesure de la pression statique disponible pour un fonctionnement nocturne inaudible.',
        ],
        figure: {
          src: '/images/real-gainable-living-room.webp',
          alt: 'Diffuseur de climatisation gainable parfaitement aligné au plafond d’un grand salon lumineux de villa provençale',
          caption:
            'Finition gainable en pièce de vie : intégration affleurante au plafond, zéro unité murale encombrante et balayage thermique homogène des grands volumes.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Microclimat de la Touloubre & allergies',
        h2: 'Rosée matinale, pollens de cyprès et de graminées à Grans : filtrer et mesurer sans confondre clim et VMC',
        paragraphs: [
          'Le charme verdoyant de Grans a une contrepartie bien connue des habitants allergiques entre février et juin : la densité exceptionnelle de haies de cyprès coupe-vent, de pins, d’oliviers et de prairies irriguées le long de la Touloubre libère des nuages de pollens qui pénètrent dans les maisons à la moindre ouverture de fenêtre, tout en tapissant les unités extérieures d’une pellicule jaune collante fixée par la rosée matinale de la rivière.',
          'Sur les réseaux gainables que nous concevons à Grans, nous proposons une réponse technique structurée autour de l’écosystème Airzone AirQ, en expliquant clairement ce que fait chaque organe sans jamais survendre de miracle médical. D’un côté, la sonde AirQ Sensor mesure en continu la qualité réelle de votre air intérieur (taux de CO₂, particules fines PM2,5 et PM10, composés organiques volatils et humidité relative) directement consultable dans l’application Airzone Cloud. De l’autre, le module d’ionisation AirQ Box monté sur le plénum motorisé agit sur les particules fines, poussières, pollens et odeurs circulant dans le flux brassé, sans créer la perte de charge excessive qu’engendrerait un filtre mécanique trop dense mal adapté au ventilateur.',
          'En revanche, notre devoir de conseil est formel : même équipée d’un module AirQ ou d’une purification embarquée comme le Flash Streamer de Daikin Perfera ou le Plasma Quad Plus de Mitsubishi MSZ-LN, une climatisation fonctionne en recyclage d’air intérieur. Elle n’apporte pas d’oxygène neuf et n’évacue ni le CO₂ respiratoire nocturne ni l’humidité des salles d’eau. Ce rôle appartient exclusivement à votre VMC (simple ou double flux), complétée par dix minutes d’aération quotidienne aux heures les moins chargées en pollens (tôt le matin ou après une averse).',
        ],
        highlightBox: {
          title: 'Entretien conjoint Climatisation + VMC + PAC Air/Eau à Grans',
          text: 'Pour simplifier le suivi technique de votre villa à Grans en un seul rendez-vous annuel, nos techniciens peuvent entretenir simultanément votre gainable Airzone (220 € TTC), votre pompe à chaleur Air/Eau de plancher chauffant (270 € TTC), votre ballon thermodynamique (174 € TTC) et votre caisson de VMC en combles (230 € TTC).',
        },
      },
      {
        eyebrow: 'Pose frigorifique durable en jardin arboré',
        h2: 'Protéger vos groupes extérieurs de l’humidité des berges, des feuilles et des cycles de dégivrage hivernaux',
        paragraphs: [
          'À proximité du lit de la Touloubre et dans les jardins arrosés de Grans, l’humidité relative nocturne tombe vite au point de rosée en automne et en hiver dès que la température approche de 2 à 5 °C. Dans ces conditions fraîches et humides, toute pompe à chaleur air-air ou air-eau fonctionnant en mode chauffage givre naturellement sur son échangeur extérieur, puis inverse brièvement son cycle pendant quelques minutes pour faire fondre cette glace : un panache de vapeur d’eau s’échappe alors du groupe et plusieurs litres d’eau de fonte s’écoulent sous la machine. Ce phénomène de dégivrage est 100 % normal, mais il exige une installation extérieure pensée en amont.',
          'Si le groupe extérieur a été posé à même une dalle sans rehausse suffisante au pied d’arbres caducs, les feuilles mortes et aiguilles de pin bouchent rapidement les orifices d’évacuation du bac inférieur : l’eau de dégivrage stagne, regèle en bloc au bas de la batterie et finit par tordre les pales de l’hélice ou percer le bas de l’échangeur aluminium-cuivre. Sur chaque chantier gransois, nous surélevons systématiquement les groupes sur châssis rigides ou supports plots antivibratiles dégagés du sol, avec écoulement libre vers un lit de graviers drainant loin des passages piétons pour éviter toute plaque de verglas.',
          'Côté circuit frigorifique, nous appliquons la même intransigeance artisanale : respect scrupuleux des longueurs minimales de cuivre imposées par Daikin, Mitsubishi Electric ou Heiwa (afin d’éliminer toute résonance hydraulique du fluide dans la chambre attenante), proscription des boucles de cuivre enroulées à la va-vite derrière le groupe qui piègent l’huile du compresseur, calorifuge continu protégé par goulotte anti-UV teinte sable ou pierre, épreuve sous azote sec et tirage au vide mesuré au vacuomètre électronique.',
        ],
      },
      {
        eyebrow: 'Maintenance & dépannage à 8 minutes',
        h2: 'Réactivité en pleine chaleur estivale à Grans : le diagnostic juste avant toute intervention facturée',
        paragraphs: [
          'Quand le thermomètre dépasse 37 °C dans la plaine entre Grans et Salon-de-Provence et qu’un gainable ou une pompe à chaleur se met en défaut un vendredi après-midi, avoir son artisan frigoriste basé à huit minutes de route par la D19 change tout. Comme en témoigne le retour vérifié de nos clients gransois, notre priorité reste la rapidité alliée à une honnêteté tarifaire totale : d’abord cinq minutes d’échange gratuit par téléphone au 04 13 41 49 01 pour vérifier s’il ne s’agit pas d’un bac à condensats plein ayant déclenché le flotteur de sécurité ou d’un disjoncteur différentiel sollicité par un orage d’été.',
          'Si notre déplacement technique est requis, notre forfait de diagnostic complet avec rapport écrit officiel pour votre assurance habitation est fixé à 100 € TTC (et 200 € TTC pour une reprogrammation intégrale de régulation gainable / passerelle Airzone). Nous arrivons avec l’outillage de mesure complet pour contrôler la charge, les sondes, la pompe de relevage ou l’électronique Inverter sans jamais pousser au remplacement prématuré d’un équipement réparable.',
          'Pour éviter 90 % de ces pannes estivales — presque toujours liées à un colmatage de batterie par les pollens printaniers ou à un bouchon de biofilm dans l’évacuation des condensats — nous vous conseillons une visite d’entretien annuelle programmée au printemps ou à l’automne. Réservation directe en ligne à tarif fixe : 156 € TTC (mono-split préventif), 192 € TTC (curatif vapeur sèche 100 °C), 220 € TTC (gainable & Airzone avec contrôle ΔT et inspection des volets motorisés en combles) et remise systématique de l’attestation réglementaire Cerfa Décret 2020-912.',
        ],
        figure: {
          src: '/images/city-maintenance/img-1.webp',
          alt: 'Technicien frigoriste réalisant la maintenance annuelle minutieuse et le contrôle sanitaire d’une unité intérieure de climatisation',
          caption:
            'Maintenance préventive annuelle à Grans : décrassage de l’échangeur et de la turbine, purge des condensats chargés de pollens et attestation Cerfa sous 15 jours.',
        },
        imageSide: 'left',
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain réel • Secteur Petite Crau / Route de Cornillon (13450 Grans)',
      title: 'Équiper l’étage et le séjour cathédrale d’une villa de 155 m² déjà dotée d’un plancher chauffant au RDC',
      sectorAndBuilding:
        'Propriété familiale arborée à Grans : rez-de-chaussée de 95 m² sur plancher chauffant PAC Air/Eau avec salon sous poutres apparentes, et étage de 60 m² comprenant trois chambres et un bureau sous combles fermettes.',
      clientObservation:
        'Nuits d’été impossibles à l’étage (29 °C à minuit en août) et fortes allergies printanières aux pollens de cyprès chez l’un des enfants, avec refus absolu de voir des splits blancs sous les poutres du séjour.',
      technicalDiagnosis:
        'Combles de l’étage parfaitement accessibles pour un gainable Daikin moyenne pression, et présence d’un cellier mitoyen au mur pignon du salon permettant de traverser discrètement en soffite linéaire au-dessus de la baie vitrée sud-ouest.',
      solutionDelivered:
        'Installation d’un réseau gainable multizone régulé par plénum motorisé Airzone (4 zones à l’étage + 1 zone séjour via diffuseur linéaire intégré dans un coffrage placo peint ton mur le long de la poutre sablière), ajout du module AirQ Box + AirQ Sensor, réglage fin de la pression statique à 110 Pa d’après la courbe ventilateur et conservation intégrale du plancher chauffant RDC pour l’hiver.',
      artisanTakeaway:
        'En villa à étage avec plancher chauffant existant, hybrider intelligemment les émetteurs offre un confort royal été comme hiver sans gaspiller le budget dans la dépose d’un chauffage bas qui fonctionne déjà très bien.',
    },

    verifiedLocalReview: {
      author: 'Céline Marras',
      context: 'Grans • Dépannage & Maintenance Climatisation (Avis Google 5★)',
      text: "Excellente expérience avec Air G Énergie. Dépannage rapide en période de fortes chaleurs, diagnostic précis et tarif très honnête. Merci infiniment à toute l'équipe !",
    },

    ctaTitle: 'Étude gainable sur mesure ou entretien annuel à Grans (13450) ?',
    ctaSubtitle:
      'Notre atelier de Miramas est à 8 minutes par la D19 : visite technique gratuite sur rendez-vous ou réservation immédiate de votre forfait entretien TTC en ligne.',

    nearbyCommunes: [
      {
        slug: 'miramas',
        name: 'Miramas',
        note: 'Siège social et atelier Air G Énergie à 8 minutes par la D19',
      },
      {
        slug: 'salon-de-provence',
        name: 'Salon-de-Provence',
        note: 'Commune limitrophe à l’est : villas, appartements et tertiaire (8 min)',
      },
      {
        slug: 'cornillon-confoux',
        name: 'Cornillon-Confoux',
        note: 'Village perché et pinèdes voisines à 6 minutes au sud',
      },
      {
        slug: 'lancon-provence',
        name: 'Lançon-Provence',
        note: 'Coteaux résidentiels et garrigue à 12 minutes au sud-est',
      },
      {
        slug: 'pelissanne',
        name: 'Pélissanne',
        note: 'Vallée de la Touloubre amont à 14 minutes',
      },
    ],

    relatedGuides: [
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Gainable multizone Airzone : fonctionnement, reprise d’air et budget détaillé',
      },
      {
        slug: 'entretien-climatisation-gainable-airzone-combles',
        title: 'Comment s’entretient un gainable Airzone en combles (filtre, ΔT, condensats) ?',
      },
      {
        slug: 'entretien-pompe-a-chaleur-air-eau-bouches-du-rhone',
        title: 'Entretien annuel de pompe à chaleur Air/Eau et plancher chauffant dans le 13',
      },
      {
        slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
        title: 'Grille officielle des prix d’entretien climatisation TTC dans les Bouches-du-Rhône',
      },
    ],

    faq: [
      {
        q: 'Faut-il remplacer mon plancher chauffant au rez-de-chaussée pour installer une climatisation gainable à Grans ?',
        a: 'Absolument pas ! Si votre plancher chauffant hydraulique vous donne entière satisfaction l’hiver au rez-de-chaussée, nous le conservons tel quel et dimensionnons un système gainable multizone Airzone dédié aux chambres de l’étage (avec, si vous le souhaitez, une zone de soufflage discrète sur le séjour pour le confort d’été et la réactivité d’intersaison). C’est la configuration hybride la plus confortable et la plus rationnelle.',
      },
      {
        q: 'Peut-on installer un gainable dans un mas gransois dont le salon possède des poutres apparentes sans combles ?',
        a: 'Oui, grâce à une implantation déportée. Nous logeons l’unité gainable dans le faux-plafond d’une pièce attenante (couloir, cellier, buanderie, dressing) et diffusons l’air dans le séjour à poutres via un discret soffite périphérique en placo équipé de diffuseurs linéaires à fentes. Aucune machine n’apparaît dans la pièce de vie et la charpente reste intacte.',
      },
      {
        q: 'Quelle différence entre un gainable air-air classique et un gainable hydraulique sur PAC Air/Eau ?',
        a: 'Un gainable air-air fonctionne en détente directe avec son propre groupe extérieur Inverter dédié, offrant une excellente déshumidification estivale et une régulation très vive. Un gainable hydraulique utilise l’eau chaude et l’eau glacée produites par une PAC Air/Eau : il évite un second groupe extérieur mais impose un réseau hydraulique intégralement isolé contre la condensation d’eau glacée. Nous chiffrons et comparons honnêtement la solution la plus fiable selon votre bâti.',
      },
      {
        q: 'Les modules Airzone AirQ sont-ils vraiment utiles contre les pollens de cyprès à Grans ?',
        a: 'Dans un jardin arboré de la vallée de la Touloubre, oui : l’association d’un filtre de reprise propre entretenu tous les 3 mois, de la sonde AirQ Sensor (suivi PM2,5/PM10, CO₂, humidité) et de l’ioniseur AirQ Box dans le plénum réduit nettement la charge en pollens et poussières fines brassées dans la maison — tout en gardant votre VMC active pour le renouvellement d’air neuf.',
      },
      {
        q: 'Combien coûte l’entretien de mon gainable, de ma PAC Air/Eau ou de mes splits à Grans (13450) ?',
        a: 'Tous nos tarifs TTC incluent le déplacement depuis Miramas (8 min) et l’attestation Cerfa : 156 € TTC pour un mono-split préventif, 192 € TTC en curatif vapeur 100 °C, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 174 € TTC pour un ballon thermodynamique et 230 € TTC pour un caisson de VMC.',
      },
      {
        q: 'Sous quel délai intervenez-vous à Grans en cas de panne en plein été ?',
        a: 'Grâce à notre proximité immédiate par la D19, nous réalisons immédiatement un pré-diagnostic gratuit par téléphone au 04 13 41 49 01, puis planifions si nécessaire un passage rapide sur site (forfait diagnostic panne et rapport officiel assurance à 100 € TTC).',
      },
    ],
  },

  'cornillon-confoux': {
    slug: 'cornillon-confoux',
    name: 'Cornillon-Confoux',
    zip: '13250',
    sectorLabel: 'Miramas & Étang Ouest',
    travelTime: '10 min depuis Miramas',
    layoutVariant: 'heritage-stone',

    metaTitle: 'Confort Thermique Silencieux à Cornillon-Confoux (13250)',
    metaDesc:
      'Exigence acoustique et esthétique à Cornillon-Confoux : cache-groupe bois respirant, dimensionnement aéraulique précis et pose frigoriste à 10 min.',
    heroEyebrow: 'Piton rocheux, bastides & pinèdes en restanques • À 10 min',
    h1: 'Acoustique Maîtrisée, Bastides Perchées & Aéraulique sur Mesure à Cornillon-Confoux (13250)',
    summaryCapsule:
      'À 10 minutes de notre atelier de Miramas, Air G Énergie (SIREN 909 266 256, attestation capacité fluides frigorigènes, Garantie Décennale, Expert Vérifié Gainable.fr et +215 avis Google 5/5) conçoit pour le village perché et les villas en restanques de Cornillon-Confoux (13250) des climatisations réversibles et gainables d’une discrétion acoustique exemplaire : caches-groupes bois respirants, aéraulique sans souffle audible et entretien dès 156 € TTC.',
    intro:
      'Posé en belvédère entre la vallée de la Touloubre et le miroir de l’Étang de Berre, avec l’horizon dégagé jusqu’à la montagne Sainte-Victoire par temps clair, Cornillon-Confoux est l’une des communes les plus paisibles et préservées de notre secteur. Qu’il s’agisse des maisons en pierre dorée blotties autour de l’église Saint-Vincent et des anciennes bories à huile, ou des propriétés familiales étagées en restanques sous les pins d’Alep, le silence nocturne y est total.',
    introSecond:
      'Dans un environnement où le seul bruit du soir est celui du vent dans les aiguilles de pin, un groupe extérieur mal découplé qui ronronne sur une terrasse ou une bouche de climatisation qui siffle à minuit devient vite insupportable. À Cornillon-Confoux plus qu’ailleurs, notre métier d’artisan frigoriste consiste à maîtriser l’acoustique extérieure, la vitesse de l’air intérieur et le respect scrupuleux des lois frigorifiques.',

    heroFigure: {
      src: '/images/seo-2027/cornillon-cour-pierre-cache-clim-bois.webp',
      alt: 'Cour pavée en pierre à Cornillon-Confoux avec groupe extérieur de climatisation habillé d’un cache-climatisation en bois à lames persiennées',
      caption:
        'Intégration paysagère dans une cour en pierre à Cornillon-Confoux : habillage bois persienné à haute perméabilité aéraulique et plots antivibratiles sur dalle découplée.',
    },

    keyMetrics: [
      { label: 'Accès atelier', value: '10 min depuis Miramas' },
      { label: 'Priorité locale', value: 'Silence nocturne & restanques' },
      { label: 'Calcul aéraulique', value: 'P ≈ 0,34 × Q × ΔT maîtrisé' },
      { label: 'Forfait entretien', value: 'Dès 156 € TTC (Gainable 220 €)' },
    ],

    localTable: {
      title: 'Défis techniques spécifiques aux habitations de Cornillon-Confoux (13250)',
      subtitle:
        'Le relief en restanques, la pierre calcaire et l’omniprésence des pins d’Alep dictent des choix d’implantation très précis.',
      headers: [
        'Environnement communal',
        'Risque d’une pose bâclée',
        'Réponse technique Air G Énergie',
        'Gain concret au quotidien',
      ],
      rows: [
        [
          'Terrasses en restanques et murets de soutènement en pierre',
          'Réflexion des ondes sonores du groupe extérieur vers la terrasse supérieure ou la chambre voisine',
          'Analyse de la pression sonore en dB(A) à distance réelle, découplage antivibratile et cache bois persienné non réverbérant',
          'Silence préservé lors des dîners dehors et mode nuit quasi inaudible fenêtres entrouvertes',
        ],
        [
          'Villas sous les pins d’Alep (coteaux sud et ouest)',
          'Aiguilles, résine et pollen jaune colmatant la batterie extérieure et bouchant l’écoulement du dégivrage',
          'Surélévation sur châssis ventilé, éloignement des frondaisons basses et rinçage basse pression annuel de printemps',
          'Zéro prise en glace hivernale du bac inférieur et maintien du rendement saisonnier SEER/SCOP',
        ],
        [
          'Combles de bastides avec gainable multizone Airzone',
          'Survitesse d’air (> 2,5 m/s en bouche) et sifflement dû à une grille de reprise trop petite',
          'Dimensionnement aéraulique P ≈ 0,34 × Q × ΔT, calcul en surface libre réelle et détalonnage de 1,5 à 2 cm sous portes',
          'Température stable au demi-degré sans le moindre bruit de souffle dans les chambres',
        ],
        [
          'Pose dos-à-dos en maison de village ancienne',
          'Liaison cuivre trop courte (< 1,5 m) ou couronne enroulée derrière le groupe créant vibrations et piège à huile',
          'Cheminement linéaire respectant les 2 à 3 m minimums constructeur sans boucle verticale nuisible',
          'Absence totale de vibration fluidique dans le mur en pierre et longévité maximale du compresseur',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Acoustique réelle vs brochure commerciale',
        h2: 'Pression sonore, réverbération en restanques et caches-groupes respirants : le vrai silence à Cornillon-Confoux',
        paragraphs: [
          'Sur une fiche commerciale, presque tous les climatiseurs promettent « 19 dB(A) ». En tant qu’artisans frigoristes, nous devons vous expliquer ce que recouvre réellement ce chiffre : 19 dB(A) correspond à la pression sonore de l’unité intérieure seule, en première vitesse minimale de ventilation, mesurée en chambre sourde de laboratoire ! À Cornillon-Confoux, où le niveau de bruit ambiant nocturne descend souvent sous les 30 dB(A), la vraie tranquillité dépend tout autant de la puissance acoustique du groupe extérieur et de la géométrie des murs qui l’entourent.',
          'Sur un terrain en restanques typique des coteaux de Cornillon, poser un groupe extérieur dans un angle fermé entre deux murs de soutènement en pierre crée un effet « pavillon de haut-parleur » qui ajoute facilement +4 à +6 dB(A) de réverbération vers la terrasse ou la fenêtre située juste au-dessus. Lors de notre visite gratuite, nous choisissons un emplacement ouvert absorbant vers la végétation, loin des chambres, et nous découplons systématiquement le châssis par des plots élastomères calibrés au poids exact de la machine pour bloquer les basses fréquences solidiennes.',
          'Pour parfaire l’intégration esthétique dans une cour pavée ou près d’une piscine, nous installons régulièrement des caches-groupes en bois durable (cèdre, douglas ou exotique) à lames persiennées obliques. Mais attention : un cache décoratif mal conçu à lames trop serrées étouffe le débit d’air du condenseur, fait grimper la pression de condensation en juillet et oblige paradoxalement le ventilateur à tourner à plein régime — donc plus fort ! Nos habillages garantissent une section de passage libre conforme aux abaques Daikin, Mitsubishi Electric et Heiwa, avec démontage rapide en deux minutes pour l’entretien annuel.',
        ],
        bullets: [
          'Activation et paramétrage du mode silence nocturne sur les groupes compatibles lorsque la charge thermique nocturne diminue.',
          'Sélection privilégiée de gammes reconnues pour la douceur acoustique de leurs ventilateurs à grand diamètre (Mitsubishi MSZ-AY/LN, Daikin Perfera/Stylish, gainables basse vitesse).',
          'Évacuation gravitaire privilégiée chaque fois que la pente des restanques le permet afin de supprimer tout déclenchement nocturne de pompe de relevage.',
        ],
      },
      {
        eyebrow: 'Physique aéraulique en villa',
        h2: 'Comment nous dimensionnons vos débits, votre reprise libre et votre pression statique pour un gainable imperceptible',
        paragraphs: [
          'Dans les villas familiales nichées sous les pins de Cornillon-Confoux, le gainable multizone Airzone ou Koolnova (budget complet généralement compris entre 10 000 € et 20 000 € TTC selon la surface et le nombre de pièces régulées) représente le sommet du confort : aucun appareil visible aux murs, un thermostat sobre par chambre et une fraîcheur veloutée. Encore faut-il que le réseau de gaines logé en combles respecte la mécanique des fluides ! La puissance thermique sensible distribuée dans chaque pièce répond à l’équation P ≈ 0,34 × Q (m³/h) × ΔT (K). Si l’on veut délivrer la bonne puissance sans que l’air sorte glacé ni bruyant des grilles double déflexion, chaque diamètre de gaine isolée doit être calibré pour maintenir une vitesse d’air apaisée.',
          'Le maillon faible que nous corrigeons le plus souvent lors de nos diagnostics sur le secteur est la reprise d’air centralisée. Une grille nominale de 600 × 400 mm placée dans le couloir ne laisse pas passer 0,24 m² d’air : une fois déduits l’épaisseur des ailettes orientées et le média filtrant, sa surface libre réelle chute fortement. Si le gainable brasse 1 200 m³/h à travers une reprise trop étroite, l’air accélère brutalement et génère un bruit d’aspiration permanent au milieu de la zone nuit. Nous dimensionnons donc des reprises généreuses — ou doublons les points de reprise sur les grandes surfaces — en garantissant un accès simple sans outil pour que vous puissiez dépoussiérer votre filtre tous les trois mois.',
          'De même, fermer la porte d’une chambre la nuit ne doit jamais bloquer la boucle aéraulique : l’air soufflé près de la baie vitrée doit pouvoir ressortir librement vers le couloir grâce à un détalonnage de 1,5 à 2 cm sous la porte ou une grille de transfert acoustique en cloison. Enfin, lors de la mise en service, nous ajustons la pression statique disponible du ventilateur intérieur en fonction des pertes de charge mesurées du réseau afin que la motorisation des volets Airzone conserve un souffle feutré même lorsqu’une seule chambre demande de la fraîcheur à 3 heures du matin.',
        ],
        figure: {
          src: '/images/city-gainable/img-1.webp',
          alt: 'Intérieur épuré d’une villa résidentielle équipée d’une diffusion gainable invisible au plafond avec vue sur le jardin arboré',
          caption:
            'Gainable équilibré en villa sous les pins : soufflage positionné pour couper les apports solaires des vitrages sans flux direct sur les occupants.',
        },
        imageSide: 'left',
      },
      {
        eyebrow: 'Règles de l’art frigorifiques',
        h2: 'Longueurs minimales de cuivre, proscription des boucles pièges à huile et consoles en cœur de village',
        paragraphs: [
          'En parcourant le vieux village perché de Cornillon-Confoux ou certaines rénovations de bastides, il arrive de croiser derrière un groupe extérieur deux ou trois spires de tube cuivre enroulées en couronne verticale contre le mur. Pourquoi certains poseurs font-ils cela ? Parce que la notice technique d’un split ou d’une console — par exemple sur de nombreuses unités Daikin ou Mitsubishi de 2,5 à 3,5 kW — impose une longueur minimale de liaison frigorifique de 2 à 3 mètres pour amortir les pulsations de détente du fluide, alors que l’unité intérieure se trouve juste derrière le mur à 60 centimètres !',
          'Or enrouler négligemment cet excédent de cuivre en boucle verticale derrière le groupe extérieur est une mauvaise pratique mécanique et frigorifique : non seulement ces spires entrent en vibration contre le support lors des variations de fréquence de l’Inverter, mais une boucle mal orientée sur la ligne d’aspiration gazeuse peut former un siphon qui piège l’huile de lubrification à basse vitesse au lieu de la ramener régulièrement au carter du compresseur. Chez Air G Énergie, nous dessinons un cheminement horizontal ou légèrement incliné propre, discret et dûment maintenu sous goulotte anti-UV pour respecter la longueur minimale constructeur sans jamais créer de piège à huile ni de contrainte sur les évasements flare.',
          'Dans les maisons anciennes du centre de Cornillon où les plafonds à poutres ne permettent pas le gainable, cette rigueur de pose fait merveille sur les consoles basses (entretien 165 € TTC) ou les splits design mats installés au-dessus d’une porte intérieure : tirage au vide contrôlé au vacuomètre pour éliminer toute trace d’humidité incondensable, pesée au gramme près de tout appoint éventuel sur grande longueur et contrôle intégral d’étanchéité.',
        ],
        figure: {
          src: '/images/console-ac.webp',
          alt: 'Console basse réversible compacte installée proprement en partie basse d’un mur intérieur en rénovation',
          caption:
            'Alternative élégante au split haut dans les maisons en pierre de Cornillon-Confoux : la console basse remplace un convecteur avec un confort hivernal remarquable au sol.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Entretien sous les pins d’Alep',
        h2: 'Pollen résineux des pinèdes de Cornillon-Confoux : préserver vos échangeurs et respecter le Décret 2020-912',
        paragraphs: [
          'Vivre entouré des pinèdes de Cornillon-Confoux offre une ombre précieuse en été, mais soumet les échangeurs thermiques extérieurs à une épreuve très particulière chaque printemps. Contrairement à une poussière sèche que le vent chasse facilement, le pollen jaune des pins d’Alep contient des micro-traces résineuses qui adhèrent fortement aux ailettes en aluminium du condenseur extérieur. En quelques semaines d’avril-mai, un feutre végétal diminue le transfert thermique avec l’air extérieur : en juillet, le compresseur monte plus haut en température et consomme sensiblement plus d’électricité pour produire le même froid.',
          'À l’intérieur de la maison, le nettoyage trimestriel de vos filtres tamis ne dispense pas du décrassage professionnel annuel de la batterie froide, du bac à condensats et de la turbine de soufflage, où l’humidité de condensation agglomère pollens fins et spores. Conformément au Décret 2020-912 (entretien obligatoire au moins tous les 2 ans sur les systèmes de 4 à 70 kW avec attestation Cerfa, et vivement conseillé chaque année en usage réversible été/hiver en Provence), notre technicien frigoriste intervient en 10 minutes depuis Miramas.',
          'Nos tarifs TTC sont affichés sans surprise et réservables directement en ligne : 156 € TTC pour un mono-split préventif, 192 € TTC pour un nettoyage curatif complet à la vapeur sèche 100 °C sous bâche murale, 165 € TTC sur console, 220 € TTC sur gainable & Airzone (avec contrôle du ΔT, vérification des moteurs de volets et serrage électrique hors tension), 270 € TTC sur bi-split ou PAC Air/Eau et 380 € TTC sur tri-split.',
        ],
        highlightBox: {
          title: 'Un doute ou un arrêt soudain à Cornillon-Confoux ?',
          text: 'Appelez directement notre atelier voisin au 04 13 41 49 01 : nous effectuons toujours un pré-diagnostic gratuit par téléphone avant tout déplacement. Si un contrôle technique complet sur site avec rapport officiel assurance est nécessaire, le forfait est fixé à 100 € TTC.',
        },
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain réel • Coteaux en restanques de Cornillon-Confoux (13250)',
      title: 'Supprimer la résonance nocturne d’un groupe extérieur et remplacer 4 convecteurs dans une bastide sous les pins',
      sectorAndBuilding:
        'Bastide familiale de 130 m² bâtie sur deux restanques face à l’Étang de Berre : séjour en pierre et bois au niveau jardin, trois chambres à l’étage et ancien mono-split bruyant posé en angle maçonné près de la terrasse.',
      clientObservation:
        'Bourdonnement sourd transmis dans le mur de la chambre parentale la nuit par l’ancien appareil (liaison cuivre de 90 cm enroulée en boucle contre l’équerre murale) et factures de chauffage électrique très élevées l’hiver.',
      technicalDiagnosis:
        'Double défaut sur l’ancienne pose : équerres fixées directement dans un mur creux sans découplage sérieux + liaison frigorifique hors préconisations minimales créant vibrations et réverbération dans l’angle en pierre.',
      solutionDelivered:
        'Dépose avec récupération réglementaire du fluide en bouteille de transfert, création d’un massif béton indépendant au sol en contrebas de la restanque loin des chambres, habillage cache-groupe bois persienné à grand passage libre, installation d’un gainable Airzone 3 zones en combles pour l’étage et d’une console basse silencieuse au salon avec longueurs de cuivre linéaires conformes.',
      artisanTakeaway:
        'Sur un coteau calme comme Cornillon-Confoux, désolidariser le groupe extérieur du mur porteur et respecter la géométrie des liaisons cuivre change radicalement la vie nocturne des occupants.',
    },

    ctaTitle: 'Projet climatisation silencieuse ou entretien à Cornillon-Confoux ?',
    ctaSubtitle:
      'Artisan frigoriste voisin à 10 minutes : visite technique et acoustique gratuite sur place, ou réservation directe de votre entretien TTC en ligne.',

    nearbyCommunes: [
      {
        slug: 'saint-chamas',
        name: 'Saint-Chamas',
        note: 'En contrebas direct à 5 min vers le Pont Flavien et l’Étang de Berre',
      },
      {
        slug: 'grans',
        name: 'Grans',
        note: 'Vallée de la Touloubre à 6 min au nord : villas et mas arborés',
      },
      {
        slug: 'miramas',
        name: 'Miramas',
        note: 'Atelier Air G Énergie aux Bastides de Bauquières à 10 min',
      },
      {
        slug: 'miramas-le-vieux',
        name: 'Miramas-le-Vieux',
        note: 'Village médiéval voisin en pierre calcaire à 9 min',
      },
      {
        slug: 'lancon-provence',
        name: 'Lançon-Provence',
        note: 'Collines et quartiers résidentiels à 11 min côté est',
      },
    ],

    relatedGuides: [
      {
        slug: 'reprise-air-pression-statique-gainable-souffle-mal',
        title: 'Reprise d’air, détalonnage et pression statique : les clés d’un gainable silencieux',
      },
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Mitsubishi Electric, Daikin, Heiwa : choisir entre split, console et multisplit',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Pollens, turbine encrassée et vapeur sèche 100 °C : le vrai entretien frigoriste',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Décret 2020-912 : obligations d’entretien climatisation (4–70 kW) et Cerfa',
      },
    ],

    faq: [
      {
        q: 'Un cache-climatisation en bois ne risque-t-il pas de faire surchauffer le groupe extérieur en plein été ?',
        a: 'Un coffre fermé ou à lames trop serrées vendu sans validation aéraulique fait effectivement suffoquer le condenseur ! En revanche, un cache-groupe conçu spécifiquement pour la climatisation avec lames persiennées orientées, large section de passage libre à l’aspiration comme au soufflage et absence de rebond d’air chaud protège visuellement votre cour en pierre à Cornillon-Confoux sans dégrader le rendement ni augmenter le bruit du ventilateur.',
      },
      {
        q: 'Pourquoi refusez-vous les poses sur équerres murales contre une chambre à Cornillon-Confoux ?',
        a: 'Même avec de petits silentblocs caoutchouc, un groupe fixé directement sur le mur d’une chambre finit par transmettre dans la maçonnerie les micro-vibrations basse fréquence du compresseur lorsqu’il monte en régime par nuit froide d’hiver. Dès que la configuration le permet, nous privilégions une pose au sol sur plots lourds découplés du bâti afin de garantir un silence intérieur absolu.',
      },
      {
        q: 'Quelle est la meilleure période pour faire entretenir sa climatisation sous les pins de Cornillon-Confoux ?',
        a: 'La fin du printemps (mai-juin, juste après la grosse émission du pollen jaune des pins d’Alep) ou l’automne avant la saison de chauffage sont les deux créneaux idéaux. Rincer le condenseur extérieur encrassé de pollen et désinfecter la turbine intérieure avant juillet évite toute perte de puissance lors des vagues de chaleur.',
      },
      {
        q: 'Pourquoi parlez-vous de longueur minimale de tube cuivre derrière un climatiseur ?',
        a: 'La plupart des constructeurs (Daikin, Mitsubishi Electric, Heiwa…) prescrivent dans leurs manuels d’installation une longueur minimale de liaison frigorifique — souvent 2 à 3 mètres selon les modèles — pour amortir la détente du fluide et éviter les bruits de sifflement hydraulique dans l’unité intérieure. Nous respectons cette longueur par un tracé linéaire soigné, sans jamais enrouler de boucles verticales disgracieuses susceptibles de piéger l’huile.',
      },
      {
        q: 'Quels sont vos tarifs TTC d’entretien à Cornillon-Confoux (13250) ?',
        a: 'Aucun supplément de déplacement depuis Miramas : 156 € TTC pour un mono-split préventif, 192 € TTC en nettoyage curatif vapeur sèche 100 °C, 165 € TTC pour une console basse, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau et 380 € TTC pour un tri-split, attestation Cerfa incluse.',
      },
      {
        q: 'La visite technique pour chiffrer un gainable ou des consoles à Cornillon-Confoux est-elle gratuite ?',
        a: 'Oui, 100 % gratuite et sans engagement. Maroan Gharib ou un technicien frigoriste de notre atelier de Miramas vient relever sur place vos volumes, votre charpente, vos contraintes acoustiques en restanques et vos habitudes de vie avant d’établir une étude détaillée.',
      },
    ],
  },

  istres: {
    slug: 'istres',
    name: 'Istres',
    zip: '13800',
    sectorLabel: 'Miramas & Étang Ouest',
    travelTime: '12 min via la D16 ou la N569',
    isMajorPole: true,
    layoutVariant: 'urban-pole',

    metaTitle: 'Clim Réversible, Multisplit & VMC à Istres (13800) | Air G',
    metaDesc:
      'Entre Étang de Berre et Olivier à Istres (13800) : déshumidification nocturne, multisplits, gainable Airzone, entretien VMC et clim dès 156 € TTC.',
    heroEyebrow: 'Entre Étang de Berre & Étang de l’Olivier • À 12 min de Miramas',
    h1: "Maîtriser l'Humidité des Étangs, le Multisplit et le Renouvellement d'Air à Istres (13800)",
    summaryCapsule:
      'À 12 minutes de son atelier de Miramas, Air G Énergie (Maroan Gharib, frigoriste certifié fluides frigorigènes, Garantie Décennale, Expert Vérifié Gainable.fr et +215 avis Google 5/5) intervient dans tous les quartiers d’Istres (13800 — Le Prépaou, Trigance, Rassuen, Les Heures Claires, Le Ranquet, centre ancien et Zone du Tubé) : dimensionnement anti-humidité, multisplits 2 à 5 unités, gainable Airzone, entretien VMC à 230 € TTC et maintenance clim dès 156 € TTC.',
    intro:
      'Enserrée entre l’Étang de l’Olivier au cœur de la ville et la rive occidentale de l’Étang de Berre du Ranquet jusqu’aux Heures Claires et Romaniquette, Istres connaît des contraintes climatiques bien différentes d’une commune de l’intérieur des terres. Ici, la chaleur estivale s’accompagne d’une charge hygrométrique lourde venue des plans d’eau : à 23 heures en juillet-août, 26 °C humides près de Rassuen ou de Trigance fatiguent beaucoup plus l’organisme que 28 °C secs en garrigue.',
    introSecond:
      'En hiver, le contraste est tout aussi brutal lorsque le Mistral dévale l’axe de la Crau et s’engouffre autour des résidences du Prépaou, des Échoppes ou du CEC, poussant trop d’occupants à commettre l’erreur de boucher leurs entrées d’air de fenêtres. À douze minutes de route, notre équipe accompagne aussi bien les propriétaires de villas et d’appartements istréens que les commerces et bureaux de la zone du Tubé avec une approche globale du confort et de la salubrité de l’air.',

    heroFigure: {
      src: '/images/seo-2027/istres-pinede-multisplit-sejour.webp',
      alt: 'Unité murale de climatisation réversible intégrée dans le séjour lumineux d’une maison donnant sur les pins à Istres',
      caption:
        'Séjour climatisé à Istres (13800) : calibrage précis de la puissance Inverter pour abaisser l’hygrométrie nocturne des étangs sans courant d’air froid.',
    },

    keyMetrics: [
      { label: 'Intervention Istres', value: '12 min depuis Miramas' },
      { label: 'Spécialité locale', value: 'Charge latente & multisplits' },
      { label: 'Clim & VMC TTC', value: 'Clim dès 156 € • VMC 230 €' },
      { label: 'Tertiaire Le Tubé', value: 'Remise -20 % VRV / DRV' },
    ],

    subpageHooks: {
      gainableTitle: 'Climatisation Gainable Multizone Airzone à Istres (13800)',
      gainableSummary:
        'Intégration invisible en combles dans les villas de Trigance, du Prépaou, de Rassuen et des Heures Claires : régulation pièce par pièce Airzone Cloud, calcul aéraulique et silence nocturne.',
      entretienTitle: 'Entretien Climatisation, Vapeur 100 °C & VMC à Istres',
      entretienSummary:
        'Forfaits fixes TTC réservables en ligne : mono-split 156 € TTC, vapeur sèche 100 °C à 192 € TTC, bi-split 270 € TTC, tri-split 380 € TTC, gainable 220 € TTC, VMC 230 € TTC et Cerfa.',
    },

    localTable: {
      title: 'Quartiers d’Istres (13800) : diagnostics thermiques et solutions recommandées',
      subtitle:
        'De la bande littorale saline du Ranquet aux bureaux de la zone du Tubé, chaque secteur istréen appelle un dimensionnement spécifique.',
      headers: [
        'Secteur d’Istres',
        'Problématique dominante',
        'Configuration adaptée',
        'Règle de l’art Air G Énergie',
      ],
      rows: [
        [
          'Le Ranquet, Les Heures Claires & abords de l’Olivier',
          'Nuits tropicales très humides + atmosphère saline près de l’Étang de Berre',
          'Splits ou gainables Inverter calibrés sans surdimensionnement + condenseur traité anticorrosion',
          'Allonger les cycles à bas régime pour extraire la charge latente d’humidité et rincer la batterie extérieure chaque année',
        ],
        [
          'Trigance, Le Prépaou, Rassuen & Les Échoppes',
          'Villas familiales 90–150 m² souvent équipées d’anciens radiateurs électriques énergivores',
          'Gainable multizone Airzone en combles (10 000 € à 20 000 € TTC) ou multisplit 3 à 5 postes',
          'Calcul de simultanéité réelle jour/nuit sur le groupe extérieur et vérification complète du réseau VMC en combles',
        ],
        [
          'Centre ancien, Boulevard Léon Blum & copropriétés',
          'Espace extérieur restreint sur balcon ou loggia, règles strictes de syndic',
          'Bi-split ou tri-split compact haute performance sur un seul groupe bas de balcon',
          'Respect des longueurs minimales de cuivre, plots antivibratiles et récupération maîtrisée des condensats',
        ],
        [
          'Zone industrielle et commerciale du Tubé & pôle aéronautique',
          'Locaux professionnels, open-spaces, commerces et cabinets à forte charge interne',
          'Cassettes 4 voies (entretien 180 € TTC), gainables tertiaires et systèmes VRV/DRV (-20 %)',
          'Conformité stricte au Décret 2020-912 (4–70 kW), registre Cerfa et continuité d’exploitation sans arrêt d’activité',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Hygrométrie des deux étangs',
        h2: 'Nuits lourdes à Istres : pourquoi surdimensionner votre climatisation l’empêche de déshumidifier votre maison',
        paragraphs: [
          'Entre l’Étang de Berre et l’Étang de l’Olivier, l’inconfort d’été à Istres ne vient pas seulement des 35 ou 37 °C de l’après-midi : il vient de la « charge latente », c’est-à-dire la quantité élevée de vapeur d’eau contenue dans l’air marin et lacustre le soir. Lorsque l’humidité relative dépasse 65 ou 70 % dans une chambre aux Heures Claires, au Ranquet ou à Rassuen, la transpiration corporelle ne s’évapore plus et le sommeil devient haché même à 25,5 °C.',
          'Or c’est précisément là qu’un mauvais conseil commercial fait le plus de dégâts. Si l’on installe un split de 5 kW dans une pièce qui n’en requiert que 2,8 kW, l’appareil souffle un air brutalement glacé pendant six minutes, fait chuter la sonde de température d’air sec, puis coupe son compresseur avant que la batterie froide n’ait eu le temps de condenser durablement l’humidité ambiante ! Vous obtenez une sensation désagréable de cave froide et moite, une surconsommation électrique liée aux redémarrages incessants et une usure prématurée.',
          'Chez Air G Énergie, nous dimensionnons chaque unité Inverter (Mitsubishi Electric MSZ-AY ou LN, Daikin Perfera ou Stylish, Heiwa, Panasonic, Atlantic) pour qu’elle régule longuement à bas régime continu. En tournant calmement à 25 ou 30 % de sa capacité nominale, l’échangeur maintient une température de surface régulière qui draine en douceur l’excès d’humidité vers l’évacuation des condensats, offrant à 25 °C secs une sensation de fraîcheur infiniment plus reposante et économe qu’à 21 °C mal régulés.',
        ],
        bullets: [
          'Sélection de groupes extérieurs à ailettes traitées hydrophiles et anticorrosion pour les habitations proches du Ranquet, de Romaniquette et des rives salines.',
          'En villa à Trigance ou au Prépaou : étude comparative transparente entre gainable multizone Airzone (10 000 € à 20 000 € TTC) et configuration multisplit murale.',
          'Paramétrage précis des sondes et orientation des volets hors zone de couchage pour supprimer tout courant d’air direct la nuit.',
        ],
      },
      {
        eyebrow: 'Ingénierie des systèmes multisplits',
        h2: 'Équiper 2 à 5 pièces sur un seul groupe extérieur à Istres : simultanéité réelle, mode commun et règles cuivre',
        paragraphs: [
          'Dans de nombreux pavillons sans combles aménageables et dans les grands appartements avec balcon à Istres, le multisplit (un groupe extérieur unique alimentant de 2 à 5 unités intérieures : splits muraux, consoles basses ou petit gainable de séjour) permet de limiter l’emprise visuelle extérieure tout en chauffant et rafraîchissant l’ensemble du logement. Mais un multisplit performant ne s’improvise pas en additionnant simplement des chiffres au hasard.',
          'Nous calculons d’abord avec vous le coefficient de simultanéité réel du foyer. Dans une maison familiale de 110 m² au Prépaou, le salon-cuisine bat son plein à 19 heures pendant la préparation du repas, tandis que les trois chambres prennent le relais à partir de 21h30 à faible puissance nocturne : cela permet souvent de retenir un groupe extérieur de 6,8 ou 8 kW parfaitement optimisé plutôt qu’un monstre encombrant et bruyant, tout en vérifiant dans les tables d’associations constructeur la puissance réellement délivrée par chaque bouche en plein hiver.',
          'Nous expliquons aussi systématiquement une règle de fonctionnement trop souvent cachée avant signature : sur un multisplit résidentiel classique, toutes les unités raccordées au même groupe partagent le même mode thermodynamique (toutes en froid ou déshumidification, ou toutes en chauffage — on ne peut pas chauffer la chambre d’un bébé tout en climatisant le salon au même instant, et laisser une télécommande en mode « Auto » crée un conflit maître/esclave qui bloque le système !). Sur le chantier, chaque ligne frigorifique indépendante respecte la longueur minimale constructeur, reçoit un calorifuge continu soigné, un tirage au vide profond et un repérage électrique et fluidique clair pour éviter toute inversion de voies.',
        ],
        figure: {
          src: '/images/multi-split.webp',
          alt: 'Système de climatisation multisplit desservant plusieurs pièces d’une habitation avec un seul groupe extérieur compact',
          caption:
            'Architecture multisplit maîtrisée à Istres : un seul groupe extérieur sur plots amortisseurs alimentant séjour et chambres selon la simultanéité réelle du foyer.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Salubrité de l’air & Mistral hivernal',
        h2: 'Climatisation réversible et VMC à Istres : l’erreur dangereuse des entrées d’air bouchées l’hiver',
        paragraphs: [
          'Chaque hiver à Istres, lors de nos visites d’entretien ou de dépannage après une semaine de Mistral à 90 km/h, nos techniciens découvrent la même scène dans des dizaines de salons et de chambres : du ruban adhésif ou du papier essuie-tout enfoncé dans les réglettes d’entrée d’air situées en haut des fenêtres PVC, voire le disjoncteur de la VMC volontairement coupé « pour ne pas faire entrer le froid » ! Nous comprenons ce réflexe face à un filet d’air frais, mais il est crucial d’en expliquer le danger immédiat.',
          'Contrairement à une idée reçue très tenace, votre climatisation réversible ne prend aucun air neuf à l’extérieur : les deux tubes en cuivre qui traversent le mur ne transportent qu’un fluide frigorigène en circuit fermé. L’unité intérieure aspire l’air de votre pièce, le réchauffe ou le refroidit et le renvoie dans la même pièce. Si vous bouchez vos entrées d’air de menuiseries ou arrêtez votre VMC, votre logement devient une boîte hermétique où s’accumulent chaque nuit l’humidité respiratoire et celle des douches, le CO₂, les polluants ménagers et les spores de moisissures derrière les armoires froides — tout en forçant un caisson de VMC privé d’entrée d’air à s’user prématurément.',
          'La vraie solution face à une entrée d’air bruyante sous le Mistral istréen consiste à installer des entrées d’air hygroréglables ou acoustiques munies d’un auvent extérieur brise-vent, à aérer dix minutes par jour conformément aux repères de Santé publique France, et à faire entretenir régulièrement votre caisson de VMC en combles ! Air G Énergie propose justement à Istres un forfait complet d’entretien annuel VMC (simple et double flux : démontage et dépoussiérage de la turbine, nettoyage des bouches d’extraction cuisine/salles d’eau, vérification des manchettes et de l’aspiration) à 230 € TTC.',
        ],
        figure: {
          src: '/images/seo-2027/entretien-caisson-vmc-combles-turbine.webp',
          alt: 'Technicien Air G Énergie nettoyant la turbine encrassée d’un caisson de VMC suspendu dans les combles d’une villa',
          caption:
            'Entretien complet de caisson VMC en combles (230 € TTC) : décrassage de la roue centrifuge, contrôle des gaines souples et vérification du débit d’extraction.',
        },
        imageSide: 'left',
      },
      {
        eyebrow: 'Maintenance particuliers & Zone du Tubé',
        h2: 'Entretien vapeur sèche 100 °C pour les foyers istréens et suivi tertiaire VRV/DRV (-20 %) au Tubé',
        paragraphs: [
          'Sous l’effet combiné de la chaleur humide des étangs à Istres, la turbine cylindrique de soufflage des splits et les bacs à condensats s’encrassent beaucoup plus vite qu’en climat sec : un dépôt noirâtre (biofilm fongique et poussières domestiques) tapisse les ailettes de la roue en deux étés, freinant le débit d’air jusqu’à provoquer des projections de gouttelettes ou une surconsommation de 25 %. Lorsque l’appareil est suivi chaque année, notre entretien préventif sous bâche étanche (156 € TTC mono-split, 270 € TTC bi-split, 380 € TTC tri-split, 220 € TTC gainable Airzone) maintient l’échangeur et la turbine parfaitement sains.',
          'En revanche, si vous venez d’acheter une maison à Trigance ou un appartement au centre d’Istres dont les climatisations n’ont pas vu de frigoriste depuis trois ou quatre ans, un simple spray désinfectant ne suffit plus : nous déployons notre forfait curatif à la vapeur sèche 100 °C (192 € TTC par split) qui décolle thermiquement le biofilm au cœur de la turbine sans noyer l’électronique. Chaque passage donne lieu à un contrôle d’étanchéité électronique et à l’envoi de votre attestation officielle Cerfa conforme au Décret 2020-912.',
          'Du côté des professionnels istréens — commerces, agences, cabinets médicaux, restaurants et entreprises implantés sur la zone du Tubé ou les avenues principales — nous assurons également la maintenance réglementaire et le dépannage de vos cassettes 4 voies (180 € TTC l’unité), gainables tertiaires et réseaux multi-unités VRV / DRV avec une remise automatique de -20 % appliquée sur les parcs professionnels multi-appareils et des horaires adaptés à l’accueil de votre clientèle.',
        ],
        figure: {
          src: '/images/city-install/img-1.webp',
          alt: 'Pose soignée et contrôle de mise en service d’une installation de climatisation réversible par un frigoriste qualifié',
          caption:
            'Mise en service et maintenance professionnelle à Istres : contrôle des températures de soufflage (ΔT), serrage électrique hors tension et traçabilité Cerfa.',
        },
        imageSide: 'right',
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain réel • Quartier Le Prépaou / Rassuen (13800 Istres)',
      title: 'Humidité persistante, moisissures aux angles des chambres et tri-split encrassé dans une villa de 105 m²',
      sectorAndBuilding:
        'Pavillon familial des années 1985 proche de l’Étang de l’Olivier à Istres, équipé d’un tri-split Daikin de 6 ans jamais démonté à cœur et d’une VMC simple flux en combles.',
      clientObservation:
        'Odeur de renfermé dès l’allumage de la clim en juin, souffle devenu très faible dans le séjour malgré des filtres lavés par le propriétaire, et taches d’humidité apparues l’hiver précédent autour des fenêtres des chambres.',
      technicalDiagnosis:
        'Deux causes cumulées immédiatement identifiées : d’une part, turbines des trois splits colmatées à 60 % par le biofilm humide ; d’autre part, toutes les réglettes d’air des fenêtres avaient été scotchéees contre le Mistral et la gaine principale de VMC s’était déboîtée du caisson dans les combles !',
      solutionDelivered:
        'Lavage curatif complet sous bâche à la vapeur sèche 100 °C des trois unités intérieures + rinçage du condenseur extérieur, remise en état et nettoyage intégral du caisson de VMC en combles (forfait 230 € TTC) avec refixation colliers des manchettes isolées, et retrait des rubans adhésifs sur les entrées d’air remplacées par des capots acoustiques.',
      artisanTakeaway:
        'En bord d’étang à Istres, traiter ensemble la propreté des turbines de climatisation et le bon débit de la VMC assainit durablement la maison été comme hiver.',
    },

    verifiedLocalReview: {
      author: 'Pascale Barnouin',
      context: 'Istres • Entretien Climatisation Réversible (Avis Google 5★)',
      text: "Très satisfaite de la prestation d'entretien de notre clim réversible. Intervenant très professionnel, poli et efficace. Je n'hésiterai pas à refaire appel à Air G Énergie.",
    },

    ctaTitle: 'Besoin d’un frigoriste à 12 minutes pour votre clim ou VMC à Istres (13800) ?',
    ctaSubtitle:
      'Étude gratuite à domicile (Trigance, Prépaou, Ranquet, Rassuen, Heures Claires, Tubé), pré-diagnostic panne gratuit au 04 13 41 49 01 et réservation d’entretien en ligne.',

    nearbyCommunes: [
      {
        slug: 'entressen',
        name: 'Entressen',
        note: 'Village-quartier istréen en plaine de Crau à 9 min de notre atelier',
      },
      {
        slug: 'miramas',
        name: 'Miramas',
        note: 'Siège et atelier Air G Énergie aux Bastides de Bauquières (12 min)',
      },
      {
        slug: 'saint-chamas',
        name: 'Saint-Chamas',
        note: 'Rive nord de l’Étang de Berre à 13 min par la D16 / D10',
      },
      {
        slug: 'cornillon-confoux',
        name: 'Cornillon-Confoux',
        note: 'Coteaux boisés et village perché au nord-est à 14 min',
      },
      {
        slug: 'saint-martin-de-crau',
        name: 'Saint-Martin-de-Crau',
        note: 'Axe N568 ouest à travers la plaine de la Crau (18 min)',
      },
    ],

    relatedGuides: [
      {
        slug: 'climatisation-vmc-aeration-hiver-entrees-air-bouchees',
        title: 'Climatisation, VMC et entrées d’air bouchées l’hiver : pourquoi c’est une erreur',
      },
      {
        slug: 'choisir-split-multisplit-console-mitsubishi-daikin-heiwa',
        title: 'Bien choisir et dimensionner son split ou multisplit (Daikin, Mitsubishi, Heiwa)',
      },
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Humidité et biofilm sur la turbine : entretien préventif vs vapeur sèche 100 °C',
      },
      {
        slug: 'prix-entretien-climatisation-bouches-du-rhone-2026',
        title: 'Tarifs officiels TTC d’entretien climatisation, gainable et VMC dans le 13',
      },
    ],

    faq: [
      {
        q: 'Pourquoi faut-il éviter de surdimensionner une climatisation près de l’Étang de l’Olivier ou du Ranquet à Istres ?',
        a: 'Parce qu’autour des étangs d’Istres, l’inconfort estival vient énormément de l’humidité nocturne. Un climatiseur trop puissant refroidit l’air sec en quelques minutes puis s’arrête en cycles courts sans laisser le temps à l’échangeur froid de condenser la vapeur d’eau. Un appareil Inverter justement dimensionné tourne en continu à très basse consommation et abaisse efficacement l’hygrométrie de la maison.',
      },
      {
        q: 'Sur un multisplit 3 ou 4 pièces à Istres, peut-on chauffer une chambre et refroidir le salon en même temps ?',
        a: 'Non : sur un multisplit résidentiel (2 à 5 unités reliées au même groupe extérieur), vous réglez librement la température et l’arrêt/marche de chaque pièce, mais le groupe fonctionne dans un seul mode thermodynamique commun (toutes les unités actives en chauffage, ou toutes en refroidissement/déshumidification). Nous vous conseillons par ailleurs de ne jamais utiliser le mode « Auto » sur les télécommandes d’un multisplit pour éviter les mises en sécurité par conflit de mode.',
      },
      {
        q: 'Puis-je boucher les grilles d’air de mes fenêtres à Istres quand je chauffe avec ma clim sous le Mistral ?',
        a: 'Non, jamais ! Votre climatisation réversible recycle uniquement l’air intérieur et n’apporte aucun air neuf. Boucher les réglettes de fenêtres ou couper la VMC piège l’humidité, le CO₂ et les polluants, fait apparaître des moisissures et fatigue le moteur de votre VMC. Nous pouvons entretenir votre caisson VMC (230 € TTC) et vérifier l’équilibre de vos bouches.',
      },
      {
        q: 'Quels sont vos tarifs exacts d’entretien de climatisation à Istres (13800) ?',
        a: 'Déplacement à Istres et attestation officielle Cerfa inclus : 156 € TTC pour un mono-split préventif, 192 € TTC en nettoyage curatif vapeur sèche 100 °C, 165 € TTC pour une console, 180 € TTC pour une cassette 4 voies, 220 € TTC pour un gainable Airzone, 270 € TTC pour un bi-split ou une PAC Air/Eau, 380 € TTC pour un tri-split et 174 € TTC pour un ballon thermodynamique.',
      },
      {
        q: 'Intervenez-vous pour les commerces et bureaux de la zone du Tubé à Istres ?',
        a: 'Oui, nous assurons l’installation, le dépannage et les contrats/visites de maintenance réglementaire Décret 2020-912 pour les locaux professionnels de la zone du Tubé et du centre d’Istres (cassettes 4 voies, gainables tertiaires, systèmes VRV/DRV avec remise multi-unités de -20 %).',
      },
      {
        q: 'Comment fonctionne votre dépannage de climatisation à Istres en cas d’arrêt brutal ?',
        a: 'Un appel au 04 13 41 49 01 déclenche d’abord un pré-diagnostic gratuit par téléphone avec notre équipe de Miramas pour écarter une simple manipulation ou un cycle de dégivrage sans vous facturer un déplacement inutile. Si une intervention technique sur site est nécessaire, notre forfait diagnostic complet avec rapport officiel assurance est à 100 € TTC.',
      },
    ],
  },

  entressen: {
    slug: 'entressen',
    name: 'Entressen',
    zip: '13118',
    sectorLabel: 'Miramas & Étang Ouest',
    travelTime: '9 min par la route de la Crau',
    layoutVariant: 'crau-mistral-durance',

    metaTitle: 'Pompe à Chaleur Air-Air & Gainable à Entressen (13118) Crau',
    metaDesc:
      'Pavillons et mas de Crau à Entressen (13118) : ancrage Mistral 100 km/h, maintien chauffage grand froid, diagnostic azote et entretien dès 156 € TTC.',
    heroEyebrow: 'Plaine caillouteuse de la Crau & Étang d’Entressen • À 9 min',
    h1: "Chauffage Grand Vent, Pavillons de Crau & Rigueur Frigorifique autour de l'Étang d'Entressen",
    summaryCapsule:
      'Situé à 9 minutes directes de notre atelier de Miramas à travers les coussouls, Entressen (13118) bénéficie de l’intervention ultra-rapide d’Air G Énergie (SIREN 909 266 256, attestation capacité fluides frigorigènes, Garantie Décennale, Expert Vérifié Gainable.fr et +215 avis Google 5/5) : gainables Airzone en pavillons de plain-pied, ancrage mécanique anti-Mistral, diagnostic fuite à l’azote sec sans recharge sauvage et entretien dès 156 € TTC.',
    intro:
      'Posé à découvert au milieu de la plaine steppique des coussouls de la Crau face à la réserve naturelle de son étang, Entressen (13118) vit au rythme d’un microclimat continental-méditerranéen sans filtre. En été, l’absence de relief et la nappe de galets roulés emmagasinent une radiation solaire intense qui maintient l’air brûlant bien après le coucher du soleil autour des lotissements pavillonnaires et des mas agricoles.',
    introSecond:
      'En hiver, aucune colline ne freine le Mistral qui balaye la plaine à plus de 90 ou 100 km/h, faisant plonger le ressenti thermique la nuit tout en soulevant une fine poussière minérale sèche. À neuf minutes de notre atelier des Bastides de Bauquières, nous équipons et entretenons les maisons d’Entressen avec des machines et des fixations dimensionnées pour encaisser ces vraies contraintes de plaine.',

    heroFigure: {
      src: '/images/city-reversible/img-1.webp',
      alt: 'Pièce de vie confortable équipée d’une pompe à chaleur air-air réversible assurant chauffage hivernal et fraîcheur estivale en Crau',
      caption:
        'Confort thermique quatre saisons à Entressen (13118) : vaincre la réverbération estivale des galets de Crau et chauffer sobrement malgré le Mistral hivernal.',
    },

    keyMetrics: [
      { label: 'Trajet direct Crau', value: '9 min depuis Miramas' },
      { label: 'Tenue mécanique', value: 'Ancrage Mistral 100+ km/h' },
      { label: 'Diagnostic panne', value: 'Pré-diag tél 0 € • Sur site 100 €' },
      { label: 'Entretien TTC', value: 'Split 156 € • Gainable 220 €' },
    ],

    localTable: {
      title: 'Contraintes de la plaine de la Crau à Entressen et réponses techniques Air G Énergie',
      subtitle:
        'Exposition plein vent, charpentes plain-pied et poussières des coussouls : nos standards de pose sur le 13118.',
      headers: [
        'Réalité terrain à Entressen',
        'Conséquence sur une clim standard',
        'Prescription Air G Énergie',
        'Bénéfice durable pour l’habitant',
      ],
      rows: [
        [
          'Rafales de Mistral de nord-ouest à 100 km/h en terrain ouvert',
          'Contre-pression frontale freinant l’hélice extérieure en dégivrage et vibrations d’équerres légères',
          'Implantation sous le vent (façade sud-est ou retour pignon), ancrage massif au sol et silentblocs renforcés',
          'Aucun décrochage mécanique ni mise en sécurité haute/basse pression par tempête hivernale',
        ],
        [
          'Pavillons familiaux de plain-pied à toiture 4 pentes (fermettes)',
          'Combles surchauffés à plus de 50 °C en juillet sous les tuiles exposées plein soleil',
          'Gainable multizone Airzone avec gaines à isolation thermique renforcée suspendues hors laine soufflée',
          'Zéro déperdition frigorifique dans les combles et température homogène dans chaque chambre',
        ],
        [
          'Nuits claires d’hiver en Crau (-2 °C à +2 °C ventés) et brouillards de l’étang',
          'Chute de puissance de chauffage sur entrée de gamme mal dimensionnée et cycles de dégivrage fréquents',
          'Sélection de PAC air-air à haut SCOP et maintien de puissance (Mitsubishi Electric, Daikin, Heiwa Yéti)',
          'Chaleur réactive dès 6h30 du matin pour un coût électrique divisé par 3 face aux convecteurs',
        ],
        [
          'Poussières minérales de Crau, chaumes et pollens des prairies de foin',
          'Encrassement sec puis boueux des batteries extérieures et colmatage du filtre de reprise',
          'Soufflage/lavage annuel de l’échangeur extérieur + décrassage turbine intérieure (ou vapeur 100 °C)',
          'Consommation électrique maîtrisée et protection longue durée du compresseur Inverter',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Mécanique extérieure & chauffage par grand vent',
        h2: 'Ancrage anti-Mistral et maintien de puissance par froid venté : comment poser une PAC air-air en plaine de Crau',
        paragraphs: [
          'À Entressen, installer un groupe extérieur sur la façade nord-ouest face aux coussouls sans réfléchir à l’aérodynamique du vent est une erreur que l’on paie dès le premier épisode de Mistral d’hiver. Lorsqu’une rafale de 95 ou 105 km/h frappe de plein fouet la grille de soufflage du groupe extérieur, elle s’oppose directement au sens de rotation du ventilateur : le moteur DC force pour maintenir sa consigne tachymétrique, l’échange thermique se dégrade et les cycles de dégivrage s’allongent inutilement. Lors de chaque visite technique gratuite sur le 13118, nous étudions l’orientation des vents dominants pour abriter l’unité derrière un pignon, un muret maçonné ventilé ou en façade sous le vent, solidement boulonnée sur longrines béton au sol ou châssis lourd avec plots antivibratiles haute densité.',
          'Sur le plan thermique, beaucoup d’habitants d’Entressen chauffés par d’anciens radiateurs électriques se demandent si une climatisation réversible suffit réellement lors des matins glacés de janvier quand le brouillard de l’Étang d’Entressen givre les pare-brise. La réponse dépend entièrement de la qualité du dimensionnement au point de bivalence ! Une pompe à chaleur air-air sérieuse au SCOP élevé — voire équipée de technologies grand froid comme l’Hyper Heating chez Mitsubishi Electric, les gammes Perfera chez Daikin ou Yéti chez Heiwa — conserve d’excellentes performances bien en dessous de 0 °C.',
          'Nous prenons aussi le temps d’expliquer à nos clients la différence entre un cycle normal de dégivrage et une panne : par matin froid et humide autour de l’étang, voir votre unité intérieure interrompre sa ventilation cinq à huit minutes pendant que le groupe extérieur fume légèrement et évacue de l’eau claire est le signe que la machine dégivre sainement sa batterie extérieure, et non un défaut ! En revanche, un bloc de glace massif qui ne fond plus signale un écoulement obstrué, une sonde défectueuse ou un manque de fluide qu’il faut diagnostiquer aux instruments.',
        ],
        figure: {
          src: '/images/real-outdoor-units-daikin.webp',
          alt: 'Groupes extérieurs Daikin fixés solidement sur supports rigides avec liaisons frigorifiques protégées et dégagement aéraulique optimal',
          caption:
            'Pose extérieure robuste adaptée aux secteurs ventés comme Entressen : ancrage mécanique rigide, protection anti-UV continue du calorifuge et écoulement libre du dégivrage.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Architecture pavillonnaire 13118',
        h2: 'Pourquoi les villas plain-pied d’Entressen sont le terrain roi du gainable multizone Airzone',
        paragraphs: [
          'L’immense majorité des maisons individuelles d’Entressen construites des années 1980 à nos jours partagent une configuration architecturale en or pour le confort invisible : le pavillon de plain-pied coiffé d’une charpente industrielle à fermettes. Contrairement à une maison de ville sur trois étages où le passage des gaines oblige à créer des coffrages verticaux, ici toutes les pièces du foyer — cuisine ouverte, séjour, bureau et trois ou quatre chambres — sont accessibles directement par le dessus depuis les combles perdus.',
          'En une intervention propre de deux à trois jours, notre équipe installe l’unité gainable suspendue ou sur silentblocs, son plénum motorisé Airzone ou Koolnova, un réseau en étoile de gaines isolées parfaitement tendues et des grilles double déflexion positionnées au-dessus des ouvrants (budget global constaté pour une installation complète multizone : entre 10 000 € et 20 000 € TTC selon la superficie, le nombre de zones et la marque choisie). Dans une plaine surchauffée par la réverbération des galets de Crau où les combles montent à plus de 50 °C l’été, nous veillons particulièrement à la continuité de l’isolant thermique autour de chaque raccord de gaine et du plénum afin d’éviter toute perte de frigories ou goutte de condensation au-dessus du placo.',
          'Comme sur tous nos chantiers certifiés Expert Vérifié Gainable.fr, la reprise centralisée dans le couloir est calculée selon sa vraie surface libre filtrée, l’accès au filtre, au bac à condensats et à la carte électronique reste dégagé près de la trappe de visite, le détalonnage sous les portes de chambres est contrôlé et la pression statique est ajustée sur mesure lors de la mise en service.',
        ],
        bullets: [
          'Pilotage pièce par pièce au demi-degré près sur thermostats muraux et à distance via smartphone (idéal pour tempérer la maison avant de rentrer de la base d’Istres, de Fos ou de Miramas).',
          'Écoute préalable de vos projets de rénovation : si vous comptez refaire l’isolation soufflée de vos combles à Entressen, nous surélevons le cheminement des gaines et calibrons la puissance après isolation.',
          'Alternative à budget maîtrisé pour les mas ou extensions sans combles : multisplits ou consoles basses posés sans couronne de cuivre disgracieuse.',
        ],
      },
      {
        eyebrow: 'Éthique frigoriste & réglementation F-Gas',
        h2: 'Fuite de fluide frigorigène à Entressen : pourquoi nous refusons toute « recharge de gaz » sans recherche à l’azote sec',
        paragraphs: [
          'Il arrive régulièrement qu’un habitant d’Entressen nous appelle parce que sa climatisation souffle tiède en juillet et qu’un intervenant précédent lui a affirmé : « C’est normal au bout de trois ans, il faut juste remettre une recharge de gaz à 250 € ». En tant qu’artisans frigoristes titulaires de l’attestation réglementaire de capacité fluides frigorigènes, nous tenons un discours de vérité absolue : un circuit frigorifique bien posé est hermétiquement clos. Il ne s’évapore jamais tout seul. S’il manque 300 ou 500 grammes de R32 ou de R410A, c’est qu’il existe une fuite physique quelque part sur un raccord dudgeon (flare), une valve Schrader ou un coude d’échangeur !',
          'Remettre du fluide sans localiser ni réparer cette fuite revient à gonfler un pneu crevé : le gaz repartira dans l’atmosphère en quelques semaines ou quelques mois, vous paierez une seconde fois, l’humidité pénétrera dans le circuit en dégradant l’huile synthétique du compresseur — et la loi interdit formellement tout appoint sur un circuit fuyard.',
          'Notre méthodologie de dépannage à Entressen est transparente. Tout commence par un pré-diagnostic gratuit au téléphone au 04 13 41 49 01. Sur place (diagnostic complet + rapport assurance à 100 € TTC), si nos mesures de surchauffe et de sous-refroidissement confirment un déficit de charge, nous inspectons les raccords au détecteur électronique haute sensibilité et au mille-bulles, récupérons proprement le fluide résiduel en bouteille de transfert, mettons le réseau sous pression d’épreuve à l’azote sec pour isoler le point exact de fuite, refaisons l’évasement cuivre à la dudgeonnière débrayable contrôlée au couple dynamométrique, tirons au vide profond et rechargeons le poids exact constructeur à la balance électronique.',
        ],
        highlightBox: {
          title: 'Protection anti-UV et becs d’oiseaux sur les calorifuges en Crau',
          text: 'En plaine ouverte autour de l’Étang d’Entressen, le soleil intense et les oiseaux désagrègent en deux ans la mousse blanche isolante des tubes cuivre laissée à nu, provoquant pertes thermiques et ruissellement d’eau. Sur nos poses et remises en conformité, les liaisons extérieures sont intégralement protégées sous goulottes rigides anti-UV.',
        },
      },
      {
        eyebrow: 'Entretien poussières de Crau & pollens de foin',
        h2: 'Maintenance annuelle à 9 minutes d’Entressen : décrasser condenseur et turbine avant les pics de juin',
        paragraphs: [
          'Autour d’Entressen, la combinaison des prairies de foin de Crau irriguées, des roseaux de l’étang et des chemins caillouteux balayés par le Mistral crée un encrassement double très caractéristique. À l’extérieur, un mélange de poussière calcaire fine et de fibres végétales colmate les ailettes du condenseur ; à l’intérieur, l’humidité condensée en été colle ces micro-particules sur la turbine de soufflage et obstrue le tuyau d’évacuation des condensats (parfois colonisé en bout de ligne dehors par des guêpes maçonnes très fréquentes en Crau !).',
          'Réaliser une visite d’entretien annuelle avec notre équipe voisine permet d’écarter ces pannes bêtes tout en respectant le Décret 2020-912 (contrôle obligatoire au maximum tous les 2 ans pour les installations de 4 à 70 kW avec attestation Cerfa remise sous 15 jours). Lors de l’intervention, nous nettoyons et désinfectons l’échangeur intérieur, la turbine et le bac sous bâche étanche, dégageons et rinçons la batterie extérieure, testons l’écoulement complet des condensats, vérifions le serrage des connexions électriques hors tension et passons le détecteur de fuite électronique.',
          'Tous nos forfaits TTC incluent les 9 minutes de trajet depuis Miramas et se réservent directement en ligne : 156 € TTC pour un mono-split préventif, 192 € TTC en nettoyage curatif vapeur sèche 100 °C, 165 € TTC sur console, 220 € TTC sur gainable & Airzone (avec relevé du ΔT avant/après), 270 € TTC sur bi-split ou PAC Air/Eau, 380 € TTC sur tri-split, 174 € TTC sur ballon thermodynamique et 230 € TTC sur caisson VMC.',
        ],
        figure: {
          src: '/images/maintenance/img-1.webp',
          alt: 'Entretien complet et contrôle technique d’un système de climatisation résidentiel par un artisan frigoriste',
          caption:
            'Maintenance préventive à Entressen (13118) : remise au propre des échangeurs exposés aux poussières de Crau, test des condensats et délivrance du Cerfa réglementaire.',
        },
        imageSide: 'left',
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain réel • Lotissement pavillonnaire proche de l’Étang d’Entressen (13118)',
      title: 'Bi-split qui ne chauffait plus par Mistral froid suite à un raccord flare fuyard et un groupe posé plein nord',
      sectorAndBuilding:
        'Pavillon plain-pied de 98 m² à Entressen, équipé quatre ans auparavant d’un bi-split 5,2 kW servant de chauffage principal au séjour et au couloir des chambres.',
      clientObservation:
        'Soufflage à peine tiède dès que la température extérieure tombait sous 4 °C, givrage partiel en bandes sur la moitié basse du groupe extérieur et facture d’une « recharge de gaz » payée un an plus tôt à un dépanneur de passage.',
      technicalDiagnosis:
        'Givrage asymétrique caractéristique d’un manque de fluide frigorigène. Contrôle au détecteur électronique : fuite nette sur un écrou flare 3/8" côté unité extérieure, aggravée par les vibrations du groupe posé sans plots amortisseurs face au Mistral nord-ouest.',
      solutionDelivered:
        'Récupération et pesée du fluide restant (il manquait 55 % de la charge nominale !), découpe et réfection des quatre dudgeons au gabarit avec serrage dynamométrique, épreuve d’étanchéité sous 40 bars d’azote sec validée, ajout de plots antivibratiles lourds et d’un écran brise-vent latéral non obstructif, tirage au vide profond et charge neuve pesée au gramme près.',
      artisanTakeaway:
        'Une recharge sans réparation d’évasement ne tient jamais un hiver de Mistral en Crau : seule une épreuve à l’azote sec et un serrage au couple garantissent une étanchéité définitive.',
    },

    ctaTitle: 'Besoin de votre artisan frigoriste à 9 minutes d’Entressen (13118) ?',
    ctaSubtitle:
      'Visite technique gratuite en pavillon ou mas de Crau, pré-diagnostic panne gratuit au 04 13 41 49 01 et réservation directe en ligne de votre entretien annuel TTC.',

    nearbyCommunes: [
      {
        slug: 'miramas',
        name: 'Miramas',
        note: 'Siège et atelier Air G Énergie à 9 minutes par la route de la Crau',
      },
      {
        slug: 'istres',
        name: 'Istres',
        note: 'Centre d’Istres, Trigance et Le Prépaou à 8 minutes au sud-est',
      },
      {
        slug: 'saint-martin-de-crau',
        name: 'Saint-Martin-de-Crau',
        note: 'Voisin direct à l’ouest sur la plaine de la Crau (11 min)',
      },
      {
        slug: 'grans',
        name: 'Grans',
        note: 'Petite Crau et vallée de la Touloubre à 14 minutes à l’est',
      },
    ],

    relatedGuides: [
      {
        slug: 'panne-climatisation-diagnostic-fuite-gaz-disjonction',
        title: 'Diagnostic panne climatisation & recherche de fuite à l’azote : la méthode pro',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Gainable multizone Airzone en villa plain-pied : fonctionnement et budget TTC',
      },
      {
        slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
        title: 'Surchauffe du soir et inertie thermique lors des canicules en Provence',
      },
      {
        slug: 'entretien-climatisation-gainable-airzone-combles',
        title: 'Entretien d’un gainable en combles : filtre de reprise, ΔT et condensats',
      },
    ],

    faq: [
      {
        q: 'En combien de temps venez-vous à Entressen (13118) et facturez-vous un supplément de route ?',
        a: 'Aucun supplément de déplacement : notre atelier des Bastides de Bauquières à Miramas est relié directement à Entressen en 9 minutes à peine. Nous intervenons très régulièrement sur le 13118, aussi bien pour les études gratuites d’installation que pour les entretiens et dépannages.',
      },
      {
        q: 'Le Mistral fort d’Entressen peut-il gêner le fonctionnement d’une climatisation réversible en chauffage ?',
        a: 'Seulement si le groupe extérieur a été mal implanté face au vent dominant de nord-ouest ou mal fixé ! En choisissant une façade sous le vent (sud-est, est ou abri latéral ventilé), un ancrage mécanique rigide sur plots amortisseurs et une pompe à chaleur Inverter à fort maintien de puissance par temps froid, votre chauffage fonctionne de façon fiable et silencieuse même par rafales de 100 km/h.',
      },
      {
        q: 'Mon groupe extérieur fume blanc pendant 5 minutes les matins d’hiver près de l’Étang d’Entressen : est-ce une panne ?',
        a: 'Non, c’est tout à fait normal ! Par matin froid et humide autour de l’étang, du givre se dépose sur la batterie extérieure. La machine inverse alors son cycle quelques minutes pour chauffer cet échangeur et faire fondre la glace, ce qui produit un petit nuage de vapeur d’eau avant la reprise automatique du chauffage intérieur. Si vous avez un doute, appelez-nous au 04 13 41 49 01 pour un contrôle gratuit au téléphone.',
      },
      {
        q: 'Pourquoi refusez-vous de faire une simple « recharge de gaz » sur une clim qui ne refroidit plus ?',
        a: 'Parce qu’un circuit frigorifique étanche ne perd jamais son gaz en fonctionnement normal, et que la réglementation interdit de recharger un appareil fuyard sans réparer la fuite. Nous localisons systématiquement la fuite (détecteur électronique + mise sous épreuve d’azote sec), refaisons le raccord ou la brasure défaillante, tirons au vide et rechargeons le poids exact à la balance pour une réparation définitive.',
      },
      {
        q: 'Quel budget prévoir pour un gainable multizone dans un pavillon de plain-pied à Entressen ?',
        a: 'Les villas plain-pied à charpente fermettes d’Entressen se prêtent admirablement au gainable invisible avec régulation pièce par pièce Airzone ou Koolnova. Selon la surface de la maison, le nombre de zones motorisées et la marque sélectionnée (Mitsubishi Electric, Daikin, Heiwa, Atlantic…), l’enveloppe complète posée se situe généralement entre 10 000 € et 20 000 € TTC.',
      },
      {
        q: 'Combien coûte l’entretien annuel de ma climatisation à Entressen ?',
        a: 'Tous nos prix TTC sont fixes, réservables en ligne et incluent l’attestation Cerfa Décret 2020-912 : 156 € TTC pour un mono-split préventif, 192 € TTC en nettoyage curatif vapeur sèche 100 °C, 165 € TTC sur console, 220 € TTC sur gainable Airzone, 270 € TTC sur bi-split ou PAC Air/Eau, 380 € TTC sur tri-split et 230 € TTC sur caisson de VMC.',
      },
    ],
  },

  'saint-chamas': {
    slug: 'saint-chamas',
    name: 'Saint-Chamas',
    zip: '13250',
    sectorLabel: 'Miramas & Étang Ouest',
    travelTime: '7 min depuis notre atelier',
    isMajorPole: true,
    layoutVariant: 'villa-pinewood',

    metaTitle: "Entretien Vapeur 100 °C & Clim Bord d'Étang à Saint-Chamas",
    metaDesc:
      "Air salin de l'Étang de Berre à Saint-Chamas (13250) : protection anticorrosion, lavage turbine vapeur 100 °C à 192 € TTC et gainable sur les coteaux.",
    heroEyebrow: 'Port du Pertuis, colline du Baou & Pont Flavien • À 7 min',
    h1: "Atmosphère Saline de l'Étang, Lavage Vapeur 100 °C & Intégrations sur Coteaux à Saint-Chamas",
    summaryCapsule:
      'Voisin direct à 7 minutes par la corniche ou la D10, Air G Énergie (Maroan Gharib, atelier à Miramas, capacité fluides frigorigènes, Garantie Décennale, Expert Vérifié Gainable.fr et +215 avis Google 5/5) intervient dans tout Saint-Chamas (13250 — Le Pertuis, le Port, le Baou, Pont Flavien, le Polygone, le Delà et les coteaux) : pose traitée contre l’air salin de l’Étang de Berre, gainables Airzone en villa, nettoyage curatif vapeur sèche 100 °C à 192 € TTC et entretien préventif dès 156 € TTC.',
    intro:
      'Coupée en deux par l’impressionnante barre safrière de la colline du Baou et l’aqueduc de l’Horloge, bordée d’un côté par la Touloubre au Pont Flavien et ouverte de l’autre sur les ports de plaisance et la Petite Camargue de l’Étang de Berre, Saint-Chamas réunit sur quelques kilomètres carrés une diversité architecturale fascinante. On y passe en cinq minutes des maisons anciennes et semi-troglodytiques adossées au safre du Pertuis aux villas contemporaines avec terrasses panoramiques sur les hauteurs du Polygone, du Delà ou de la route de Cornillon.',
    introSecond:
      'À seulement sept minutes de notre siège de Miramas, Saint-Chamas est l’une des communes où nous intervenons le plus fréquemment toute l’année. Sur cette bande littorale directe de l’étang, deux réalités techniques dominent tous nos chantiers : protéger les groupes extérieurs de l’oxydation saline, et éliminer en profondeur le biofilm humide qui colonise les turbines intérieures grâce à notre décrassage à la vapeur sèche 100 °C.',

    heroFigure: {
      src: '/images/seo-2027/saint-chamas-etang-terrasse-clim.webp',
      alt: 'Terrasse de villa à Saint-Chamas surplombant l’Étang de Berre avec groupe extérieur de climatisation intégré discrètement',
      caption:
        'Intégration en bord d’Étang de Berre à Saint-Chamas (13250) : sélection de condenseurs traités anticorrosion et implantation discrète préservant la vue depuis la terrasse.',
    },

    keyMetrics: [
      { label: 'Proximité immédiate', value: '7 min depuis Miramas' },
      { label: 'Spécialité littoral', value: 'Air salin & Vapeur 100 °C (192 €)' },
      { label: 'Préventif & Gainable', value: 'Split 156 € • Gainable 220 €' },
      { label: 'Conformité légale', value: 'Décret 2020-912 & Cerfa' },
    ],

    subpageHooks: {
      gainableTitle: 'Climatisation Gainable Multizone Airzone sur les Coteaux de Saint-Chamas',
      gainableSummary:
        'Étude aéraulique et pose invisible dans les villas avec vue étang (Polygone, coteaux, route de Cornillon, Pont Flavien) : plénum Airzone, silence sur terrasse et gestion du déphasage solaire ouest.',
      entretienTitle: 'Nettoyage Vapeur Sèche 100 °C & Entretien Annuel à Saint-Chamas',
      entretienSummary:
        'Traitement radical du biofilm humide de bord d’étang sous bâche murale : curatif vapeur 100 °C à 192 € TTC, préventif mono-split à 156 € TTC, gainable à 220 € TTC et rinçage anticorrosion du condenseur.',
    },

    localTable: {
      title: 'Secteurs de Saint-Chamas (13250) : contraintes du bord d’étang, du safre et des coteaux',
      subtitle:
        'Du port du Pertuis aux villas panoramiques orientées plein ouest face au coucher de soleil sur l’étang, nos solutions s’adaptent à chaque micro-secteur.',
      headers: [
        'Quartier de Saint-Chamas',
        'Spécificité du bâti & du climat',
        'Solution recommandée',
        'Précaution technique Air G Énergie',
      ],
      rows: [
        [
          'Le Port, Le Pertuis & front d’Étang de Berre',
          'Brumes humides et embruns saumâtres accélérant la corrosion des ailettes aluminium et des visseries',
          'Splits ou consoles Daikin / Mitsubishi / Heiwa à batterie traitée hydrophile anticorrosion + visserie inox',
          'Rinçage doux annuel du sel sur le condenseur extérieur et lavage vapeur 100 °C de la turbine intérieure en cas de biofilm',
        ],
        [
          'Flancs de la colline du Baou & maisons anciennes adossées au safre',
          'Fond de pièce semi-troglodytique humide, façades étroites et absence totale de combles perdus',
          'Console basse double flux (entretien 165 € TTC) ou split mural compact avec déshumidification fine',
          'Assainir l’hygrométrie intérieure sans jamais boucher les ventilations naturelles indispensables contre la condensation sur roche',
        ],
        [
          'Coteaux résidentiels, Le Delà, Polygone & secteur Pont Flavien',
          'Villas contemporaines ou provençales avec grandes baies vitrées plein ouest surplombant l’étang',
          'Gainable multizone Airzone (10 000 € à 20 000 € TTC) avec soufflage calibré face aux vitrages panoramiques',
          'Contrer l’éblouissement thermique de fin d’après-midi réverbéré par l’eau de l’étang et préserver le calme de la terrasse',
        ],
        [
          'Commerces du centre, port & activités artisanales',
          'Climatisation réversible sollicitée 10 mois sur 12, obligation réglementaire stricte 4–70 kW',
          'Cassettes 4 voies (180 € TTC), monosplits haute endurance ou multi-unités tertiaires (-20 % VRV/DRV)',
          'Suivi annuel planifié hors heures d’affluence avec délivrance de l’attestation Cerfa Décret 2020-912',
        ],
      ],
    },

    deepSections: [
      {
        eyebrow: 'Atmosphère saline & humidité de l’Étang de Berre',
        h2: 'Corrosion des condenseurs et biofilm sur les turbines à Saint-Chamas : pourquoi le lavage vapeur sèche 100 °C fait toute la différence',
        paragraphs: [
          'Habiter près du port de Saint-Chamas, du Pertuis ou sur la première ligne des coteaux face à l’Étang de Berre expose vos équipements thermiques à deux phénomènes physico-chimiques très concrets. À l’extérieur d’abord, l’Étang de Berre est une lagune d’eau salée : par vent de sud-est (marin) comme lors des brassages de Mistral, l’air transporte des aérosols salins qui se déposent sur les fines ailettes en aluminium du groupe extérieur. Sur un appareil d’entrée de gamme non protégé et jamais rincé, une oxydation blanche poudreuse finit par désagréger les ailettes en cinq ou six ans, faisant s’effondrer l’échange thermique. Nous sélectionnons pour Saint-Chamas des groupes dotés de traitements anticorrosion éprouvés (résine acrylique / Blue Fin hydrophile chez Mitsubishi Electric, Daikin ou Heiwa) montés sur supports et visseries résistant à l’air marin.',
          'À l’intérieur ensuite, la forte humidité estivale de bord d’étang transforme la batterie froide et le bac à condensats de vos splits en gouttière permanente de juin à fin septembre. Juste derrière les filtres que vous nettoyez, la turbine tangentielle brasse cet air saturé d’humidité : en une ou deux saisons, un biofilm organique (moisissures microscopiques, poussières collées et pollens) enrobe chaque petite pale du cylindre de soufflage. L’air perd sa portée, le ventilateur balourdé devient bruyant, la facture d’électricité grimpe de 20 à 30 % et une odeur caractéristique d’humidité se dégage à l’allumage.',
          'C’est exactement pour cette raison que nos clients de Saint-Chamas plébiscitent notre nettoyage curatif à la vapeur sèche haute température 100 °C (forfait tout compris 192 € TTC sur mono-split, ou 156 € TTC en suivi annuel préventif). Après avoir habillé l’unité murale d’une bâche de recueil étanche protégeant intégralement votre mur peint et votre sol, nous projetons une vapeur sous pression contrôlée qui dissout thermiquement les graisses et détruit le biofilm jusqu’au cœur de la turbine et du bac à condensats, tout en rinçant à l’eau douce le sel accumulé sur l’échangeur extérieur.',
        ],
        figure: {
          src: '/images/seo-2027/entretien-turbine-bache-vapeur.webp',
          alt: 'Nettoyage en profondeur à la vapeur sèche 100 °C de la turbine d’un split mural protégé par une bâche de lavage étanche',
          caption:
            'Décrassage curatif vapeur sèche 100 °C sous bâche de protection (192 € TTC) à Saint-Chamas : élimination radicale du biofilm humide de la turbine sans aucune éclaboussure.',
        },
        imageSide: 'right',
      },
      {
        eyebrow: 'Du safre du Baou aux villas avec vue',
        h2: 'Adapter le système thermique entre les maisons anciennes du Pertuis et les villas panoramiques des coteaux',
        paragraphs: [
          'Saint-Chamas présente un contraste thermique saisissant entre le bas historique et les hauteurs résidentielles. Au pied et dans les flancs de la colline du Baou, les habitations anciennes — dont certaines possèdent des pièces adossées voire creusées dans la roche tendre de safre — bénéficient d’une inertie fraîche au début de l’été, mais souffrent toute l’année d’une hygrométrie naturelle élevée et de parois difficiles à chauffer uniformément l’hiver. Dans ces intérieurs sans combles, la console basse double flux ou le split mural compact (Daikin Stylish/Perfera, Mitsubishi MSZ-AY/LN) posé avec un drainage gravitaire irréprochable des condensats permet d’assécher sainement l’atmosphère tout en divisant par trois la dépense de chauffage électrique — à condition de ne jamais obturer les grilles de ventilation qui permettent au safre et à la maçonnerie de respirer.',
          'Tout change dès que l’on grimpe sur les coteaux résidentiels, vers le Polygone, les hauts du Delà ou la sortie vers Cornillon et le Pont Flavien. Là, les villas familiales s’ouvrent largement à l’ouest et au sud-ouest par de grandes baies vitrées pour profiter du panorama exceptionnel sur l’Étang de Berre. Or entre 16 heures et 20h30 en été, le soleil bas se reflète directement sur le plan d’eau et bombarde ces vitrages d’un double apport solaire direct et réfléchi ! Même dans une villa RT 2012 ou RE 2020 très bien isolée, cette énergie franchit le double vitrage et réchauffe la dalle intérieure qui rayonne ensuite toute la nuit.',
          'Dans ces villas saint-chamasséennes, la climatisation gainable multizone Airzone ou Koolnova (budget complet généralement compris entre 10 000 € et 20 000 € TTC selon surface, nombre de pièces et finitions) offre une réponse royale : diffuseurs linéaires ou grilles double déflexion placés au ras des baies panoramiques pour former un rideau thermique invisible, reprise dimensionnée en vraie surface libre utile (P ≈ 0,34 × Q × ΔT) dans le dégagement, détalonnage des portes et groupe extérieur déporté hors de la terrasse vue étang pour préserver vos soirées au calme.',
        ],
        figure: {
          src: '/images/city-install/img-2.webp',
          alt: 'Installation intérieure contemporaine d’une climatisation réversible dans une villa lumineuse ouverte sur l’extérieur',
          caption:
            'Traitement des forts apports solaires ouest en villa à Saint-Chamas : diffusion silencieuse, régulation Inverter précise et préservation totale de l’esthétique intérieure.',
        },
        imageSide: 'left',
      },
      {
        eyebrow: 'Obligation légale & sécurité',
        h2: 'Décret 2020-912 (4 à 70 kW), attestation Cerfa et transparence tarifaire TTC à 7 minutes de chez vous',
        paragraphs: [
          'Beaucoup de propriétaires de maisons individuelles à Saint-Chamas ignorent encore s’ils sont concernés par l’entretien réglementaire obligatoire. La règle fixée par le décret n° 2020-912 du 28 juillet 2020 est pourtant très simple : dès que la puissance frigorifique ou calorifique nominale de votre installation (qu’il s’agisse d’un mono-split puissant de grand séjour, d’un bi-split, d’un tri-split, d’un gainable ou d’une pompe à chaleur Air/Eau) est comprise entre 4 kW et 70 kW — ce qui couvre la quasi-totalité des villas équipées — l’entretien par un professionnel qualifié est légalement obligatoire au minimum tous les deux ans, avec remise d’une attestation officielle sous quinze jours.',
          'Au-delà du texte réglementaire et de la couverture de votre contrat d’assurance habitation en cas de dégât des eaux lié aux condensats ou d’incident électrique, notre recommandation d’artisan de terrain à Saint-Chamas est claire : en bordure directe de l’Étang de Berre, où l’air salin extérieur et l’usage double (rafraîchissement + déshumidification l’été, chauffage principal l’hiver) sollicitent votre machine plus de 2 500 heures par an, une visite annuelle évite l’oxydation irréversible de l’échangeur et amortit largement son coût sur votre compteur électrique.',
          'Chez Air G Énergie, aucun tarif à la tête du client ni contrat captif impossible à résilier : vous consultez et réservez en ligne à prix fixe TTC incluant le trajet de 7 minutes depuis Miramas. Mono-split préventif à 156 € TTC, curatif vapeur sèche 100 °C à 192 € TTC, console à 165 € TTC, cassette 4 voies à 180 € TTC, ballon thermodynamique à 174 € TTC, gainable & Airzone à 220 € TTC (avec relevé du ΔT avant/après et vérification des moteurs de registres en combles), entretien VMC à 230 € TTC, bi-split ou PAC Air/Eau à 270 € TTC et tri-split à 380 € TTC.',
        ],
        bullets: [
          'Contrôle systématique de l’étanchéité du circuit frigorifique au détecteur électronique certifié lors de chaque visite d’entretien.',
          'Inspection et resserrage hors tension des borniers électriques pour prévenir tout échauffement sur les connexions soumises à l’humidité marine.',
          'Remise numérique et traçable de votre attestation réglementaire Cerfa Décret 2020-912.',
        ],
      },
      {
        eyebrow: 'Dépannage réactif voisin',
        h2: 'Panne de clim ou de régulation Airzone à Saint-Chamas : cinq minutes de bon sens gratuit au téléphone avant tout déplacement',
        paragraphs: [
          'Lorsqu’un climatiseur clignote ou qu’une goutte d’eau perle le long du mur un dimanche soir d’août à Saint-Chamas, la proximité géographique de notre atelier de Miramas (3 rue du Pourra, Les Bastides de Bauquières) est votre meilleure assurance tranquillité. Nous ne sommes pas une plateforme nationale qui sous-traite au plus offrant : c’est l’équipe de Maroan Gharib, que vos voisins connaissent déjà à travers plus de 215 avis 5/5 sur Google, qui vous répond directement au 04 13 41 49 01.',
          'Fidèles à notre éthique d’artisan, nous commençons systématiquement par un pré-diagnostic gratuit par téléphone. Un voyant de minuterie qui clignote après une micro-coupure réseau lors d’un orage sur l’étang ? Un thermostat radio Airzone dont la pile faible a fermé le volet motorisé de la chambre ? Une télécommande passée accidentellement en mode ventilation simple ? Chaque saison, nous résolvons gratuitement à distance des dizaines d’appels en quelques minutes sans vous facturer le moindre euro.',
          'Lorsque la panne est bien réelle — pompe de relevage bloquée par les boues de condensation, condensateur ou sonde CTN hors tolérance, vanne 4 voies coincée, perte de communication passerelle (reprogrammation complète thermostat / gainable à 200 € TTC) ou suspicion de micro-fuite nécessitant une épreuve à l’azote sec — nous intervenons à Saint-Chamas sur un forfait clair de diagnostic panne et rapport officiel assurance à 100 € TTC, suivi d’un chiffrage transparent de la pièce exacte à réparer.',
        ],
        highlightBox: {
          title: 'Rappel important en cas d’écoulement d’eau sous votre split',
          text: 'Si votre unité intérieure commence à goutter à Saint-Chamas lors d’une journée très humide, coupez immédiatement l’appareil à la télécommande puis au disjoncteur dédié pour protéger la carte électronique située sur le côté droit, placez une serviette dessous et appelez-nous au 04 13 41 49 01 : il s’agit le plus souvent d’un bouchon de biofilm dans l’évacuation des condensats que nous débouchons et désinfectons proprement.',
        },
      },
    ],

    fieldCaseStudy: {
      badge: 'Cas terrain réel • Secteur Le Pertuis / Coteaux vue Étang (13250 Saint-Chamas)',
      title: 'Remise à neuf vapeur 100 °C d’un tri-split encrassé par l’humidité marine et remplacement d’un support extérieur corrodé',
      sectorAndBuilding:
        'Maison de 112 m² sur les pentes dominant le port du Pertuis à Saint-Chamas, équipée de trois splits muraux Mitsubishi Electric posés cinq ans plus tôt sans aucun entretien professionnel depuis l’origine.',
      clientObservation:
        'Odeur âcre dès la mise en route en froid, petites projections noires sur le mur sous le split du salon, baisse marquée de performance et traces de rouille inquiétantes sur les équerres métalliques extérieures face à l’étang.',
      technicalDiagnosis:
        'Turbines tangentielles des trois unités intérieures littéralement tapissées d’un biofilm fongique épais retenu par l’humidité saline, bac à condensats du salon à moitié obstrué par une gelée bactérienne et équerres extérieures en acier peint basique attaquées par la corrosion saline.',
      solutionDelivered:
        'Lavage intégral sous bâche des trois unités intérieures à la vapeur sèche 100 °C (échangeurs, turbines démontées/décrassées et bacs purgés), rinçage doux à l’eau claire de la batterie aluminium du groupe extérieur, remplacement des équerres rouillées par un support traité haute résistance anticorrosion avec visserie inox et silentblocs neufs, contrôle d’étanchéité électronique RAS et remise du Cerfa.',
      artisanTakeaway:
        'À 300 mètres de l’Étang de Berre, la mécanique Mitsubishi était intacte mais le biofilm étouffait les turbines : un vrai lavage vapeur 100 °C redonne à une clim de 5 ans son souffle et sa propreté du premier jour.',
    },

    verifiedLocalReview: {
      author: 'Emmanuelle Strehl',
      context: 'Saint-Chamas • Nettoyage Complet Vapeur 100 °C (Avis Google 5★)',
      text: 'Artisan très réactif et travail très propre. Nous avons fait réaliser l’entretien annuel et le nettoyage complet à la vapeur de nos unités de climatisation. Résultat impeccable !',
    },

    ctaTitle: 'Nettoyage vapeur 100 °C, entretien ou projet clim à Saint-Chamas (13250) ?',
    ctaSubtitle:
      'Votre artisan frigoriste est à 7 minutes à Miramas : réservez directement votre créneau d’entretien TTC en ligne ou demandez votre visite technique gratuite à domicile.',

    nearbyCommunes: [
      {
        slug: 'miramas',
        name: 'Miramas',
        note: 'Atelier Air G Énergie aux Bastides de Bauquières à 7 minutes',
      },
      {
        slug: 'miramas-le-vieux',
        name: 'Miramas-le-Vieux',
        note: 'Éperon rocheux voisin le long de la corniche de l’Étang (5 min)',
      },
      {
        slug: 'cornillon-confoux',
        name: 'Cornillon-Confoux',
        note: 'En montée directe à 5 minutes depuis le Pont Flavien',
      },
      {
        slug: 'lancon-provence',
        name: 'Lançon-Provence',
        note: 'Vers Sibourg et le Val de Sibourg à 10 minutes à l’est',
      },
      {
        slug: 'la-fare-les-oliviers',
        name: 'La Fare-les-Oliviers',
        note: 'Axe D10 vers la vallée de l’Arc à 14 minutes',
      },
    ],

    relatedGuides: [
      {
        slug: 'entretien-preventif-vs-curatif-vapeur-climatisation',
        title: 'Entretien préventif vs nettoyage curatif vapeur sèche 100 °C : quand choisir lequel ?',
      },
      {
        slug: 'decret-2020-912-entretien-climatisation-obligatoire-cerfa',
        title: 'Décret 2020-912 : entretien obligatoire des clims de 4 à 70 kW et attestation Cerfa',
      },
      {
        slug: 'climatisation-gainable-multizone-airzone-prix-fonctionnement',
        title: 'Climatisation gainable Airzone en villa : esthétique, silence et budget TTC',
      },
      {
        slug: 'maison-isolee-chaude-soir-inertie-thermique-canicule-provence',
        title: 'Baies vitrées ouest, inertie thermique et nuits chaudes en Provence',
      },
    ],

    faq: [
      {
        q: 'Quand faut-il choisir le nettoyage curatif vapeur sèche 100 °C à 192 € TTC plutôt que l’entretien préventif à 156 € TTC à Saint-Chamas ?',
        a: 'Si votre mono-split est entretenu régulièrement chaque année par un professionnel et ne présente ni dépôt noirâtre sur le rouleau de soufflage (la turbine) ni odeur d’humidité, le forfait préventif à 156 € TTC est parfaitement adapté. En revanche, si l’appareil n’a pas été ouvert et nettoyé en profondeur depuis 2 à 4 ans — très fréquent près de l’air humide de l’Étang de Berre — le forfait curatif vapeur sèche 100 °C à 192 € TTC permet de dissoudre thermiquement le biofilm incrusté dans la turbine et le bac sous bâche étanche.',
      },
      {
        q: 'L’air salin de l’Étang de Berre oblige-t-il à choisir une climatisation spécifique à Saint-Chamas ?',
        a: 'Oui, surtout sur le secteur du Port, du Pertuis et des premières pentes exposées aux brises de l’étang. Nous sélectionnons des groupes extérieurs de grandes marques (Mitsubishi Electric, Daikin, Heiwa) bénéficiant d’un traitement hydrophile anticorrosion sur les ailettes du condenseur, nous utilisons une boulonnerie résistante à l’oxydation et nous rinçons délicatement le sel déposé sur l’échangeur extérieur lors de l’entretien annuel.',
      },
      {
        q: 'Peut-on climatiser une maison ancienne adossée à la colline du Baou sans dénaturer l’intérieur ni créer d’humidité ?',
        a: 'Tout à fait. Dans ces habitations atypiques au pied ou sur les flancs du Baou, une console basse double flux ou un split compact bien positionné assure une déshumidification très appréciable l’été et un chauffage doux l’hiver, tout en veillant à conserver intactes les entrées et sorties d’aération naturelle indispensables à la respiration de la roche de safre.',
      },
      {
        q: 'Ma villa à Saint-Chamas a de grandes baies vitrées plein ouest face à l’étang : comment éviter qu’elle surchauffe le soir ?',
        a: 'La réverbération du soleil couchant sur l’Étang de Berre crée un apport solaire très puissant entre 16h et 20h30. L’idéal combine une protection solaire extérieure (brise-soleil orientable, store screen ou casquette) et un réseau gainable multizone Airzone dont les diffuseurs balayent la zone vitrée, régulé de manière stable autour de 25 °C avant que la dalle n’accumule la chaleur.',
      },
      {
        q: 'L’entretien tous les 2 ans (Décret 2020-912) s’applique-t-il à ma climatisation à Saint-Chamas ?',
        a: 'Dès lors que la puissance nominale totale de votre système thermodynamique (mono-split puissant, multisplit, gainable ou PAC Air/Eau) atteint ou dépasse 4 kW (et jusqu’à 70 kW), l’entretien par un professionnel qualifié est une obligation légale au minimum tous les 2 ans avec remise d’une attestation Cerfa. Compte tenu de l’atmosphère humide et saline de Saint-Chamas et de l’usage été + hiver, une visite annuelle est vivement recommandée.',
      },
      {
        q: 'Comment réserver rapidement votre passage à Saint-Chamas depuis Miramas ?',
        a: 'Pour un entretien à tarif fixe TTC (156 € mono-split, 192 € vapeur 100 °C, 165 € console, 220 € gainable, 270 € bi-split ou PAC Air/Eau, 380 € tri-split, 230 € VMC), vous choisissez directement votre créneau sur notre page de réservation en ligne. Pour un projet d’installation gratuite à chiffrer ou une panne urgente, appelez notre atelier voisin au 04 13 41 49 01.',
      },
    ],
  },
};
