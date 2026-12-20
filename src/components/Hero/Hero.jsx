import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm vinay</h1>
        <p className={styles.description}>
          I'm a full-stack developer using React and
          NodeJS. Reach out if you'd like to learn more!
        </p>
        <a href="mailto:vinayyadav2229@email.com" className={styles.contactBtn}>
          Contact Me
        </a>

        <a href="/resume.pdf" download="My-Resume.pdf" target="_blank" rel="nooper noreferrer"
        className={styles.resumeBtn}>Download CV</a>
      </div>
      <img
        src={getImageUrl("hero/hero.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
