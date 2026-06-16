'use client';

import { useEffect, useMemo, useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

type Item = {
  id: string;
  title: string;
  subtitle?: string | null;
  imageUrl: string;
  cloudinaryPublicId?: string | null;
  sortOrder: number;
  isActive: boolean;
};

type FormState = {
  title: string;
  subtitle: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  sortOrder: number;
  isActive: boolean;
};

const emptyForm: FormState = {
  title: '',
  subtitle: '',
  imageUrl: '',
  cloudinaryPublicId: '',
  sortOrder: 0,
  isActive: true,
};

export default function CurtainShowcaseAdmin() {
  const [items, setItems] = useState<Item[]>([]);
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

  const fetchItems = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/curtain-showcase', {
        cache: 'no-store',
      });

      if (!res.ok) {
        throw new Error('Failed to load curtain showcase items.');
      }

      const data = await res.json();
      const nextItems = Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data)
          ? data
          : [];

      setItems(nextItems);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load curtain showcase items.'
      );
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

  const handleImageUpload = async (file: File | undefined, target: 'create' | 'edit') => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError('Image size must be smaller than 5MB.');
      return;
    }

    target === 'create' ? setUploadingCreate(true) : setUploadingEdit(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload/curtain-showcase', {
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
      const res = await fetch('/api/admin/curtain-showcase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title.trim(),
          subtitle: form.subtitle.trim() || null,
          imageUrl: form.imageUrl,
          cloudinaryPublicId: form.cloudinaryPublicId || null,
          sortOrder: Number(form.sortOrder) || 0,
          isActive: form.isActive,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to create item.');
      }

      await fetchItems();
      setForm(emptyForm);
      showSuccess('Curtain item added successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed.');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: Item) => {
    setEditingId(item.id);
    setEditForm({
      title: item.title || '',
      subtitle: item.subtitle || '',
      imageUrl: item.imageUrl || '',
      cloudinaryPublicId: item.cloudinaryPublicId || '',
      sortOrder: item.sortOrder || 0,
      isActive: item.isActive,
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
      const res = await fetch('/api/admin/curtain-showcase', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          title: editForm.title.trim(),
          subtitle: editForm.subtitle.trim() || null,
          imageUrl: editForm.imageUrl,
          cloudinaryPublicId: editForm.cloudinaryPublicId || null,
          sortOrder: Number(editForm.sortOrder) || 0,
          isActive: editForm.isActive,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update item.');
      }

      await fetchItems();
      cancelEdit();
      showSuccess('Curtain item updated successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/curtain-showcase', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isActive }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update status.');
      }

      await fetchItems();
      showSuccess(isActive ? 'Item activated.' : 'Item deactivated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Delete this curtain showcase item?');

    if (!confirmed) return;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/admin/curtain-showcase?id=${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to delete item.');
      }

      await fetchItems();
      showSuccess('Curtain item deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickSort = async (item: Item, direction: 'up' | 'down') => {
    const nextSortOrder =
      direction === 'up' ? item.sortOrder - 1 : item.sortOrder + 1;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/curtain-showcase', {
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
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#C99A3E]">
            Homepage Management
          </p>

          <h1 className="text-3xl font-bold text-[#082A55]">
            Curtain Showcase
          </h1>

          <p className="mt-2 text-sm text-[#64748B]">
            Upload curtain images directly. Cloudinary URL and public ID are handled automatically.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Total Items" value={items.length} />
          <StatCard label="Active" value={activeCount} />
          <StatCard label="Inactive" value={items.length - activeCount} />
        </div>
      </div>

      {/* Alerts */}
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

      {/* Add New Item */}
      <Card elevated>
        <div className="space-y-5 p-6">
          <div>
            <h2 className="text-xl font-bold text-[#082A55]">
              Add New Curtain
            </h2>
            <p className="text-sm text-[#64748B]">
              Select an image from your computer. The upload and URL generation happen automatically.
            </p>
          </div>

          <ImageUploader
            imageUrl={form.imageUrl}
            uploading={uploadingCreate}
            title="Upload Curtain Image"
            description="JPG, PNG, WEBP or GIF. Max 5MB."
            onUpload={(file) => handleImageUpload(file, 'create')}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              value={form.title}
              onChange={(event) =>
                setForm({ ...form, title: event.target.value })
              }
              placeholder="Title e.g. Soft Linen Drapes"
            />

            <Input
              value={form.subtitle}
              onChange={(event) =>
                setForm({ ...form, subtitle: event.target.value })
              }
              placeholder="Subtitle e.g. Elegant light filtering fabric"
            />

            <Input
              type="number"
              value={String(form.sortOrder)}
              onChange={(event) =>
                setForm({ ...form, sortOrder: Number(event.target.value) })
              }
              placeholder="Sort Order"
            />

            <label className="flex items-center gap-3 rounded-xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3 text-sm font-semibold text-[#082A55]">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) =>
                  setForm({ ...form, isActive: event.target.checked })
                }
                className="h-4 w-4 accent-[#082A55]"
              />
              Active on homepage
            </label>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleCreate}
              disabled={saving || uploadingCreate}
            >
              {saving ? 'Saving...' : 'Add Item'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Items */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#082A55]">
            Current Showcase Items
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
              No curtain showcase items yet.
            </p>
            <p className="mt-2 text-sm text-[#64748B]">
              Upload your first image above to show it on the homepage.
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
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-[#64748B]">
                          No Image
                        </div>
                      )}

                      <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#082A55] shadow-sm">
                        Order {item.sortOrder}
                      </div>

                      <div
                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${
                          item.isActive
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {item.isActive ? 'Active' : 'Inactive'}
                      </div>
                    </div>

                    <div className="space-y-4 p-5">
                      {isEditing ? (
                        <>
                          <ImageUploader
                            imageUrl={editForm.imageUrl}
                            uploading={uploadingEdit}
                            title="Replace Curtain Image"
                            description="Choose a new image only if you want to replace the current one."
                            onUpload={(file) => handleImageUpload(file, 'edit')}
                            compact
                          />

                          <Input
                            value={editForm.title}
                            onChange={(event) =>
                              setEditForm({
                                ...editForm,
                                title: event.target.value,
                              })
                            }
                            placeholder="Title"
                          />

                          <Input
                            value={editForm.subtitle}
                            onChange={(event) =>
                              setEditForm({
                                ...editForm,
                                subtitle: event.target.value,
                              })
                            }
                            placeholder="Subtitle"
                          />

                          <div className="grid grid-cols-2 gap-3">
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

                            {item.subtitle && (
                              <p className="mt-1 text-sm leading-6 text-[#64748B]">
                                {item.subtitle}
                              </p>
                            )}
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
                                handleToggleActive(item.id, !item.isActive)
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
              alt="Curtain preview"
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