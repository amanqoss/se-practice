/**
 * English texts. This object defines the shape (the `Dictionary` type) that
 * kk.ts and ru.ts must match exactly: a missing key there is a compile error.
 */
export const en = {
  meta: {
    title: "Yernur Amankos — personal website",
    description: "Yernur Amankos — Information Systems student at KBTU, IT and data intern.",
  },
  ui: {
    skip: "Skip to main content",
    home: "Home",
    menu: "Menu",
    navLabel: "Main navigation",
    langLabel: "Choose language",
  },
  nav: {
    about: "About",
    education: "Education",
    experience: "Experience",
    tools: "Tools",
    contact: "Contact",
  },
  hero: {
    firstName: "Yernur",
    lastName: "Amankos",
    title: "Software Engineer",
    cta: "Contact me",
  },
  about: {
    title: "About me",
    role: "2nd year student at KBTU",
    text: "20 year old software engineer obsessed with continuous learning, and turning complex ideas into innovative digital products.",
    photoAlt: "Photo of Yernur Amankos",
  },
  education: {
    title: "Education",
    kbtu: {
      name: "Kazakh-British Technical University",
      meta: "Bachelor’s Degree in Information Systems. September 2025 - June 2028",
    },
    college: {
      name: "APEC PetroTechnic Higher College",
      meta: "Associate’s Degree in Computer Systems and Software Engineering. September 2021 - June 2025",
    },
  },
  experience: {
    title: "Experience",
    techLabel: "Tools & Technologies",
    norsec: {
      company: "Norsec Delta Projects",
      role: "IT Specialist Intern: Apr 2024 - May 2024",
      points: [
        "Installed, configured, and troubleshot enterprise software applications across employee workstations to minimize operational downtime.",
        "Maintained and updated operating systems (Windows/Linux), resolving hardware, peripheral, and basic network connectivity issues.",
        "Provided day-to-day technical support and user account administration, ensuring smooth IT operations across internal teams.",
      ],
      tech: ["Windows OS", "Linux", "Active Directory", "Microsoft 365"],
    },
  },
  tools: {
    title: "Tools",
    text: "Technologies I work with.",
  },
  contact: {
    title: "Contact me",
    lines: ["Let’s get in touch.", "Feel free to contact me. I try to reach back to you soon."],
    button: "Email me",
  },
  footer: {
    socials: "Social links",
  },
};

export type Dictionary = typeof en;
