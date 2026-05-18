'use client';

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from '@mui/material';
import { ReactNode } from 'react';

export type SidebarItem = {
  label: string;
  icon: ReactNode;
  value: 'home' | 'customers';
};

type SidebarProps = {
  items: SidebarItem[];
  currentScreen: string;
  onNavigate: (screen: 'home' | 'customers') => void;
};

const drawerWidth = 240;

export default function Sidebar({
  items,
  currentScreen,
  onNavigate,
}: SidebarProps) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          borderRight: '1px solid #e5e7eb',
        },
      }}
    >
      <Toolbar />

      <List sx={{ px: 1 }}>
        {items.map((item) => (
          <ListItemButton
            key={item.value}
            selected={currentScreen === item.value}
            onClick={() => onNavigate(item.value)}
            sx={{
              borderRadius: 2,
              mb: 1,
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}

export { drawerWidth };