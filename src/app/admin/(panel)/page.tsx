import { redirect } from 'next/navigation';

// The dashboard was removed from scope; /admin lands on the product list.
export default function AdminIndexPage() {
  redirect('/admin/products');
}
