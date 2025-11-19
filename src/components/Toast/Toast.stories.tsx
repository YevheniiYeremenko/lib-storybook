import type { Meta, StoryObj } from "@storybook/react-vite";

import { Toast } from "./Toast";

const meta = {
  component: Toast,
  title: "Components/Toast",
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Toast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    message: "This is an informational message",
    type: "info",
    duration: 0, // No auto-dismiss for story
    showCloseButton: true,
  },
};

export const Success: Story = {
  args: {
    message: "Operation completed successfully",
    type: "success",
    duration: 0,
    showCloseButton: true,
  },
};

export const Error: Story = {
  args: {
    message: "Something went wrong!",
    type: "error",
    duration: 0,
    showCloseButton: true,
  },
};

export const Warning: Story = {
  args: {
    message: "Warning: Please check your input",
    type: "warning",
    duration: 0,
    showCloseButton: true,
  },
};

export const LongDuration: Story = {
  args: {
    message: "This toast has a long duration",
    type: "info",
    duration: 8000,
    showCloseButton: true,
  },
};

export const NoCloseButton: Story = {
  args: {
    message: "No close button - only auto dismiss",
    type: "info",
    duration: 4000,
    showCloseButton: false,
  },
};
