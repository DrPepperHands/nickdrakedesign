import {defineArrayMember, defineField, defineType} from 'sanity'
import {OlistIcon} from '@sanity/icons/Olist'

export const processStepType = defineType({
  name: 'processStep',
  title: 'Process Step',
  type: 'object',
  icon: OlistIcon,
  fields: [
    defineField({
      name: 'stepTitle',
      title: 'Step Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      type: 'array',
      of: [defineArrayMember({type: 'caseStudyImage'})],
    }),
  ],
  preview: {
    select: {
      title: 'stepTitle',
      subtitle: 'summary',
      media: 'images.0.image',
    },
  },
})
