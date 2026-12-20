
export default function Footer() {
  return (
    <footer className="border-t border-base-border py-8">
      <div className="section-container">
        <div className="flex justify-end">
          <a
            href="#home"
            className="text-sm text-base-muted transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-base-border pt-5 text-xs text-base-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Yash Jain. All rights reserved.</p>
          <p>Designed & developed by Yash Jain</p>
        </div>
      </div>
    </footer>
  );
}
