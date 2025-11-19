import React, { useState } from "react";
import type { SidebarMenuProps, SidebarMenuItem } from "./SidebarMenu.types";
import styles from "./SidebarMenu.module.css";

const MenuItemNode: React.FC<{ item: SidebarMenuItem }> = ({ item }) => {
  const [open, setOpen] = useState(false);
  const hasChildren = !!item.children?.length;

  return (
    <div className={styles.menuItem}>
      {hasChildren ? (
        <button
          type="button"
          className={`${styles.menuButton} ${open ? styles.open : ""}`}
          onClick={() => setOpen((o) => !o)}
        >
          {item.label}
        </button>
      ) : item.href ? (
        <a href={item.href} className={styles.menuLink}>
          {item.label}
        </a>
      ) : (
        <span className={styles.menuLabel}>{item.label}</span>
      )}
      {hasChildren && (
        <div className={`${styles.submenu} ${open ? styles.open : ""}`}>
          {item.children!.map((child) => (
            <MenuItemNode key={child.id} item={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  items,
}) => {
  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}
      <aside className={`${styles.sidebar} ${!isOpen ? styles.closed : ""}`}>
        {items.map((item) => (
          <MenuItemNode key={item.id} item={item} />
        ))}
      </aside>
    </>
  );
};
