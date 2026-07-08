import { Outlet, Navigate } from 'react-router-dom';
import { SideNavAdmin } from '../../components/SideNavAdmin';
import { Container } from './styles';

export function AdminLayout() {
  const storage = localStorage.getItem('devburger:userData');

  const user = storage ? JSON.parse(storage) : null;

  if (!user) {
    return <Navigate to="/login" />;
  }

  const isAdmin = user.admin === true;

  return isAdmin ? (
    <Container>
      <SideNavAdmin />
      <main>
        <section>
          <Outlet />
        </section>
      </main>
    </Container>
  ) : (
    <Navigate to="/" />
  );
}
