import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

export const resumePageType = defineType({
  name: 'resumePage',
  title: 'Resume Page',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'fullName',
      type: 'string',
      initialValue: 'Nick Drake',
    }),
    defineField({
      name: 'roleTitle',
      type: 'string',
      initialValue: 'Multi-Disciplinary Creative Director & Senior Web Designer',
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'pdfUrl',
      title: 'Resume PDF URL',
      type: 'url',
    }),
    defineField({
      name: 'experience',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'role', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'company', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'period', type: 'string'}),
            defineField({name: 'location', type: 'string'}),
            defineField({
              name: 'highlights',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'toolCategories',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'category', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'tools',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'education',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'degree', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'institution', type: 'string'}),
            defineField({name: 'year', type: 'string'}),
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
      return {title: 'Resume Page'}
    },
  },
})
