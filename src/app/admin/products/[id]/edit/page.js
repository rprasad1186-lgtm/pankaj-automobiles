'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Upload,
  Plus,
  X,
  Loader2,
  Image as ImageIcon,
} from 'lucide-react';

const SUBCATEGORIES = {
  daily: ['toys', 'umbrellas', 'trending', 'accessories', 'gadgets'],
  automobile: ['car-parts', 'accessories', 'cleaning', 'bike-gear'],
};

function EditProductForm() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: 'daily',
    subCategory: 'toys',
    stock: '0',
    featured: false,
  });
  const [images, setImages] = useState([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to load product');
        }
        const p = data.product;
        setFormData({
          name: p.name || '',
          description: p.description || '',
          price: p.price !== undefined ? String(p.price) : '',
          originalPrice:
            p.originalPrice !== undefined && p.originalPrice !== null
              ? String(p.originalPrice)
              : '',
          category: p.category || 'daily',
          subCategory: p.subCategory || SUBCATEGORIES[p.category || 'daily'][0],
          stock: p.stock !== undefined ? String(p.stock) : '0',
          featured: Boolean(p.featured),
        });
        setImages(Array.isArray(p.images) ? p.images : []);
      } catch (err) {
        toast.error(err.message || 'Could not load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    const defaultSub = SUBCATEGORIES[newCategory]?.[0] || '';
    setFormData((prev) => ({
      ...prev,
      category: newCategory,
      subCategory: defaultSub,
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const body = new FormData();
      body.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Image upload failed');
      }
      const uploadedUrl = data.url || data.filePath || data.path;
      if (!uploadedUrl) {
        throw new Error('Upload succeeded but no URL returned');
      }
      setImages((prev) => [...prev, uploadedUrl]);
      toast.success('Image uploaded');
    } catch (err) {
      toast.error(err.message || 'Failed to upload image');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed]);
    setImageUrlInput('');
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        category: formData.category,
        subCategory: formData.subCategory,
        stock: Number(formData.stock || 0),
        featured: formData.featured,
        images,
      };

      if (formData.originalPrice !== '' && !Number.isNaN(Number(formData.originalPrice))) {
        payload.originalPrice = Number(formData.originalPrice);
      } else {
        payload.originalPrice = undefined;
      }

      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update product');
      }

      toast.success('Product updated!');
      router.push('/admin/products');
    } catch (err) {
      toast.error(err.message || 'Could not update product');
    } finally {
      setSubmitting(false);
    }
  };

  const subOptions = SUBCATEGORIES[formData.category] || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-20">
        <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Product Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Description *
          </label>
          <textarea
            name="description"
            required
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Price (₹) *
          </label>
          <input
            type="number"
            name="price"
            required
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Original Price (₹, optional)
          </label>
          <input
            type="number"
            name="originalPrice"
            min="0"
            step="0.01"
            value={formData.originalPrice}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Category *
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleCategoryChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="daily">Daily Use</option>
            <option value="automobile">Automobile</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Sub-category *
          </label>
          <select
            name="subCategory"
            value={formData.subCategory}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm capitalize text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {subOptions.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Stock Quantity
          </label>
          <input
            type="number"
            name="stock"
            min="0"
            value={formData.stock}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex items-center pt-6">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            Mark as Featured Product
          </label>
        </div>
      </div>

      {/* Images Section */}
      <div className="space-y-4 border-t border-slate-200 pt-5">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Product Images
          </h2>
          <p className="text-xs text-slate-500">
            Upload an image file or paste an image URL
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
            ) : (
              <Upload className="h-4 w-4 text-slate-500" />
            )}
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>

          <div className="flex flex-1 gap-2">
            <input
              type="url"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder="https://example.com/product.jpg"
              className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3.5 py-2 text-sm font-medium text-white hover:bg-slate-900"
            >
              <Plus className="h-4 w-4" />
              Add URL
            </button>
          </div>
        </div>

        {images.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {images.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className="group relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50"
              >
                <img
                  src={url}
                  alt={`Preview ${idx + 1}`}
                  className="h-28 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute right-1.5 top-1.5 rounded-full bg-slate-900/75 p-1 text-white opacity-90 transition hover:bg-rose-600"
                  title="Remove image"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-xs text-slate-500">
            <ImageIcon className="h-4 w-4 text-slate-400" />
            No images added yet.
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
        <Link
          href="/admin/products"
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? 'Updating...' : 'Update Product'}
        </button>
      </div>
    </form>
  );
}

export default function EditProductPage() {
  return (
    <AdminShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Edit Product</h1>
            <p className="text-sm text-slate-500">
              Update product details, pricing, and images
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-20">
              <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
            </div>
          }
        >
          <EditProductForm />
        </Suspense>
      </div>
    </AdminShell>
  );
}
