export function AppFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="px-4 py-2">
        <p className="text-xs text-muted-foreground text-center">
          Desenvolvido por{' '}
          <a
            href="https://eduardoranucci.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:text-foreground transition-colors"
          >
            Eduardo Ranucci
          </a>
        </p>
      </div>
    </footer>
  );
}
