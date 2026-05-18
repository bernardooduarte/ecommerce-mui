import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OrdersTable from '@/components/ui/OrdersTable';
import { orders } from '@/data/mockData';

describe('OrdersTable', () => {
  it('filtra pedidos por cliente, produto, pedido ou status', async () => {
    const user = userEvent.setup();
    render(<OrdersTable orders={orders} />);

    await user.type(screen.getByRole('textbox', { name: 'Filtrar pedidos' }), 'Mouse');

    const table = screen.getByRole('table', { name: 'Tabela de pedidos' });
    expect(within(table).getByText('Mouse Wireless')).toBeInTheDocument();
    expect(within(table).queryByText('Notebook Gamer')).not.toBeInTheDocument();
  });
});
