'use client';

import {
  useEffect,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';

type ProjectItem = {
  id: string;
  title: string;
  businessName: string | null;
  homeownerName: string | null;
  projectType: string | null;
  location: string | null;
  shortDescription: string | null;
  story: string | null;
  productUsed: string | null;
  imageUrl: string;
  cloudinaryPublicId: string | null;
  sortOrder: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

type FormState = {
  title: string;
  businessName: string;
  homeownerName: string;
  projectType: string;
  location: string;
  shortDescription: string;
  story: string;
  productUsed: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  sortOrder: number;
  isFeatured: boolean;
  isActive: boolean;
};

const emptyForm: FormState = {
  title: '',
  businessName: '',
  homeownerName: '',
  projectType: '',
  location: '',
  shortDescription: '',
  story: '',
  productUsed: '',
  imageUrl: '',
  cloudinaryPublicId: '',
  sortOrder: 0,
  isFeatured: false,
  isActive: true,
};

function toFormState(item: ProjectItem): FormState {
  return {
    title: item.title || '',
    businessName: item.businessName || '',
    homeownerName: item.homeownerName || '',
    projectType: item.projectType || '',
    location: item.location || '',
    shortDescription: item.shortDescription || '',
    story: item.story || '',
    productUsed: item.productUsed || '',
    imageUrl: item.imageUrl || '',
    cloudinaryPublicId: item.cloudinaryPublicId || '',
    sortOrder: item.sortOrder || 0,
    isFeatured: item.isFeatured,
    isActive: item.isActive,
  };
}

function isFilled(value: string) {
  return value.trim().length > 0;
}

export default function ProjectsAdmin() {
  const [items, setItems] = useState<ProjectItem[]>([]);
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
    return [...items].sort((a, b) => {
      if (a.sortOrder !== b.sortOrder) {
        return a.sortOrder - b.sortOrder;
      }

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [items]);

  const activeCount = items.filter((item) => item.isActive).length;
  const featuredCount = items.filter((item) => item.isFeatured).length;
  const projectTypes = new Set(
    items
      .map((item) => item.projectType)
      .filter((projectType): projectType is string => Boolean(projectType))
  ).size;

  const fetchItems = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/projects', {
        cache: 'no-store',
      });

      if (!res.ok) {
        throw new Error('Failed to load projects.');
      }

      const data = await res.json();
      setItems(Array.isArray(data?.items) ? data.items : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load projects.');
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

      const res = await fetch('/api/admin/upload/projects', {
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
      return 'Project title is required.';
    }

    if (!data.imageUrl.trim()) {
      return 'Please upload a project image first.';
    }

    return null;
  };

  const buildPayload = (data: FormState) => ({
    title: data.title.trim(),
    businessName: data.businessName.trim() || null,
    homeownerName: data.homeownerName.trim() || null,
    projectType: data.projectType.trim() || null,
    location: data.location.trim() || null,
    shortDescription: data.shortDescription.trim() || null,
    story: data.story.trim() || null,
    productUsed: data.productUsed.trim() || null,
    imageUrl: data.imageUrl,
    cloudinaryPublicId: data.cloudinaryPublicId || null,
    sortOrder: Number(data.sortOrder) || 0,
    isFeatured: data.isFeatured,
    isActive: data.isActive,
  });

  const handleCreate = async () => {
    const validationError = validateForm(form);

    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload(form)),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to create project.');
      }

      await fetchItems();
      setForm(emptyForm);
      showSuccess('Project added successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed.');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: ProjectItem) => {
    setEditingId(item.id);
    setEditForm(toFormState(item));
    setError(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(emptyForm);
  };

  const handleUpdate = async () => {
    if (!editingId) return;

    const validationError = validateForm(editForm);

    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editingId, ...buildPayload(editForm) }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update project.');
      }

      await fetchItems();
      cancelEdit();
      showSuccess('Project updated successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (
    id: string,
    payload: Partial<Pick<ProjectItem, 'isActive' | 'isFeatured'>>
  ) => {
    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...payload }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to update project.');
      }

      await fetchItems();
      showSuccess('Project updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Delete this project?');

    if (!confirmed) return;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to delete project.');
      }

      await fetchItems();
      showSuccess('Project deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickSort = async (item: ProjectItem, direction: 'up' | 'down') => {
    const nextSortOrder =
      direction === 'up' ? item.sortOrder - 1 : item.sortOrder + 1;

    setSaving(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: item.id,
          sortOrder: nextSortOrder,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to reorder project.');
      }

      await fetchItems();
      showSuccess('Project order updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reorder failed.');
    } finally {
      setSaving(false);
    }
  };

  const renderUploadButton = (
    target: 'create' | 'edit',
    isUploading: boolean,
    imageUrl: string
  ) => (
    <label className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#082A55] px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38]">
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => handleImageUpload(event.target.files?.[0], target)}
      />
      {isUploading ? 'Uploading...' : imageUrl ? 'Replace Image' : 'Upload Image'}
    </label>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="Total Projects" value={items.length} />
        <StatCard label="Active Projects" value={activeCount} />
        <StatCard label="Featured / Types" value={`${featuredCount} / ${projectTypes}`} />
      </div>

      {success && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-900">
          {success}
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-900">
          {error}
        </div>
      )}

      <section className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
        <div className="border-b border-[#E6E1D8] p-6 md:p-8">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
            Create Project
          </p>
          <h2 className="text-2xl font-bold text-[#082A55]">Add a Completed Project</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#64748B]">
            Use real completed jobs only. These projects will power the public
            Our Projects gallery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 md:p-8">
          <TextField
            label="Project Title"
            value={form.title}
            onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            placeholder="Restaurant Drapery in Chicago"
          />

          <TextField
            label="Project Type"
            value={form.projectType}
            onChange={(event) =>
              setForm((current) => ({ ...current, projectType: event.target.value }))
            }
            placeholder="Restaurant Drapery"
          />

          <TextField
            label="Business Name"
            value={form.businessName}
            onChange={(event) =>
              setForm((current) => ({ ...current, businessName: event.target.value }))
            }
            placeholder="Chicago Turkish Restaurant"
          />

          <TextField
            label="Homeowner Name"
            value={form.homeownerName}
            onChange={(event) =>
              setForm((current) => ({ ...current, homeownerName: event.target.value }))
            }
            placeholder="Sarah M."
          />

          <TextField
            label="Location"
            value={form.location}
            onChange={(event) =>
              setForm((current) => ({ ...current, location: event.target.value }))
            }
            placeholder="Chicago, IL"
          />

          <TextField
            label="Product Used"
            value={form.productUsed}
            onChange={(event) =>
              setForm((current) => ({ ...current, productUsed: event.target.value }))
            }
            placeholder="Custom Drapery"
          />

          <div className="md:col-span-2">
            <TextareaField
              label="Short Description"
              value={form.shortDescription}
              onChange={(event) =>
                setForm((current) => ({ ...current, shortDescription: event.target.value }))
              }
              rows={3}
              placeholder="Elegant drapery installed to reduce glare and create a warm dining atmosphere."
            />
          </div>

          <div className="md:col-span-2">
            <TextareaField
              label="Project Story"
              value={form.story}
              onChange={(event) =>
                setForm((current) => ({ ...current, story: event.target.value }))
              }
              rows={6}
              placeholder="The restaurant needed elegant drapery to reduce afternoon glare while keeping a warm dining atmosphere..."
            />
          </div>

          <div className="md:col-span-2 rounded-[1.5rem] border border-[#E6E1D8] bg-[#F7F2EA] p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                  Main Image
                </p>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">
                  Upload a strong visual that makes the project feel real and
                  relatable.
                </p>
                {form.imageUrl && (
                  <p className="mt-2 break-all text-xs text-[#082A55]">{form.imageUrl}</p>
                )}
              </div>

              {renderUploadButton('create', uploadingCreate, form.imageUrl)}
            </div>
          </div>

          <TextField
            label="Sort Order"
            type="number"
            value={String(form.sortOrder)}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                sortOrder: Number(event.target.value),
              }))
            }
          />

          <div className="flex flex-wrap gap-6 pt-2">
            <CheckboxField
              label="Active"
              checked={form.isActive}
              onChange={(event) =>
                setForm((current) => ({ ...current, isActive: event.target.checked }))
              }
            />

            <CheckboxField
              label="Featured"
              checked={form.isFeatured}
              onChange={(event) =>
                setForm((current) => ({ ...current, isFeatured: event.target.checked }))
              }
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCreate}
              disabled={saving || loading}
              className="rounded-full bg-[#082A55] px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Create Project'}
            </button>

            <button
              type="button"
              onClick={() => setForm(emptyForm)}
              className="rounded-full border border-[#082A55]/20 bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:bg-[#F7F2EA]"
            >
              Reset Form
            </button>
          </div>
        </div>
      </section>

      {editingId && (
        <section className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="border-b border-[#E6E1D8] p-6 md:p-8">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Edit Project
            </p>
            <h2 className="text-2xl font-bold text-[#082A55]">Update Existing Project</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 md:p-8">
            <TextField
              label="Project Title"
              value={editForm.title}
              onChange={(event) =>
                setEditForm((current) => ({ ...current, title: event.target.value }))
              }
            />

            <TextField
              label="Project Type"
              value={editForm.projectType}
              onChange={(event) =>
                setEditForm((current) => ({ ...current, projectType: event.target.value }))
              }
            />

            <TextField
              label="Business Name"
              value={editForm.businessName}
              onChange={(event) =>
                setEditForm((current) => ({ ...current, businessName: event.target.value }))
              }
            />

            <TextField
              label="Homeowner Name"
              value={editForm.homeownerName}
              onChange={(event) =>
                setEditForm((current) => ({ ...current, homeownerName: event.target.value }))
              }
            />

            <TextField
              label="Location"
              value={editForm.location}
              onChange={(event) =>
                setEditForm((current) => ({ ...current, location: event.target.value }))
              }
            />

            <TextField
              label="Product Used"
              value={editForm.productUsed}
              onChange={(event) =>
                setEditForm((current) => ({ ...current, productUsed: event.target.value }))
              }
            />

            <div className="md:col-span-2">
              <TextareaField
                label="Short Description"
                value={editForm.shortDescription}
                onChange={(event) =>
                  setEditForm((current) => ({
                    ...current,
                    shortDescription: event.target.value,
                  }))
                }
                rows={3}
              />
            </div>

            <div className="md:col-span-2">
              <TextareaField
                label="Project Story"
                value={editForm.story}
                onChange={(event) =>
                  setEditForm((current) => ({ ...current, story: event.target.value }))
                }
                rows={6}
              />
            </div>

            <div className="md:col-span-2 rounded-[1.5rem] border border-[#E6E1D8] bg-[#F7F2EA] p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                    Main Image
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    Replace the current project image when needed.
                  </p>
                  {editForm.imageUrl && (
                    <p className="mt-2 break-all text-xs text-[#082A55]">{editForm.imageUrl}</p>
                  )}
                </div>

                {renderUploadButton('edit', uploadingEdit, editForm.imageUrl)}
              </div>
            </div>

            <TextField
              label="Sort Order"
              type="number"
              value={String(editForm.sortOrder)}
              onChange={(event) =>
                setEditForm((current) => ({
                  ...current,
                  sortOrder: Number(event.target.value),
                }))
              }
            />

            <div className="flex flex-wrap gap-6 pt-2">
              <CheckboxField
                label="Active"
                checked={editForm.isActive}
                onChange={(event) =>
                  setEditForm((current) => ({ ...current, isActive: event.target.checked }))
                }
              />

              <CheckboxField
                label="Featured"
                checked={editForm.isFeatured}
                onChange={(event) =>
                  setEditForm((current) => ({ ...current, isFeatured: event.target.checked }))
                }
              />
            </div>

            <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleUpdate}
                disabled={saving}
                className="rounded-full bg-[#082A55] px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>

              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-full border border-[#082A55]/20 bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:bg-[#F7F2EA]"
              >
                Cancel Edit
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Existing Projects
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#082A55]">
              Manage Public Project Cards
            </h2>
          </div>
        </div>

        {loading ? (
          <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-10 text-center text-sm text-[#64748B] shadow-[0_18px_50px_rgba(4,27,56,0.08)]">
            Loading projects...
          </div>
        ) : sortedItems.length === 0 ? (
          <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-10 text-center shadow-[0_18px_50px_rgba(4,27,56,0.08)]">
            <h3 className="text-2xl font-bold text-[#082A55]">No projects added yet.</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#64748B]">
              Create the first completed project above. It will appear on the public Our Projects page.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {sortedItems.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]"
              >
                <div className="relative h-72 bg-[#F7F2EA]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/85 via-[#041B38]/20 to-transparent" />

                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <Badge>{item.projectType || 'Completed Project'}</Badge>
                    {item.isFeatured && <Badge tone="gold">Featured</Badge>}
                    {!item.isActive && <Badge tone="dark">Inactive</Badge>}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-serif text-2xl font-bold leading-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-white/75">
                      Sort Order: {item.sortOrder}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div className="space-y-1 text-sm text-[#082A55]">
                    {isFilled(item.businessName || '') && (
                      <p>
                        <span className="font-bold">Business:</span> {item.businessName}
                      </p>
                    )}

                    {isFilled(item.homeownerName || '') && (
                      <p>
                        <span className="font-bold">Homeowner:</span> {item.homeownerName}
                      </p>
                    )}

                    {item.location && (
                      <p>
                        <span className="font-bold">Location:</span> {item.location}
                      </p>
                    )}

                    {item.productUsed && (
                      <p>
                        <span className="font-bold">Product Used:</span> {item.productUsed}
                      </p>
                    )}
                  </div>

                  {item.shortDescription && (
                    <p className="text-sm leading-6 text-[#64748B]">{item.shortDescription}</p>
                  )}

                  {item.story && (
                    <details className="rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] p-4">
                      <summary className="cursor-pointer list-none text-sm font-bold text-[#082A55]">
                        Read Project Story
                      </summary>
                      <p className="mt-3 text-sm leading-7 text-[#475569]">{item.story}</p>
                    </details>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    <ActionButton onClick={() => startEdit(item)}>Edit</ActionButton>
                    <ActionButton onClick={() => handleToggle(item.id, { isActive: !item.isActive })}>
                      {item.isActive ? 'Deactivate' : 'Activate'}
                    </ActionButton>
                    <ActionButton
                      onClick={() => handleToggle(item.id, { isFeatured: !item.isFeatured })}
                    >
                      {item.isFeatured ? 'Unfeature' : 'Feature'}
                    </ActionButton>
                    <ActionButton onClick={() => handleQuickSort(item, 'up')}>Sort Up</ActionButton>
                    <ActionButton onClick={() => handleQuickSort(item, 'down')}>Sort Down</ActionButton>
                    <DangerButton onClick={() => handleDelete(item.id)}>Delete</DangerButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function TextField({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#082A55]">{label}</span>
      <input
        {...props}
        className="w-full rounded-2xl border border-[#D7D0C2] bg-white px-4 py-3 text-sm text-[#082A55] outline-none transition focus:border-[#082A55] focus:ring-4 focus:ring-[#082A55]/10"
      />
    </label>
  );
}

function TextareaField({
  label,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#082A55]">{label}</span>
      <textarea
        {...props}
        className="w-full rounded-2xl border border-[#D7D0C2] bg-white px-4 py-3 text-sm text-[#082A55] outline-none transition focus:border-[#082A55] focus:ring-4 focus:ring-[#082A55]/10"
      />
    </label>
  );
}

function CheckboxField({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="inline-flex items-center gap-3 text-sm font-semibold text-[#082A55]">
      <input
        type="checkbox"
        {...props}
        className="h-4 w-4 rounded border-[#D7D0C2] text-[#082A55] focus:ring-[#082A55]"
      />
      {label}
    </label>
  );
}

function ActionButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border border-[#082A55]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white ${className || ''}`}
    >
      {children}
    </button>
  );
}

function DangerButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-red-700 transition hover:border-red-500 hover:bg-red-500 hover:text-white ${className || ''}`}
    >
      {children}
    </button>
  );
}

function Badge({
  children,
  tone = 'light',
}: {
  children: ReactNode;
  tone?: 'light' | 'gold' | 'dark';
}) {
  const toneClasses = {
    light: 'bg-white/90 text-[#082A55]',
    gold: 'bg-[#C99A3E] text-white',
    dark: 'bg-[#041B38] text-white',
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-white px-5 py-4 shadow-[0_14px_35px_rgba(4,27,56,0.06)]">
      <p className="text-2xl font-bold text-[#082A55]">{value}</p>
      <p className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#C99A3E]">
        {label}
      </p>
    </div>
  );
}
