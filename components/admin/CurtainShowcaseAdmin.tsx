'use client';

import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

type Item = {
  id: string;
  title: string;
  subtitle?: string | null;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
};

export default function CurtainShowcaseAdmin() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({ title: '', subtitle: '', imageUrl: '', sortOrder: 0, isActive: true });

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/curtain-showcase');
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      setItems(data.items || data.items || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleCreate = async () => {
    try {
      const res = await fetch('/api/admin/curtain-showcase', { method: 'POST', body: JSON.stringify(form), headers: { 'Content-Type': 'application/json' } });
      if (!res.ok) throw new Error('Failed to create');
      await fetchItems();
      setForm({ title: '', subtitle: '', imageUrl: '', sortOrder: 0, isActive: true });
    } catch (err) {
      alert('Create failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return;
    try {
      const res = await fetch(`/api/admin/curtain-showcase?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      await fetchItems();
    } catch (err) {
      alert('Delete failed');
    }
  };

  const handleToggleActive = async (id: string, val: boolean) => {
    try {
      const res = await fetch('/api/admin/curtain-showcase', { method: 'PATCH', body: JSON.stringify({ id, isActive: val }), headers: { 'Content-Type': 'application/json' } });
      if (!res.ok) throw new Error('Update failed');
      await fetchItems();
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary">Curtain Showcase</h1>
        <p className="text-muted">Manage the homepage curtain showcase items.</p>
      </div>

      <Card elevated>
        <div className="p-6 space-y-4">
          <h3 className="font-semibold text-primary">Add New Item</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" />
            <Input value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} placeholder="Subtitle" />
            <Input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="Image URL" />
            <Input type="number" value={String(form.sortOrder)} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} placeholder="Sort Order" />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
              <span className="text-sm">Active</span>
            </label>
            <Button onClick={handleCreate}>Add Item</Button>
          </div>
        </div>
      </Card>

      <div className="mt-6">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : error ? (
          <div className="p-4 bg-red-50 border border-red-200 rounded">{error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((it) => (
              <Card key={it.id}>
                <div className="p-4">
                  <div className="h-40 mb-3 bg-background rounded overflow-hidden">
                    {it.imageUrl ? <img src={it.imageUrl} alt={it.title} className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full text-muted">No Image</div>}
                  </div>
                  <h4 className="font-semibold text-primary">{it.title}</h4>
                  <p className="text-sm text-muted mb-3">{it.subtitle}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleToggleActive(it.id, !it.isActive)}>
                        {it.isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDelete(it.id)}>Delete</Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
