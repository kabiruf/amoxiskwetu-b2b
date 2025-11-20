import { NavLink as MantineNavLink, Button, Box } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { IconUser, IconSettings, IconCreditCard, IconHelp, IconLogout } from '@tabler/icons-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  return (
    <Box>
      <MantineNavLink label="Profile" icon={<IconUser size={16} />} component="a" href="/dashboard/profile" />
      <MantineNavLink label="Settings" icon={<IconSettings size={16} />} component="a" href="/dashboard/settings" />
      <MantineNavLink label="Billing" icon={<IconCreditCard size={16} />} component="a" href="/dashboard/billing" />
      <MantineNavLink label="Support" icon={<IconHelp size={16} />} component="a" href="/dashboard/support" />
      <Button onClick={handleLogout} leftIcon={<IconLogout size={16} />} fullWidth mt="md">
        Logout
      </Button>
    </Box>
  );
};

export default Sidebar;
