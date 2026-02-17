export default function Footer() {
  return (
    <footer className="bg-card border-t border-main mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8 text-center">
        <p className="text-muted">
          © {new Date().getFullYear()} Soal.
        </p>
      </div>
    </footer>
  )
}
