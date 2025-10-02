import React from "react";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.text}>
          <h2>About Me</h2>
          <p>
            I am an active student at Politeknik Negeri Jember, majoring in Information Technology with a focus on Information Management. I have a strong interest in data, particularly in the field of Data Science. I previously joined the MSIB program where I completed the Basic Data Science course.
          </p>
          <p>
            In addition to my passion for data, I also have practical skills in web, desktop, and mobile development, using programming languages such as PHP, Java, and Flutter
          </p>
        </div>
        <div className={styles.photo}>
          <img
            src="https://insertface.com/fb/3443/office-formal-dress-man-3443213-yfbxt-fb.webp"
            alt="Profile"
          />
        </div>
      </div>
    </section>
  );
}
