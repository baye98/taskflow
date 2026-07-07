import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

export default function AppLayout() {
  return (
    <div className="h-screen overflow-hidden flex bg-slate-50">
      <aside className="h-full shrink-0 overflow-y-auto w-64 bg-white border-r border-slate-200">
        <Header />
      </aside>
      <main className="h-full overflow-y-auto flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
