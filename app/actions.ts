"use server";
import { formSchema } from "@/lib/schema";

export async function registerAction(formData: unknown) {
  const result = formSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, message: result.error.errors[0].message };
  }

  return { success: true, message: "Đăng ký thành công!" };
}