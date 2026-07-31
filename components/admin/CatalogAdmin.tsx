'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';

type ProductCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  imageUrl?: string | null;
  cloudinaryPublicId?: string | null;
  sortOrder: number;
  isActive: boolean;
  _count?: {
    products: number;
  };
  targetPage?: string | null;
};

type Product = {
  id: string;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  cloudinaryPublicId?: string | null;
  sortOrder: number;
  isActive: boolean;
  categoryId?: string | null;
  category?: {
    id: string;
    name: string;
  } | null;
};

const emptyImage = {
  imageUrl: '',
  cloudinaryPublicId: '',
};

function getCategoryHref(category: { slug: string; name: string }) {
  const slug = category.slug.toLowerCase();

  if (slug === 'blinds' || slug.startsWith('blinds-')) return '/blinds';
  if (slug === 'shades' || slug.startsWith('shades-')) return '/shades';
  if (slug === 'curtains' || slug.startsWith('curtains-')) return '/curtains';
  if (slug === 'drapery' || slug.startsWith('drapery-')) return '/drapery';
  if (slug === 'motorization' || slug.startsWith('motorization-')) {
    return '/motorization';
  }

  return `/products/${category.slug}`;
}

export default function CatalogAdmin() {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const emptyCategoryForm = {
    name: '',
    description: '',
    imageUrl: '',
    cloudinaryPublicId: '',
    sortOrder: 0,
    isActive: true,
    targetPage: '',
  };

  const [categoryForm, setCategoryForm] = useState({
    ...emptyCategoryForm,
  });

  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    categoryId: '',
    sortOrder: 0,
    isActive: true,
    ...emptyImage,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [uploadingCategory, setUploadingCategory] = useState(false);
  const [uploadingProduct, setUploadingProduct] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);

  const activeCategories = useMemo(
    () => categories.filter((category) => category.isActive),
    [categories]
  );

  const resetCategoryForm = () => {
    setCategoryForm({ ...emptyCategoryForm });
    setEditingCategoryId(null);
  };

  const handleEditCategory = (category: ProductCategory) => {
    setEditingCategoryId(category.id);

    setCategoryForm({
      name: category.name || '',
      description: category.description || '',
      imageUrl: category.imageUrl || '',
      cloudinaryPublicId: category.cloudinaryPublicId || '',
      sortOrder: category.sortOrder || 0,
      isActive: category.isActive,
      targetPage: category.targetPage || '',
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleSubmitCategory = async () => {
    if (!categoryForm.name.trim()) {
      setError('Category name is required.');
      return;
    }

    const isEditing = Boolean(editingCategoryId);

    setSaving(true);
    setError(null);

    try {
      const payload = {
        itemType: 'category',
        ...(editingCategoryId ? { id: editingCategoryId } : {}),
        name: categoryForm.name,
        description: categoryForm.description,
        imageUrl: categoryForm.imageUrl,
        cloudinaryPublicId: categoryForm.cloudinaryPublicId,
        sortOrder: Number(categoryForm.sortOrder) || 0,
        isActive: categoryForm.isActive,
        targetPage: categoryForm.targetPage || '',
      };

      const res = await fetch('/api/admin/catalog', {
        method: isEditing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data?.error ||
            `Failed to ${isEditing ? 'update' : 'create'} category.`
        );
      }

      resetCategoryForm();
      await fetchCatalog();
      showSuccess(isEditing ? 'Category updated.' : 'Category created.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const fetchCatalog = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/catalog', {
        cache: 'no-store',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to load catalog.');
      }

      setCategories(Array.isArray(data?.categories) ? data.categories : []);
      setProducts(Array.isArray(data?.products) ? data.products : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load catalog.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  const showSuccess = (message: string) => {
    setSuccess(message);
    window.setTimeout(() => setSuccess(null), 2500);
  };

  const uploadImage = async (
    file: File | undefined,
    target: 'category' | 'product'
  ) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }

    target === 'category'
      ? setUploadingCategory(true)
      : setUploadingProduct(true);

    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload/catalog', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Image upload failed.');
      }

      if (target === 'category') {
        setCategoryForm((current) => ({
          ...current,
          imageUrl: data.imageUrl,
          cloudinaryPublicId: data.cloudinaryPublicId,
        }));
      } else {
        setProductForm((current) => ({
          ...current,
          imageUrl: data.imageUrl,
          cloudinaryPublicId: data.cloudinaryPublicId,
        }));
      }

      showSuccess('Image uploaded successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      target === 'category'
        ? setUploadingCategory(false)
        : setUploadingProduct(false);
    }
  };

  const createProduct = async () => {
    if (!productForm.name.trim()) {
      setError('Product name is required.');
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'product',
          ...productForm,
          categoryId: productForm.categoryId || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to create product.');
      }

      setProductForm({
        name: '',
        description: '',
        categoryId: '',
        sortOrder: 0,
        isActive: true,
        ...emptyImage,
      });

      await fetchCatalog();
      showSuccess('Product created.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed.');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (
    type: 'category' | 'product',
    id: string,
    isActive: boolean
  ) => {
    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/catalog', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          id,
          isActive,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update item.');
      }

      await fetchCatalog();
      showSuccess('Item updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const deleteItem = async (type: 'category' | 'product', id: string) => {
    const confirmed = window.confirm(`Delete this ${type}?`);

    if (!confirmed) return;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/admin/catalog?type=${type}&id=${id}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to delete item.');
      }

      await fetchCatalog();
      showSuccess('Item deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700">
          {success}
        </div>
      )}



      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card elevated>
          <div className="space-y-5 p-6">
            <div>
              <h2 className="text-xl font-bold text-[#082A55]">
                {editingCategoryId ? 'Edit Category' : 'Create Category'}
              </h2>
              <p className="text-sm text-[#64748B]">
                Example: Blinds, Shades, Curtains, Drapery, Motorization.
              </p>
            </div>

            <ImageUploader
              imageUrl={categoryForm.imageUrl}
              uploading={uploadingCategory}
              onUpload={(file) => uploadImage(file, 'category')}
            />

            <div>
              <label className="mb-2 block text-sm font-bold text-[#082A55]">
                Target Page
              </label>

              <select
                value={categoryForm.targetPage || ''}
                onChange={(event) =>
                  setCategoryForm((prev) => ({
                    ...prev,
                    targetPage: event.target.value,
                  }))
                }
                className="h-11 w-full rounded-lg border border-[#E6E1D8] bg-white px-3 text-sm text-[#0F172A] outline-none transition focus:border-[#082A55] focus:ring-2 focus:ring-[#082A55]/10"
              >
                <option value="">Dynamic Product Category Page</option>
                <option value="/blinds">Blinds Page</option>
                <option value="/shades">Shades Page</option>
                <option value="/curtains">Curtains Page</option>
                <option value="/drapery">Drapery Page</option>
                <option value="/motorization">Motorization Page</option>
              </select>

              <p className="mt-1 text-xs text-[#64748B]">
                Header menu uses this page. Admin View Page opens the category detail page.
              </p>
            </div>

            <Input
              value={categoryForm.name}
              onChange={(event) =>
                setCategoryForm({ ...categoryForm, name: event.target.value })
              }
              placeholder="Category name"
            />

            <Textarea
              value={categoryForm.description}
              onChange={(event) =>
                setCategoryForm({
                  ...categoryForm,
                  description: event.target.value,
                })
              }
              rows={4}
              placeholder="Short description"
            />

            <Input
              type="number"
              value={String(categoryForm.sortOrder)}
              onChange={(event) =>
                setCategoryForm({
                  ...categoryForm,
                  sortOrder: Number(event.target.value),
                })
              }
              placeholder="Sort order"
            />

            <label className="flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3 text-sm font-semibold text-[#082A55]">
              <input
                type="checkbox"
                checked={categoryForm.isActive}
                onChange={(event) =>
                  setCategoryForm({
                    ...categoryForm,
                    isActive: event.target.checked,
                  })
                }
                className="h-4 w-4 accent-[#082A55]"
              />
              Active
            </label>

            <Button
              onClick={handleSubmitCategory}
              disabled={saving || uploadingCategory}
            >
              {editingCategoryId ? 'Update Category' : 'Create Category'}
            </Button>

            {editingCategoryId && (
              <Button
                onClick={resetCategoryForm}
                disabled={saving || uploadingCategory}
                variant="secondary"
              >
                Cancel Edit
              </Button>
            )}
          </div>
        </Card>

        <Card elevated>
          <div className="space-y-5 p-6">
            <div>
              <h2 className="text-xl font-bold text-[#082A55]">
                Add Product
              </h2>
              <p className="text-sm text-[#64748B]">
                Add products under categories. Example: Wood Blinds, Zebra Shades.
              </p>
            </div>

            <ImageUploader
              imageUrl={productForm.imageUrl}
              uploading={uploadingProduct}
              onUpload={(file) => uploadImage(file, 'product')}
            />

            <Input
              value={productForm.name}
              onChange={(event) =>
                setProductForm({ ...productForm, name: event.target.value })
              }
              placeholder="Product name"
            />

            <select
              value={productForm.categoryId}
              onChange={(event) =>
                setProductForm({
                  ...productForm,
                  categoryId: event.target.value,
                })
              }
              className="rounded-lg border border-[#E6E1D8] bg-white px-4 py-3 text-sm font-medium text-[#082A55] outline-none transition focus:border-[#C99A3E]"
            >
              <option value="">Select category</option>
              {activeCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <Input
              value={productForm.description}
              onChange={(event) =>
                setProductForm({
                  ...productForm,
                  description: event.target.value,
                })
              }
              placeholder="Short description"
            />

            <Input
              type="number"
              value={String(productForm.sortOrder)}
              onChange={(event) =>
                setProductForm({
                  ...productForm,
                  sortOrder: Number(event.target.value),
                })
              }
              placeholder="Sort order"
            />

            <label className="flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3 text-sm font-semibold text-[#082A55]">
              <input
                type="checkbox"
                checked={productForm.isActive}
                onChange={(event) =>
                  setProductForm({
                    ...productForm,
                    isActive: event.target.checked,
                  })
                }
                className="h-4 w-4 accent-[#082A55]"
              />
              Active
            </label>

            <Button
              onClick={createProduct}
              disabled={saving || uploadingProduct}
            >
              Add Product
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ListPanel
          title="Categories"
          loading={loading}
          items={categories.map((category) => ({
            id: category.id,
            title: category.name,
            href: `/products/${category.slug}`,
            subtitle: `${category._count?.products || 0} products`,
            imageUrl: category.imageUrl,
            isActive: category.isActive,
            onEdit: () => handleEditCategory(category),
            onToggle: () =>
              toggleActive('category', category.id, !category.isActive),
            onDelete: () => deleteItem('category', category.id),
          }))}
        />

        <ListPanel
          title="Products"
          loading={loading}
          items={products.map((product) => ({
            id: product.id,
            title: product.name,
            subtitle: product.category?.name || 'No category',
            imageUrl: product.imageUrl,
            isActive: product.isActive,
            onToggle: () =>
              toggleActive('product', product.id, !product.isActive),
            onDelete: () => deleteItem('product', product.id),
          }))}
        />
      </div>
    </div>
  );
}

function ImageUploader({
  imageUrl,
  uploading,
  onUpload,
}: {
  imageUrl?: string | null;
  uploading: boolean;
  onUpload: (file?: File) => void;
}) {
  return (
    <div className="rounded-[1.5rem] border border-dashed border-[#C99A3E]/60 bg-[#F7F2EA] p-5">
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={(event) => onUpload(event.target.files?.[0])}
        className="block w-full text-sm text-[#082A55] file:mr-4 file:rounded-full file:border-0 file:bg-[#082A55] file:px-5 file:py-3 file:text-sm file:font-bold file:text-white hover:file:bg-[#041B38]"
      />

      <p className="mt-3 text-xs font-medium text-[#64748B]">
        Image upload is automatic. No URL needed.
      </p>

      {uploading && (
        <p className="mt-3 text-sm font-bold text-[#C99A3E]">
          Uploading to Cloudinary...
        </p>
      )}

      {imageUrl && (
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white">
          <img
            src={imageUrl}
            alt="Preview"
            className="h-44 w-full object-cover"
          />
          <div className="p-3">
            <p className="text-xs font-bold text-green-700">
              Image uploaded and ready.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ListPanel({
  title,
  loading,
  items,
}: {
  title: string;
  loading: boolean;
  items: {
    id: string;
    title: string;
    subtitle: string;
    imageUrl?: string | null;
    isActive: boolean;
    href?: string;
    onEdit?: () => void;
    onToggle: () => void;
    onDelete: () => void;
  }[];
}) {
  return (
    <Card elevated>
      <div className="p-6">
        <h2 className="mb-5 text-xl font-bold text-[#082A55]">{title}</h2>

        {loading ? (
          <p className="text-sm text-[#64748B]">Loading...</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-[#64748B]">No items yet.</p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] p-4"
              >
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-white">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-[#64748B]">
                      No Image
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-[#082A55]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#64748B]">
                        {item.subtitle}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        item.isActive
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={item.onToggle}
                      className="rounded-full border border-[#E6E1D8] bg-white px-3 py-2 text-xs font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
                    >
                      {item.isActive ? 'Deactivate' : 'Activate'}
                    </button>

                    {item.href && (
                      <Link
                        href={item.href}
                        className="rounded-full border border-[#C99A3E]/40 bg-[#FFF8E9] px-3 py-2 text-xs font-bold text-[#8C650F] transition hover:bg-[#C99A3E] hover:text-white"
                      >
                        View Page
                      </Link>
                    )}

                    {item.onEdit && (
                      <button
                        type="button"
                        onClick={item.onEdit}
                        className="rounded-full border border-[#082A55]/20 bg-[#EEF4FB] px-3 py-2 text-xs font-bold text-[#082A55] transition hover:bg-[#082A55] hover:text-white"
                      >
                        Edit
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={item.onDelete}
                      className="rounded-full bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}