import { Suspense } from 'react';
import { redirect } from 'next/navigation';

async function RedirectInner({ params }) {
  const { id } = await params;
  redirect(`/products/${id}`);
}

export default function AutomobileProductDetailRedirect({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
        </div>
      }
    >
      <RedirectInner params={params} />
    </Suspense>
  );
}
