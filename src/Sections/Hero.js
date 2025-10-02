import React from "react";
import styles from "./Hero.module.css";
import Button from "../UI/Button";

const Hero = () => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        
        {/* Foto Profil */}
        <div className={styles.imageWrapper}>
          <img
            src="https://insertface.com/fb/3439/man-formal-fashion-3438918-rokab-fb.webp" // ganti dengan foto kamu
            alt="Profile"
            className={styles.profileImage}
          />
        </div>

        {/* Konten Teks */}
        <div className={styles.content}>
          <h1>Hi, I'm Alfian</h1>
          <p>Web Developer | React Enthusiast | Data Enthusiast | Wordpress</p>
          <div className={styles.actions}>
            <Button>Download CV</Button>
            <Button>Contact Me</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
