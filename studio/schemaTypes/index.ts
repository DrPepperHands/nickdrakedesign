import {projectType} from './project'
import {serviceType} from './service'
import {caseStudyImageType} from './objects/caseStudyImage'
import {ctaType} from './objects/cta'
import {pricingAddOnType} from './objects/pricingAddOn'
import {processStepType} from './objects/processStep'
import {seoType} from './objects/seo'
import {statItemType} from './objects/statItem'
import {aboutPageType} from './singletons/aboutPage'
import {contactPageType} from './singletons/contactPage'
import {homePageType} from './singletons/homePage'
import {linksPageType} from './singletons/linksPage'
import {pricingPageType} from './singletons/pricingPage'
import {resumePageType} from './singletons/resumePage'
import {siteSettingsType} from './singletons/siteSettings'

export const schemaTypes = [
  // Singletons
  siteSettingsType,
  homePageType,
  aboutPageType,
  pricingPageType,
  resumePageType,
  linksPageType,
  contactPageType,

  // Collections
  projectType,
  serviceType,

  // Objects
  seoType,
  ctaType,
  statItemType,
  caseStudyImageType,
  processStepType,
  pricingAddOnType,
]
