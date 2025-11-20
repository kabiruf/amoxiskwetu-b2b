import { Container, Paper, Title, Group, Button, Table, Card, Text, Badge } from '@mantine/core';

const Billing = () => {
  const elements = [
    { date: '2023-10-26', description: 'Monthly Subscription', amount: '$10.00', status: 'Paid' },
    { date: '2023-09-26', description: 'Monthly Subscription', amount: '$10.00', status: 'Paid' },
    { date: '2023-08-26', description: 'Monthly Subscription', amount: '$10.00', status: 'Paid' },
  ];

  const rows = elements.map((element) => (
    <tr key={element.date}>
      <td>{element.date}</td>
      <td>{element.description}</td>
      <td>{element.amount}</td>
      <td><Badge color={element.status === 'Paid' ? 'green' : 'orange'}>{element.status}</Badge></td>
    </tr>
  ));

  return (
    <Container size="md">
      <Title order={2} mb="lg">Billing</Title>
      <Card withBorder radius="md" p="lg" mb="lg">
        <Group position="apart">
          <Text weight={500}>Current Plan</Text>
          <Badge color="blue">Pro</Badge>
        </Group>
        <Text size="sm" mt="sm">You are currently on the Pro plan. Your next payment of $10.00 is due on 2023-11-26.</Text>
        <Group position="right" mt="md">
            <Button variant="outline">Change Plan</Button>
            <Button variant="outline" color="red">Cancel Subscription</Button>
        </Group>
      </Card>

      <Paper withBorder shadow="md" p={30} radius="md">
        <Title order={3} mb="lg">Billing History</Title>
        <Table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </Table>
        <Group position="center" mt="xl">
          <Button>Download Invoices</Button>
        </Group>
      </Paper>
    </Container>
  );
};

export default Billing;
