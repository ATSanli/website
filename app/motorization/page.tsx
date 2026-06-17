import CatalogCategoryPage from '@/components/site/CatalogCategoryPage';

export const revalidate = 60;

export default function MotorizationPage() {
  return <CatalogCategoryPage slug="motorization" fallbackTitle="Motorization" />;
}