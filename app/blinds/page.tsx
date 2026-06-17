import CatalogCategoryPage from '@/components/site/CatalogCategoryPage';

export const revalidate = 60;

export default function BlindsPage() {
  return <CatalogCategoryPage slug="blinds" fallbackTitle="Blinds" />;
}