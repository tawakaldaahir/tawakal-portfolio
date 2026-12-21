export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-center text-sm">
      <p>© {new Date().getFullYear()} Tawakal Dahir Isse</p>
      <a href="#home" className="mt-3 inline-block text-button">Back to top ↑</a>
    </footer>
  );
}
