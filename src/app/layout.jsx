import '@ant-design/v5-patch-for-react-19';
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Boxful App",
  description: "La mejor plataforma para gestionar tus envíos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={monaSans.variable}>
        <AntdRegistry>{children}</AntdRegistry>
      </body>
    </html>
  );
}