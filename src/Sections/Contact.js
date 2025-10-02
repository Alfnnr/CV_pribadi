import React from "react";
import styles from "./Contact.module.css";
import Button from "../UI/Button"; // pakai Button

const Contact = () => {
  return (
    <section id="contact" className={styles.contact}>
      <h2 className={styles.title}>Contact Me</h2>

      <form className={styles.form}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <Button type="submit" className={styles.btn}>
          Send Message
        </Button>
      </form>

      <div className={styles.social}>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a href="mailto:youremail@example.com">Email</a>
      </div>
    </section>
  );
};

export default Contact;
