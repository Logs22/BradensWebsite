export default {
  name: 'travelPage',
  title: 'Travel Page Header',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Travel Page Heading',
      type: 'string',
      description: 'The main heading at the top of the Travel page (e.g., "Travel Photography").',
      initialValue: 'Travel Photography',
    },
    {
      name: 'subtitle',
      title: 'Travel Page Subheading / Description',
      type: 'text',
      rows: 3,
      description: 'The descriptive intro text beneath the heading on the Travel page.',
      initialValue: 'Moments, landscapes, and stories captured along the way.',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Travel Page Header',
        subtitle: subtitle || 'Travel page heading & description',
      }
    },
  },
}
