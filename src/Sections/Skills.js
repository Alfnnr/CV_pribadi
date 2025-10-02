import React from "react";
import styles from "./Skills.module.css";

export default function Skills() {
const skills = [
  {
    name: "Laravel",
    description: "Framework PHP untuk membangun aplikasi web dengan arsitektur MVC yang kuat.",
  },
  {
    name: "WordPress",
    description: "CMS populer untuk membangun website dinamis, blog, dan e-commerce.",
  },
  {
    name: "Python",
    description: "Bahasa pemrograman serbaguna untuk web, data science, dan automasi.",
  },
  {
    name: "Data Analysis",
    description: "Menganalisis data untuk mendapatkan insight dan mendukung pengambilan keputusan.",
  },
  {
    name: "Teamwork",
    description: "Bekerja sama dalam tim menggunakan metodologi agile dan komunikasi efektif.",
  },
  {
    name: "Data Warehousing",
    description: "Mengelola penyimpanan data skala besar untuk analisis bisnis dan reporting.",
  },
];


  return (
    <section id="skills" className={styles.skills}>
      <h2>My Skills</h2>
      <div className={styles.skillGrid}>
        {skills.map((skill, index) => (
          <div key={index} className={styles.card}>
            <h3 className={styles.cardTitle}>{skill.name}</h3>
            <p className={styles.cardDesc}>{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
