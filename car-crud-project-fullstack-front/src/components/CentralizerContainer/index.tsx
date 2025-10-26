import styles from "./style.module.css";

interface CentralizedContainerProps {
  children: React.ReactNode;
}

export const CentralizedContainer = ({
  children,
}: CentralizedContainerProps) => {
  return <div className={styles.container}>{children}</div>;
};
