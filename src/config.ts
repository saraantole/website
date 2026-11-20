//-- SITE SETTINGS -----
export const SITE_TITLE = "Sara Antole";
export const SITE_SHORT_TITLE = "SA"; // Used as logo text in header, footer, and splash screen
export const SITE_DESCRIPTION =
  "Sara Antole is an AI product engineer who helps businesses get measurable results from AI, and keep the judgment and craft that make their work theirs.";
export const SITE_URL = "https://saraantole.vercel.app";
export const SITE_LANGUAGE = "en_US";
export const SITE_ICON = "favicon.png";
export const SITE_OG_IMAGE = "/og-image.png";
export const AUTHOR = "Sara Antole";

// -- THEME SETTINGS -----
export const COLORS = {
  lightTheme: {
    primary: "#000000",
    tertiary: "#ECECEC",
    text: "#1F1F1F",
    subtext: "#555555",
    background: "#F8F8F8",
    card: "#FFFFFF",
    scrollBar: "rgba(0, 0, 0, 0.5)",
    boxShadow: "rgba(0, 0, 0, 0.16)",
    boxShadowHover: "rgba(0, 0, 0, 0.32)",
  },
};

//-- BLOG SETTINGS -----
export const SUBSTACK_URL = "https://saraantole.substack.com";
export const SUBSTACK_RSS_FEED = `${SUBSTACK_URL}/feed`;

//-- SOCIAL MEDIA SETTINGS -----
export const SOCIAL_MEDIA = [
  {
    name: "Linkedin",
    url: "https://www.linkedin.com/in/sara-antole/",
  },
  {
    name: "Github",
    url: "https://github.com/saraantole",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/saraantole/",
  },
];

//-- NAVIGATION SETTINGS -----
export const NAV_LINKS = {
  menu: [
    {
      name: "Home",
      url: "/",
    },
    {
      name: "About",
      url: "/about",
    },
    {
      name: "Blog",
      url: "/blog",
    },
  ],
  button: {
    name: "Contact",
    url: "/contact",
  },
};
