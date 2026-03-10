export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header>DramaNews24h</header>
      <main>{children}</main>
      <footer>Footer (skeleton)</footer>
    </div>
  );
}
