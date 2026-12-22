import { NavToneProvider } from "@/components/nav-tone"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { VariantMenuProvider } from "@/components/variant-switcher"

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <NavToneProvider>
      <VariantMenuProvider>
        <div className="flex min-h-svh flex-col bg-paper">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </VariantMenuProvider>
    </NavToneProvider>
  )
}
