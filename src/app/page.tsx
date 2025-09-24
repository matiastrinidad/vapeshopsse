import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import ResponsibleMarketing from "@/components/ResponsibleMarketing";
import SocialSection from "@/components/SocialSection";
import Newsletter from "@/components/Newsletter";
import { fetchProducts } from "@/app/actions/products";

export default async function HomePage() {
  const products = await fetchProducts();

  return (
    <div>
      <Hero />
      <FeaturedProducts products={products} />
      <ResponsibleMarketing />
      <SocialSection />
      <Newsletter />
    </div>
  );
}
