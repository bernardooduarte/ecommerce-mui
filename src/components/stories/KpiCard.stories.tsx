import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import KpiCard from '@/components/ui/KpiCard';

const meta = {
  title: 'UI/KpiCard',
  component: KpiCard,
  args: {
    title: 'Vendas',
    value: 'R$ 24.500',
    description: '+12% este mês',
    icon: <AttachMoneyIcon />,
  },
} satisfies Meta<typeof KpiCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
