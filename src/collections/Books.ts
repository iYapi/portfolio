import type { CollectionConfig } from 'payload'

export const Books: CollectionConfig = {
  slug: 'books',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'image' },
      }
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'author',
      type: 'text',
      required: false,
    },
    {
      name: 'isbn',
      label: 'ISBN',
      type: 'number',
      required: false,
    },
    {
      name: 'externalUrl',
      type: 'text',
      required: false,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        {
          label: 'Done',
          value: 'done',
        },
        {
          label: 'Reading',
          value: 'Reading',
        },
        {
          label: 'Paused',
          value: 'paused',
        },
        {
          label: 'Not Started',
          value: 'not_started',
        },
      ]
    },
    {
      name: 'genre',
      type: 'select',
      hasMany: true,
      admin: {
        isClearable: true,
        isSortable: true,
      },
      options: [
        {
          label: 'Romance',
          value: 'romance',
        },
        {
          label: 'History',
          value: 'history',
        },
        {
          label: 'Self Improvement',
          value: 'self_improvement',
        },
        {
          label: 'Business',
          value: 'business',
        },
        {
          label: 'Investment',
          value: 'Investment',
        },
        {
          label: 'Manga',
          value: 'manga',
        },
        {
          label: 'Finance',
          value: 'finance',
        },
        {
          label: 'Economics',
          value: 'economics',
        },
        {
          label: 'Marketing',
          value: 'marketing',
        },
        {
          label: 'Law',
          value: 'law',
        },
        {
          label: 'Sports',
          value: 'sports',
        },
        {
          label: 'Detective',
          value: 'detective',
        },
        {
          label: 'Math',
          value: 'math',
        },
        {
          label: 'General',
          value: 'general',
        },
        {
          label: 'Sci-Fi',
          value: 'sci-fi',
        },
        {
          label: 'Politic',
          value: 'politic',
        },
        {
          label: 'Science',
          value: 'science',
        },
        {
          label: 'Physics',
          value: 'physics',
        },
        {
          label: 'Magic',
          value: 'magic',
        },
        {
          label: 'Mystery',
          value: 'mystery',
        }
      ]
    }
  ],
}
