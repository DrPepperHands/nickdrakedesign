import {defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons/Tag'

export const pricingAddOnType = defineType({
  name: 'pricingAddOn',
  title: 'Pricing Add-On',
  type: 'object',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'notes',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'price',
    },
  },
})
