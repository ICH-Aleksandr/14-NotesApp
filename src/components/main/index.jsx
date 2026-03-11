import styles from "./styles.module.css";
import React from "react";

const Main = ({ children }) => {
  return <main className={styles.main}>{children}</main>;
};
export default Main;
