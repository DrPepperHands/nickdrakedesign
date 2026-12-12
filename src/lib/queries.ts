import { defineQuery } from 'groq';
import { sanityClient } from 'sanity:client';

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings"][0]{
    brandName,
    domain,
    tagline,
    editionLabel,
    headerCta{
      label,
      href,
      variant,
      isExternal
    },
    topTickerItems,
    footerTickerItems,
    contactEmail,
    contactPhone,
    location,
    behanceUrl,
    footerHeadline,
    footerBody,
    footerCtaTitle,
    footerCtaDescription,
    footerCtaButton{
      label,
      href,
      variant,
      isExternal
    },
    defaultSeo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_id == "homePage"][0]{
    aboutHeadline,
    aboutLeadParagraphs,
    pullQuote,
    aboutRightParagraphs,
    stats[]{
      _key,
      value,
      label
    },
    servicesHeadline,
    servicesSubhead,
    servicesCallout,
    secondaryServicesLabel,
    portfolioHeadline,
    portfolioSubhead,
    featuredProjects[]->{
      _id,
      title,
      "slug": slug.current,
      client,
      year,
      industry,
      liveUrl,
      category,
      tags,
      summary,
      coverImage{
        asset,
        hotspot,
        crop,
        alt
      }
    },
    archiveNote,
    seo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const HOME_SERVICES_QUERY = defineQuery(`
  *[_type == "service" && featuredOnHome == true] | order(order asc){
    _id,
    title,
    "slug": slug.current,
    category,
    tagline,
    startingPrice,
    priceRange,
    bestFor,
    description,
    deliverables,
    timeline,
    isPrimaryOffer,
    order
  }
`);

export async function getSiteSettings() {
  return await sanityClient.fetch(SITE_SETTINGS_QUERY);
}

export async function getHomePage() {
  return await sanityClient.fetch(HOME_PAGE_QUERY);
}

export async function getHomeServices() {
  return await sanityClient.fetch(HOME_SERVICES_QUERY);
}
