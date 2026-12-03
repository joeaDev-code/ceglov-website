export type PageMeta = {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  eyebrow: string;
  title: string;
  intro: string;
};

export type Department = {
  id: string;
  name: string;
  description: string;
  points: string[];
  note: string;
};

export type ProgramEvent = {
  day: string;
  name: string;
  time: string;
  note: string;
};

export type PagesTranslation = {
  /** Sous-menu « L’Église » + entrée de menu « Enseignements » */
  menu: {
    label: string;
    teachings: string;
    items: { label: string; description: string }[]; // [À propos, Départements, Programme]
  };

  about: PageMeta & {
    identityTitle: string;
    identity: { label: string; value: string }[];
    presentationTitle: string;
    presentation: string[];
    missionTitle: string;
    mission: string;
    visionTitle: string;
    visionIntro: string;
    visionDetails: { letter: string; detail: string }[]; // même ordre que `pillars`
    commandmentsIntro: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };

  departments: PageMeta & {
    pointsTitle: string;
    items: Department[]; // même ordre que `ministries`
    ctaTitle: string;
    ctaDescription: string;
    ctaLabel: string;
  };

  program: PageMeta & {
    cities: { id: string; name: string; events: ProgramEvent[] }[];
    appointmentNote: string;
    venueTitle: string;
    venuePending: string;
    contactTitle: string;
    contactPending: string;
    visitorsTitle: string;
    visitorsPending: string;
  };

  teachings: PageMeta & {
    purposeTitle: string;
    purpose: string;
    references: string;
    labels: {
      all: string;
      searchLabel: string;
      searchPlaceholder: string;
      latest: string;
      series: string;
      speaker: string;
      date: string;
      scripture: string;
      watch: string;
      listen: string;
      read: string;
      download: string;
      noResults: string;
    };
    emptyTitle: string;
    emptyDescription: string;
    emptyCta: string;
  };
};

