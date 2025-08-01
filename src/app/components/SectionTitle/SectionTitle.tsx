import React from "react";
import styles from "./SectionTitle.module.css";

interface Props {
  children: React.ReactNode;
}

const SectionTitle = ({children}: Props) => {
  return <h2 className={styles.sectionTitle}>{children}</h2>;
};

export default SectionTitle;
