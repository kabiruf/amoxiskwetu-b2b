import { Container, Paper, Title, Text, Group, Button, Switch, Select, Divider } from '@mantine/core';

const Settings = () => {
  return (
    <Container size="sm">
      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <Title order={2} mb="lg">Settings</Title>

        <Text weight={500} mb="sm">Notifications</Text>
        <Group position="apart">
          <Text>Email Notifications</Text>
          <Switch onLabel="ON" offLabel="OFF" size="lg" defaultChecked />
        </Group>
        <Group position="apart" mt="md">
          <Text>SMS Notifications</Text>
          <Switch onLabel="ON" offLabel="OFF" size="lg" />
        </Group>
        <Group position="apart" mt="md">
          <Text>Push Notifications</Text>
          <Switch onLabel="ON" offLabel="OFF" size="lg" />
        </Group>

        <Divider my="xl" />

        <Text weight={500} mb="sm">Appearance</Text>
        <Select
          label="Theme"
          placeholder="Choose theme"
          data={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
          defaultValue="light"
          mb="md"
        />
        <Select
          label="Language"
          placeholder="Choose language"
          data={[
            { value: 'en', label: 'English' },
            { value: 'es', label: 'Spanish' },
            { value: 'fr', label: 'French' },
          ]}
          defaultValue="en"
        />

        <Group position="center" mt="xl">
          <Button>Save Settings</Button>
        </Group>
      </Paper>
    </Container>
  );
};

export default Settings;
