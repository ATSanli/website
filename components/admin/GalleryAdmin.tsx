'use client';

import { useEffect, useMemo, useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

type GalleryItem = {
  id: string;
  title: string;
  category?: string | null;
  imageUrl: string;
  cloudinaryPublicId?: string | null;
  sortOrder: number;
  isFeatured: boolean;
  isActive: boolean;
  showInLandingGallery: boolean;
};

type FormState = {
  title: string;
  category: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  sortOrder: number;
  isFeatured: boolean;
  isActive: boolean;
  showInLandingGallery: boolean;
};

const emptyForm: FormState = {
  title: '',
  category: '',
  imageUrl: '',
  cloudinaryPublicId: '',
  sortOrder: 0,
  isFeatured: true,
  isActive: true,
  showInLandingGallery: false,
};

const categories = [
  'Blinds',
  'Shades',
  'Curtains',
  'Drapery',
  'Motorization',
  'Installation',
];

export default function GalleryAdmin() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editForm, setEditForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [uploadingCreate, setUploadingCreate] = useState(false);
  const [uploadingEdit, setUploadingEdit] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => a.sortOrder - b.sortOrder);
  }, [items]);

  const activeCount = items.filter((item) => item.isActive).length;
  const featuredCount = items.filter((item) => item.isFeatured).length;

  const fetchItems = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/gallery', {
        cache: 'no-store',
      });

      if (!res.ok) {
        throw new Error('Failed to load gallery items.');
      }

      const data = await res.json();
      const nextItems = Array.isArray(data?.items) ? data.items : [];

      setItems(nextItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load gallery.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const showSuccess = (message: string) => {
    setSuccess(message);
    window.setTimeout(() => setSuccess(null), 2500);
  };

  const handleImageUpload = async (
    file: File | undefined,
    target: 'create' | 'edit'
  ) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }

    const maxSize = 6 * 1024 * 1024;

    if (file.size > maxSize) {
      setError('Image size must be smaller than 6MB.');
      return;
    }

    target === 'create' ? setUploadingCreate(true) : setUploadingEdit(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload/gallery', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Image upload failed.');
      }

      if (target === 'create') {
        setForm((current) => ({
          ...current,
          imageUrl: data.imageUrl,
          cloudinaryPublicId: data.cloudinaryPublicId,
        }));
      } else {
        setEditForm((current) => ({
          ...current,
          imageUrl: data.imageUrl,
          cloudinaryPublicId: data.cloudinaryPublicId,
        }));
      }

      showSuccess('Image uploaded successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      target === 'create' ? setUploadingCreate(false) : setUploadingEdit(false);
    }
  };

  const validateForm = (data: FormState) => {
    if (!data.title.trim()) {
      return 'Title is required.';
    }

    if (!data.imageUrl.trim()) {
      return 'Please upload an image first.';
    }

    return null;
  };

  const handleCreate = async () => {
    const validationError = validateForm(form);

    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title.trim(),
          category: form.category.trim() || null,
          imageUrl: form.imageUrl,
          cloudinaryPublicId: form.cloudinaryPublicId || null,
          sortOrder: Number(form.sortOrder) || 0,
          isFeatured: form.isFeatured,
          isActive: form.isActive,
          showInLandingGallery: form.showInLandingGallery,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to create gallery item.');
      }

      await fetchItems();
      setForm(emptyForm);
      showSuccess('Gallery item added successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed.');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: GalleryItem) => {
    setEditingId(item.id);
    setEditForm({
      title: item.title || '',
      category: item.category || '',
      imageUrl: item.imageUrl || '',
      cloudinaryPublicId: item.cloudinaryPublicId || '',
      sortOrder: item.sortOrder || 0,
      isFeatured: item.isFeatured,
      isActive: item.isActive,
      showInLandingGallery: item.showInLandingGallery || false,
    });
    setError(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(emptyForm);
  };

  const handleUpdate = async (id: string) => {
    const validationError = validateForm(editForm);

    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          title: editForm.title.trim(),
          category: editForm.category.trim() || null,
          imageUrl: editForm.imageUrl,
          cloudinaryPublicId: editForm.cloudinaryPublicId || null,
          sortOrder: Number(editForm.sortOrder) || 0,
          isFeatured: editForm.isFeatured,
          isActive: editForm.isActive,
          showInLandingGallery: editForm.showInLandingGallery,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update gallery item.');
      }

      await fetchItems();
      cancelEdit();
      showSuccess('Gallery item updated successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (
    id: string,
    payload: Partial<Pick<GalleryItem, 'isActive' | 'isFeatured'>>
  ) => {
    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...payload }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update item.');
      }

      await fetchItems();
      showSuccess('Gallery item updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Delete this gallery item?');

    if (!confirmed) return;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to delete item.');
      }

      await fetchItems();
      showSuccess('Gallery item deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickSort = async (item: GalleryItem, direction: 'up' | 'down') => {
    const nextSortOrder =
      direction === 'up' ? item.sortOrder - 1 : item.sortOrder + 1;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: item.id,
          sortOrder: nextSortOrder,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to reorder item.');
      }

      await fetchItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reorder failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#C99A3E]">
            Homepage Management
          </p>

          <h1 className="text-3xl font-bold text-[#082A55]">
            Project Gallery
          </h1>

          <p className="mt-2 text-sm text-[#64748B]">
            Upload project photos directly. Cloudinary URL and public ID are handled automatically.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Total" value={items.length} />
          <StatCard label="Active" value={activeCount} />
          <StatCard label="Kayan Menülere Ekle" value={featuredCount} />
        </div>
      </div>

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

      <Card elevated>
        <div className="space-y-5 p-6">
          <div>
            <h2 className="text-xl font-bold text-[#082A55]">
              Add New Gallery Project
            </h2>
            <p className="text-sm text-[#64748B]">
              Select a project image from your computer. Upload and URL generation happen automatically.
            </p>
          </div>

          <ImageUploader
            imageUrl={form.imageUrl}
            uploading={uploadingCreate}
            title="Upload Project Image"
            description="JPG, PNG, WEBP or GIF. Max 6MB."
            onUpload={(file) => handleImageUpload(file, 'create')}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Title e.g. Modern Roller Shades Installation"
            />

            <select
              value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value })}
              className="rounded-lg border border-[#E6E1D8] bg-white px-4 py-3 text-sm font-medium text-[#082A55] outline-none transition focus:border-[#C99A3E]"
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <Input
              type="number"
              value={String(form.sortOrder)}
              onChange={(event) =>
                setForm({ ...form, sortOrder: Number(event.target.value) })
              }
              placeholder="Sort Order"
            />

            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3 text-sm font-semibold text-[#082A55]">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(event) =>
                    setForm({ ...form, isFeatured: event.target.checked })
                  }
                  className="h-4 w-4 accent-[#082A55]"
                />
                Featured
              </label>

              <label className="flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3 text-sm font-semibold text-[#082A55]">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(event) =>
                    setForm({ ...form, isActive: event.target.checked })
                  }
                  className="h-4 w-4 accent-[#082A55]"
                />
                Active
              </label>
            </div>

            <label className="flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-white px-4 py-3 text-sm font-bold text-[#082A55]">
              <input
                type="checkbox"
                checked={form.showInLandingGallery}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    showInLandingGallery: event.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-[#C99A3E] text-[#C99A3E]"
              />
              <div>
                <div>Show in Landing Gallery</div>
                <div className="mt-1 text-xs font-medium text-[#64748B]">
                  Only checked images will appear in the homepage sliding Landing Gallery.
                </div>
              </div>
            </label>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleCreate} disabled={saving || uploadingCreate}>
              {saving ? 'Saving...' : 'Add Gallery Item'}
            </Button>
          </div>
        </div>
      </Card>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#082A55]">
            Current Gallery Items
          </h2>

          <button
            type="button"
            onClick={fetchItems}
            className="rounded-full border border-[#E6E1D8] bg-white px-4 py-2 text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl bg-[#F7F2EA]"
              />
            ))}
          </div>
        ) : sortedItems.length === 0 ? (
          <div className="rounded-2xl border border-[#E6E1D8] bg-white p-10 text-center">
            <p className="text-lg font-bold text-[#082A55]">
              No gallery items yet.
            </p>
            <p className="mt-2 text-sm text-[#64748B]">
              Upload your first project image above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {sortedItems.map((item) => {
              const isEditing = editingId === item.id;

              return (
                <Card key={item.id}>
                  <div className="overflow-hidden">
                    <div className="relative h-56 bg-[#F7F2EA]">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#082A55] shadow-sm">
                        Order {item.sortOrder}
                      </div>

                      <div className="absolute right-3 top-3 flex gap-2">
                        {item.showInLandingGallery ? (
                          <span className="rounded-full bg-[#082A55] px-3 py-1 text-xs font-bold text-white shadow-sm">
                            Landing Gallery
                          </span>
                        ) : (
                          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#64748B] shadow-sm">
                            Gallery Only
                          </span>
                        )}

                        {item.isFeatured && (
                          <span className="rounded-full bg-[#C99A3E] px-3 py-1 text-xs font-bold text-white shadow-sm">
                            Featured
                          </span>
                        )}

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold shadow-sm ${
                            item.isActive
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {item.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4 p-5">
                      {isEditing ? (
                        <>
                          <ImageUploader
                            imageUrl={editForm.imageUrl}
                            uploading={uploadingEdit}
                            title="Replace Project Image"
                            description="Choose a new image only if you want to replace the current one."
                            onUpload={(file) => handleImageUpload(file, 'edit')}
                            compact
                          />

                          <Input
                            value={editForm.title}
                            onChange={(event) =>
                              setEditForm({ ...editForm, title: event.target.value })
                            }
                            placeholder="Title"
                          />

                          <select
                            value={editForm.category}
                            onChange={(event) =>
                              setEditForm({ ...editForm, category: event.target.value })
                            }
                            className="w-full rounded-lg border border-[#E6E1D8] bg-white px-4 py-3 text-sm font-medium text-[#082A55] outline-none transition focus:border-[#C99A3E]"
                          >
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                              <option key={category} value={category}>
                                {category}
                              </option>
                            ))}
                          </select>

                          <Input
                            type="number"
                            value={String(editForm.sortOrder)}
                            onChange={(event) =>
                              setEditForm({
                                ...editForm,
                                sortOrder: Number(event.target.value),
                              })
                            }
                            placeholder="Sort Order"
                          />

                          <div className="grid grid-cols-2 gap-3">
                            <label className="flex items-center justify-center gap-2 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-3 py-2 text-sm font-semibold text-[#082A55]">
                              <input
                                type="checkbox"
                                checked={editForm.isFeatured}
                                onChange={(event) =>
                                  setEditForm({
                                    ...editForm,
                                    isFeatured: event.target.checked,
                                  })
                                }
                                className="h-4 w-4 accent-[#082A55]"
                              />
                              Featured
                            </label>

                            <label className="flex items-center justify-center gap-2 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-3 py-2 text-sm font-semibold text-[#082A55]">
                              <input
                                type="checkbox"
                                checked={editForm.isActive}
                                onChange={(event) =>
                                  setEditForm({
                                    ...editForm,
                                    isActive: event.target.checked,
                                  })
                                }
                                className="h-4 w-4 accent-[#082A55]"
                              />
                              Active
                            </label>
                          </div>

                          <label className="flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-white px-4 py-3 text-sm font-bold text-[#082A55]">
                            <input
                              type="checkbox"
                              checked={editForm.showInLandingGallery}
                              onChange={(event) =>
                                setEditForm((prev) => ({
                                  ...prev,
                                  showInLandingGallery: event.target.checked,
                                }))
                              }
                              className="h-4 w-4 rounded border-[#C99A3E] text-[#C99A3E]"
                            />
                            <div>
                              <div>Show in Landing Gallery</div>
                              <div className="mt-1 text-xs font-medium text-[#64748B]">
                                Only checked images will appear in the homepage sliding Landing Gallery.
                              </div>
                            </div>
                          </label>

                          <div className="grid grid-cols-2 gap-3">
                            <Button
                              onClick={() => handleUpdate(item.id)}
                              disabled={saving || uploadingEdit}
                            >
                              Save
                            </Button>

                            <button
                              type="button"
                              onClick={cancelEdit}
                              className="rounded-lg border border-[#E6E1D8] bg-white px-4 py-2 text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
                            >
                              Cancel
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <h3 className="text-lg font-bold text-[#082A55]">
                              {item.title}
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-[#64748B]">
                              {item.category || 'No category'}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleQuickSort(item, 'up')}
                              disabled={saving}
                              className="rounded-full border border-[#E6E1D8] bg-white px-3 py-2 text-xs font-bold text-[#082A55] transition hover:bg-[#F7F2EA] disabled:opacity-50"
                            >
                              ↑ Order
                            </button>

                            <button
                              type="button"
                              onClick={() => handleQuickSort(item, 'down')}
                              disabled={saving}
                              className="rounded-full border border-[#E6E1D8] bg-white px-3 py-2 text-xs font-bold text-[#082A55] transition hover:bg-[#F7F2EA] disabled:opacity-50"
                            >
                              ↓ Order
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleToggle(item.id, {
                                  isFeatured: !item.isFeatured,
                                })
                              }
                              disabled={saving}
                              className="rounded-full bg-[#F7F2EA] px-3 py-2 text-xs font-bold text-[#082A55] transition hover:bg-white disabled:opacity-50"
                            >
                              {item.isFeatured ? 'Unfeature' : 'Feature'}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleToggle(item.id, {
                                  isActive: !item.isActive,
                                })
                              }
                              disabled={saving}
                              className={`rounded-full px-3 py-2 text-xs font-bold transition disabled:opacity-50 ${
                                item.isActive
                                  ? 'bg-red-50 text-red-700 hover:bg-red-100'
                                  : 'bg-green-50 text-green-700 hover:bg-green-100'
                              }`}
                            >
                              {item.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-3 border-t border-[#E6E1D8] pt-4">
                            <button
                              type="button"
                              onClick={() => startEdit(item)}
                              className="rounded-lg bg-[#082A55] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#041B38]"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              disabled={saving}
                              className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                            >
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function ImageUploader({
  imageUrl,
  uploading,
  title,
  description,
  onUpload,
  compact = false,
}: {
  imageUrl: string;
  uploading: boolean;
  title: string;
  description: string;
  onUpload: (file?: File) => void;
  compact?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
        {title}
      </label>

      <div className="rounded-[1.5rem] border border-dashed border-[#C99A3E]/60 bg-[#F7F2EA] p-5">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={(event) => onUpload(event.target.files?.[0])}
          className="block w-full text-sm text-[#082A55] file:mr-4 file:rounded-full file:border-0 file:bg-[#082A55] file:px-5 file:py-3 file:text-sm file:font-bold file:text-white hover:file:bg-[#041B38]"
        />

        <p className="mt-3 text-xs font-medium text-[#64748B]">
          {description}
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
              alt="Gallery preview"
              className={`${compact ? 'h-36' : 'h-56'} w-full object-cover`}
            />

            <div className="p-3">
              <p className="text-xs font-bold text-green-700">
                Image uploaded and ready.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-[#E6E1D8] bg-white px-5 py-4 text-center shadow-sm">
      <p className="text-2xl font-bold text-[#082A55]">{value}</p>
      <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#64748B]">
        {label}
      </p>
    </div>
  );
}