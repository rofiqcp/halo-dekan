import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Halo Dekan",
  description: "Platform pengaduan akademik terpadu untuk membantu mahasiswa dalam menyelesaikan berbagai permasalahan akademik dengan cepat dan transparan.",
  icons: {
    icon: "/images/halo_dekan_logo_trans.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-corporate-light text-corporate-gray">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        {/* Tawk.to Script */}
        <Script id="tawk-to" strategy="lazyOnload">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/689c651794b66319261b5374/1j2helq04';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
