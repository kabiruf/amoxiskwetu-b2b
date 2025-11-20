import { Outlet } from 'react-router-dom';
import { AppShell, Group, Text } from '@mantine/core';
import Sidebar from './Sidebar';

const DashboardPage = () => {
  return (
    <AppShell
      padding="md"
      navbar={<AppShell.Navbar width={{ base: 300, sm: 200 }} p="xs"><Sidebar /></AppShell.Navbar>}
      header={<AppShell.Header height={60} p="xs"><Group sx={{ height: '100%' }} px={20} position="apart"><Text>Amosi-b2b</Text></Group></AppShell.Header>}
      styles={(theme) => ({
        main: { backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[8] : theme.colors.gray[0] },
      })}
    >
      <Outlet />
    </AppShell>
  );
};

export default DashboardPage;
