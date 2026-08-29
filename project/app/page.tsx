import { Hero } from '@/components/hero';
import { FavoritesCarousel } from '@/components/favorites-carousel';
import { StorySection } from '@/components/story-section';
import { ContactSection } from '@/components/contact-section';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { getFeaturedItems, getRestaurantSettings } from '@/lib/data';

export default async function Home() {
  const [featuredItems, settings] = await Promise.all([
    getFeaturedItems(),
    getRestaurantSettings(),
  ]);

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <FavoritesCarousel items={featuredItems} />
        <StorySection settings={settings} />
        <ContactSection settings={settings} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
