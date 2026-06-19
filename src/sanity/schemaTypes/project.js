export const projectType = {
  name: 'project',
  title: 'Our Work Projects',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Project Name / Location',
      type: 'string',
      description: 'Example: Dinning & Living Space | DHA, Karachi',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    },
    {
      name: 'client',
      title: 'Client Name',
      type: 'string',
      description: 'Example: Mrs. Alishba',
    },
    {
      name: 'theme',
      title: 'Design Theme',
      type: 'string',
      description: 'Example: Modern Warm Minimalism',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Living Room', value: 'living-room' },
          { title: 'Bedroom', value: 'bedroom' },
          { title: 'Kitchen', value: 'kitchen' },
          { title: 'Office', value: 'office' },
          { title: 'Full Home', value: 'full-home' },
        ],
      },
    },
    {
      name: 'description',
      title: 'Project Description / Detail',
      type: 'text',
      description: 'Write about the design, tones, lighting, and materials used.',
    },
    {
      name: 'mainImage',
      title: 'Cover Image (Grid View)',
      type: 'image',
      options: { hotspot: true },
      description: 'Yeh image main portfolio grid par dikhegi.',
    },
    {
      name: 'gallery',
      title: 'Project Gallery Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description: 'Is project ki baqi saari detailed high-end images yahan upload karein.',
    },
  ]
}