export const metadata = {
  title: "Onboarding Fraud Blog",
  description: "A blog post series about fake sign-ups, with a detector demo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
