import { BulkPhotosInput } from '../components/BulkPhotosInput'

export default {
  name: 'travelImage',
  title: 'Travel Photos',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Trip / Location Title',
      type: 'string',
      description: 'A brief title or destination name (e.g., "Banff National Park", "Amalfi Coast", "Iceland Road Trip").',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category / Medium',
      type: 'string',
      description: 'Optional category to organize your travel photos.',
      initialValue: 'travel',
      options: {
        list: [
          { title: 'Travel (General)', value: 'travel' },
          { title: 'Digital', value: 'digital' },
          { title: '35mm Film', value: '35mm' },
          { title: '120 Medium Format', value: '120' },
          { title: 'Landscape', value: 'landscape' },
          { title: 'Street', value: 'street' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'photos',
      title: 'Photos (Bulk Drag & Drop)',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'caption',
              title: 'Caption / Location (Optional)',
              type: 'string',
              description: 'Optional caption or location note for this photo.',
            },
          ],
        },
      ],
      options: {
        layout: 'grid',
      },
      components: {
        input: BulkPhotosInput,
      },
      description: 'Drag & drop multiple photos from your folder to bulk upload! Use Clear All or Select to Delete to manage photos.',
    },
    {
      name: 'image',
      title: 'Single Photograph (Optional)',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Optional: Use this if you are uploading only a single photograph instead of a batch.',
    },
    {
      name: 'caption',
      title: 'Caption (Optional)',
      type: 'string',
      description: 'An optional short caption to display under the photo.',
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'image',
      photos: 'photos',
    },
    prepare({ title, category, media, photos }) {
      const categoryMap = {
        travel: 'Travel',
        digital: 'Digital',
        '35mm': '35mm Film',
        '120': '120 Medium Format',
        landscape: 'Landscape',
        street: 'Street',
      }
      const categoryLabel =
        (category && categoryMap[category.toLowerCase()]) ||
        (category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Travel')
      const count = photos ? photos.length : 0
      const countLabel = count > 0 ? ` (${count} photo${count === 1 ? '' : 's'})` : ''
      const firstMedia = media || (photos && photos[0])
      return {
        title: title || 'Untitled Travel Photo',
        subtitle: `${categoryLabel}${countLabel}`,
        media: firstMedia,
      }
    },
  },
}
