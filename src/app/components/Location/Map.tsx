import { APIProvider, InfoWindow, Map, Marker } from '@vis.gl/react-google-maps'
import { EnvironmentOutlined } from '@ant-design/icons';
import styles from './Map.module.scss'
import { Card, ConfigProvider } from 'antd';
import Image from 'next/image';
import Link from 'next/link';

const location = {
  headline: "Bloco H - Departamento De Engenharia Eletrônica e de Computação (DEL) - UFRJ",
  address: "Ilha do Fundão, S/N - Cidade Universitária \n Rio de Janeiro - RJ \n 21945-970 \n Brazil",
  lat: -22.8617,
  lng: -43.2284
}

export default function MapComponent() {

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? 'null'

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
      <Card title="Onde Estamos"
        style={{ width: 745, height: 450 }}>
        <div className={styles.map}>
          {/* <APIProvider apiKey={apiKey}>
            <Map
              gestureHandling={'greedy'}
              defaultCenter={location}
              defaultZoom={17}
              disableDefaultUI={false}>
              <InfoWindow className={styles.infoWindow} position={location}>
                <Image src={'/images/del-logo.jpg'} alt='del-logo' width={100} height={100} />
                <h2>{location.headline}</h2>
                <p>{location.address}</p>
                <Link href={'https://maps.google.com/maps?ll=-22.861008,-43.2284&z=17&t=m&hl=en-GB&gl=US&mapclient=apiv3&cid=2979983873274135380'}
                >Google Maps</Link>
              </InfoWindow>
              <Marker position={location}>
              </Marker>
            </Map>
          </APIProvider> */}
        </div>
      </Card>
    </ConfigProvider>
  )
}