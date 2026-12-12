import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'brandName',
      type: 'string',
      initialValue: 'Nick Drake Design',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'domain',
      type: 'string',
      initialValue: 'youlookcool.org',
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      initialValue: 'Kick-a** creative. Smart-a** strategy. No agency BS.',
    }),
    defineField({
      name: 'editionLabel',
      type: 'string',
      initialValue: 'Established 2015 · Nick Drake Design · Wichita, Kansas',
    }),
    defineField({
      name: 'headerCta',
      title: 'Header Pill CTA',
      type: 'cta',
    }),
    defineField({
      name: 'topTickerItems',
      title: 'Top Ticker Items',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'footerTickerItems',
      title: 'Footer Ticker Items',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'contactEmail',
      type: 'string',
      initialValue: 'hello@youlookcool.org',
    }),
    defineField({
      name: 'contactPhone',
      type: 'string',
      initialValue: '(316) 670-3842',
    }),
    defineField({
      name: 'location',
      type: 'string',
      initialValue: 'Wichita, Kansas',
    }),
    defineField({
      name: 'behanceUrl',
      title: 'Behance Portfolio URL',
      type: 'url',
      initialValue: 'https://www.behance.net/ndd',
    }),
    defineField({
      name: 'footerHeadline',
      type: 'string',
      initialValue: "Let's make something really cool.",
    }),
    defineField({
      name: 'footerBody',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'footerCtaTitle',
      type: 'string',
      initialValue: 'Start a project',
    }),
    defineField({
      name: 'footerCtaDescription',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'footerCtaButton',
      type: 'cta',
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default SEO',
      type: 'seo',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Site Settings'}
    },
  },
})
