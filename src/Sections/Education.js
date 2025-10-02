import React from "react";
import styles from "./Education.module.css";

export default function Education() {
  const educationList = [
    {
      degree: "Manajemen Informatika",
      school: "Politeknik Negeri Jember",
      year: "2022 - 2025",
      description: "Specialized in web development and database management.",
    },
    {
      degree: "Sekolah Menengah Atas",
      school: "Madrasah Aliyah Negeri 2 Jember",
      year: "2019 - 2022",
      description: "Focused on science and mathematics.",
    },
  ];

  return (
    <section id="education" className={styles.education}>
      <h2 className={styles.title}>Education</h2>
      <div className={styles.timeline}>
        {educationList.map((edu, index) => (
          <div key={index} className={styles.timelineItem}>
            <div className={styles.timelineContent}>
              <h3 className={styles.degree}>
                {edu.degree}
              </h3>
              <span className={styles.school}>{edu.school}</span>
              <span className={styles.year}>{edu.year}</span>
              <p className={styles.description}>{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
