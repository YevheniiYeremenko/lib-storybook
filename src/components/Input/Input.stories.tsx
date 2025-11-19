import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  component: Input,
  title: "Components/Input",
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Text: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Input {...args} value={value} onChange={setValue} />;
  },
  args: {
    type: "text",
    value: "",
    placeholder: "Enter text",
    clearable: false,
  },
};

export const TextWithClearable: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Input {...args} value={value} onChange={setValue} />;
  },
  args: {
    type: "text",
    value: "Sample text",
    placeholder: "Enter text",
    clearable: true,
  },
};

export const Password: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Input {...args} value={value} onChange={setValue} />;
  },
  args: {
    type: "password",
    value: "",
    placeholder: "Enter password",
    clearable: false,
  },
};

export const PasswordWithClearable: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Input {...args} value={value} onChange={setValue} />;
  },
  args: {
    type: "password",
    value: "samplepassword",
    placeholder: "Enter password",
    clearable: true,
  },
};

export const Number: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Input {...args} value={value} onChange={setValue} />;
  },
  args: {
    type: "number",
    value: "123",
    placeholder: "Enter number",
    clearable: false,
  },
};

export const NumberWithClearable: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Input {...args} value={value} onChange={setValue} />;
  },
  args: {
    type: "number",
    value: "456",
    placeholder: "Enter number",
    clearable: true,
  },
};
