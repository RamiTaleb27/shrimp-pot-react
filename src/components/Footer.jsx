export default function Footer() {
  return (
    <footer className="bg-charcoal-2 text-cream-dim py-9 border-t border-cream/10">
      <div className="max-w-6xl mx-auto px-7 flex items-center justify-between flex-wrap gap-4 font-mono text-xs uppercase tracking-wider">
        <span>&copy; Shrimp Pot &middot; Al Nahyan, Abu Dhabi</span>
        <a href="#top" className="hover:text-curry transition-colors opacity-85 hover:opacity-100">
          Back to top
        </a>
      </div>
    </footer>
  );
}
