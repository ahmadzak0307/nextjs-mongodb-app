import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { PostWithAuthor } from '@/types'

async function getPosts(): Promise<PostWithAuthor[]> {
  const posts = await prisma.post.findMany({
    where: { published: true },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          username: true,
          avatar: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
  })
  
  return posts
}

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to Our Blog
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          A modern blog platform built with Next.js, TypeScript, Prisma, and PostgreSQL
        </p>
        <div className="space-x-4">
          <Link 
            href="/sign-up" 
            className="btn-primary"
          >
            Get Started
          </Link>
          <Link 
            href="/feed" 
            className="btn-outline"
          >
            Browse Posts
          </Link>
        </div>
      </div>

      {posts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Latest Posts</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="card">
                <div className="card-header">
                  <h3 className="card-title text-lg">
                    <Link 
                      href={`/post/${post.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="card-description line-clamp-3">
                    {post.content.substring(0, 150)}...
                  </p>
                </div>
                <div className="card-footer">
                  <div className="flex items-center space-x-2">
                    {post.author.avatar && (
                      <img
                        src={post.author.avatar}
                        alt={post.author.name || post.author.username}
                        className="w-8 h-8 rounded-full"
                      />
                    )}
                    <div>
                      <p className="text-sm font-medium">
                        {post.author.name || post.author.username}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="text-center">
        <Link 
          href="/feed" 
          className="btn-primary"
        >
          View All Posts
        </Link>
      </div>
    </div>
  )
}