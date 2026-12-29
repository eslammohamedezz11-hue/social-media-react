import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name is required")
      .min(3, "Name at least 3 char")
      .max(20, "Name Max 20 char"),

    userName: z
      .string()
      .nonempty("User Name is required")
      .min(3, "User Name at least 3 char")
      .max(20, "User Name Max 20 char"),

    email: z.email("Enter a valid email").nonempty("Email is required"),

    dateOfBirth: z
      .string()
      .nonempty("Date Of Birth is required")
      .refine(
        (date) => {
          const currentYear = new Date().getFullYear();
          const birthYear = new Date(date).getFullYear();
          const userAge = currentYear - birthYear;

          return userAge >= 18;
        },
        { error: "Age must be above 17" },
      ),

    gender: z.string().nonempty("Gender is required"),

    password: z
      .string()
      .nonempty("Password is required")
      .min(6, "Password must be at least 6 characters"),

    rePassword: z
      .string()
      .nonempty("Confirm password is required")
      .min(6, "Confirm password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Password and Confirm Password must match",
  });

export const Loginschema = z
  .object({
  

    email: z.email("Enter a valid email").nonempty("Email is required"),


    password: z
      .string()
      .nonempty("Password is required")
      .min(6, "Password must be at least 6 characters"),

  })
 

export type FormData = z.infer<typeof registerSchema>;
export type loginschema = z.infer<typeof Loginschema>;

