import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'aboutHeadline',
      type: 'string',
      description: 'Use *word* around a word to italicize it (e.g. Wichita’s *scrappiest* design shop.)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'aboutLeadParagraphs',
      title: 'Left Column Paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 3})],
    }),
    defineField({
      name: 'pullQuote',
      type: 'string',
    }),
    defineField({
      name: 'aboutRightParagraphs',
      title: 'Middle Column Paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 3})],
    }),
    defineField({
      name: 'stats',
      type: 'array',
      of: [defineArrayMember({type: 'statItem'})],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'servicesHeadline',
      type: 'string',
    }),
    defineField({
      name: 'servicesSubhead',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'servicesCallout',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'secondaryServicesLabel',
      type: 'string',
      initialValue: 'Additional Creative Capabilities',
    }),
    defineField({
      name: 'portfolioHeadline',
      type: 'string',
      initialValue: 'Selected Work',
    }),
    defineField({
      name: 'portfolioSubhead',
      type: 'string',
    }),
    defineField({
      name: 'featuredProjects',
      title: 'Featured Case Studies',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})],
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: 'archiveNote',
      type: 'string',
    }),
    defineField({
      name: 'seo',
      type: 'seo',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Home Page'}
    },
  },
})
