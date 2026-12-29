import styles from "./Button.module.css";

export default function Button({ text, link, size }) {
  //size - sm md or lg to add class
  const btnSize = `styles.${size}`;
  return (
    <button
      className={`${styles.btn} ${styles[size]}`}
      onClick={() => window.open(link, "_blank")}
    >
      <span className={styles.button}>{text}</span>
    </button>
  );
}
