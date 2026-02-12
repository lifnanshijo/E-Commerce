import { createClient } from '@/lib/supabase/server'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  // Check if the user is trying to access admin routes
  if (request.nextUrl.pathname.startsWith('/admin') || 
      request.nextUrl.pathname.startsWith('/api/admin')) {
    
    if (!user) {
      // Redirect to login if not authenticated
      const redirectUrl = request.nextUrl.pathname
      return NextResponse.redirect(new URL(`/auth/login?redirect=${redirectUrl}`, request.url))
    }

    // Check if user has admin role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      // Redirect to home if not an admin
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return response
}

