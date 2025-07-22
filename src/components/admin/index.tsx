import { Button } from "../ui/button";
import { RegisterUserDialog } from "./create-user/create-dialog";

export function AdminBody() {
  return (
    <div className="bg-admin flex h-screen flex-col items-center justify-center gap-10">
      <h1 className="w-fit text-3xl text-white sm:text-4xl">
        {" "}
        DASHBOARD ADMIN
      </h1>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-3">
        <div className="flex w-fit flex-col rounded-lg border-2 px-9 py-6 text-center text-2xl text-white">
          <h1>Total Anunciantes</h1>
          <p>57</p>
        </div>
        <div className="flex w-fit flex-col rounded-lg border-2 px-9 py-6 text-center text-2xl text-white">
          <h1>Eventos Criados Hoje</h1>
          <p>10</p>
        </div>
        <div className="flex w-fit flex-col rounded-lg border-2 px-9 py-6 text-center text-2xl text-white">
          <h1>Último Cadastrado</h1>
          <p>João - 18/07</p>
        </div>
      </div>
      <RegisterUserDialog>
        <Button type="submit" className="w-fit p-4" variant={"outline"}>
          Cadastrar Novo Anunciante +
        </Button>
      </RegisterUserDialog>
    </div>
  );
}
