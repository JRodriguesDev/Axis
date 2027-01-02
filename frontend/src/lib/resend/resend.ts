import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY ?? 're_build_placeholder';

const resend = new Resend(resendApiKey);

export default resend;
