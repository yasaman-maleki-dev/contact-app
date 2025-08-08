import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';

function ContactForm({ defaultValues, onSubmit, schema }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} placeholder="Name" />
      {errors.name && <p>{errors.name.message}</p>}
      
      <input {...register("contact")} placeholder="Contact" />
      {errors.contact && <p>{errors.contact.message}</p>}

      <input {...register("email")} placeholder="Email" />
      {errors.email && <p>{errors.email.message}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}
export default ContactForm;