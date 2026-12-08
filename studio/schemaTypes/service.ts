import {defineField, defineType} from 'sanity'

export const serviceType = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Service Name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}}),
    defineField({name: 'tagline', title: 'Short Tagline', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'deliverables', title: 'Key Deliverables', type: 'array', of: [{type: 'string'}]}),
    defineField({name: 'order', title: 'Display Order', type: 'number'}),
  ],
})