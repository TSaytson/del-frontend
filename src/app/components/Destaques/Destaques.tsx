'use client'
import { getDestaques } from "@/app/services/destaquesApi"
import { SlickButtonFix } from "@/helpers/slickButtonFix";
import { Destaque } from "@/protocols/Destaque";
import { LeftCircleFilled, RightCircleFilled } from "@ant-design/icons";
import { Card, Carousel, ConfigProvider } from "antd";
import Image from "next/image";
import { useEffect, useState } from "react"
import styles from './Destaques.module.scss'
export default function DestaquesComponent() {

  const host = process.env.NEXT_PUBLIC_HOST;

  const [destaques, setDestaques] = useState<Destaque[]>([])

  async function fetchDestaques() {
    const result = await getDestaques();
    console.log(result.data);
    setDestaques(result.data);
  }

  useEffect(() => {
    fetchDestaques()
  }, [])

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 24,
        },
        components: {
          Card: {
            paddingLG: 12
          },
          Radio: {
            radioSize: 12,
            dotSize: 6
          }
        }
      }}>
      <Card title="Destaques" hoverable>
        <Carousel style={{ width: 720, height: 240 }}
          effect="fade" autoplay infinite arrows
          prevArrow={<SlickButtonFix>
            <LeftCircleFilled />
          </SlickButtonFix>}
          nextArrow={<SlickButtonFix>
            <RightCircleFilled />
          </SlickButtonFix>}>
          {destaques.map((destaque) =>
            <div key={destaque.id} className={styles.carouselImage}>
              <Image src={`${host}${destaque.Imagens[0].url}`}
                alt={destaque.Imagens[0].name} width={720} height={240} />
            </div>
          )}
        </Carousel>
      </Card>
    </ConfigProvider>
  )
}