export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fieldsets: [
    {
      name: 'french',
      title: 'Français (FR)',
      description: 'French versions shown when the site is switched to FR. Leave empty to fall back to English.',
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'featured',
      title: 'Featured (pin to top)',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Controls display position. Higher numbers show first.',
      initialValue: async (_, {getClient}) => {
        const client = getClient({apiVersion: '2023-01-01'})
        const maxOrder = await client.fetch(`*[_type == "project"] | order(order desc)[0].order`)
        return (maxOrder || 0) + 1
      },
      validation: (Rule) => Rule.required().integer().min(1),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Full-Stack', value: 'full-stack' },
          { title: 'Frontend', value: 'frontend' },
          { title: 'Tool', value: 'tool' },
          { title: 'Backend', value: 'backend' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'shortDescription',
      title: 'Short Description (shown on card)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required().max(120),
    },
    {
      name: 'problem',
      title: 'Problem it solved',
      type: 'text',
      rows: 3,
      description: 'What pain or need did this project address?',
    },
    {
      name: 'myRole',
      title: 'My Role',
      type: 'string',
      description: 'e.g. Solo developer, Team lead, Frontend only',
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g. 3 weeks, 2 months',
    },
    {
      name: 'outcome',
      title: 'Outcome / Result',
      type: 'text',
      rows: 2,
      description: 'Measurable result if any. e.g. Used by 50+ users.',
    },
    {
      name: 'shortDescription_fr',
      title: 'Short Description (FR)',
      type: 'text',
      rows: 2,
      fieldset: 'french',
      validation: (Rule) => Rule.max(120),
    },
    {
      name: 'problem_fr',
      title: 'Problem it solved (FR)',
      type: 'text',
      rows: 3,
      fieldset: 'french',
    },
    {
      name: 'myRole_fr',
      title: 'My Role (FR)',
      type: 'string',
      fieldset: 'french',
    },
    {
      name: 'duration_fr',
      title: 'Duration (FR)',
      type: 'string',
      fieldset: 'french',
    },
    {
      name: 'outcome_fr',
      title: 'Outcome / Result (FR)',
      type: 'text',
      rows: 2,
      fieldset: 'french',
    },
    {
      name: 'techStack',
      title: 'Tech Stack',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },
    {
      name: 'screenshots',
      title: 'Screenshots',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description: 'First image is used as the card thumbnail.',
    },
    {
      name: 'liveUrl',
      title: 'Live Demo URL',
      type: 'url',
    },
    {
      name: 'githubUrl',
      title: 'GitHub URL',
      type: 'url',
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'screenshots.0' },
  },
}
