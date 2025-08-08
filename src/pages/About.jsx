import React from "react";
import styles from "./About.module.css";

function About() {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        The Contact App is a simple and user-friendly web application that
        allows you to save, manage, and view contact information. It is built
        using React for the frontend and connects to a backend server to store
        and retrieve data. This app is ideal for keeping track of names, phone
        numbers, and emails — like a digital phonebook.
      </h2>
    </div>
  );
}

export default About;
