// Mock email service - replace with real provider in production
export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  console.log(`[MOCK EMAIL] Password reset for ${email}: ${resetUrl}`)
  // In production: integrate with SendGrid, Resend, etc.
}