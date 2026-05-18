import { render, screen } from '@testing-library/react';
import CustomerModal from '@/components/ui/CustomerModal';
import { customers } from '@/data/mockData';

describe('CustomerModal', () => {
  it('abre e mostra o conteúdo', () => {
    render(<CustomerModal customer={customers[0]} open onClose={() => undefined} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Ações do cliente')).toBeInTheDocument();
    expect(screen.getByText(/Ana Souza/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enviar e-mail' })).toBeInTheDocument();
  });
});
