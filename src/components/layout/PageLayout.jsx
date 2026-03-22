import { Header } from './Header';

export function PageLayout({ children, placeholder }) {
  return (
    <>
      <Header placeholder={placeholder} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </>
  );
}
