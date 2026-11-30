import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  email: string;
}

function Register() {
  const { register, handleSubmit } = useForm<FormData>();

  function onSubmit(data: FormData) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        placeholder="Nome"
        {...register("name")}
      />

      <input
        placeholder="E-mail"
        {...register("email")}
      />

      <button type="submit">Cadastrar</button>
    </form>
  );
}

export default Register;