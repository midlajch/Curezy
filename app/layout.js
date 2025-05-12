// app/layout.js
import './globals.css'

export const metadata = {
  title: 'Curezy',
  description: 'Healthcare Booking App',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
