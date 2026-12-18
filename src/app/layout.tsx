import './globals.css'
import "../style/index.scss"
import AppProvider from '@/contextApi/AppProvider'


export const metadata = {
  title: 'Panda – Racunovodstvena agencija',
  description: 'Racunovodstvena agencija',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <AppProvider>
        <html lang="sr-Latn-BA">
          <head>
            <meta httpEquiv="x-ua-compatible" content="ie=edge" />
            <meta name="description" content="Racunovodstvena agencija" />
            <meta name="robots" content="noindex, follow" />
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1, shrink-to-fit=no"
            />
            <link rel="icon" href="/assets/img/logo/favicon.ico" />
            <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap" rel="stylesheet"></link>
          </head>

          <body>
            {children}
          </body>
        </html>
      </AppProvider>
    </>
  )
}
