import "./globals.css";

export const metadata = {
  title: "Loan EMI Calculator",
  description: "Calculate your monthly loan EMI and total interest.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-muted/40 text-foreground min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
