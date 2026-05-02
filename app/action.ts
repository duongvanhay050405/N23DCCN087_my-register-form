"use server";
import { formSchema } from "@/lib/schema";

export async function registerAction(formData: FormData) {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const result = formSchema.safeParse(raw);

  if (!result.success) {
    return { success: false, message: result.error.errors[0].message };
  }
  return { success: true, message: "Đăng ký thành công!" };
}