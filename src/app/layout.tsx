import type { Metadata } from 'next'
import '@/app/_reset.scss'
import '@/app/global.scss'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Header from './components/Header/Header'
import PacketProvider from './contexts/PacketContext'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { ConfigProvider } from 'antd'
import esEs from 'antd/locale/es_ES'
import Footer from './components/Footer/Footer'

export const metadata: Metadata = {
  metadataBase: new URL("https://del.ufrj.br"),
  title: 'DEL UFRJ',
  description: 'Departamento de Engenharia Eletrônica da Universidade Federal do Rio de Janeiro',
  keywords: "rio de janeiro, rio, brasil, universidade rio, estudos brasil, educação brasil, MEC, educação, ensino superior, ciência, tecnologia",
  authors: {
    name: "Thiago Saytson",
    url: "https://tsaytson.github.io"
  },
  alternates: {
    canonical: "/"
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html>
      <body>
        <AntdRegistry>
          <ConfigProvider locale={esEs}>
            <PacketProvider>
              <Header />
              {children}
              <Footer/>
            </PacketProvider>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  )
}
