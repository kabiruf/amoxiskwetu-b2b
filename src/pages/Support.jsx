import { Container, Paper, Title, Group, Button, TextInput, Textarea, Accordion } from '@mantine/core';

const Support = () => {
  return (
    <Container size="md">
      <Title order={2} mb="lg">Support</Title>
      <Paper withBorder shadow="md" p={30} radius="md" mb="lg">
        <Title order={3} mb="lg">Contact Us</Title>
        <TextInput label="Your Name" placeholder="John Doe" required mb="md" />
        <TextInput label="Your Email" placeholder="john.doe@example.com" required mb="md" />
        <Textarea
          label="Your Message"
          placeholder="Please describe your issue in detail..."
          required
          minRows={4}
          mb="md"
        />
        <Group position="right">
          <Button>Submit</Button>
        </Group>
      </Paper>

      <Paper withBorder shadow="md" p={30} radius="md">
        <Title order={3} mb="lg">Frequently Asked Questions</Title>
        <Accordion variant="separated">
          <Accordion.Item value="faq-1">
            <Accordion.Control>How do I reset my password?</Accordion.Control>
            <Accordion.Panel>You can reset your password by clicking on the &quot;Forgot Password&quot; link on the login page.</Accordion.Panel>
          </Accordion.Item>

          <Accordion.Item value="faq-2">
            <Accordion.Control>How do I change my subscription plan?</Accordion.Control>
            <Accordion.Panel>You can change your subscription plan from the Billing page. Click on the &quot;Change Plan&quot; button to see the available options.</Accordion.Panel>
          </Accordion.Item>

          <Accordion.Item value="faq-3">
            <Accordion.Control>Where can I find my invoices?</Accordion.Control>
            <Accordion.Panel>You can download your invoices from the Billing page by clicking the &quot;Download Invoices&quot; button.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Paper>
    </Container>
  );
};

export default Support;
