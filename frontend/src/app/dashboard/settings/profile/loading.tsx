import Loader from '@/components/kokonutui/loader';

const Loading = () => {
  return (
    <Loader
      title="Carregando seu perfil..."
      subtitle="Buscando seus dados e contas conectadas."
      size="md"
      className="flex min-h-[60vh] w-full items-center justify-center"
    />
  );
};

export default Loading;
