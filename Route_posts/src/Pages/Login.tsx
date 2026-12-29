import { Button, FieldError, Input, Spinner, TextField } from "@heroui/react";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { sendLoginData } from "../Services/AuthService";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { Loginschema } from "../Schema/RegisterSchema";
import type z from "zod";
import { AuthContext } from "../Context/AuthContext";

export default function Login() {

    let {isLoggedin,setIsLoggedin,setUserToken} = useContext(AuthContext);


  const [isLoading, setIsLoading] = useState(false);


  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<loginschema>({ 
     defaultValues: {
    email: '',
    password: '',
  },

    resolver: zodResolver(Loginschema),
    mode: "all",
 
  });

  type loginschema = z.infer<typeof Loginschema>;

  let Navigate = useNavigate();

  console.log(touchedFields);

  async function signIn(userData: FormData) {
    
    setIsLoading(true);

    try {
      const { userName, ...apiData } = userData;

      const data = await sendLoginData(apiData);
      console.log(data.data.token);

      if (data.success == true) {
        localStorage.setItem('userToken',data.data.token)
        setUserToken(data.data.token)
        toast.success(data.message);
        Navigate("/Feed");
        setIsLoggedin(true)
      } else {
        toast.error("Error Register");
        // setIsLoggedin(false)

      }

      setIsLoading(false);
    } catch (error) {
      console.log("SIGNUP ERROR:", error);
    }
  }

  return (
    <>
          <title>Login</title>

      <h2 className="text-center">Login Now</h2>

      <form onSubmit={handleSubmit(signIn)}>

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

  
        <Button type="submit" isDisabled={isLoading} className="w-full">
          {" "}
          {isLoading ? (
            <span className="flex items-center gap-1">
              {" "}
              <Spinner color="warning" />
              Loading...
            </span>
          ) : (
            "Login"
          )}
        </Button>
        <span>You dont have acount?, <Link className="text-blue-600 underline" to={'/register'}>Register Now</Link></span>

      </form>
    </>
  );
}
