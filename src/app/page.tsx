'use client';

import { useState } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import AppShell from '@/components/ui/AppShell';
import HomeDashboard from '@/components/ui/HomeDashboard';
import CustomersPage from '@/components/ui/CustomersPage';

export default function Page() {
  const [screen, setScreen] = useState<'home' | 'customers'>('home');

  const renderScreen = () => {
    switch (screen) {
      case 'customers':
        return <CustomersPage />;
      case 'home':
      default:
        return <HomeDashboard />;
    }
  };

  return (
    <AppShell
      menu={[
        { label: 'Home', icon: <HomeIcon />, value: 'home' },
        { label: 'Clientes', icon: <PeopleIcon />, value: 'customers' },
      ]}
      currentScreen={screen}
      onNavigate={setScreen}
    >
      {renderScreen()}
    </AppShell>
  );
}
