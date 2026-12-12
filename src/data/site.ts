import journal from "./journal.json";
import content from "./content/site.json";
import home from "./content/home.json";
import pages from "./content/pages.json";

export const site = {
  name: content.name,
  title: content.title,
  description: content.description,
  url: "https://www.sapientjournal.com",
  email: content.email,
  logo: content.logo,
  submitFormUrl: journal.cycle.formUrl,
  flyerUrl: journal.cycle.flyerUrl,
  flyerImage: journal.cycle.flyerImage,
  credit: content.credit,
};

/** Matches the original Wix menu. Links are fixed; labels are edited in the
 *  CMS under Website design → Site-wide. */
export const nav = [
  { href: "/#about", label: content.nav.about },
  { href: "/journal", label: content.nav.journal },
  { href: "/#submit", label: content.nav.submit },
  { href: "/editorial-board", label: content.nav.board },
  { href: "/hominin-hub", label: content.nav.hub },
  { href: "/#contact", label: content.nav.contact },
];

export { home, pages };

/** Text from the CMS → safe HTML: escapes everything, then turns *word* into
 *  italics and line breaks into <br />. */
export function inline(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\*([^*\n]+)\*/g, "<i>$1</i>")
    .replace(/\r?\n/g, "<br />");
}

export const cycle = journal.cycle;
export const volumes = journal.volumes;
