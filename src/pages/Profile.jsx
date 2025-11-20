import { useAuthState } from 'react-firebase-hooks/auth';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { Container, Paper, Title, Text, Avatar, Group, Button } from '@mantine/core';

const Profile = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut(auth).then(() => {
      navigate('/login');
    });
  };

  return (
    <Container size="sm">
      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <Group position="center">
          <Avatar src={user?.photoURL} size={120} radius={120} mx="auto" />
        </Group>
        <Title order={2} align="center" mt="md">
          {user?.displayName || 'User'}
        </Title>
        <Text align="center" color="dimmed" size="sm">
          {user?.email}
        </Text>
        <Text align="center" mt="lg">
          More profile information will be available here in the future.
        </Text>
        <Group position="center" mt="md">
          <Button onClick={handleLogout} color="red">Log Out</Button>
        </Group>
      </Paper>
    </Container>
  );
};

export default Profile;
