import React, { useState } from "react";
import type { InputProps } from "./Input.types";
import styles from "./Input.module.css";

export const Input: React.FC<InputProps> = ({
  type = "text",
  value,
  onChange,
  label,
  placeholder,
  clearable,
  disabled,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const actualType =
    type === "password" ? (showPassword ? "text" : "password") : type;

  const handleClear = () => {
    if (disabled) return;
    onChange("");
  };

  const changeValue = (delta: number) => {
    const numValue = parseFloat(value as string) || 0;
    onChange(String(numValue + delta));
  };

  const showClearButton = clearable && value;

  return (
    <div className={styles.container}>
      {label && <label className={styles.label}>{label}</label>}

      <div className={styles.inputWrapper}>
        <input
          className={`${styles.input} ${error ? styles.error : ""}`}
          type={actualType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
        />
        {(type !== "text" || showClearButton) && (
          <div className={styles.inputButtons}>
            {showClearButton && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClear}
                aria-label="Clear"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                  <line x1="10" y1="10" x2="40" y2="40" />
                  <line x1="40" y1="10" x2="10" y2="40" />
                </svg>
              </button>
            )}

            {type === "number" && (
              <div className={styles.numberControls}>
                <button
                  type="button"
                  className={styles.numberButton}
                  onClick={() => changeValue(1)}
                  disabled={disabled}
                  aria-label="Increment"
                >
                  ▲
                </button>
                <button
                  type="button"
                  className={styles.numberButton}
                  onClick={() => changeValue(-1)}
                  disabled={disabled}
                  aria-label="Decrement"
                >
                  ▼
                </button>
              </div>
            )}

            {type === "password" && (
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide" : "Show"}
              >
                👁
              </button>
            )}
          </div>
        )}
      </div>

      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};
