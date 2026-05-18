import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import CustomerModal from '@/components/ui/CustomerModal';
import { customers } from '@/data/mockData';

const meta = {
  title: 'UI/CustomerModal',
  component: CustomerModal,
  args: {
    customer: customers[0],
    open: true,
    onClose: () => undefined,
  },
} satisfies Meta<typeof CustomerModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Open: Story = {};
