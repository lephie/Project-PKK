
export const metadata = {
  title: "Coffee Kidil",
  description: "Where ever you go, its coffee to",
  viewport: "width=device-width, initial-scale=1.0",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
