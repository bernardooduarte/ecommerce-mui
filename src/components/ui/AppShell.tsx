'use client';

import {
    AppBar,
    Box,
    Toolbar,
    Typography,
} from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { ReactNode } from 'react';
import Sidebar, { SidebarItem, drawerWidth } from './Sidebar';

type AppShellProps = {
    children: ReactNode;
    menu: SidebarItem[];
    currentScreen: string;
    onNavigate: (screen: 'home' | 'customers') => void;
};

export default function AppShell({
    children,
    menu,
    currentScreen,
    onNavigate,
}: AppShellProps) {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f6fa' }}>
            <AppBar
                position="fixed"
                sx={{
                    zIndex: 1201,
                    bgcolor: '#111827',
                }}
            >
                <Toolbar>
                    <StorefrontIcon sx={{ mr: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        E-commerce Admin
                    </Typography>
                </Toolbar>
            </AppBar>

            <Sidebar
                items={menu}
                currentScreen={currentScreen}
                onNavigate={onNavigate}
            />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 4,
                    mt: '64px',
                    ml: `${drawerWidth}px`,
                }}
            >
                {children}
            </Box>
        </Box>
    );
}