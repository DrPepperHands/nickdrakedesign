import {defineArrayMember, defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

export const linksPageType = defineType({
  name: 'linksPage',
  title: 'Links Page',
  type: 'document',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'displayName',
      type: 'string',
      initialValue: 'Nick Drake Design',
    }),
    defineField({
      name: 'bio',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'links',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'sublabel', type: 'string'}),
            defineField({name: 'url', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'group',
              type: 'string',
              options: {
                list: ['Featured', 'Work & Services', 'Socials & Accounts'],
              },
            }),
            defineField({
              name: 'highlight',
              type: 'string',
              initialValue: 'default',
              options: {
                list: [
                  {title: 'Default Cream', value: 'default'},
                  {title: 'Yellow Highlight', value: 'yellow'},
                  {title: 'Blue Accent', value: 'blue'},
                ],
                layout: 'radio',
              },
            }),
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'url',
            },
          },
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
      return {title: 'Links Page'}
    },
  },
})
