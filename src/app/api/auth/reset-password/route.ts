import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { resetPasswordRequestSchema } from '@/lib/validations'
import { sendPasswordResetEmail } from '@/lib/email'
import { rateLimit } from '@/lib/rate-limit'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  const ip = request.ip || 'unknown'
  if (!rateLimit(`reset-${ip}`)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  try {
    const body = await request.json()
    const { email } = resetPasswordRequestSchema.parse(body)

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (user) {
      // Generate token
      const token = crypto.randomBytes(32).toString('hex')
      const tokenHash = crypto.createHash('sha256').update(token).digest('hex')
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes

      await prisma.passwordResetToken.create({
        data: {
          tokenHash,
          userId: user.id,
          expiresAt,
        },
      })

      // Send email
      const resetUrl = `${process.env.NEXTAUTH_URL}/auth/reset-password/${token}`
      await sendPasswordResetEmail(email, resetUrl)
    }

    // Always return success to prevent email enumeration
    return NextResponse.json({ message: 'Reset link sent' })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }
}