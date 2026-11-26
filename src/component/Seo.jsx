
import { Helmet } from "react-helmet-async";
import kenfat from "../assets/kenfat2.jpg"
const Seo=({
  title,
  description,
  

}) => {
   const siteName = "kenfat Schools";
const url= ""
   const fullTitle = title ? ` ${siteName} | ${title}  ` : siteName;
 
    return (
      <Helmet>
        <title>{fullTitle}</title>
        <meta name="theme-color" content="#e9d926" />
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="kenfat schools,schools,secondary school,primary school, labora school,education,waec school"
        />
        <link rel="icon" type="image/png" href={kenfat} />
        <meta
          name="robots"
          content={"index, follow"}
        />

        {url && <link rel="canonical" href={url} />}

        {/* Open Graph */}
        <meta property="og:title" content={fullTitle} />

        <meta property="og:description" content={description} />

        <meta property="og:type" content={`website`} />

        {url && <meta property="og:url" content={url} />}

        <meta property="og:image" content={kenfat} />

        <meta property="og:site_name" content={siteName} />

        {/* Twitter/X */}
        <meta name="twitter:card" content="Kenfat_Schools_summary_website" />

        <meta name="twitter:title" content={fullTitle} />

        <meta name="twitter:description" content={description} />

        <meta name="twitter:image" content={kenfat} />
      </Helmet>
    );
};

export default Seo