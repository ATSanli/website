import CatalogCategoryPage from '@/components/site/CatalogCategoryPage';

export const revalidate = 60;

export default function ShadesPage() {
  return <CatalogCategoryPage slug="shades" fallbackTitle="Shades" />;
}