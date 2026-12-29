import styles from './FilterChips.module.css';

interface FilterChipsProps {
  /** Describes the group to screen readers. */
  label: string;
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
}

/** A row of buttons where one option is always selected. */
export function FilterChips({ label, options, selected, onSelect }: FilterChipsProps) {
  return (
    <div role="group" aria-label={label} className={styles.group}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={styles.chip}
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
