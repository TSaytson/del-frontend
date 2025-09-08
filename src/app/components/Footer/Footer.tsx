'use client'
import { SnippetsOutlined } from "@ant-design/icons";
import Link from "next/link";
import styles from './Footer.module.scss'
import { Button } from "antd";
import { Rodape } from "@/protocols/Rodape";
import { PropsWithChildren, useEffect, useState } from "react";
import { getRodapes } from "@/app/services/rodapeApi";

interface FooterProps extends PropsWithChildren {
  rodape: Rodape[]
}

export default function Footer() {

  const [rodape, setRodape] = useState<Rodape[]>([])

  async function fetchRodapes() {
    const result = await getRodapes();
    setRodape(result.data);
  }

  useEffect(() => {
    fetchRodapes();
  }, [])


  return (
    <ul className={styles.rodape}>
      {rodape.map((item) =>
        <li key={item.id}>
          <h1 style={{color: 'white'}}>
            {item.Titulo.toUpperCase()}
            <ul>
              {item.item_rodapes.map((subitem) =>
                <li key={subitem.id}>
                  <Link href={`/${item.Titulo.toLowerCase()}/${subitem.Nome.toLowerCase()}`}>
                    {subitem.Nome}
                  </Link>
                </li>
              )}
            </ul>
          </h1>
        </li>
      )}
    </ul>

  )
}