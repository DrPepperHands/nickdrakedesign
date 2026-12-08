import {defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Portfolio Project',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Project Title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}, validation: (r) => r.required()}),
    defineField({name: 'client', title: 'Client Name', type: 'string'}),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Web Design', value: 'web-design'},
          {title: 'Branding & Logos', value: 'branding'},
          {title: 'SEO & Digital Marketing', value: 'marketing'},
        ],
      },
    }),
    defineField({name: 'tags', title: 'Tags', type: 'array', of: [{type: 'string'}], options: {layout: 'tags'}}),
    defineField({name: 'coverImage', title: 'Cover Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'summary', title: 'Short Summary', type: 'text', rows: 3}),
    defineField({name: 'gallery', title: 'Project Gallery', type: 'array', of: [{type: 'image'}]}),
  ],
})