import { Button, Paper, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

let renCount = 0;

let schema = Yup.object().shape({
  name: Yup.string()
    .required("Name is Required ")
    .matches(/^[A-Z][a-z]+ [A-Z][a-z]{0,100}$/, "Enter Your Fullname"),

  email: Yup.string()
    .email()
    .required("Name is Required ")
    .matches(/^[a-z0-9]+@[a-z]{3,5}.[a-z]{3,5}$/, "Enter a Valid Email"), ///abc@gmail.com

  age: Yup.number()
    .integer()
    .positive()
    .required("Enter your Age ")
    .min(18, "Your Not Allow To Use This")
    .max(50, "Enter Age between 18 to 30"),

   password: Yup.string().required("Password is Required") ,
   cPassword: Yup.string()
   .required("Confirm Password is Required")
   .oneOf( [Yup.ref("password"), null] , "Dose not Match ")
});

const SignUp = () => {
  let paperStyel = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
    display: "grid",
    gap: "20px",
  };
  renCount++;
  let [input, setInput] = useState("");

  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  let handelData = (data) => {
    console.log(data);
  };
  return (
    <Paper
      elevation={20}
      style={paperStyel}
      component={"form"}
      onSubmit={handleSubmit(handelData)}
    >
      <Typography textAlign={"center"} variant="h6">
        {" "}
        Create Account-{renCount}{" "}
      </Typography>

      <TextField
        label="Name"
        {...register("name", { required: "Name is Required" })}
        error={!!errors.name}
        helperText={errors.name?.message}
      />
      <TextField
        label="Email"
        {...register("email")}
        error={!!errors.email}
        helperText={errors.email?.message}
      />
      <TextField
        label="Age"
        {...register("age")}
        error={!!errors.age}
        helperText={errors.age?.message}
      />
      <TextField
        label="Password"
        {...register("password")}
        error={!!errors.password}
        helperText={errors.password?.message}
      />
      <TextField
        label="Confirm Password"
        {...register("cPassword")}
        error={!!errors.cPassword}
        helperText={errors.cPassword?.message}
      />
      <Button variant="contained" type="submit">
        {" "}
        SingUp{" "}
      </Button>
    </Paper>
  );
};

export default SignUp;
