import { RegisterUserForm } from "./register-form";
import { RegisterTitle } from "./registerTitle";

export function RegisterUserContent() {
  return (
    <>
      <div className="flex max-w-fit flex-col items-center justify-center gap-5">
        <RegisterTitle />
        <RegisterUserForm />
      </div>
    </>
  );
}
