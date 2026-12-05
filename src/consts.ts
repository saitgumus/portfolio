export const SITE_TITLE = "Sait Gumus";
export const SITE_URL = "https://www.saitgumus.com";

/** Branded job title shown in hero / meta / JSON-LD. */
export const JOB_TITLE = "Software Engineer";

export const SITE_DESCRIPTION = `${JOB_TITLE} — capital markets & securities infrastructure, cloud-native systems, and end-to-end product delivery.`;

/** Default Open Graph / Twitter image (1200×630). Replace `public/og-default.png` with a designed asset. */
export const DEFAULT_OG_IMAGE = "/og-default.png";

export const PERSON = {
  name: "Sait Gumus",
  jobTitle: JOB_TITLE,
  worksFor: "MKK",
  url: SITE_URL,
} as const;
