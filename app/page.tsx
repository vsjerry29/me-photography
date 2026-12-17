import SiteHeader from "@/components/SiteHeader";
import EditorialHero from "@/components/EditorialHero";
import SelectedWork from "@/components/SelectedWork";
import PhotoAlbum from "@/components/PhotoAlbum";
import InteractiveSections from "@/components/InteractiveSections";
import SiteFooter from "@/components/SiteFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <EditorialHero />
        <SelectedWork />
        <PhotoAlbum />
        <InteractiveSections />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
