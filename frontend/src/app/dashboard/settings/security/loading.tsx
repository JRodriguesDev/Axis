import Loader from '@/components/kokonutui/loader';

const Loading = () => {
  return (
    <Loader
      title="Carregando configurações de segurança..."
      subtitle="Verificando sua senha e o status da autenticação em dois fatores."
      size="md"
      className="flex min-h-[60vh] w-full items-center justify-center"
    />
  );
};

export default Loading;
