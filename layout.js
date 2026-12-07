import "./globals.css";
import { Cairo, Amiri, Tajawal } from "next/font/google";
const cairo = Cairo({ subsets: ["arabic","latin"], variable: "--f-cairo" });
const amiri = Amiri({ subsets: ["arabic","latin"], weight: ["400","700"], variable: "--f-amiri" });
const tajawal = Tajawal({ subsets: ["arabic","latin"], weight: ["300","400","500","700"], variable: "--f-taj" });
export const metadata = { title: "إلى مريومتي.. حكاية لم تنتهِ بعد ❤️", description: "حكاية كُتبت لمريم" };
export const viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }) {
  return (<html lang="ar" dir="rtl"><body className={`${cairo.variable} ${amiri.variable} ${tajawal.variable}`}>{children}</body></html>);
}
