import { stack } from "../../data/stack";
import styles from "./StackSection.module.css";

export default function StackSection() {
  return (
    <section>
      <h2 className="section-title">Stack:</h2>
      <dl className={styles.grid}>
        {Object.entries(stack).map(([category, items]) => (
          <div key={category}>
            <dt>{category} <span aria-hidden="true">&gt;</span></dt>
            <dd>{items.map(item => <span key={item}>{item}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
