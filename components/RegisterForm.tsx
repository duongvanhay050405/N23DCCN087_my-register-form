"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "@/lib/schema";
import { z } from "zod";
import { registerAction } from "@/app/actions";

type FormData = z.infer<typeof formSchema>;

export default function RegisterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur"
  });

  const onSubmit = async (data: FormData) => {
  const result = await registerAction(data);
  alert(result.message);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 max-w-md mx-auto mt-10 p-6 border rounded-xl shadow">
      <h2 className="text-2xl font-bold text-center">Đăng ký thành viên</h2>

      <input {...register("name")} placeholder="Họ tên"
        className="border p-2 rounded" />
      {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

      <input {...register("email")} placeholder="Email"
        className="border p-2 rounded" />
      {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

      <input {...register("password")} type="password" placeholder="Mật khẩu"
        className="border p-2 rounded" />
      {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

      <input {...register("confirmPassword")} type="password" placeholder="Xác nhận mật khẩu"
        className="border p-2 rounded" />
      {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}

      <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
        Đăng ký
      </button>
    </form>
  );
}