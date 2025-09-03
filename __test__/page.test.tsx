import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Page from '@/app/page';
import exp from "node:constants";

// Mock the AcmeLogo component to isolate the test to the Page component
// jest.mock('@/app/ui/acme-logo', () => {
//     return function DummyAcmeLogo() {
//         return <div data-testid="acme-logo" />;
//     };
// });

describe('Page', () => {
    it('renders the main heading', () => {
        render(<Page />);

        // Check for the "Welcome to Acme" text.
        // Using a regular expression to make the test case-insensitive.
        const heading = screen.getByText(/Welcome to Acme/i);

        expect(heading).toBeInTheDocument();
        // Check that it's wrapped in a <strong> tag
        expect(heading.tagName).toBe('STRONG');
    });

   const greeting = (guest: string) => `hello, ${guest}`

    it('should greet the user with a message', () => {
        const guest = 'John';
        const message = greeting(guest);
        expect(message).toBe(`hello, ${guest}`);
    })
});