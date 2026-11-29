import { Helmet } from "react-helmet-async";
import kenfat from "../assets/kenfat2.jpg";

const SITE_URL = "https://kenfat.vercel.app";

const PAGE_PATHS = {
  home: "/",
  about: "/about",
  academics: "/academics",
  admissions: "/admissions",
  "school life": "/school-life",
  news: "/news",
  contact: "/contact",
};

const PAGE_TITLES = {
  home: "Kenfat Schools | Nursery, Primary & Secondary School in Ibeju-Lekki, Lagos",
  about: "About Kenfat Schools | Ibeju-Lekki, Lagos",
  academics: "Academic Programmes & Curriculum | Kenfat Schools",
  admissions: "School Admissions | Kenfat Schools, Ibeju-Lekki",
  "school life": "School Life & Facilities | Kenfat Schools",
  news: "School News & Events | Kenfat Schools",
  contact: "Contact Kenfat Schools | Ibeju-Lekki, Lagos",
};

const SCHOOL_DESCRIPTION =
  "Kenfat Schools in Labora, Ibeju-Lekki, Lagos provides nursery, primary and secondary education focused on academic excellence, good character and practical learning.";

const Seo = ({ title, description }) => {
  const pageKey = (title || "home").trim().toLowerCase().replace(/\\s+/g, " ");
  const pagePath = PAGE_PATHS[pageKey] || (typeof window !== "undefined" ? window.location.pathname : "/");
  const canonicalUrl = new URL(pagePath, SITE_URL).toString();
  const pageTitle = PAGE_TITLES[pageKey] || `${title || "Kenfat Schools"} | Kenfat Schools, Ibeju-Lekki, Lagos`;
  const plainDescription = (description || SCHOOL_DESCRIPTION).replace(/\\s+/g, " ").trim();
  const metaDescription = plainDescription.length > 160
    ? `${plainDescription.slice(0, 157).trimEnd()}...`
    : plainDescription;
  const imageUrl = new URL(kenfat, SITE_URL).toString();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "School",
        "@id": `${SITE_URL}/#school`,
        name: "Kenfat Schools",
        url: SITE_URL,
        description: SCHOOL_DESCRIPTION,
        logo: imageUrl,
        email: "ahmedkehinde4@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "1 Ahmed Street, off Imam Hamidu Street, via Femi Coker Drive, Labora",
          addressLocality: "Ibeju-Lekki",
          addressRegion: "Lagos",
          addressCountry: "NG",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 6.44533,
          longitude: 3.66588,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "08:00",
          closes: "15:00",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Kenfat Schools",
        inLanguage: "en-NG",
        publisher: { "@id": `${SITE_URL}/#school` },
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description: metaDescription,
        inLanguage: "en-NG",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#school` },
      },
    ],
  };

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta
        name="keywords"
        content="Kenfat Schools, school in Ibeju-Lekki, school in Labora, nursery school Lagos, primary school Ibeju-Lekki, secondary school Ibeju-Lekki, school admissions Lagos"
      />
      <meta name="author" content="Kenfat Schools" />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow, max-image-preview:large" />
      <meta name="theme-color" content="#e9d926" />
      <meta name="geo.region" content="NG-LA" />
      <meta name="geo.placename" content="Ibeju-Lekki, Lagos, Nigeria" />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en-NG" href={canonicalUrl} />

      <meta property="og:locale" content="en_NG" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content="Kenfat Schools logo" />
      <meta property="og:site_name" content="Kenfat Schools" />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
};

export default Seo;
