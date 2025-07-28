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
  })
  
  return posts
}

export default async function FeedPage() {
  const posts = await getPosts()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Blog Feed</h1>
        <p className="text-muted-foreground">
          Discover the latest posts from our community
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">No posts yet</h2>
          <p className="text-muted-foreground mb-6">
            Be the first to share your thoughts with the community!
          </p>
          <Link href="/create-post" className="btn-primary">
            Create Your First Post
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="card hover:shadow-lg transition-shadow">
              <div className="card-header">
                <h2 className="card-title text-lg">
                  <Link 
                    href={`/post/${post.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="card-description line-clamp-3">
                  {post.content.substring(0, 150)}...
                </p>
              </div>
              <div className="card-footer">
                <div className="flex items-center justify-between w-full">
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
                  <Link 
                    href={`/post/${post.slug}`}
                    className="btn-ghost text-sm"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}