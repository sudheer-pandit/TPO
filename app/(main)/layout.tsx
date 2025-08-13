import Footer from "@/components/common/footer";
import NavbarComponent from "@/components/common/navbar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <NavbarComponent />
      {children}
      <Footer/>
    </main>
  );
}
