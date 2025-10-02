import React from "react";
import styles from "./Projects.module.css";
import Card from "../UI/Card";

const Projects = () => {
const projectList = [
  {
    title: "E-Learning Platform",
    description: "Pengembangan platform e-learning menggunakan WordPress untuk kebutuhan pelatihan karyawan.",
    link: "#",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCMkQpmuNq1aCAYcePmalaQPy02nBlcFJvAw&s",
  },
  {
    title: "WIZZ Wedding Organizer",
    description: "Website untuk manajemen acara pernikahan dengan fitur booking dan pengelolaan jadwal.",
    link: "#",
    image: "https://colorlib.com/wp/wp-content/uploads/sites/2/weddingdreams-free-template.jpg",
  },
  {
    title: "Capstone Project - Classification",
    description: "Proyek MSIB Data Science bersama Celerates untuk klasifikasi data menggunakan machine learning.",
    link: "#",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_wbBUGkYcYe_ca3KptRN2TH4V8_s_sedqmA&s",
  },
];


  return (
    <section id="projects" className={styles.projects}>
      <h2 className={styles.title}>My Projects</h2>
      <div className={styles.grid}>
        {projectList.map((project, index) => (
          <Card
            key={index}
            title={project.title}
            description={project.description}
            link={project.link}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
