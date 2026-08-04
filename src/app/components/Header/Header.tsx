'use client'
import styles from './Header.module.scss'
import React, { useState } from 'react';
import GovBar from './Govbar/Govbar';
import { Button, Card, ConfigProvider, Dropdown, Menu, message, Space } from 'antd';
import Image from 'next/image';
import { DownOutlined, UserOutlined } from '@ant-design/icons';
import { MenuProps } from 'antd/lib';
import Link from 'next/link';

type MenuItem = Required<MenuProps>['items'][number];

const handleMenuClick: MenuProps['onClick'] = (e) => {
  message.info('Click on menu item.');
  console.log('click', e);
};

const graduacao: MenuProps['items'] = [
  {
    label: 'Calendário Acadêmico',
    key: 'af30392'
  },
  {
    label: 'Grade Horária',
    key: 'fah039h2f'
  },
  {
    label: 'Disciplinas',
    key: '2093fj20f'
  }
]

const pesquisa: MenuProps['items'] = [
  {
    label: 'Laboratórios',
    key: 'jfqq2309fjd'
  }
]

const items: MenuItem[] = [
  {
    label: 'Quem Somos',
    key: '1',
    children: [
      {
        label: 'Apresentação',
        key: 'Quem Somos - Apresentação'
      },
      {
        label: 'Coordenação',
        key: 'Quem Somos - Coordenação'
      },
      {
        label: 'Docentes',
        key: 'Quem Somos - Docentes'
      }
    ]
  },
  {
    label: 'Graduação',
    key: '2',
    children: [
      {
        label:'Disciplinas',
        key: 'Graduação - Disciplinas'
      },
      {
        label:'Calendário Acadêmico',
        key: 'Graduação - Calendário'
      },
      {
        label:'Grade Horária',
        key: 'Graduação - Grade'
      }
    ]
  },
  {
    label: 'Pesquisa',
    key: '3',
    children: [
      {label: 'Laboratórios', key: 'Pesquisa - Laboratórios'}
    ]
  },
  {
    label: 'Extensão',
    key: '4',
    children: [
      {label: 'Lato Sensu', key: 'Extensão - Lato Sensu'}
    ]
  },
  {
    label: 'Contato',
    key: '5',
    children: [
      {label: 'Endereço Postal', key: 'contato - postal'},
      {label: 'Endereço Eletrônico', key: 'contato - eletrônico'}
    ]
  }
];

const menuProps = {
  items,
  onClick: handleMenuClick,
};

export default function Header() {
  const [current, setCurrent] = useState('mail');

  const changeMenuItem: MenuProps['onClick'] = (e) => {
    console.log('click ', e);
    setCurrent(e.key);
  };

  return (
    <header className={styles.header}>
      <GovBar />
      <ConfigProvider
        theme={{
          token: {
            // Seed Token
            colorPrimary: 'rgb(37, 55, 2)',
            borderRadius: 12,
          },
        }}
      >
        <Card className={styles.del}>
          <Link href={'/'}>
            <Image src='/images/del-logo.jpg' width={200} height={80}
              alt='logo DEL' />
          </Link>
          <div>
            <Menu onClick={changeMenuItem} 
            selectedKeys={[current]} 
            mode='horizontal'
            items={items}
            style={{minWidth: 350, maxWidth: 460}}/>
          </div>
          <div>
            <div className={styles.languages}>
              <Button>
                <Image src={'/images/usa-flag.png'} 
                width={25} height={20} alt='language' />
                <p>English</p>
              </Button>
              <Button>
                <Image src={'/images/brazil-flag.png'} 
                width={25} height={20} alt='idioma' />
                <p>Portugues</p>
              </Button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
              <Button type='primary'>Área Restrita</Button>
            </div>
          </div>
        </Card>
      </ConfigProvider>
    </header >
  )
}
