import type {StructureBuilder, StructureResolver} from 'sanity/structure'
import {CogIcon} from '@sanity/icons/Cog'
import {HomeIcon} from '@sanity/icons/Home'
import {UserIcon} from '@sanity/icons/User'
import {CreditCardIcon} from '@sanity/icons/CreditCard'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {LinkIcon} from '@sanity/icons/Link'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {ProjectsIcon} from '@sanity/icons/Projects'
import {BoltIcon} from '@sanity/icons/Bolt'
import type {ComponentType} from 'react'

const SINGLETON_TYPES = [
  'siteSettings',
  'homePage',
  'aboutPage',
  'pricingPage',
  'resumePage',
  'linksPage',
  'contactPage',
]

function singletonItem(
  S: StructureBuilder,
  typeName: string,
  title: string,
  icon: ComponentType,
) {
  return S.listItem()
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(typeName).documentId(typeName).title(title))
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Nick Drake Design')
    .items([
      singletonItem(S, 'siteSettings', 'Site Settings', CogIcon),
      S.divider(),
      singletonItem(S, 'homePage', 'Home Page', HomeIcon),
      singletonItem(S, 'aboutPage', 'About Page', UserIcon),
      singletonItem(S, 'pricingPage', 'Pricing Page', CreditCardIcon),
      singletonItem(S, 'resumePage', 'Resume Page', DocumentTextIcon),
      singletonItem(S, 'linksPage', 'Links Page', LinkIcon),
      singletonItem(S, 'contactPage', 'Contact Page', EnvelopeIcon),
      S.divider(),
      S.documentTypeListItem('project').title('Portfolio Projects').icon(ProjectsIcon),
      S.documentTypeListItem('service').title('Services & Packages').icon(BoltIcon),
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !SINGLETON_TYPES.includes(listItem.getId() ?? '') &&
          !['project', 'service'].includes(listItem.getId() ?? ''),
      ),
    ])
