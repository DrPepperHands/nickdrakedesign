import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

export const ctaType = defineType({
  name: 'cta',
  title: 'Call to Action',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'URL or Path',
      type: 'string',
      description: 'Use a relative path like /contact or a full URL like https://behance.net/ndd',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'variant',
      type: 'string',
      initialValue: 'yellow',
      options: {
        list: [
          {title: 'Yellow Pill', value: 'yellow'},
          {title: 'Blue Pill', value: 'blue'},
          {title: 'Ink Outline', value: 'outline'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'isExternal',
      title: 'Open in new tab',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
