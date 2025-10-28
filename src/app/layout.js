
export const metadata = {
  title: "Coffee Kidil",
  description: "Where ever you go, its coffee to",
};

export const viewport ={
   width : 'device-width', 
   initialScale : 1.0,
   maximumScale : 1.0,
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
