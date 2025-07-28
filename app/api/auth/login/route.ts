import { NextRequest, NextResponse } from 'next/server'
import { validateUser } from '@/lib/auth'
import { loginSchema } from '@/lib/validation'
import { getIronSession } from 'iron-session'
import { sessionOptions } from '@/lib/session'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = loginSchema.parse(body)
    
    const user = await validateUser(validatedData.email, validatedData.password)
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    const session = await getIronSession(request, sessionOptions)
    session.user = user
    await session.save()

    return NextResponse.json({
      success: true,
      data: { user },
      message: 'Login successful'
    })
  } catch (error) {
    console.error('Login error:', error)
    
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