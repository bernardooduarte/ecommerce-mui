import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import OrdersTable from '@/components/ui/OrdersTable';
import { orders } from '@/data/mockData';

const meta = {
  title: 'UI/OrdersTable',
  component: OrdersTable,
  args: {
    orders,
  },
} satisfies Meta<typeof OrdersTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
