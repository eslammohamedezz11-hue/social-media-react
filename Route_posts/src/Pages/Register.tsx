import { Button, FieldError, Input, Spinner, TextField } from "@heroui/react";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { sendRedisterData } from "../Services/AuthService";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { registerSchema } from "../Schema/RegisterSchema";
import type z from "zod";
import axios from "axios";

export default function Register() {

  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<FormData>({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: { gender: "male" },
  });

type FormData = z.infer<typeof registerSchema>;

let Navigate = useNavigate()

  console.log(touchedFields);

  async function signUp(userData: FormData) {
    setIsLoading(true)
    try {
      const { userName, ...apiData } = userData;

      const data = await sendRedisterData(apiData);

      // console.log();
 if(data.success==true ){
  toast.success(data.message)
  Navigate('/login')
}
else{
toast.error("Error Register")
  }
 

      // setIsLoading(false)

    } catch (error) {
  if (axios.isAxiosError(error)) {
    toast.error(
      error.response?.data?.message || "Registration failed"
    );
  }
} finally {
  setIsLoading(false);
}
  }
  // function onError(errors: unknown) {
  //   console.log("ERRORS", errors);
  // }

  return (
    <>
          <title>Register</title>

      <h2 className="text-center">Register Now</h2>

      <form onSubmit={handleSubmit(signUp)}>
        <TextField
          aria-label="Name"
          isInvalid={Boolean(errors.name && touchedFields.name)}
        >
          <Input
            aria-label="Name"
            type="text"
            {...register("name")}
            className="w-full p-5 my-3"
            placeholder="Name"
            variant="secondary"
          />
          <FieldError>{errors.name?.message}</FieldError>
        </TextField>

        <TextField
          aria-label="userName"
          isInvalid={Boolean(errors.userName && touchedFields.userName)}
        >
          <Input
            aria-label="userName"
            type="text"
            {...register("userName")}
            className="w-full p-5 my-3"
            placeholder="User Name"
            variant="secondary"
          />
          <FieldError>{errors.userName?.message}</FieldError>
        </TextField>

        <TextField
          aria-label="Email"
          isInvalid={Boolean(errors.email && touchedFields.email)}
        >
          <Input
            aria-label="Email"
            type="email"
            {...register("email")}
            className="w-full p-5 my-3"
            placeholder="Email"
            variant="secondary"
          />
          <FieldError>{errors.email?.message}</FieldError>
        </TextField>

        <div className="flex">
          <TextField
            aria-label="Date of Birth"
            isInvalid={Boolean(errors.dateOfBirth && touchedFields.dateOfBirth)}
          >
            <Input
              aria-label="Date of Birth"
              type="date"
              {...register("dateOfBirth")}
              className="w-full p-5 my-3"
              variant="secondary"
            />
            <FieldError>{errors.dateOfBirth?.message}</FieldError>
          </TextField>

          <select
            {...register("gender")}
            className="w-full p-3 mb-3 block bg-border-secondary rounded-xl m-3"
          >
            <option value="male">male</option>
            <option value="female">female</option>
          </select>
        </div>

        <TextField
          aria-label="Password"
          isInvalid={Boolean(errors.password && touchedFields.password)}
        >
          <Input
            aria-label="Password"
            type="password"
            {...register("password")}
            className="w-full p-5 my-3"
            placeholder="Password"
            variant="secondary"
          />
          <FieldError>{errors.password?.message}</FieldError>
        </TextField>

        <TextField
          aria-label="Confirm Password"
          isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)}
        >
          <Input
            aria-label="Confirm Password"
            type="password"
            {...register("rePassword")}
            className="w-full p-5 my-3"
            placeholder="Confirm Password"
            variant="secondary"
          />
          <FieldError>{errors.rePassword?.message}</FieldError>
        </TextField>

        <Button type="submit" isDisabled={isLoading} className="w-full">  {isLoading?<span className="flex items-center gap-1"> <Spinner color="warning" />Loading...</span>:'Register'}   
        </Button>
        <span>You have already acount?, <Link className="text-blue-600 underline"  to={'/login'}>Login</Link></span>
      </form>
    </>
  );
}
