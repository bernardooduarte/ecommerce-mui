import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import CustomerAccordion from '@/components/ui/CustomerAccordion';
import { customers } from '@/data/mockData';

const meta = {
  title: 'UI/CustomerAccordion',
  component: CustomerAccordion,
  args: {
    customer: customers[0],
  },
} satisfies Meta<typeof CustomerAccordion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
