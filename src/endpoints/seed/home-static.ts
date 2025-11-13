import type { RequiredDataFromCollectionSlug } from 'payload'

// Used for pre-seeded content so that the homepage is not empty
export const homeStatic: RequiredDataFromCollectionSlug<'pages'> = {
  slug: 'home',
  _status: 'published',
  hero: {
    type: 'highImpact',
    media: undefined,
    richText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'Study With Usman',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            tag: 'h1',
            version: 1,
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'A student-first education hub: step-by-step guides, test prep, scholarships, and university comparisons to help you get in and save money.',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            textFormat: 0,
            version: 1,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        version: 1,
      },
    },
    links: [
      { link: { type: 'custom', label: 'Admissions', url: '/admissions', appearance: 'default' } },
      { link: { type: 'custom', label: 'Scholarships', url: '/scholarships', appearance: 'outline' } },
      { link: { type: 'custom', label: 'Test Prep', url: '/test-prep', appearance: 'default' } },
      { link: { type: 'custom', label: 'Universities', url: '/universities', appearance: 'default' } },
      { link: { type: 'custom', label: 'Blog', url: '/blog', appearance: 'outline' } },
    ],
  },
  meta: {
    description:
      'Study With Usman — guides for admissions, test prep, scholarships, university comparisons, and student tips to help you succeed.',
    title: 'Study With Usman — Admissions • Scholarships • Test Prep',
  },
  title: 'Home',
  layout: [
    {
      blockName: 'Hero Media',
      blockType: 'mediaBlock',
      // no media provided by default so it will gracefully render without background
    },
    {
      blockName: 'Intro Content',
      blockType: 'content',
      columns: [
        {
          richText: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'heading',
                  children: [
                    {
                      type: 'text',
                      detail: 0,
                      format: 0,
                      mode: 'normal',
                      style: '',
                      text: 'Start your journey',
                      version: 1,
                    },
                  ],
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  tag: 'h2',
                  version: 1,
                },
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      detail: 0,
                      format: 0,
                      mode: 'normal',
                      style: '',
                      text: 'Browse step-by-step guides for admissions, review university profiles, prepare for entry tests, and find scholarships tailored to your needs.',
                      version: 1,
                    },
                  ],
                  direction: 'ltr',
                  format: '',
                  indent: 0,
                  textFormat: 0,
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              version: 1,
            },
          },
          size: 'full',
        },
      ],
    },
    {
      blockName: 'Recent Posts',
      blockType: 'archive',
      introContent: {
        root: {
          type: 'root',
          children: [
            {
              type: 'heading',
              children: [
                {
                  type: 'text',
                  text: 'Recent guides & posts',
                  version: 1,
                },
              ],
              tag: 'h3',
              direction: 'ltr',
              format: '',
              indent: 0,
              version: 1,
            },
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Helpful reads to prepare you for exams, applications, and scholarships.',
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              textFormat: 0,
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      populateBy: 'collection',
      relationTo: 'posts',
    },
    {
      blockName: 'Call to Action',
      blockType: 'cta',
      links: [
        { link: { type: 'custom', label: 'Subscribe', url: '/contact', appearance: 'default' } },
      ],
      richText: {
        root: {
          type: 'root',
          children: [
            {
              type: 'heading',
              children: [
                {
                  type: 'text',
                  text: 'Get study updates and free resources',
                  version: 1,
                },
              ],
              tag: 'h3',
              direction: 'ltr',
              format: '',
              indent: 0,
              version: 1,
            },
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Sign up to receive test tips, scholarship alerts, and curated guides.',
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              textFormat: 0,
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
    },
  ],
}
