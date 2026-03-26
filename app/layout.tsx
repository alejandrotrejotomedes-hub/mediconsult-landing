import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MediConsult — Gestión de consultorio para médicos',
  description: 'Elimina los no-shows, automatiza tu agenda y gestiona tu consultorio desde un solo lugar. Recordatorios automáticos por WhatsApp. Desde $399 MXN/mes.',
  openGraph: {
    title: 'MediConsult — Tu consultorio, en orden',
    description: 'Menos no-shows. Más consultas. Más tiempo para tus pacientes.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
