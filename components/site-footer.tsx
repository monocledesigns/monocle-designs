import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 text-sm md:grid-cols-3 md:px-10">
        <div>
          <p className="font-medium">Monocle Designs</p>
          <p className="mt-2 text-muted-foreground">
            402/46 Kippax Street
            <br />
            Surry Hills NSW 2010
          </p>
        </div>
        <div className="text-muted-foreground">
          <p>
            <a href="tel:+61418772437" className="hover:text-foreground">
              0418 772 437
            </a>
          </p>
          <p className="mt-2">
            <a
              href="mailto:richie@monocledesigns.com.au"
              className="hover:text-foreground"
            >
              richie@monocledesigns.com.au
            </a>
          </p>
        </div>
        <div>
          <Link href="/contact" className="text-olive hover:underline">
            Start a project
          </Link>
        </div>
      </div>
    </footer>
  )
}
