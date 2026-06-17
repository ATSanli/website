import CatalogCategoryPage from '@/components/site/CatalogCategoryPage';

export const revalidate = 60;

export default function DraperyPage() {
  return <CatalogCategoryPage slug="drapery" fallbackTitle="Drapery" />;
}