import './globals.css'
import Header from "@/Components/blocks/Header";
import Head from "@/Components/atoms/head";
import ScrollPositionProvider from "@/utils/providers/ScrollPositionProvider";
import DynamicBgBody from "@/Components/atoms/DynamicBgBody";



export const metadata = {
  title: 'Piemdc - Frontend developer',
  description: 'Explore a front-end web developer\'s portfolio, featuring cutting-edge designs and projects that highlight expertise in creating engaging and user-friendly websites.',
  robots: 'index, follow'
}

export default function RootLayout({ children }) {

  return (
    <html lang="fr">
      <Head />
      <ScrollPositionProvider>
        <body className={'antialiased relative'}>
          <DynamicBgBody />
          <Header />
          {children}
        </body>
      </ScrollPositionProvider>

    </html>
  )
}
