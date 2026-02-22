// import { url } from "inspector"
// import { getToken } from "next-auth/jwt"
// import { NextRequest, NextResponse } from "next/server"


// const productroute = ['/profile' , '/cart']
// const authroute = ['/login' , '/register']

// export default async function middleWare (req: NextRequest){

//     const token = await getToken({req})

//     if (productroute.includes(req.nextUrl.pathname)) {

//     if (token) {
//         return NextResponse.next()
        
//     }else{
//         const redirectURL = new URL('/login' , process.env.BASE_URL)
//         redirectURL.searchParams.set('url' , req.nextUrl.pathname )
//         return NextResponse.redirect(redirectURL)
//     }


// }
//      if (authroute.includes(req.nextUrl.pathname)) {
        
    

//     if (token) {
//         const redirectURL = new URL ('/' , process.env.BASE_URL)
//         return NextResponse.redirect(redirectURL)
//     }else{
//         return NextResponse.next()
//     }
// }

// return NextResponse.next()
// }
import { getToken } from "next-auth/jwt"
import { NextRequest, NextResponse } from "next/server"

const protectedRoutes = ['/profile', '/cart']
const authRoutes = ['/login', '/register']

export default async function middleWare(req: NextRequest) {
    const { pathname } = req.nextUrl
    
    console.log('🔄 Middleware triggered for path:', pathname)
    
    // 1. أولاً تحقق من cookies مباشرة
    const cookies = req.cookies
    console.log('🍪 All cookies:', Array.from(cookies.getAll()))
    
    // تحقق من وجود session cookies
    const hasSessionCookie = cookies.has('next-auth.session-token') || 
                            cookies.has('__Secure-next-auth.session-token')
    
    console.log('🔐 Has session cookie:', hasSessionCookie)
    
    // 2. ثم حاول الحصول على token
    const token = await getToken({ 
        req, 
        secret: process.env.NEXTAUTH_SECRET,
        secureCookie: process.env.NODE_ENV === 'production'
    })
    
    console.log('✅ Token from getToken:', !!token)
    console.log('🔍 Token details:', {
        hasToken: !!token,
        tokenKeys: token ? Object.keys(token) : 'No token',
        name: token?.name,
        email: token?.email
    })
    
    // 3. استخدام base URL
    const baseUrl = req.nextUrl.origin
    console.log('🌐 Using base URL:', baseUrl)

    // 4. التحقق من الصفحات المحمية
    if (protectedRoutes.includes(pathname)) {
        console.log('🛡️ Protected route:', pathname)
        if (!token && !hasSessionCookie) {
            console.log('❌ No auth, redirecting to login')
            const redirectUrl = new URL('/login', baseUrl)
            redirectUrl.searchParams.set('callbackUrl', encodeURIComponent(pathname))
            return NextResponse.redirect(redirectUrl)
        }
        console.log('✅ Auth verified, allowing access')
        return NextResponse.next()
    }

    // 5. التحقق من صفحات المصادقة
    if (authRoutes.includes(pathname)) {
        console.log('🔐 Auth route:', pathname)
        if (token || hasSessionCookie) {
            console.log('✅ User is logged in, redirecting to home')
            const redirectUrl = new URL('/', baseUrl)
            return NextResponse.redirect(redirectUrl)
        }
        console.log('❌ User not logged in, allowing auth page')
        return NextResponse.next()
    }

    // 6. الصفحات الأخرى
    console.log('➡️ Other route, allowing access')
    return NextResponse.next()
}

export const config = {
    matcher: [
        '/profile/:path*',
        '/cart/:path*', 
        '/login',
        '/register'
    ]
}