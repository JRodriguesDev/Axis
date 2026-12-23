import resend from '@/lib/resend/resend';
import { OtpEmail } from '@/emails/otp-email';

type SendOtpEmailParams = {
  to: string;
  otp: string;
};

export const sendOtpEmail = async ({ to, otp }: SendOtpEmailParams) => {
  const { error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to,
    subject: 'Codigo Otp — Axis',
    react: OtpEmail({ otp: otp }),
  });

  if (error) {
    console.error('[Resend otp Error]:', error);
    throw new Error('Não foi possível enviar o codigo otp.');
  }
};
