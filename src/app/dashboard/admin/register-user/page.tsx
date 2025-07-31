import { RegisterUserForm } from "./_components/register-form";

export default function RegisterUser() {
  return (
    <div className="flex max-w-fit flex-col items-center justify-center gap-5">
      <div className="flex flex-col items-center gap-2 px-6 py-6 md:gap-4">
        <h1 className="text-center text-2xl leading-tight font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
          Cadastrando Anunciante
        </h1>
        <p className="max-w-xl text-center text-sm text-white sm:text-base md:text-lg lg:text-2xl">
          Vamos cadastrar um novo anunciante
        </p>
      </div>
      <RegisterUserForm />
    </div>
  );
}
