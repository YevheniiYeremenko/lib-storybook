export interface SidebarMenuItem {
  id: string;
  label: string;
  href?: string;
  children?: SidebarMenuItem[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: SidebarMenuItem[];
}
