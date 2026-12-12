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

export const ALL_SERVICES_QUERY = defineQuery(`
  *[_type == "service"] | order(order asc){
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
    exclusions,
    timeline,
    isPrimaryOffer,
    featuredOnHome,
    order
  }
`);

export const ALL_PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(displayOrder asc){
    _id,
    title,
    "slug": slug.current,
    client,
    year,
    industry,
    liveUrl,
    category,
    tags,
    featured,
    displayOrder,
    summary,
    coverImage{
      asset,
      hotspot,
      crop,
      alt
    }
  }
`);

export const PROJECT_SLUGS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]{
    "slug": slug.current
  }
`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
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
    problem,
    solution,
    coverImage{
      asset,
      hotspot,
      crop,
      alt
    },
    processSteps[]{
      _key,
      stepTitle,
      summary,
      images[]{
        _key,
        alt,
        caption,
        image{
          asset,
          hotspot,
          crop
        }
      }
    },
    gallery[]{
      _key,
      alt,
      caption,
      image{
        asset,
        hotspot,
        crop
      }
    },
    servicesUsed[]->{
      _id,
      title,
      "slug": slug.current,
      startingPrice
    },
    seo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_id == "aboutPage"][0]{
    headline,
    intro,
    body,
    portrait{
      alt,
      caption,
      image{
        asset,
        hotspot,
        crop
      }
    },
    principles[]{
      _key,
      title,
      description
    },
    industries,
    seo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const PRICING_PAGE_QUERY = defineQuery(`
  *[_id == "pricingPage"][0]{
    headline,
    subhead,
    auditCreditNote,
    addOns[]{
      _key,
      name,
      price,
      notes
    },
    hourlyRateNote,
    faqs[]{
      _key,
      question,
      answer
    },
    seo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const RESUME_PAGE_QUERY = defineQuery(`
  *[_id == "resumePage"][0]{
    fullName,
    roleTitle,
    summary,
    pdfUrl,
    experience[]{
      _key,
      role,
      company,
      period,
      location,
      highlights
    },
    toolCategories[]{
      _key,
      category,
      tools
    },
    education[]{
      _key,
      degree,
      institution,
      year
    },
    seo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const LINKS_PAGE_QUERY = defineQuery(`
  *[_id == "linksPage"][0]{
    displayName,
    bio,
    links[]{
      _key,
      label,
      sublabel,
      url,
      group,
      highlight
    },
    seo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export const CONTACT_PAGE_QUERY = defineQuery(`
  *[_id == "contactPage"][0]{
    headline,
    intro,
    expectations,
    seo{
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`);

export async function getSiteSettings() {
  return await sanityClient.fetch(SITE_SETTINGS_QUERY);
}

export async function getHomePage() {
  return await sanityClient.fetch(HOME_PAGE_QUERY);
}

export async function getAllServices() {
  return await sanityClient.fetch(ALL_SERVICES_QUERY);
}

export async function getAllProjects() {
  return await sanityClient.fetch(ALL_PROJECTS_QUERY);
}

export async function getProjectBySlug(slug: string) {
  return await sanityClient.fetch(PROJECT_BY_SLUG_QUERY, { slug });
}

export async function getAboutPage() {
  return await sanityClient.fetch(ABOUT_PAGE_QUERY);
}

export async function getPricingPage() {
  return await sanityClient.fetch(PRICING_PAGE_QUERY);
}

export async function getResumePage() {
  return await sanityClient.fetch(RESUME_PAGE_QUERY);
}

export async function getLinksPage() {
  return await sanityClient.fetch(LINKS_PAGE_QUERY);
}

export async function getContactPage() {
  return await sanityClient.fetch(CONTACT_PAGE_QUERY);
}
