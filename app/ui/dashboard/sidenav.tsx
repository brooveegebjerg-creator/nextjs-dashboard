import NavLinks from '@/app/ui/dashboard/nav-links';

export default function SideNav() {
  return (
    <nav className="flex flex-col space-y-2 p-4 bg-gray-200 h-full">
      <NavLinks />
    </nav>
  );
}
