import { Html, Head, Preview, Body, Container, Text, Section, Button, Link } from 'react-email';

export const ResetEmail = ({ url }: { url: string }) => {
  return (
    <Html lang="pt-BR">
      <Head />
      <Preview>Redefina sua senha no Axis</Preview>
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
            Redefinir senha
          </Text>
          <Text
            style={{
              color: '#a1a1aa',
              fontSize: '14px',
              lineHeight: '22px',
              margin: '0 0 24px 0',
            }}
          >
            Recebemos uma solicitação para redefinir a senha da sua conta no Axis. Clique no botão
            abaixo para criar uma nova senha:
          </Text>

          <Section style={{ textAlign: 'center', margin: '0 0 24px 0' }}>
            <Button
              href={url}
              style={{
                backgroundColor: '#10b981',
                color: '#09090b',
                fontSize: '14px',
                fontWeight: 'bold',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                display: 'inline-block',
              }}
            >
              Redefinir minha senha
            </Button>
          </Section>

          <Text
            style={{
              color: '#71717a',
              fontSize: '12px',
              lineHeight: '18px',
              margin: '0 0 8px 0',
            }}
          >
            Se o botão não funcionar, copie e cole este link no seu navegador:
          </Text>
          <Link
            href={url}
            style={{
              color: '#10b981',
              fontSize: '12px',
              wordBreak: 'break-all',
            }}
          >
            {url}
          </Link>

          <Text style={{ color: '#71717a', fontSize: '12px', margin: '24px 0 0 0' }}>
            Se você não solicitou a redefinição, pode ignorar este e-mail com segurança.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};
