import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./AddEdit.module.css";
import { toast } from "react-toastify";
import axios from "axios";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Email is not valid").required("Email is required"),
  contact: yup
    .string()
    .required("Contact is required")
    .matches(/^[0-9]+$/, "Contact must be numbers only"),
});

function AddEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/contacts/${id}`)
        .then((res) => reset(res.data))
        .catch(() => {
          toast.error("Error loading contact");
        });
    } else {
      reset({
        name: "",
        email: "",
        contact: "",
      });
    }
  }, [id, reset]);

  const onSubmit = async (data) => {
    try {
      if (id) {
        await axios.put(`http://localhost:5000/contacts/${id}`, data);
        toast.success("Contact updated successfully");
      } else {
        await axios.post("http://localhost:5000/contacts", data);
        toast.success("Contact added successfully");
      }
      navigate("/");
    } catch (error) {
      toast.error("Error saving contact: " + error.message);
    }
  };

  return (
    <div style={{ marginTop: "100px" }}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={styles.form}
        style={{ margin: "auto", padding: "15px", maxWidth: "400px" }}
      >
        <label>Name:</label>
        <input type="text" placeholder="Your Name..." {...register("name")} />
        <p style={{ color: "red" }}>{errors.name?.message}</p>

        <label>Email:</label>
        <input type="email" placeholder="Your Email..." {...register("email")} />
        <p style={{ color: "red" }}>{errors.email?.message}</p>

        <label>Contact:</label>
        <input type="text" placeholder="Your Contact..." {...register("contact")} />
        <p style={{ color: "red" }}>{errors.contact?.message}</p>

        <input type="submit" value={id ? "Update" : "Save"} />
      </form>
    </div>
  );
}

export default AddEdit;
