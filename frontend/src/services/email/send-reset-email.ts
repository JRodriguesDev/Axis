import resend from '@/lib/resend/resend';
import { ResetEmail } from '@/emails/reset-email';

type SendResetEmailParams = {
  to: string;
  url: string;
};

export const sendResetEmail = async ({ to, url }: SendResetEmailParams) => {
  const { error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to,
    subject: 'Reseta senha — Axis',
    react: ResetEmail({ url: url }),
  });

  if (error) {
    console.error('[Resend Text Error]:', error);
    throw new Error('Não foi possível enviar a url.');
  }
};
