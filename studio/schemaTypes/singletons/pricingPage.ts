import {defineArrayMember, defineField, defineType} from 'sanity'
import {CreditCardIcon} from '@sanity/icons/CreditCard'

export const pricingPageType = defineType({
  name: 'pricingPage',
  title: 'Pricing Page',
  type: 'document',
  icon: CreditCardIcon,
  fields: [
    defineField({
      name: 'headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subhead',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'auditCreditNote',
      title: 'Audit Credit Callout',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'addOns',
      title: 'Design & Strategy Add-Ons',
      type: 'array',
      of: [defineArrayMember({type: 'pricingAddOn'})],
    }),
    defineField({
      name: 'hourlyRateNote',
      type: 'string',
    }),
    defineField({
      name: 'faqs',
      title: 'Pricing FAQs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'question', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'answer', type: 'text', rows: 3}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'seo',
      type: 'seo',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Pricing Page'}
    },
  },
})
