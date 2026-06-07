import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dianxiaoqi.com"),
  title: {
    default: "店小七 - 微信小店商家的浏览器工作台",
    template: "%s - 店小七",
  },
  description:
    "店小七帮助微信小店商家在浏览器中处理商品复制、商品提审、订单管理、违规词检测和多店铺运营任务。",
  openGraph: {
    title: "店小七 - 微信小店商家的浏览器工作台",
    description:
      "店小七帮助微信小店商家在浏览器中处理商品复制、商品提审、订单管理、违规词检测和多店铺运营任务。",
    url: "https://dianxiaoqi.com",
    siteName: "店小七",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
