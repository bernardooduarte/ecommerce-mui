import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import CustomerDrawer from '@/components/ui/CustomerDrawer';
import { customers } from '@/data/mockData';

const meta = {
  title: 'UI/CustomerDrawer',
  component: CustomerDrawer,
  args: {
    customer: customers[0],
    open: true,
    onClose: () => undefined,
  },
} satisfies Meta<typeof CustomerDrawer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Open: Story = {};
