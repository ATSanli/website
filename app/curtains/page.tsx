import CatalogCategoryPage from '@/components/site/CatalogCategoryPage';

export const revalidate = 60;

export default function CurtainsPage() {
  return <CatalogCategoryPage slug="curtains" fallbackTitle="Curtains" />;
}