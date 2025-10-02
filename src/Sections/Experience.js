import React from "react";
import styles from "./Experience.module.css";

export default function Experience() {
  const experiences = [
    {
      role: "E-Learning Developer Associate",
      company: "Jagoan Hosting",
      year: "Aug 2024 - Dec 2024",
      description: "Berkolaborasi dengan tim HR dalam mengembangkan platform e-learning untuk pelatihan dan pengembangan karyawan, mulai dari perancangan materi, implementasi fitur interaktif, hingga memastikan pengalaman belajar yang efektif."
    },

    {
      role: "Intern Web Developer",
      company: "Startup XYZ",
      year: "2022",
      description: "Developed internal dashboard and learned about teamwork in agile environment."
    }
  ];

  return (
    <section id="experience" className={styles.experience}>
      <h2>Experience</h2>
      <div className={styles.timeline}>
        {experiences.map((exp, index) => (
          <div key={index} className={styles.timelineItem}>
            <div className={styles.circle}></div>
            <div className={styles.timelineContent}>
              <h3 className={styles.role}>{exp.role}</h3>
              <span className={styles.company}>
                {exp.company} • {exp.year}
              </span>
              <p className={styles.description}>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
