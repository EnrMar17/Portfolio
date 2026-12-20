import RootShell, { metadataFor } from "../RootShell";

export const metadata = metadataFor("es");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
