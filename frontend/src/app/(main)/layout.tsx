import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GaijinGo | Learn",
  description: "...",
  icons: {
    icon: "favicon.png",
  },
};

// Componentes
import { SidebarComponent } from "@/shared/components/Sidebar/page";

function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body
        className={`antialiased`}
        style={{ display: "flex", flexDirection: "row", gap: "20px" }}
      >
        <SidebarComponent />
        {children}
      </body>
    </html>
  );
}

export default RootLayout;
