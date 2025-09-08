import Script from "next/script";
import styles from './Govbar.module.scss'

export default function GovBar() {
  return (
    <>
      <div className={styles.barraBrasil} id="barra-brasil">
        <ul id="menu-barra-temp">
          <li>
            <a href="http://brasil.gov.br">Portal do Governo Brasileiro</a>
          </li>
        </ul>
      </div>
      <Script defer src="//barra.brasil.gov.br/barra_2.0.js" type="text/javascript"></Script>
    </>
  )
}