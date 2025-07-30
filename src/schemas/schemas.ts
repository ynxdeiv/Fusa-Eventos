import { cpf } from "cpf-cnpj-validator";
import z from "zod";

export const registerSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  email: z.email("Email inválido"),
  age: z.string().min(1, "A idade é obrigatória"),
  cpf: z
    .string()
    .min(11, "CPF deve ter 11 dígitos")
    .max(14, "CPF inválido")
    .refine((value) => cpf.isValid(value), { message: "CPF inválido" }),
  phone: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .max(15, "Telefone muito longo"),
  url: z.url("Adicione uma url válida")
});

export const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres")
});

export const resetSchema = z.object({
  email: z.email("Por favor, insira um e-mail válido")
});

export const newPasswordSchema = z
  .object({
    password: z.string().min(8, "A senha precisa ter pelo menos 8 caracteres"),
    confirmPassword: z
      .string()
      .min(8, "A confirmação da senha precisa ter pelo menos 8 caracteres")
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem",
    path: ["confirmPassword"]
  });

export type NewPasswordFormType = z.infer<typeof newPasswordSchema>;

export type ResetFormType = z.infer<typeof resetSchema>;
export type LoginFormType = z.infer<typeof loginSchema>;
export type RegisterUserFormType = z.infer<typeof registerSchema>;
