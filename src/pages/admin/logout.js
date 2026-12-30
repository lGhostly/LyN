// path: src/pages/admin/logout.js
import { logout } from '../../lib/auth.js';

export function GET({ cookies, redirect }) {
  logout(cookies);
  return redirect('/');
}
