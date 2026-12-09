import "../globals.css";

// Root layout for "/" only: it just forwards visitors to their language.
export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
