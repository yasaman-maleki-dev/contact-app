import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import styles from "./View.module.css";

function View() {
  const [user, setUser] = useState({});
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/contacts/${id}`)
      .then((response) => {
        if (response.data) {
          setUser(response.data);
        } else {
          setUser({});
        }
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
        setUser({});
      });
  }, [id]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.viewContainer}>
        <h2>User Contact Details</h2>
        <div className={styles.card}>
          <div className={styles.field}>
            <strong>Name:</strong>
            <span>{user.name}</span>
          </div>
          <hr />
          <div className={styles.field}>
            <strong>Email:</strong>
            <span>{user.email}</span>
          </div>
          <hr />
          <div className={styles.field}>
            <strong>phone Number:</strong>
            <span>{user.contact}</span>
          </div>
        </div>
        <Link to="/">
          <button className={styles.button}>Go back</button>
        </Link>
      </div>
    </div>
  );
}

export default View;
