import { NextRequest, NextResponse } from 'next/server'
import { createUser, getUserByEmail, getUserByUsername } from '@/lib/auth'
import { signUpSchema } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = signUpSchema.parse(body)
    
    // Check if user already exists
    const existingUserByEmail = await getUserByEmail(validatedData.email)
    if (existingUserByEmail) {
      return NextResponse.json(
        { success: false, error: 'Email already registered' },
        { status: 400 }
      )
    }
    
    const existingUserByUsername = await getUserByUsername(validatedData.username)
    if (existingUserByUsername) {
      return NextResponse.json(
        { success: false, error: 'Username already taken' },
        { status: 400 }
      )
    }
    
    const user = await createUser({
      email: validatedData.email,
      username: validatedData.username,
      password: validatedData.password,
      name: validatedData.name,
    })
    
    return NextResponse.json({
      success: true,
      data: { user },
      message: 'User created successfully'
    })
  } catch (error) {
    console.error('Signup error:', error)
    
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}