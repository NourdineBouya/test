export default {
    name: 'game',
    type: 'document',
    title: 'Game',
    fields: [
      {
        name: 'title',
        type: 'string',
        title: 'Title',
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: 'slug',
        type: 'slug',
        title: 'Slug',
        options: {
          source: 'title',
          maxLength: 96,
        },
        validation: (Rule: { required: () => any; }) => Rule.required(),
      },
      {
        name: 'description',
        type: 'text',
        title: 'Description',
      },
      {
        name: 'image',
        type: 'image',
        title: 'Image',
        options: {
          hotspot: true,
        },
      },
      {
        name: 'url',
        type: 'url',
        title: 'Game URL',
        validation: (Rule: { uri: (arg0: { scheme: string[]; }) => any; }) => Rule.uri({
          scheme: ['http', 'https'],
        }),
      },
    ],
  }
  