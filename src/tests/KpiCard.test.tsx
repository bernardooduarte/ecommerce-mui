import { render, screen } from '@testing-library/react';
import KpiCard from '@/components/ui/KpiCard';

describe('KpiCard', () => {
  it('renderiza título e valor', () => {
    render(<KpiCard title="Vendas" value="R$ 24.500" />);

    expect(screen.getByText('Vendas')).toBeInTheDocument();
    expect(screen.getByText('R$ 24.500')).toBeInTheDocument();
  });
});