export const fr = {
  name: "Chapelle Évangélique Gloire et Victoire",
 nav: ["Accueil", "L’Église", "Enseignements"],

navMenu: {
  "The church": ["À propos", "Départements", "Programme"],
},
  visit: "Nous rendre visite",
  discover: "Découvrir notre église",
  scheduleButton: "Horaires des cultes",
  menu: "Ouvrir le menu",
  close: "Fermer le menu",
  navigation: "Navigation principale",
  language: "Choisir la langue",
  skip: "Aller au contenu",

  mission: "Transformer des vies, positionner des destinées.",
  heroDescription:
    "Une église engagée à conduire chacun vers une réelle connaissance de Jésus-Christ et du plan de Dieu, à travers les vérités du Royaume.",
  heroAlt: "Illustration d’une communauté chrétienne réunie pour un culte, sans lien avec CEGLOV.",
  imageNote: "Image d’illustration · photographie CEGLOV à venir",
  location: "Agboville & Abidjan, Côte d’Ivoire",

  welcome: "BIENVENUE À CEGLOV",
  introductionTitle: "Une communauté animée par une vision.",
  introduction:
    "La Chapelle Évangélique Gloire et Victoire a pour objectif d’amener toute personne en contact avec elle à une réelle connaissance de notre Seigneur Jésus-Christ et du plan de Dieu, tout en transformant les mentalités afin que les croyants saisissent les vérités du Royaume par le moyen des Écritures.",
  founded: "Fondée à la fin de l’année 2014 ou au début de l’année 2015.",
  founder: "Fondateur",
  founderName: "Tanoh Paul Israël",
  leader: "Responsable principal",
  prophet: "Prophète Israël Paul Tanoh",
  more: "En savoir plus sur l’église",
  future: "Présentation détaillée à venir.",
  bibleAlt: "Image d’illustration : une Bible ouverte sur un banc dans un lieu de culte.",

  visionLabel: "NOTRE VISION · P_A_E_P",
  visionTitle: "Quatre piliers pour transformer des destinées.",
  visionDescription:
    "Une vision fondée sur les Écritures, la formation des croyants et l’accomplissement du plan de Dieu.",

  pillars: [
    {
      title: "Propulser des destinées",
      description:
        "Positionner les vies dans la gloire de leur appel et dans l’accomplissement de leurs destinées.",
      references: "Éphésiens 2:10 ; Jean 14:26",
    },
    {
      title: "Annoncer la vérité du Royaume",
      description:
        "Aider les croyants à comprendre les mystères du Royaume et les vérités des Écritures.",
      references: "Matthieu 13:11 ; Osée 4:6 ; Jean 8:32",
    },
    {
      title: "Élever une race de vainqueurs",
      description:
        "Préparer les croyants à traverser les situations difficiles dans la foi et à vivre des victoires.",
      references: "1 Jean 5:4 ; Jean 16:33 ; Jérémie 1:19",
    },
    {
      title: "Préparer une Église sans tache",
      description:
        "Préparer les croyants à leur rencontre avec Dieu et à leur responsabilité spirituelle.",
      references: "Apocalypse 20:11-12 ; Éphésiens 5:24-27 ; Matthieu 6:33",
    },
  ],

  verse: "APOCALYPSE 19V11",
  personalMotto: "DEVISE PERSONNELLE DU PROPHÈTE",
  quote:
    "Ma mission première à moi n’est pas de rassembler des brebis mais de réveiller des lions.",
  representativeQuote:
    "Ce qui est sacré est consacré, ce qui est consacré est secret, ce qui est secret est mystérieux et pas toujours accessible !",
  slogan: "CEGLOV, Gladiateurs nous sommes ✊🏽 !",
  join: "REJOIGNEZ-NOUS",

  valuesTitle: "Nos valeurs fondamentales",
  valuesDescription:
    "Les principes qui guident notre foi, notre vie communautaire et notre mission.",
  values: [
    {
      title: "Autorité des Saintes Écritures",
      description:
        "Nous croyons que la Bible est la Parole de Dieu inspirée par le Saint-Esprit et notre référence suprême en matière de foi et de conduite.",
    },
    {
      title: "Conversion personnelle",
      description:
        "Nous croyons en une foi personnelle et consciente en Jésus-Christ et en la nouvelle naissance, au-delà de la simple tradition familiale.",
    },
    {
      title: "Évangélisation et mission",
      description:
        "Nous nous engageons à annoncer l’Évangile au monde et à faire des disciples.",
    },
    {
      title: "Louange et prière",
      description:
        "Nous recherchons l’intimité avec Dieu par une louange vivante, une adoration sincère et une prière guidée par le Saint-Esprit.",
    },
    {
      title: "Amour fraternel et communauté",
      description:
        "Nous cultivons l’amour authentique, le pardon, l’accueil sans condition et le soutien mutuel.",
    },
    {
      title: "Discipulat et maturité spirituelle",
      description:
        "Nous encourageons chacun à grandir dans la foi, à être formé et à mettre ses dons au service de la communauté.",
    },
  ],

  faithTitle: "Notre déclaration de foi",
  faithDescription:
    "Les convictions bibliques qui fondent notre foi et notre engagement chrétien.",
  faith: [
    {
      title: "La Bible",
      description:
        "Nous croyons que l’Ancien et le Nouveau Testament constituent la Parole écrite de Dieu, inspirée par le Saint-Esprit et l’autorité suprême pour la foi et la conduite.",
    },
    {
      title: "La Trinité",
      description:
        "Nous croyons en un seul Dieu éternel en trois personnes distinctes et égales : le Père, le Fils Jésus-Christ et le Saint-Esprit.",
    },
    {
      title: "Jésus-Christ",
      description:
        "Nous croyons que Jésus-Christ est le Fils de Dieu incarné, né d’une vierge, sans péché, mort sur la croix pour les péchés de l’humanité, ressuscité corporellement et intercédant pour les croyants.",
    },
    {
      title: "Le salut par la grâce",
      description:
        "Nous croyons que le salut, le pardon et la vie éternelle sont des dons gratuits de Dieu, reçus par la foi en Jésus-Christ et non par les œuvres.",
    },
    {
      title: "L’Église",
      description:
        "Nous croyons en l’Église universelle formée de tous ceux qui sont sauvés en Christ et manifestée localement dans des communautés qui prient, adorent et annoncent l’Évangile.",
    },
    {
      title: "Le retour de Jésus-Christ",
      description:
        "Nous croyons que Jésus reviendra de manière visible et personnelle pour juger les vivants et les morts et établir son règne éternel.",
    },
  ],

  scheduleTitle: "Nos cultes et rencontres",
  scheduleDescription:
    "Retrouvez les horaires de nos cultes et de nos rencontres à Abidjan et à Agboville.",
  worship: "Culte de louange et d’adoration",
  sunday: "Dimanche",
  tuesday: "Mardi",
  thursday: "Jeudi",
  prophetic: "Zone prophétique",
  reception: "Réception sur rendez-vous",
  abidjan: "Abidjan",
  agboville: "Agboville",
  sundayAbidjan: "10 h 00 – 13 h 00",
  sundayAgboville: "09 h 00 – 11 h 30",
  tuesdayAgboville: "17 h 30 – 19 h 00",
  byAppointment: "Sur rendez-vous",
  addressPending: "Adresse du lieu de culte à préciser.",

  serve: "SERVIR ENSEMBLE",
  ministriesTitle: "Les ministères de CEGLOV",
  ministriesDescription:
    "Découvrez les différents départements qui contribuent à la vie, à l’organisation et à la mission de notre communauté.",
  ministries: [
    "La Présidence",
    "Harmonisation",
    "Le Corps pastoral",
    "Évangélisation et mission",
    "Les Pylônes : hommes, femmes et jeunes",
    "Musique et adoration",
    "Protocole, service d’ordre et sécurité",
    "Culte d’enfants",
    "Conseil des sages",
  ],
  ministryDescriptions: [
    "Dirige les assemblées CEGLOV, porte la vision et oriente les décisions et les grandes lignes de l’Église.",
    "Coordonne les relations entre le responsable principal et les départements, facilite l’intégration des membres et assure le suivi des informations et des archives.",
    "Transmet et préserve la vision de l’Église et accompagne la communauté dans la prière et le suivi pastoral.",
    "Élabore les stratégies d’évangélisation, suit les résultats des actions et accompagne spirituellement les nouveaux convertis.",
    "Les responsables des hommes, des femmes et des jeunes favorisent l’intégration, l’accompagnement, la cohésion et le développement des dons et talents.",
    "Conduit la louange et l’adoration, prépare les besoins matériels et forme les membres engagés dans le service musical.",
    "Veille au bon déroulement des cultes, à l’accueil, à l’ordre, à la sécurité et à l’orientation des participants.",
    "Accompagne les enfants dans la découverte du message divin et la formation du caractère de Christ en eux.",
    "Apporte des conseils et participe à la réflexion sur les sujets sensibles ainsi qu’à la résolution des différends.",
  ],
  ministryPending: "Présentation officielle à venir.",

  commandmentsTitle: "Les dix commandements de CEGLOV",
  commandments: [
    "Être fidèle d’abord à Dieu, ensuite à la vision, puis au visionnaire.",
    "Accomplir l’œuvre de Dieu avec diligence.",
    "Préserver un bon témoignage de soi-même et de l’Église partout où l’on se trouve.",
    "Traiter les autres comme on souhaite être traité.",
    "Veiller à l’intégration des nouvelles personnes dans l’Église.",
    "S’habiller avec décence.",
    "Protéger et défendre son frère ou sa sœur en public, et corriger en privé.",
    "Respecter la hiérarchie.",
    "Exercer régulièrement une activité professionnelle ou commerciale favorisant l’autonomie financière.",
    "Faire avancer l’œuvre de Dieu et demeurer fidèle dans les dîmes et les offrandes.",
  ],

  visitTitle: "Vous êtes les bienvenus à CEGLOV.",
  visitDescription:
    "Venez découvrir notre communauté, participer à nos cultes et en apprendre davantage sur notre vision.",
  consult: "Consulter les horaires",
  contact: "Nous contacter",
  contactTitle: "Restons en contact",
  contactPending:
    "Les coordonnées et les réseaux sociaux officiels seront ajoutés prochainement.",
  explore: "Découvrir CEGLOV",
  meetings: "Nos rencontres",
  rights: "Tous droits réservés.",
  metaTitle: "CEGLOV | Chapelle Évangélique Gloire et Victoire",
  metaDescription:
    "Découvrez la Chapelle Évangélique Gloire et Victoire, sa vision, ses ministères et les horaires de ses cultes à Abidjan et à Agboville.",

  pages: {
    menu: {
      label: "L’Église",
      teachings: "Enseignements",
      items: [
        { label: "À propos", description: "Notre présentation, notre vision et nos valeurs." },
        { label: "Départements", description: "Les départements qui font vivre l’église." },
        { label: "Programme", description: "Les horaires de nos cultes et rencontres." },
      ],
    },

    about: {
      metaTitle: "À propos | CEGLOV",
      metaDescription:
        "Découvrez la présentation, la mission, la vision, les valeurs et la déclaration de foi de la Chapelle Évangélique Gloire et Victoire (CEGLOV).",
      breadcrumb: "À propos",
      eyebrow: "L’ÉGLISE",
      title: "À propos de CEGLOV",
      intro:
        "Découvrez qui nous sommes, ce que nous croyons et la vision qui anime notre communauté.",
      identityTitle: "L’église en un coup d’œil",
      identity: [
        { label: "Nom", value: "Chapelle Évangélique Gloire et Victoire (CEGLOV)" },
        { label: "Fondation", value: "Fin 2014 ou début 2015" },
        { label: "Fondateur", value: "Tanoh Paul Israël" },
        { label: "Responsable principal", value: "Prophète Israël Paul Tanoh" },
        { label: "Où nous trouver", value: "Agboville et Abidjan, Côte d’Ivoire" },
      ],
      presentationTitle: "Qui sommes-nous ?",
      presentation: [
        "La Chapelle Évangélique Gloire et Victoire, dirigée par son premier responsable, le Prophète Israël Paul Tanoh, est une église qui a pour but d’amener toute personne en contact avec elle à une réelle connaissance de notre Seigneur Jésus-Christ et du plan de Dieu.",
        "Elle s’attache à transformer les mentalités afin que les croyants saisissent les vérités du Royaume par le moyen des Écritures, pour que la gloire de Dieu puisse impacter de nombreuses autres vies.",
      ],
      missionTitle: "Notre mission",
      mission: "Transformer des vies, positionner des destinées.",
      visionTitle: "Notre vision",
      visionIntro:
        "La vision de l’Église se décline en quatre points, résumés par l’acronyme P_A_E_P.",
      visionDetails: [
        {
          letter: "P",
          detail:
            "Nous avons reçu l’ordre du Seigneur, de par notre appel, de positionner des vies dans la gloire de leur appel et dans l’accomplissement de leurs destinées.",
        },
        {
          letter: "A",
          detail:
            "Une fois converti, l’élément fondamental dont l’enfant de Dieu a besoin pour réussir sa vie et éviter les pièges du diable est la compréhension des mystères du Royaume.",
        },
        {
          letter: "E",
          detail:
            "Nous croyons que chaque témoignage dans la vie des enfants de Dieu est le fruit d’une victoire dans l’invisible. Il est donc important de préparer la mentalité des croyants afin qu’ils transforment même les situations les plus chaotiques en victoire.",
        },
        {
          letter: "P",
          detail:
            "Après le parcours et les exploits sur terre, toute âme passera en jugement devant Celui qui jugera les vivants et les morts. L’Église se doit donc de préparer chaque enfant de Dieu à cette réalité.",
        },
      ],
      commandmentsIntro:
        "Dix repères qui guident la vie de chaque membre de la communauté.",
      ctaTitle: "Envie de nous rejoindre ?",
      ctaDescription:
        "Consultez les horaires de nos cultes ou découvrez les départements qui font vivre l’église.",
      ctaPrimary: "Voir le programme",
      ctaSecondary: "Découvrir les départements",
    },

    departments: {
      metaTitle: "Départements | CEGLOV",
      metaDescription:
        "Découvrez les départements de la Chapelle Évangélique Gloire et Victoire : présidence, harmonisation, corps pastoral, évangélisation, pylônes, musique, protocole, culte d’enfants et conseil des sages.",
      breadcrumb: "Départements",
      eyebrow: "SERVIR ENSEMBLE",
      title: "Les départements de CEGLOV",
      intro:
        "Chaque département contribue, à sa manière, à la vie, à l’organisation et à la mission de l’église.",
      pointsTitle: "Responsabilités",
      items: [
        {
          id: "presidence",
          name: "La Présidence",
          description:
            "Ce département est dirigé par le porteur de la vision, premier responsable des assemblées CEGLOV.",
          points: [
            "Délibérer sur les questions qui concernent l’Église",
            "Orienter la politique à suivre",
          ],
          note: "",
        },
        {
          id: "harmonisation",
          name: "Harmonisation",
          description:
            "Ce département organise les rencontres entre le Père de la maison et les autres départements. Il est le pont entre l’extérieur et le Père de la maison.",
          points: [
            "Planifier et superviser toutes les rencontres (rendez-vous) du Père de la maison",
            "Gérer les pages et les groupes de l’église",
            "Veiller à l’insertion des membres dans les différents groupes de l’Église",
            "Fournir au premier responsable les informations concernant une tierce personne",
            "Produire la liste des membres, des visiteurs et des sympathisants",
            "Veiller sur les archives de l’Église",
          ],
          note: "",
        },
        {
          id: "corps-pastoral",
          name: "Le Corps pastoral",
          description:
            "Ce département regroupe les pasteurs de la maison. Il est l’extension directe de la vision.",
          points: [
            "Favoriser la transmission et la pérennité de la vision de l’église, en tant que porte-flambeau",
            "Soutenir l’église dans l’intercession",
          ],
          note: "Les membres de ce département sont d’office les premiers intercesseurs de l’église.",
        },
        {
          id: "evangelisation-mission",
          name: "Évangélisation et mission",
          description: "Ce département est chargé d’une double mission.",
          points: [
            "Présenter un plan détaillé des stratégies d’évangélisation et établir un bilan hebdomadaire, mensuel et trimestriel de l’avancée numérique de l’église",
            "Veiller sur la santé spirituelle des nouveaux convertis afin de leur assurer une croissance spirituelle certaine",
          ],
          note: "",
        },
        {
          id: "pylones",
          name: "Les Pylônes : hommes, femmes et jeunes",
          description:
            "Les femmes, les hommes et les jeunes sont des piliers importants pour toute église qui veut faire de l’impact.",
          points: [
            "Hommes : favoriser l’intégration d’hommes de divers horizons, en accord avec la vision de l’église, et accompagner les nouveaux afin qu’ils se sentent en famille",
            "Femmes : veiller à la gestion et au bien-être des femmes au sein de la communauté",
            "Jeunes : encadrer les jeunes et catalyser leur épanouissement en leur transmettant la vie du Seigneur, son message et la vision du Père de la maison",
            "Organiser des activités (sorties, brunchs, moments d’adoration, concerts, séminaires, veillées) qui favorisent la cohésion et l’expression des dons et des talents",
          ],
          note: "",
        },
        {
          id: "musique-adoration",
          name: "Musique et adoration",
          description:
            "Cette direction est chargée de nous conduire, au travers des cantiques spirituels, dans les parvis du Seigneur.",
          points: [
            "Noter les besoins du groupe musical et veiller sur les instruments",
            "S’assurer que toute la logistique est en bon état avant les cultes",
            "Se former afin d’être un groupe musical performant",
          ],
          note: "",
        },
        {
          id: "protocole-securite",
          name: "Protocole, service d’ordre et sécurité",
          description:
            "Ce département veille à la bonne tenue du culte en régulant les entrées et les sorties, et en prévenant tout désordre pendant les cultes et les activités.",
          points: [
            "Sécuriser les biens et les personnes",
            "Déterminer l’emplacement des membres, des responsables et des invités",
            "Accueillir chacun avec le sourire, dans un climat de joie et de convivialité",
          ],
          note: "Discipline, abnégation, courage et sacrifice sont leurs maîtres mots ; amour, tolérance et professionnalisme, leur credo.",
        },
        {
          id: "culte-enfants",
          name: "Le Culte d’enfants",
          description:
            "Les enfants sont l’avenir et le relais pour l’avancée du Royaume. Ils ont besoin d’être encadrés et nourris du message divin afin que le caractère et les sentiments du Christ Jésus soient formés en eux.",
          points: [],
          note: "Le ou les responsables ont la lourde tâche de relever ce défi.",
        },
        {
          id: "conseil-sages",
          name: "Le Conseil des sages",
          description: "Ce département est composé des anciens de l’église.",
          points: [
            "Conseiller",
            "Régler les litiges au sein de l’église",
            "Délibérer sur les sujets sensibles",
          ],
          note: "",
        },
      ],
      ctaTitle: "Mettre vos dons au service de la communauté",
      ctaDescription:
        "Chacun est encouragé à grandir dans la foi, à être formé et à mettre ses dons au service de l’église.",
      ctaLabel: "Nous contacter",
    },

    program: {
      metaTitle: "Programme | CEGLOV",
      metaDescription:
        "Horaires des cultes et rencontres de la Chapelle Évangélique Gloire et Victoire à Abidjan et à Agboville.",
      breadcrumb: "Programme",
      eyebrow: "CULTES ET RENCONTRES",
      title: "Notre programme",
      intro:
        "Retrouvez les jours et les horaires de nos cultes et de nos rencontres à Abidjan et à Agboville.",
      cities: [
        {
          id: "abidjan",
          name: "Abidjan",
          events: [
            {
              day: "Dimanche",
              name: "Culte de louange et d’adoration",
              time: "10 h 00 – 13 h 00",
              note: "",
            },
          ],
        },
        {
          id: "agboville",
          name: "Agboville",
          events: [
            {
              day: "Dimanche",
              name: "Culte de louange et d’adoration",
              time: "09 h 00 – 11 h 30",
              note: "",
            },
            {
              day: "Mardi",
              name: "Zone prophétique",
              time: "17 h 30 – 19 h 00",
              note: "",
            },
            {
              day: "Jeudi",
              name: "Réception",
              time: "Sur rendez-vous",
              note: "",
            },
          ],
        },
      ],
      appointmentNote: "Les réceptions ont lieu le jeudi, uniquement sur rendez-vous.",
      venueTitle: "Lieu de culte",
      venuePending: "L’adresse du lieu de culte sera précisée prochainement.",
      contactTitle: "Contact",
      contactPending: "Le numéro de contact sera communiqué prochainement.",
      visitorsTitle: "Informations pour les nouveaux visiteurs",
      visitorsPending: "Les informations destinées aux nouveaux visiteurs seront communiquées prochainement.",
    },

    teachings: {
      metaTitle: "Enseignements | CEGLOV",
      metaDescription:
        "Les enseignements de la Chapelle Évangélique Gloire et Victoire pour comprendre les mystères du Royaume et les vérités des Écritures.",
      breadcrumb: "Enseignements",
      eyebrow: "LA PAROLE",
      title: "Enseignements",
      intro:
        "Annoncer la vérité du Royaume est l’un des quatre piliers de notre vision. Cette page rassemble les enseignements destinés à aider chaque croyant à comprendre les mystères du Royaume et les vérités des Écritures.",
      purposeTitle: "Pourquoi enseigner ?",
      purpose:
        "Une fois converti, l’élément fondamental dont l’enfant de Dieu a besoin pour réussir sa vie et éviter les pièges du diable est la compréhension des mystères du Royaume.",
      references: "Matthieu 13:11 ; Osée 4:6 ; Jean 8:32",
      labels: {
        all: "Tous",
        searchLabel: "Rechercher un enseignement",
        searchPlaceholder: "Rechercher par titre, thème ou référence biblique",
        latest: "Derniers enseignements",
        series: "Série",
        speaker: "Orateur",
        date: "Date",
        scripture: "Référence biblique",
        watch: "Regarder",
        listen: "Écouter",
        read: "Lire",
        download: "Télécharger",
        noResults: "Aucun enseignement ne correspond à votre recherche.",
      },
      emptyTitle: "Les enseignements arrivent bientôt",
      emptyDescription:
        "Les premiers enseignements seront publiés prochainement. En attendant, rejoignez-nous lors de nos cultes.",
      emptyCta: "Voir le programme",
    },
  } as PagesTranslation,
};

export type Translation = typeof fr;