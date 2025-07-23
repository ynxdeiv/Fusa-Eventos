"use client";
import { cpf } from "cpf-cnpj-validator";
import { PasswordInput } from "@/components/password-input";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PictureButton } from "@/components/icons/index";
import { api } from "@/lib/axios";
import { useState } from "react";
import { toast } from "react-toastify";

const registerSchema = z
  .object({
    name: z.string().min(1, "O nome é obrigatório"),
    email: z.email("Email inválido"),
    age: z.string().min(1, "A idade é obrigatória"),
    password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres"),
    confirmPassword: z
      .string()
      .min(6, "A confirmação da senha precisa ter pelo menos 6 caracteres"),
    cpf: z
      .string()
      .min(11, "CPF deve ter 11 dígitos")
      .max(14, "CPF inválido")
      .refine((value) => cpf.isValid(value), {
        message: "CPF inválido"
      }),
    phone: z
      .string()
      .min(10, "Telefone deve ter pelo menos 10 dígitos")
      .max(15, "Telefone muito longo")
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem",
    path: ["confirmPassword"]
  });

type RegisterUserFormType = z.infer<typeof registerSchema>;

export function RegisterUserForm() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm<RegisterUserFormType>({
    resolver: zodResolver(registerSchema),
    mode: "all"
  });

  const formatCPF = (value: string) => {
    // Remove tudo que não é dígito
    const cleanValue = value.replace(/\D/g, "");

    // Aplica a formatação XXX.XXX.XXX-XX
    return cleanValue
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setValue("cpf", formatted);
  };

  const onSubmit = async (data: RegisterUserFormType) => {
    setLoading(true);

    try {
      const userData = {
        name: data.name,
        email: data.email,
        cpf: data.cpf,
        phone: data.phone,
        age: parseInt(data.age),
        password: data.password
      };

      await api.post("/users", userData);

      toast.success("Usuário cadastrado com sucesso!");
      reset();
    } catch (error: unknown) {
      let errorMessage = "Erro ao cadastrar usuário";

      if (error && typeof error === "object" && "response" in error) {
        const apiError = error as {
          response: { data: { message?: string; error?: string } };
        };

        if (apiError.response.data?.message) {
          errorMessage = apiError.response.data.message;
        } else if (apiError.response.data?.error) {
          errorMessage = apiError.response.data.error;
        }
      }

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <div className="flex flex-col gap-1">
        <Label htmlFor="name">Nome completo</Label>
        <Input
          {...register("name")}
          type="text"
          id="name"
          placeholder="Insira seu nome completo"
        />
        {errors.name && (
          <span className="text-destructive text-xs">
            {errors.name.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="cpf">CPF</Label>
        <Input
          {...register("cpf")}
          type="text"
          id="cpf"
          placeholder="000.000.000-00"
          maxLength={14}
          onChange={handleCPFChange}
        />
        {errors.cpf && (
          <span className="text-destructive text-xs">{errors.cpf.message}</span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="age">Idade</Label>
        <Input
          {...register("age")}
          type="number"
          id="age"
          placeholder="Insira sua idade"
        />
        {errors.age && (
          <span className="text-destructive text-xs">{errors.age.message}</span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="email">Seu Email</Label>
        <Input
          {...register("email")}
          type="email"
          placeholder="Insira seu email aqui"
          id="email"
        />
        {errors.email && (
          <span className="text-destructive text-xs">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="phone">Telefone</Label>
        <Input
          {...register("phone")}
          type="text"
          id="phone"
          placeholder="Insira seu Telefone"
        />
        {errors.phone && (
          <span className="text-destructive text-xs">
            {errors.phone.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="password">Nova Senha</Label>
        <PasswordInput
          {...register("password")}
          error={!!errors.password}
          id="password"
        />
        {errors.password && (
          <span className="text-destructive text-xs">
            {errors.password.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="confirmPassword">Digite Novamente</Label>
        <PasswordInput
          {...register("confirmPassword")}
          error={!!errors.confirmPassword}
          id="confirmPassword"
        />
        {errors.confirmPassword && (
          <span className="text-destructive text-xs">
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <div>
        <Label htmlFor="sendPicture">Foto</Label>
        <div className="relative flex w-full flex-col items-center rounded-md border-2 border-dashed">
          <button type="button" className="flex flex-col items-center">
            <PictureButton />
            <p className="text-xs text-white">
              Clique para adicionar uma Imagem
            </p>
          </button>
        </div>
      </div>

      <Button type="submit" variant="outline" disabled={loading}>
        {loading ? "Cadastrando..." : "Cadastrar Novo Anunciante +"}
      </Button>
    </form>
  );
}
