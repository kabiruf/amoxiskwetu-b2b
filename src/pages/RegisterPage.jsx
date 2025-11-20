import { Link, useNavigate } from 'react-router-dom';
import { useCreateUserWithEmailAndPassword } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';
import { TextInput, PasswordInput, Button, Paper, Title, Text, Container } from '@mantine/core';
import { useForm } from '@mantine/form';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [createUserWithEmailAndPassword, user, loading, error] = useCreateUserWithEmailAndPassword(auth);

    const form = useForm({
        initialValues: {
            email: '',
            password: '',
        },

        validate: {
            email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
        },
    });

    const handleRegister = (values) => {
        createUserWithEmailAndPassword(values.email, values.password);
    };

    if (user) {
        navigate('/dashboard/profile');
    }

    return (
        <Container size={420} my={40}>
            <Title
                align="center"
                sx={(theme) => ({ fontFamily: `Greycliff CF, ${theme.fontFamily}`, fontWeight: 900 })}
            >
                Create an account
            </Title>
            <Text color="dimmed" size="sm" align="center" mt={5}>
                Already have an account?{' '}
                <Link to="/login">Sign in</Link>
            </Text>

            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <form onSubmit={form.onSubmit(handleRegister)}>
                    <TextInput
                        required
                        label="Email"
                        placeholder="your@email.com"
                        {...form.getInputProps('email')}
                    />
                    <PasswordInput
                        required
                        label="Password"
                        placeholder="Your password"
                        mt="md"
                        {...form.getInputProps('password')}
                    />
                    <Button fullWidth mt="xl" type="submit" loading={loading}>
                        Register
                    </Button>
                </form>
                {error && <Text color="red" size="sm" align="center" mt={5}>{error.message}</Text>}
            </Paper>
        </Container>
    );
}

export default RegisterPage;
