import { User, Post, Comment, Like } from '@prisma/client'

// Extended types with relations
export type UserWithPosts = User & {
  posts: Post[]
}

export type UserWithComments = User & {
  comments: Comment[]
}

export type PostWithAuthor = Post & {
  author: User
}

export type PostWithAuthorAndComments = Post & {
  author: User
  comments: (Comment & {
    author: User
  })[]
  _count: {
    likes: number
    comments: number
  }
}

export type CommentWithAuthor = Comment & {
  author: User
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Form types
export interface LoginFormData {
  email: string
  password: string
}

export interface SignUpFormData {
  name: string
  email: string
  username: string
  password: string
  confirmPassword: string
}

export interface CreatePostFormData {
  title: string
  content: string
  published: boolean
}

export interface UpdateProfileFormData {
  name: string
  bio: string
  avatar?: string
}

// Session types
export interface SessionUser {
  id: string
  email: string
  username: string
  name?: string
  avatar?: string
  verified: boolean
}

// Component props types
export interface LayoutProps {
  children: React.ReactNode
}

export interface PostCardProps {
  post: PostWithAuthor
}

export interface CommentProps {
  comment: CommentWithAuthor
  postId: string
}

export interface UserProfileProps {
  user: UserWithPosts
}