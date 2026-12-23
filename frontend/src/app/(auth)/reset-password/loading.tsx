import Loader from '@/components/kokonutui/loader';

const Loading = () => {
  return (
    <Loader
      title="Validando seu link de recuperação..."
      subtitle="Aguarde enquanto verificamos o token de redefinição de senha."
      size="md"
      className="flex min-h-[60vh] w-full items-center justify-center"
    />
  );
};

export default Loading;
