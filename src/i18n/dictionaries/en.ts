import type { Segment } from "../segment";
import { ANALYTICS } from "../../integrations";
import { FOUNDERS_DISCOUNT, OFFERS, eurEn as eur } from "../../offers";
import { WEBINAR } from "../../webinar";
import { assistantEn } from "./assistant/en";
import { faqEn } from "./faq/en";
import type { Dictionary } from "./fr";

const email: Segment = {
  href: "mailto:contact@pamoio.com",
  text: "contact@pamoio.com",
  external: true,
};

export const en: Dictionary = {
  assistantPage: assistantEn,
  faqPage: faqEn,
  meta: {
    title: "Pamoio: mental health support continues between appointments",
    description:
      "Pamoio brings together on your patient's phone the tools you offer them in consultation. They use them at home, with reminders, and you go over them together at the next appointment.",
  },

  nav: {
    features: "Features",
    pricing: "Pricing",
    about: "About",
    blog: "Blog",
    faq: "FAQ",
    contact: "Contact",
    subscribe: "Sign up",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  webinarBanner: {
    text: `Free live webinar (in French), ${WEBINAR.labelEn}: discover Pamoio in 45 minutes.`,
    short: `Free webinar in French, ${WEBINAR.shortDateEn}`,
    cta: "Sign up",
  },

  footer: {
    tagline: "Pamoio, your digital therapeutic toolkit",
    disclaimer:
      "Pamoio is designed as a digital logbook, not as a medical device. Data is displayed as entered: its interpretation, like any clinical decision, rests with the practitioner.",
    legalNotice: "Legal notice",
    privacy: "Privacy",
    terms: "Terms",
    accountDeletion: "Account deletion",
  },

  home: {
    title: "Mental health support continues between appointments.",
    lead: "Give your patient access to the tools that fit their situation. They use them at home, and you go over them together in consultation.",
    ctaSubscribe: "Try it free",
    ctaDemo: "Book a demo",
    ctaFeatures: "See the tools",
    reassurance: [
      `${OFFERS.founders.freeMonths} months free for the first ${OFFERS.founders.seats}`,
      "Free app for patients",
      "No commitment",
    ],
    screens: {
      practitioner:
        "The practitioner space: a fictional patient's daily log over six months, one curve per indicator, as raw values.",
      patientHome:
        "The patient app's home screen: what is planned today, then the tools the practitioner has opened, grouped by theme.",
    },
    how: {
      eyebrow: "How it works",
      title: "Three steps, from one consultation to the next.",
      description:
        "For psychiatrists, advanced practice nurses, psychologists, nurses and general practitioners. Pamoio extends the care you provide: it is a tool shared between you and your patient.",
      videoTitle: "Pamoio in one minute",
      videoDescription:
        "The tools you choose, what your patient does with them between appointments, and what you find to go over together.",
      steps: [
        {
          title: "You choose the tools",
          text: "From your web space, you give your patient access to the tools that fit their situation, then add more as care goes on. You see each tool as it will appear on their phone.",
        },
        {
          title: "They use them at home",
          text: "On their phone, between appointments, even offline. They can also note there the questions they want to ask you at the next consultation.",
        },
        {
          title: "You go over them together",
          text: "In consultation, you find everything they noted, day by day, exactly as they wrote it. Pamoio shows, you interpret.",
        },
      ],
    },
    founders: {
      seatsPill: {
        lead: "Launch offer",
        detail: `reserved for the first ${OFFERS.founders.seats} practitioners`,
      },
      title: "Let's build Pamoio together.",
      text: `The first ${OFFERS.founders.seats} practitioners to sign up keep the Founders rate for life.`,
      points: [
        `Reserved for the first ${OFFERS.founders.seats} to sign up`,
        `${OFFERS.founders.freeMonths} months free`,
        `${eur(OFFERS.founders.month)} / month for life`,
        "A direct line to the team",
      ],
      cardTitle: "Founders' rate",
      badge: `${FOUNDERS_DISCOUNT}% off, for life`,
      publicPriceLabel: "instead of",
      publicPrice: eur(OFFERS.pamoio.month),
      price: eur(OFFERS.founders.month),
      period: "/ month",
      annual: `or ${eur(OFFERS.founders.year)} a year · unlimited patients, all modules`,
      cta: "Claim my Founders' seat",
    },
    section2Title: "The work continues at home.",
    section2Description:
      "Between appointments, your patient practises, reads, answers, writes. The tools are the ones psychiatry and psychology use every day, and each module cites its sources.",
    highlights: [
      {
        title: "Practise",
        description:
          "Beck's thought records, graded exposure, behavioural activation, and soon decisional balance. The in-depth work, between appointments.",
      },
      {
        title: "Observe",
        description:
          "Sleep diary, daily log, medication intake, side effects, “When the urge rises” (craving journal, urge surfing), the PHQ-9 (a score, never an interpretation), and soon rhythms. What happened, day after day, as they noted it.",
      },
      {
        title: "Understand",
        description:
          "Soon, psychoeducation and naming what I feel. What you explain in consultation, to reread at home.",
      },
      {
        title: "Hold on",
        description:
          "Safety plan, grounding, breathing. Tools for hard moments, prepared together, within reach.",
      },
    ],
    manifesto: {
      eyebrow: "What Pamoio will never do",
      text: "Data is displayed as entered. Its interpretation, like any clinical decision, rests with the practitioner.",
    },
    trust: {
      items: [
        {
          title: "The patient stays in control",
          text: "They can stop sharing their entries, export them or erase them.",
        },
        {
          title: "No advertising, no data sold",
          text: "Pamoio sells no data and shows no advertising.",
        },
        {
          title: "Hosted in France, HDS certified",
          text: "Health data is hosted in Paris, by a host certified as a Health Data Host.",
        },
      ],
      link: "Data and security in detail",
    },
    faq: {
      eyebrow: "Frequently asked questions",
      title: "The essentials before you try.",
      more: "Do you have more questions?",
      link: "See the full FAQ",
    },
    ctaSectionTitle: "Ready to try Pamoio with your patients?",
    ctaSectionDescription:
      `${OFFERS.founders.freeMonths} months free and a founders' rate, reserved for the first ${OFFERS.founders.seats} sign-ups.`,
    ctaSectionButton: "Try it free",
    notebook: {
      eyebrow: "Consultation notebook",
      title: "The link between two consultations.",
      text: "At the end of the appointment, you leave your patient a summary: the key points of what you discussed, and your instructions. They reread it at home, as often as they need. Between appointments, they write down their questions so as not to forget them. You find them at the top of their record, and you go through them together. It is not a messaging tool: what they write waits for the next appointment.",
      link: "See the notebook in detail",
      practitionerAlt:
        "A fictional patient's record: at the top, their consultation notebook, with their questions for the appointment and the latest summary.",
      patientAlt:
        "The consultation notebook on the patient's phone: the summary of an appointment and the instructions given that day.",
    },
  },

  features: {
    pageTitle: "Features",
    metaDescription:
      "A library of tools to choose from according to the clinical picture: sleep diary, PHQ-9, safety plan, behavioural activation, Beck's thought records, and more.",
    eyebrow: "Features",
    heading: "What you can hand over to your patient.",
    description:
      "You have a library of tools. Depending on the clinical picture and the stage of care, you open for each patient the ones that suit them, from your web space; they find them on their phone. Every module displays raw data: Pamoio shows it, you interpret it.",
    categories: [
      {
        title: "Practise",
        tagline: "The in-depth work, between appointments.",
        modules: [
          { name: "Beck's thought records" },
          { name: "Graded exposure" },
          { name: "Behavioural activation" },
          { name: "Decisional balance", soon: true },
        ],
      },
      {
        title: "Observe",
        tagline: "What happened, day after day, as they noted it.",
        modules: [
          { name: "Sleep diary" },
          { name: "Daily log" },
          { name: "Medication intake" },
          { name: "Side effects" },
          { name: "When the urge rises (craving journal, urge surfing)" },
          { name: "PHQ-9 (a score, never an interpretation)" },
          { name: "Rhythms and regularity", soon: true },
        ],
      },
      {
        title: "Understand",
        tagline: "What you explain in consultation, to reread at home.",
        modules: [
          { name: "Psychoeducation", soon: true },
          { name: "Naming what I feel", soon: true },
        ],
      },
      {
        title: "Hold on",
        tagline: "Tools for hard moments, prepared together, within reach.",
        modules: [
          { name: "Safety plan" },
          { name: "Grounding" },
          { name: "Breathing" },
        ],
      },
    ],
    soon: "Coming soon",
    gallery: {
      eyebrow: "A preview",
      title: "What your patient sees on their phone.",
      description:
        "A look at each tool.",
      previous: "Previous screen",
      next: "Next screen",
      items: [
        {
          src: "galerie-sommeil.png",
          name: "Sleep diary",
          family: "Observe",
          alt: "Sleep diary: the night under a starry sky, its length on an arc, its times and the last five nights.",
        },
        {
          src: "galerie-suivi.png",
          name: "Daily log",
          family: "Observe",
          alt: "Daily log: the home screen at sunset over the sea, the sun invites you to log your day, and the last five days.",
        },
        {
          src: "galerie-suivi-saisie.png",
          name: "Daily log",
          family: "Observe",
          alt: "Daily log: today's entry, one question per line and its answer from 0 to 10 on a gauge that fills with water.",
        },
        {
          src: "galerie-beck-accueil.png",
          name: "Beck's thought records",
          family: "Practise",
          alt: "Beck's thought records: the home screen, the six steps of a thought to note, then the thoughts already worked on.",
        },
        {
          src: "galerie-activites-accueil.png",
          name: "Behavioural activation",
          family: "Practise",
          alt: "Behavioural activation: planning an activity, what has been done today, and the current week.",
        },
        {
          src: "galerie-exposition.png",
          name: "Graded exposure",
          family: "Practise",
          alt: "Graded exposure: the situations chosen with the clinician, from easiest to hardest, with the number of exercises.",
        },
        {
          src: "galerie-traitement.png",
          name: "Medication intake",
          family: "Observe",
          alt: "Medication intake: the day under the path of the sun, one marker per time of intake, and one tap when everything was taken as planned.",
        },
        {
          src: "galerie-effets-indesirables.png",
          name: "Side effects",
          family: "Observe",
          alt: "Side effects: the day noted under the moon, each effect with its number from 0 to 10, and the last five days.",
        },
        {
          src: "galerie-envie.png",
          name: "When the urge rises",
          family: "Observe",
          alt: "When the urge rises: noting an urge with a number from 0 to 10, the rest can wait.",
        },
        {
          src: "galerie-phq9-accueil.png",
          name: "PHQ-9",
          family: "Observe",
          alt: "PHQ-9: filling in the questionnaire, and the questionnaires already completed, with no score shown.",
        },
        {
          src: "galerie-plan-securite-proches.png",
          name: "Safety plan",
          family: "Hold on",
          alt: "Safety plan: the people to contact, with a button to call or write.",
        },
        {
          src: "galerie-respiration.png",
          name: "Breathing",
          family: "Hold on",
          alt: "Breathing: a valley at dawn, the exercise chosen with the clinician and the week's exercises.",
        },
        {
          src: "galerie-ancrage.png",
          name: "Grounding",
          family: "Hold on",
          alt: "5-4-3-2-1 grounding: spotting five things you can see, a tap on the circle for each one.",
        },
      ],
    },
    patientSide: {
      eyebrow: "Patient side",
      title: "The work goes on between appointments.",
      description: "Their space and their reminders.",
      items: [
        {
          src: "accueil-patient.png",
          title: "Their space",
          text: "What is planned today, then the tools you have opened, grouped by theme.",
          alt: "The patient app's home screen: today's reminders, then the tools opened by the practitioner.",
        },
        {
          src: "rappels.png",
          title: "Their reminders",
          text: "The days and time you have set. They can shift or pause them, never based on what they have entered.",
          alt: "Daily log reminders: 7 pm every day, a second reminder paused.",
        },
      ],
    },
    practitionerSide: {
      eyebrow: "Practitioner side",
      title: "Your space, from one consultation to the next.",
      description: "Five screens from the web space, with fictional patients.",
      steps: [
        {
          src: "praticien-vue-ensemble.png",
          height: 1000,
          eyebrow: "Before the consultation",
          title: "What the patient has entered, at a glance.",
          text: "The questions in their notebook, the modules used over the last four weeks, day by day, and the questionnaires received but not yet viewed.",
          alt: "A fictional patient's overview: his consultation notebook, then his modules and the days he entered something.",
        },
        {
          src: "praticien-armoire.png",
          height: 1000,
          eyebrow: "Choosing the tools",
          title: "You open access to modules as consultations go.",
          text: "Each tool opens once you have worked on it together, and can be withdrawn at any time.",
          alt: "The list of modules opened for a fictional patient.",
        },
        {
          src: "praticien-sommeil-donnees.png",
          height: 990,
          eyebrow: "Sleep diary",
          title: "Easily view the sleep diary data.",
          text: "The grid of nights, and the averages calculated over the period you choose.",
          alt: "Sleep diary data: averages for the period and the grid of nights.",
        },
        {
          src: "praticien-suivi-courbes.png",
          height: 990,
          eyebrow: "Daily log",
          title: "View each indicator over the period of your choice.",
          text: "One curve per indicator, the range of values over the period and the number of days entered.",
          alt: "The daily log over six months: one curve per indicator.",
        },
        {
          src: "praticien-plan-securite.png",
          height: 990,
          eyebrow: "Safety plan",
          title: "The safety plan, in the patient's own words.",
          text: "Six steps, written with them and reviewed together in consultation.",
          alt: "A fictional patient's safety plan, at the warning signs step.",
        },
      ],
    },
    notebook: {
      eyebrow: "Consultation notebook",
      title: "A two-voice notebook, from one appointment to the next.",
      description:
        "Every patient gets one automatically, with nothing to set up. It is not a messaging tool: nothing calls on you between appointments, and the app tells your patient so.",
      writing: {
        src: "praticien-carnet-redaction.png",
        height: 1000,
        eyebrow: "At the end of the appointment",
        title: "You write the summary.",
        text: "A few lines on what you agreed. An instruction can be attached to a specific tool: it appears on that tool's card, in the patient's app.",
        alt: "Writing a summary for a fictional patient, with an instruction attached to one of his tools.",
      },
      patientSteps: [
        {
          src: "carnet-recapitulatif.png",
          eyebrow: "At home",
          title: "They reread it whenever they need to.",
          text: "A notification lets them know. They find each dated summary, with the instructions given that day and direct access to the tools concerned.",
          alt: "The consultation notebook on the patient's phone: the summary of an appointment and the instructions given that day.",
        },
        {
          src: "carnet-questions.png",
          eyebrow: "Between appointments",
          title: "They note their questions as they come up.",
          text: "They write them in their notebook, or from the tool they relate to. At the next appointment, you find them at the top of their record and tick the ones you have discussed.",
          alt: "The \"My questions\" tab of the notebook: the questions noted for the next appointment, one of them linked to a tool.",
        },
      ],
    },
    around: {
      title: "And around the modules",
      cards: [
        {
          title: "Reminders",
          description:
            "You set days and a time for each tool. Your patient can shift or pause them, and you see what they did with them. Never conditioned on what they write.",
        },
        {
          title: "Sources",
          description:
            "Every module cites the scientific references it draws on.",
        },
        {
          title: "Offline",
          description:
            "Your patient keeps working without internet, and nothing is lost.",
        },
        {
          title: "The patient stays in control",
          description:
            "Sharing their entries is on by default and they reach you continuously. They can stop it or erase their data whenever they wish. You can withdraw a tool at any time.",
        },
      ],
    },
  },

  pricing: {
    pageTitle: "Pricing",
    metaDescription:
      `One plan, unlimited patients: ${eur(OFFERS.pamoio.month)} per month or ${eur(OFFERS.pamoio.year)} per year. Founders, the first ${OFFERS.founders.seats} sign-ups: ${eur(OFFERS.founders.month)} per month for life, ${OFFERS.founders.freeMonths} months free.`,
    metaDescriptionProvisional:
      `One plan, unlimited patients, plus a Founders offer for the first ${OFFERS.founders.seats} sign-ups, ${OFFERS.founders.freeMonths} months free.`,
    eyebrow: "Pricing",
    plans: [
      OFFERS.founders.open
        ? {
            name: "Pamoio subscription",
            price: eur(OFFERS.founders.month),
            publicPrice: eur(OFFERS.pamoio.month),
            period: "/ month",
            features: ["Unlimited followed patients", "Every module included"],
            note: {
              label: "Founders:",
              text: `price for life, ${OFFERS.founders.freeMonths} months free. Reserved for the first ${OFFERS.founders.seats} practitioners.`,
            },
          }
        : {
            name: "Pamoio subscription",
            price: eur(OFFERS.pamoio.month),
            period: "/ month",
            features: ["Unlimited followed patients", "Every module included"],
          },
    ],
    publicPriceLabel: "Public price:",
    facilities: {
      title: "Are you a healthcare facility or a care team?",
      text: [
        "Hospital, community mental health centre, clinic, health centre: contact us for a quote tailored to your organisation: ",
        {
          href: "mailto:contact@pamoio.com?subject=Quote%20request%20for%20a%20facility",
          text: "contact@pamoio.com",
          external: true,
        },
      ] as Segment[],
    },
    details: [
      {
        label: "Trial",
        text: `For the first ${OFFERS.founders.seats} sign-ups, ${OFFERS.founders.freeMonths} months free, no card needed. After that, ${OFFERS.freeMonths} month free, with a card saved at sign-up and no charge during the trial. If you do not continue, your account goes read-only for 90 days, time to export, then your patient data is deleted. We let you know 15 days ahead.`,
      },
      {
        label: "One plan",
        text: `Unlimited patients and every module, no tier to choose. No commitment, cancel at any time. Or yearly, with one month free: ${eur(OFFERS.pamoio.year)}.`,
      },
      {
        label: "Founders",
        text: `For the first ${OFFERS.founders.seats} sign-ups. Rate kept for life from the first payment, monthly or yearly (${eur(OFFERS.founders.year)}), with a direct channel to the team. If you have not subscribed by the end of the ${OFFERS.founders.freeMonths} free months, the rate stays reserved for ${OFFERS.founders.graceDays} days, then it is lost for good. It applies to a single practitioner: adding a seat moves the subscription to the public rate.`,
      },
      {
        label: "Referral",
        text: "One free month for you and for the person you refer, as a credit, from their first payment. As many credits as people referred, combinable with the Founders rate and yearly payment.",
      },
    ],
    included: {
      title: "Everything included",
      items: [
        "Practitioner web space",
        "Free patient app",
        "Every module",
        "Full history and export",
        "Email support",
      ],
    },
    subscribeButton: "Try for free",
    footerNote: [
      "VAT not applicable, article 293 B of the French General Tax Code. Questions about the subscription are in the ",
      { href: "/en/faq#section-pricing", text: "FAQ" },
      ".",
    ] as Segment[],
  },

  about: {
    pageTitle: "About",
    metaDescription:
      "Pamoio is a digital logbook supporting the relationship between a practitioner and their patient, between appointments.",
    eyebrow: "About",
    heading: "Pamoio was born in consultation.",
    paragraph1:
      "Weeks go by between two appointments. When the time comes to talk about them, the last few days take up all the room and the details fade: that is true for all of us. And the exercises suggested in consultation have to find their place in lives that are already full. Remembering them at the right moment is far from obvious. Pamoio started there: putting the everyday tools of psychiatry and psychology on the patient's phone, so they are close at hand. They use them between two appointments, and you go over them together at the next appointment, in private practice as in hospital.",
    paragraph2:
      "You invite your patient by email, then open access to the tools one by one, as the consultation requires: sleep diary, Beck's thought records, behavioural activation, safety plan, and many more. They use them from their phone, even offline. What they write waits for you at the next appointment, as it is. Pamoio shows it, the clinical reading remains yours.",
    paragraph3:
      "Pamoio grew out of two perspectives: that of an advanced practice nurse in psychiatry, who writes its clinical content, and that of a developer, who built the app. Colleagues tried it for several months, and their feedback shaped it. Pamoio sells no data and shows no advertising.",
    boxTitle: "A logbook, not a medical device",
    boxText:
      "Pamoio is designed as a digital logbook, not as a medical device. The app only displays: a raw figure, a neutral history, a score without interpretation. No threshold, no signal, no comparison to a norm. The clinical reading belongs to you.",
    paragraph4:
      "Your patients' entries are health data within the meaning of Article 9 of the GDPR. The patient can stop sharing them, and can request the export or erasure of their data at any time.",
  },

  demo: {
    title: "Request a demo",
    subtitle:
      "In one video call, see how you open a tool, what your patient sees on their phone and what you find before you meet again. Bring your questions.",
    name: "Name",
    email: "Work email",
    profession: "Profession",
    professions: [
      { value: "psychologist", label: "Psychologist" },
      { value: "psychiatrist", label: "Psychiatrist" },
      { value: "advanced_practice_nurse", label: "Advanced practice nurse" },
      { value: "nurse", label: "Nurse" },
      { value: "general_practitioner", label: "General practitioner" },
      { value: "organisation", label: "Organisation" },
      { value: "other", label: "Other" },
    ],
    message: "Message",
    submit: "Book a demo",
    sending: "Sending, up to a minute…",
    sentTitle: "Request sent.",
    sentText: "We will write to {email} to set up the video call.",
    error: "The request did not go through. Write to us at",
    tooMany: "Too many requests from your connection. Try again later or write to us at",
    noScript: "This form needs JavaScript. Write to us at",
    mailSubject: "Demo request",
  },

  security: {
    pageTitle: "Data and security",
    metaDescription:
      "Who sees your patients' data, how it is protected, where it is hosted and how long it is kept.",
    eyebrow: "Data and security",
    heading: "Where your patients' data goes.",
    intro:
      "Who sees it, how it is protected, where it is and how long it stays.",
    access: {
      title: "Who sees what",
      items: [
        {
          title: "You",
          text: "The entries of the modules you opened to your patient, as long as they share them. They are displayed exactly as the patient made them.",
        },
        {
          title: "Your patient",
          text: "They stop or resume sharing whenever they wish. The safety plan, the consultation notebook and what you write remain visible.",
        },
        {
          title: "No sale, no advertising",
          text: "Pamoio sells no data, shows no advertising and does not send the AI assistant any of your patients' data of its own accord.",
        },
      ],
    },
    protection: {
      title: "How it is protected",
      items: [
        {
          title: "Your sign-in",
          text: "A password, completed by two-factor authentication: a 6-digit code given by your phone.",
        },
        {
          title: "Rights checked by the database",
          text: "Access is controlled in the database itself, not only on screen.",
        },
        {
          title: "Encrypted exchanges",
          text: "The applications talk to the server over HTTPS.",
        },
        {
          title: "On the patient's phone",
          text: "The local database is encrypted, and its key kept in the phone's secure storage.",
        },
        {
          title: "An access log",
          text: "Views, changes, exports and erasures are recorded, without their content.",
        },
        {
          title: "Export at any time",
          text: "You export your account, your patient their data. Your export stays open in read-only mode.",
        },
      ],
    },
    hosting: {
      title: "Hosting",
      today: {
        label: "Today",
        text: "The application and the database holding health data are hosted by Scalingo in Paris, on hosting certified as a Health Data Host (HDS).",
      },
      next: {
        label: "In preparation",
        text: "Profile pictures are switched off for now; their hosting will be chosen later.",
      },
      providers: [
        "Some providers also operate outside the European Union, notably for notifications, payment and the AI assistant. The list and safeguards are in the ",
        { href: "/en/privacy", text: "privacy policy" },
        ".",
      ] as Segment[],
    },
    retention: {
      title: "How long",
      rows: [
        {
          data: "Entries, notes and notebook",
          duration: "Kept as long as the patient signs in. Data older than 5 years is deleted if they have not signed in for a year.",
        },
        {
          data: "After your subscription",
          duration: "Read-only account: 90 days if you never paid, 3 years if you were a subscriber. Your follow-ups are then erased, after notice.",
        },
        { data: "Access log", duration: "10 years." },
        { data: "Notification logs", duration: "1 year." },
        { data: "Expired invitations", duration: "30 days." },
      ],
    },
    rights: [
      "Patients can export and delete their data from their app. To exercise a right or ask a question, write to ",
      email,
      ". A complaint can be lodged with the ",
      { href: "https://www.cnil.fr", text: "CNIL", external: true },
      ".",
    ] as Segment[],
    faqLink: "Frequently asked questions about data",
  },

  contact: {
    pageTitle: "Contact",
    metaDescription: "Contact the Pamoio team for any question or a demo.",
    eyebrow: "Contact",
    heading: "A question, or would you like a demo?",
    description: [
      "Write to us in one line: your profession, and what you expect from Pamoio. We answer personally. To start right away, sign up on ",
      { href: "https://pamoio.app", text: "pamoio.app", external: true },
      ". Many answers are already in the ",
      { href: "/en/faq", text: "FAQ" },
      ".",
    ] as Segment[],
    email: "contact@pamoio.com",
  },

  notFound: {
    metaTitle: "Page not found",
    heading: "Page not found",
    body: "The link may point to a page that has moved. Home will put you back on track.",
    cta: "Back to home",
  },

  blog: {
    pageTitle: "Blog",
    metaDescription:
      "The Pamoio blog: tools explained to practitioners, what the literature says, and what Pamoio does with them.",
    eyebrow: "Blog",
    heading: "Tools, explained to the practitioners who hand them over.",
    intro:
      "Each article describes a tool, what the literature says about it, and what Pamoio does with it. With sources.",
    empty: "The first articles are coming soon.",
    readMore: "Read the article →",
    by: "By",
    publishedOn: "Published",
    updatedOn: "Updated",
    backToList: "All articles",
    allArticles: "All articles",
    share: "Share",
    shareNative: "Share…",
    shareCopy: "Copy link",
    shareCopied: "Link copied",
    shareX: "Share on X",
    shareLinkedin: "Share on LinkedIn",
  },

  mentionsLegales: {
    pageTitle: "Legal notice",
    metaDescription: "Legal notice for the Pamoio website.",
    eyebrow: "Legal notice",
    heading: "Legal notice",
    sections: [
      {
        heading: "Website publisher",
        lines: [
          ["Pamoio is the trading name of OREKIO, a French simplified joint-stock company (SAS) with share capital of €500"],
          ["Registered office: 101 rue Gabriel Péri, bâtiment C, 94270 Le Kremlin-Bicêtre, France"],
          ["Registered with the Créteil Trade and Companies Register (RCS) under number 130 344 369"],
          ["Publication director: Guillaume Zarb, President"],
          ["Contact: ", email],
        ] as Segment[][],
      },
      {
        heading: "Hosting",
        lines: [
          ["Website: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA."],
          [
            "Application and health data: Scalingo SAS (server and PostgreSQL database, hosting certified as Health Data Hosting (HDS) within the meaning of Article L.1111-8 of the French Public Health Code, data centre in Paris). Public pages of the site: Render (Frankfurt), with no health data (see the ",
            { href: "/en/about", text: "About" },
            " page).",
          ],
        ] as Segment[][],
      },
      {
        heading: "Intellectual property",
        lines: [
          [
            "All content on this site (text, logos, trademarks, graphics) is the property of Pamoio, unless otherwise stated, and may not be reproduced without prior authorization.",
          ],
        ] as Segment[][],
      },
      {
        heading: "Personal data processing",
        lines: [
          [
            "The processing of personal data is described in our ",
            { href: "/en/privacy", text: "privacy policy" },
            ".",
          ],
        ] as Segment[][],
      },
    ],
  },

  confidentialite: {
    pageTitle: "Privacy",
    metaDescription:
      "How Pamoio collects, uses, and protects its users' personal and health data.",
    eyebrow: "Privacy",
    heading: "Privacy policy",
    sections: [
      {
        heading: "Who is responsible for the data",
        lines: [
          [
            "For patient data (identity, entries, practitioner notes, consultation notebook), the practitioner is the data controller: they decide to open a follow-up and which tools to provide. Pamoio acts as their processor, within the meaning of Article 28 of the GDPR: it processes this data on their behalf and on their instructions.",
          ],
          [
            "For the practitioner's account and subscription, requests sent to the team and the pamoio.com website, Pamoio is the data controller.",
          ],
          [
            "For any question, contact: ",
            email,
            ".",
          ],
        ] as Segment[][],
      },
      {
        heading: "Data collected",
        lines: [
          [
            "Identification data for the practitioner and the patient (name, email), follow-up data entered by the patient (sleep diary, clinical scale answers, safety plan, other modules), and technical connection data.",
          ],
        ] as Segment[][],
      },
      {
        heading: "Purposes and legal basis",
        lines: [
          [
            "Follow-up data is processed for the sole purpose of facilitating the therapeutic follow-up between the patient and their practitioner. Sharing entries with the practitioner is on by default, and the patient can stop it at any time from their profile. This data is shown back to the practitioner raw, with calculated scores and no interpretation: the clinical analysis is theirs to make.",
          ],
        ] as Segment[][],
      },
      {
        heading: "Retention period",
        lines: [
          [
            "Each type of data has its own retention period, enforced every night by automatic deletion. Any change to these periods will be published here.",
          ],
          [
            "Patient entries, practitioner notes and the consultation notebook: as long as the patient signs in, their full history is kept. Data older than 5 years is deleted when the patient has not signed in for a year. No entry or note is deleted for inactivity while a follow-up is paused.",
          ],
          [
            "Data access audit log: 10 years.",
          ],
          [
            "AI assistant data (usage counters, feedback on answers), support requests and the payment provider's log: 13 months. The email copy of a handled support request is erased every month.",
          ],
          [
            "Notification logs: 1 year. Expired invitations: 30 days.",
          ],
          [
            "End of subscription: the practitioner's account becomes read-only for 90 days if it never paid, 3 years otherwise. At that point, their follow-ups are erased. The practitioner is notified beforehand, and so is the patient when all of their practitioners are affected. A module followed by another practitioner remains. At launch, an account still waiting for its card, with no entitlement or patient, is erased after 30 days.",
          ],
          [
            "On request, an account and its data are erased without waiting for these periods (see “Your rights”).",
          ],
        ] as Segment[][],
      },
      {
        heading: "Hosting",
        lines: [
          [
            "The application server and the database, which holds health data, are hosted by Scalingo in a data centre in Paris.",
          ],
          [
            "This hosting is certified as a Health Data Host (HDS) within the meaning of article L.1111-8 of the French Public Health Code. The public pages of the site are served by Render (Frankfurt) and hold no health data. Supabase is now used only for testing, with fictional data.",
          ],
        ] as Segment[][],
      },
      {
        heading: "Processors",
        lines: [
          [
            "Pamoio relies on the following providers, each for a specific task:",
          ],
          [
            "Scalingo: application server and database, HDS-certified hosting (Paris).",
          ],
          [
            "Render: public pages of the site (Frankfurt), no health data.",
          ],
          [
            "Resend: sending emails (invitations, password reset, account status, support and demo requests, and reported questions), from the European Union.",
          ],
          [
            "Expo and Google Firebase, and Apple for iPhones: delivering notifications (reminders, notebook summaries) to the patient's phone. These providers are based in the United States; for Expo and Firebase, the transfer is governed by the European Commission's standard contractual clauses, set out in their terms.",
          ],
          [
            "Stripe: payment of the practitioner's subscription. Stripe receives no health data. In Europe, the contract is with its Irish company; transfers to the United States are governed by the Data Privacy Framework and, failing that, by the standard contractual clauses.",
          ],
          [
            "Anthropic: the practitioner's AI assistant (see the next section).",
          ],
        ] as Segment[][],
      },
      {
        heading: "Practitioner AI assistant",
        lines: [
          [
            "In the web app, practitioners can ask an AI assistant questions about using Pamoio. The assistant relies on a model from Anthropic, acting as a processor. It is for practitioners only: the patient app has none.",
          ],
          [
            "Pamoio does not itself send the AI any data about patients: no name, entries, scores or notes. When the practitioner asks for information about a patient, Pamoio reads and displays it; it never goes to the model. The model receives the user guide, the catalogue of modules and fields, the name of the open screen, the module on display, whether a record is open (without saying which), today's date, and the questions in the conversation. A second Anthropic model checks the question and any free-text answer before display. The names of patients and invitees that Pamoio recognises, and any email address, are removed from questions before sending. The rest goes out as written: a clinical situation described in plain words, or a single name typed in lower case, misspelled or not on the list, is not recognised. The practitioner is asked not to write patient data in their questions, apart from the full name or alias to prepare an action.",
          ],
          [
            "Anthropic is located in the United States. The transfer is governed by the European Commission's standard contractual clauses, included in its data processing agreement. Anthropic has confirmed that it applies zero data retention to Pamoio: requests and responses are not kept once the response is returned, and are not used to train its models. Anthropic provides two exceptions: a legal obligation, and abuse prevention, for which flagged content may be kept for up to two years and the results of its safety checks are retained.",
          ],
          [
            "Pamoio keeps neither questions nor answers: the conversation exists only in the practitioner's browser and is cleared when they close the assistant window. For 13 months, with no text, Pamoio keeps the number of questions per practitioner, their cost, a conversation identifier, the type and subject of each answer (closed lists) and the practitioner's feedback. If the practitioner chooses to report a question left unanswered, its text is passed to the team as a support request.",
          ],
        ] as Segment[][],
      },
      ...(ANALYTICS
        ? [
            {
              heading: "Website audience measurement",
              lines: [
                [
                  `The pamoio.com website measures its traffic and the clicks on its sign-up and demo buttons with ${ANALYTICS.provider}, without cookies. ${ANALYTICS.hosting.en} This measurement covers the website only, never the application or patient data.`,
                ],
              ] as Segment[][],
            },
          ]
        : []),
      {
        heading: "Demo requests",
        lines: [
          [
            "The demo form on this website collects your name, email address, profession and, if you write one, your message. Our server sends them to the team by email, through Resend, without storing them in the application database. They are used only to get back to you, at your request, and are kept for no more than 3 years after our last exchange. Do not include any patient data.",
          ],
        ] as Segment[][],
      },
      {
        heading: "Your rights",
        lines: [
          [
            "Patients exercise their rights over their follow-up data with their practitioner. They can also export and delete it themselves from the app (see the ",
            { href: "/en/account-deletion", text: "Account deletion" },
            " page). Pamoio helps the practitioner respond.",
          ],
          [
            "Under the GDPR, you have the right to access, rectify, erase, restrict, object to, and port your data, as well as the right to withdraw your consent at any time. To exercise these rights, contact ",
            email,
            ". You may also lodge a complaint with the CNIL (",
            { href: "https://www.cnil.fr", text: "www.cnil.fr", external: true },
            ").",
          ],
        ] as Segment[][],
      },
    ],
  },

  cgu: {
    pageTitle: "Terms of use and sale",
    metaDescription:
      "Terms of use and sale for the Pamoio service, for practitioners and their patients.",
    eyebrow: "Terms",
    heading: "Terms of use and sale",
    sections: [
      {
        heading: "1. Purpose",
        lines: [
          [
            "These terms of use and sale (“Terms”) define the conditions of access to, use and sale of the Pamoio service, a digital logbook designed to facilitate therapeutic follow-up between a practitioner and their patient. Pamoio is not a medical device within the meaning of Regulation (EU) 2017/745 (see the ",
            { href: "/en/about", text: "About" },
            " page).",
          ],
        ] as Segment[][],
      },
      {
        heading: "2. Access to the service",
        lines: [
          [
            "Practitioners create their own account. They declare their professional title, accept these Terms and confirm their email address. Two-factor authentication is offered to them. They warrant that they lawfully practise the declared profession; Pamoio may ask for proof.",
          ],
          [
            "Practitioners access the service by subscription (see the ",
            { href: "/en/pricing", text: "Pricing" },
            " page). The service is offered to them as professionals. Prices carry no VAT: VAT not applicable, article 293 B of the French General Tax Code.",
          ],
          [
            "Patients do not sign up alone: they access the service on their practitioner's invitation, free of charge. They can stop sharing their entries at any time. The safety plan built together and the consultation notebook remain visible to the practitioner.",
          ],
          [
            "When the patient is a minor, the practitioner obtains the required consents from the patient and from the holders of parental authority before inviting them.",
          ],
        ] as Segment[][],
      },
      {
        heading: "3. Subscription, prices and trial",
        lines: [
          [
            "Pamoio offers practitioners a single plan: unlimited followed patients and every module, for €29 per month, or €319 per year paid at once. Prices are without VAT: VAT not applicable, article 293 B of the French General Tax Code.",
          ],
          [
            "Founders offer: the first 100 practitioners to sign up pay €19 per month, or €209 per year, and get 3 free months, with no bank card. A seat is taken when the email address is first confirmed, while seats remain. At the end of these 3 months, without a subscription, the account becomes read-only. The Founders rate stays reserved for 30 more days; after that date without a subscription, it is lost for good, with no effect on the data. A lost seat is not reassigned. From the first payment, the rate is kept for life, including after cancellation. This rate applies to a single-seat subscription: adding a seat moves the subscription to the public rate, for good.",
          ],
          [
            "Once the 100 seats are taken, the trial lasts 1 month: the bank card is saved at sign-up, and nothing is charged before the end of the trial.",
          ],
          [
            "Referral: a practitioner on a trial or subscription has a referral code to share. When a practitioner signs up with this code, the referrer and the referred practitioner each receive a credit worth one month of their own subscription, at their own rate (€19 for a Founder, €29 otherwise), upon the referred practitioner's first payment. This credit comes off subsequent payments. It does not expire, stays on the account after cancellation and applies when the practitioner returns; it is never paid out in cash. The code can be entered until the first payment. A referred practitioner earns credit only once, and two practitioners cannot refer each other. The referrer sees the number of people referred and of credits, never their identity.",
          ],
        ] as Segment[][],
      },
      {
        heading: "4. User obligations",
        lines: [
          [
            "The practitioner agrees to use Pamoio solely as part of genuine therapeutic follow-up and with their patient's consent. Pamoio does not replace the patient's record, which the practitioner keeps in line with their professional obligations. The patient agrees to provide truthful information.",
          ],
          [
            "Everyone keeps their credentials confidential, uses only their own account and tells Pamoio without delay if they suspect unauthorised access (",
            email,
            ").",
          ],
          [
            "The following are prohibited: accessing a person's data without the right to do so, circumventing the service's security measures or limits, automated data extraction, copying the service, and any unlawful use.",
          ],
        ] as Segment[][],
      },
      {
        heading: "5. Intellectual property",
        lines: [
          [
            "The service, its brand, and its content remain the exclusive property of Pamoio. Data entered by users (sleep diary, scale answers, etc.) remains their property.",
          ],
        ] as Segment[][],
      },
      {
        heading: "6. Liability",
        lines: [
          [
            "Pamoio displays the data entered as it is and does not substitute for any medical advice. The practitioner alone judges how to read it and what care decisions to make.",
          ],
          [
            "Pamoio is not an emergency service: nobody monitors entries in real time, and no entry triggers an alert. The practitioner's bell only reports certain actions, without their content. In an emergency, call 15 or 112; for suicidal thoughts, 3114 (France).",
          ],
          [
            "Pamoio uses reasonable means to keep the service available and secure, without guaranteeing continuous availability: maintenance or an outage may interrupt it. On the phone, patients can keep making entries offline.",
          ],
          [
            "Pamoio is liable for its failures under ordinary law. Towards the practitioner, its liability is limited to direct and foreseeable damage. Nothing in these Terms excludes Pamoio's liability for gross negligence or wilful misconduct, or where the law forbids limiting it. Neither party is liable for a failure caused by force majeure (Article 1218 of the French Civil Code).",
          ],
        ] as Segment[][],
      },
      {
        heading: "7. AI assistant",
        lines: [
          [
            "For practitioners, in the web app, the service includes an AI assistant that helps with using Pamoio: it explains the app and how a score is calculated, guides step by step, offers to open a screen and prepares certain actions.",
          ],
          [
            "The assistant is configured and filtered to give no clinical advice, interpret no data and recommend no module. Its answers may contain errors; clinical judgement remains the practitioner's.",
          ],
          [
            "No action prepared by the assistant is saved until the practitioner clicks “Confirm”. The practitioner remains responsible for the actions they confirm.",
          ],
          [
            "The practitioner agrees not to describe in the assistant any clinical situation or any health data. To prepare an action, they may refer to a patient by full name or alias, which Pamoio removes from the question.",
          ],
          [
            "The number of questions is limited. The assistant may be suspended at any time.",
          ],
          [
            "The processing of data related to the assistant is described in the ",
            { href: "/en/privacy", text: "privacy policy" },
            ".",
          ],
        ] as Segment[][],
      },
      {
        heading: "8. Term and termination",
        lines: [
          [
            "These Terms apply for as long as the account exists.",
          ],
          [
            "Patients can delete their account and data at any time (see the ",
            { href: "/en/account-deletion", text: "Account deletion" },
            " page).",
          ],
          [
            "Practitioners can cancel their subscription at any time from the app, effective at the end of the paid period. They can ask for their account to be closed by writing to ",
            email,
            ".",
          ],
          [
            "A cancelled subscription is not refunded: it runs until the end of the paid period, monthly or yearly. The only exception: a practitioner who joins a practice is refunded pro rata for their individual subscription.",
          ],
          [
            "When the freeze ends, the practitioner's follow-ups are erased; their account remains, and a new subscription restores access. A patient followed by another practitioner loses their relationship with this one and the modules only this one followed, with their entries; a patient with no practitioner left is erased. A patient whose practitioners are all frozen is told in the app in the 30 days before, and can export their data.",
          ],
          [
            "Pamoio may suspend or close an account for a serious breach of these Terms, after a warning, except in an emergency or under a legal obligation. Pamoio will notify users before any permanent end of the service and give them time to export their data.",
          ],
        ] as Segment[][],
      },
      {
        heading: "9. Personal data",
        lines: [
          [
            "The processing of personal data is described in our ",
            { href: "/en/privacy", text: "privacy policy" },
            ".",
          ],
          [
            "Health data is hosted in France by a certified Health Data Host (HDS, Hébergeur de Données de Santé) within the meaning of article L.1111-8 of the French Public Health Code (see the ",
            { href: "/en/legal-notice", text: "legal notice" },
            ").",
          ],
          ["Pamoio sells no data and shows no advertising."],
        ] as Segment[][],
      },
      {
        heading: "10. Governing law",
        lines: [
          [
            "These Terms are governed by French law. In case of dispute, the parties first seek an amicable solution, by writing to ",
            email,
            ".",
          ],
          [
            "Failing agreement, the dispute falls under the competent French courts. A patient acting as a consumer may bring the matter before the court of their place of residence.",
          ],
        ] as Segment[][],
      },
    ],
  },
  accountDeletion: {
    pageTitle: "Account deletion",
    metaDescription:
      "How to delete your Pamoio account and all associated data.",
    eyebrow: "Account deletion",
    heading: "Delete your Pamoio account and data",
    noticeBox:
      "You can delete your Pamoio account and all associated data at any time, from the mobile app or by email. This page explains how, and what happens to your data.",
    sections: [
      {
        heading: "How to request deletion",
        lines: [
          [
            "In the Pamoio mobile app, open the Profile tab, go to the \u201cMy data\u201d section, then tap \u201cDelete my account and data\u201d and confirm. Deletion is immediate and permanent.",
          ],
          [
            "If you no longer have access to the app, email ",
            email,
            " from the address linked to your account. Requests are handled within 30 days.",
          ],
        ] as Segment[][],
      },
      {
        heading: "Data that is deleted",
        lines: [
          ["Your account and identity (email, name, first name, alias)."],
          [
            "All your entries: mood, sleep, questionnaires, safety plan, exercises and personal notes.",
          ],
          ["Your unlocked modules, reminders and settings."],
          ["The link with your practitioner and the notes concerning you."],
          ["All data stored on your device."],
        ] as Segment[][],
      },
      {
        heading: "Data that is retained",
        lines: [
          [
            "A technical record showing that a deletion took place (date and type of operation, with no health content) is kept in our audit log for up to 10 years, to comply with our legal obligations relating to the hosting of health data. No other data is retained after deletion.",
          ],
        ] as Segment[][],
      },
    ],
  },

};
