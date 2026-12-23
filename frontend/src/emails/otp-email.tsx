import { Html, Head, Preview, Body, Container, Text, Section } from 'react-email';

export const OtpEmail = ({ otp }: { otp: string }) => {
  return (
    <Html lang="pt-BR">
      <Head />
      <Preview>Seu código de verificação no Axis</Preview>
      <Body
        style={{
          backgroundColor: '#09090b',
          color: '#f4f4f5',
          fontFamily: 'sans-serif',
          margin: 0,
          padding: '24px 0',
        }}
      >
        <Container
          style={{
            backgroundColor: '#111113',
            border: '1px solid #27272a',
            borderRadius: '12px',
            padding: '32px',
            maxWidth: '480px',
            margin: '0 auto',
          }}
        >
          <Text style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 12px 0' }}>
            Código de verificação (2FA)
          </Text>
          <Text
            style={{
              color: '#a1a1aa',
              fontSize: '14px',
              lineHeight: '22px',
              margin: '0 0 24px 0',
            }}
          >
            Use o código abaixo para concluir a verificação em dois fatores da sua conta no Axis:
          </Text>

          <Section
            style={{
              backgroundColor: '#18181b',
              border: '1px solid #27272a',
              borderRadius: '8px',
              padding: '20px',
              textAlign: 'center',
              margin: '0 0 24px 0',
            }}
          >
            <Text
              style={{
                fontSize: '32px',
                fontWeight: 'bold',
                letterSpacing: '10px',
                color: '#10b981',
                margin: 0,
                paddingLeft: '10px',
              }}
            >
              {otp}
            </Text>
          </Section>

          <Text style={{ color: '#71717a', fontSize: '12px', lineHeight: '18px', margin: 0 }}>
            Por segurança, não compartilhe este código com ninguém. Se você não solicitou esta
            verificação, pode ignorar este e-mail.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};
