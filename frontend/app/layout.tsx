import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Partner AI Agent - Playwright & OpenAI Onboarding System',
  description: 'AI-Powered Partner Creation and Onboarding Automation Agent',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
