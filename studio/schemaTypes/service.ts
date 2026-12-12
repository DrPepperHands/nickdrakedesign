import {defineArrayMember, defineField, defineType} from 'sanity'
import {BoltIcon} from '@sanity/icons/Bolt'

export const serviceType = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: BoltIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Service Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
    }),
    defineField({
      name: 'category',
      type: 'string',
      initialValue: 'web-design',
      options: {
        list: [
          {title: 'Website Audit (SEO + AEO)', value: 'web-audit'},
          {title: 'Website Design & Build', value: 'web-design'},
          {title: 'Monthly Care Plan', value: 'care-plan'},
          {title: 'Secondary Creative Service', value: 'secondary'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Short Tagline',
      type: 'string',
    }),
    defineField({
      name: 'startingPrice',
      title: 'Display Price',
      type: 'string',
      description: 'Example: $1,495, From $2,995, $149/month',
    }),
    defineField({
      name: 'priceRange',
      title: 'Typical Range',
      type: 'string',
      description: 'Optional full scope range (e.g. $1,200–$1,800)',
    }),
    defineField({
      name: 'bestFor',
      title: 'Best For',
      type: 'string',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'deliverables',
      title: 'Key Deliverables',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'exclusions',
      title: 'Excluded Unless Quoted',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'timeline',
      type: 'string',
      description: 'Example: 7–10 business days, 14–21 business days',
    }),
    defineField({
      name: 'isPrimaryOffer',
      title: 'Flagship / Primary Offer',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featuredOnHome',
      title: 'Show on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'startingPrice',
    },
  },
})
