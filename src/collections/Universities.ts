import type { CollectionConfig } from 'payload'

import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { slugField } from 'payload'

export const Universities: CollectionConfig<'universities'> = {
  slug: 'universities',
  access: {
    create: authenticated,
    update: authenticated,
    delete: authenticated,
    read: anyone,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'location', 'updatedAt'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slugField(),
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'overview',
      type: 'richText',
      admin: {
        description: 'Short overview of the university',
      },
      // Use the project's lexical editor default for consistency
      editor: lexicalEditor(),
    },
    {
      name: 'programs',
      type: 'array',
      fields: [
        {
          name: 'program',
          type: 'text',
        },
      ],
    },
    {
      name: 'admissionCriteria',
      type: 'richText',
      editor: lexicalEditor(),
    },
    {
      name: 'feeStructure',
      type: 'richText',
      editor: lexicalEditor(),
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}

export default Universities
