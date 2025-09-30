# Blog Content Dashboard

![App Preview](https://imgix.cosmicjs.com/dcad6640-9e02-11f0-bba7-d56988718db7-photo-1461749280684-dccba630e2f6-1759239553400.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A powerful React dashboard for managing your blog content with full CRUD capabilities, built with Next.js 15 and Cosmic CMS.

## Features

- 📝 **Complete Content Management** - Create, read, update, and delete posts, authors, and categories
- 🔍 **Advanced Filtering** - Search and filter content by multiple criteria
- 📊 **Statistics Overview** - Dashboard with content counts and recent activity
- 🖼️ **Image Management** - Upload and optimize images with imgix
- ✍️ **Rich Text Editor** - Markdown editor with live preview
- 🔗 **Relationship Management** - Link posts to authors and categories visually
- 📱 **Responsive Design** - Works seamlessly on all devices
- ⚡ **Real-time Updates** - Instant synchronization with Cosmic CMS

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68dbdd251df94af144a25f0b&clone_repository=68dbde6d1df94af144a25f31)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a blog with posts, authors, and categories"

### Code Generation Prompt

> "Create a React dashboard that displays and manages my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **React Markdown** - Markdown rendering
- **React Syntax Highlighter** - Code syntax highlighting

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd blog-dashboard
```

2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Content

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all posts with related content
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Get a single post
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'post-slug' })
  .depth(1)
```

### Creating Content

```typescript
const { object: newPost } = await cosmic.objects.insertOne({
  type: 'posts',
  title: 'My New Post',
  metadata: {
    title: 'My New Post',
    content: 'Post content here...',
    author: authorId,
    category: categoryId
  }
})
```

### Updating Content

```typescript
await cosmic.objects.updateOne(postId, {
  metadata: {
    title: 'Updated Title'
  }
})
```

### Deleting Content

```typescript
await cosmic.objects.deleteOne(postId)
```

## Cosmic CMS Integration

This dashboard uses the Cosmic SDK to interact with your content. All data is stored in your Cosmic bucket with the following structure:

- **Posts**: Blog posts with title, content, featured image, author, and category
- **Authors**: Author profiles with name, bio, profile photo, and email
- **Categories**: Content categories with name and description

The dashboard uses `depth=1` to automatically fetch related content (authors and categories) with posts, eliminating the need for separate queries.

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the "Deploy" button above
2. Connect your GitHub repository
3. Add your environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Environment Variables

Make sure to set these environment variables in your deployment platform:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Dashboard home
│   ├── posts/              # Posts management
│   ├── authors/            # Authors management
│   └── categories/         # Categories management
├── components/
│   ├── Dashboard/          # Dashboard components
│   ├── Posts/              # Post management components
│   ├── Authors/            # Author management components
│   ├── Categories/         # Category management components
│   └── Shared/             # Shared components
├── lib/
│   └── cosmic.ts           # Cosmic SDK configuration
├── types.ts                # TypeScript type definitions
└── public/                 # Static assets
```

<!-- README_END -->