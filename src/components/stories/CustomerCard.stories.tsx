import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import CustomerCard from '@/components/ui/CustomerCard';

const meta = {
  title: 'UI/CustomerCard',
  component: CustomerCard,
  args: {
    name: 'Ana Souza',
    email: 'ana@email.com',
    status: 'VIP',
    city: 'São Paulo',
  },
} satisfies Meta<typeof CustomerCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
