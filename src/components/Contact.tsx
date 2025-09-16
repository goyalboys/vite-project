import { Outlet, Link } from 'react-router-dom';

export function Contact() {
  return (
    <>
      <h1>Contact Page</h1>
      <nav>
        <Link to="/contact/user/123">Profile</Link>
      </nav>

      {/* Nested route yahan render hogi */}
      <Outlet />
    </>
  );
}
