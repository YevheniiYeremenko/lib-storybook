import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { SidebarMenu } from "./SidebarMenu";

const meta = {
  component: SidebarMenu,
} satisfies Meta<typeof SidebarMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

const menuItems = [
  {
    id: "1",
    label: "Головна",
    href: "/",
  },
  {
    id: "2",
    label: "Курси",
    children: [
      {
        id: "2.1",
        label: "React",
        href: "/courses/react",
      },
      {
        id: "2.2",
        label: "TypeScript",
        href: "/courses/typescript",
      },
    ],
  },
  {
    id: "3",
    label: "Контакти",
    href: "/contacts",
  },
];

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);
    return (
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={menuItems}
      />
    );
  },
  args: {
    isOpen: true,
    onClose: () => {},
    items: menuItems,
  },
};
