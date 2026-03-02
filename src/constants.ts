import { Product, Service, Booking, Order, Video } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'DJI Mavic 3 Pro Cine',
    category: 'Drones',
    price: 14890,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6rXN8wrD9whL36KIwQe1H3jX7IKaL6vcNy9dGiWElnKMP91QhUPRfKIZVxSjXDGrfj_uPy8PcxcXArjcdlaV7zHThWx5Jbq8AMq2_hulTSHpNVvMFRL89x8JE1ci-BhDV6bl2uIl7bGRhQZF8POMkQEXQ0m9DuOE6gRojGiNs1b4-IioY5PG1QHCVg5Nv-1EAPMIYqpqJgdcCEKDlZ2m6zvIHwS2wG-23oHXbKimpdkOL01gyR9Xgtj85Xtu7SvCWD4j7jXgMug',
    description: 'The DJI Mavic 3 Pro Cine is a professional-grade imaging drone featuring a triple-camera system. With its Hasselblad main camera and dual telephoto lenses, it offers unparalleled creative flexibility. The Cine version supports Apple ProRes encoding and includes a built-in 1TB SSD for high-speed data storage.',
    specs: {
      flightTime: '46 min',
      resolution: '5.1K / 4K',
      maxRange: '15 km',
      weight: '958g',
      sensor: '4/3 CMOS Hasselblad',
      storage: '1TB SSD',
      maxSpeed: '75.6 km/h (S Mode)'
    },
    reviews: 48,
    rating: 4.5
  },
  {
    id: '2',
    name: 'DJI Mini 4 Pro',
    category: 'Drones',
    price: 7250,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8edaYfhSIuuAQKbooKngU8MpE2lpQvGLOoiPCFPrEvzTeZmYqQnMIaK--4ggwzphI9v-sRkLtw7i8iE11QaosII4C6Y_lWi3aYH6E8CFzgDLoLOT-6eXLZC0A80wdAqIh-sAgW4wpW6XGYWYpGS_lM9IK9U9nlbe1YF1NgxARm95Yk4KHAZgjIYJb6PypsPJJhZmxAcZBGumdW8oL_0WsTWTp-fApSkoXWrwFBGatH5CtkoZPBZ6sACs_Gwm3Z2DrXVG-rFml_Q',
    description: 'Ultraleve 249g - 4K/60. Compact foldable drone with camera.',
    specs: {
      flightTime: '34 min',
      resolution: '4K/60',
      maxRange: '12 km',
      weight: '249g',
      sensor: '1/1.3-inch CMOS',
      storage: '2GB',
      maxSpeed: '16 m/s'
    },
    reviews: 32,
    rating: 4.8
  },
  {
    id: '3',
    name: 'DJI Air 3',
    category: 'Drones',
    price: 11200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2li28_xK-_orxpTsKAGulYqRNecgXBX6eFxkgGqHiudtLKlLQef0E4pviw0IvpCy_rxDD_qannbKOremglbYwyaSCqilqvaJQTb2Sm3kV_nyGn1MyNea5c6Rh4VzW9_mprmHNfj0jyjT-PPK4sviV4Pjk4lMFoFhp-0WVg0qJPAlY2vU1EqAiw0zsir3M38RgwRHMrhgsILo2pKho4Ip8MD3A-Z8kN45TBwJxZijnTNklg7jK4w0iXdpVGLcUI4G1K_M7GqWIaA',
    description: 'Dual-camera system with 48MP photos and 4K/100fps video.',
    specs: {
      flightTime: '46 min',
      resolution: '4K/100',
      maxRange: '20 km',
      weight: '720g',
      sensor: '1/1.3-inch CMOS',
      storage: '8GB',
      maxSpeed: '21 m/s'
    },
    reviews: 25,
    rating: 4.7
  },
  {
    id: '4',
    name: 'DJI Avata 2',
    category: 'Drones FPV',
    price: 8900,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdbLExjqxZCPzeri9eALurJHqPefEN7NK6Nq5IfD5YmbDoX1vCRszHWi_YLwLtiUVlQ5-d_5DW0LJ2lTAJqDayt8Y-Wb7JHeV2VS6FVbR8F187BljeJQtarwq-e_ihU6MARlvpcgUCHMjnH_U_YbdhfJpoU2ia_zViqUvEnE2JDIogX2Renv-BobaiqR3uvAV8cVYmN5I_tv7SEoXJ-YfVqP-KnVngOGM1hZKqsbpeGWda8lz0HdL0XIgntFL0ZWWNJhT8emomzA',
    description: 'Immersive FPV flight experience with 4K/60fps HDR camera.',
    specs: {
      flightTime: '23 min',
      resolution: '4K/60',
      maxRange: '13 km',
      weight: '377g',
      sensor: '1/1.3-inch CMOS',
      storage: '46GB',
      maxSpeed: '27 m/s'
    },
    reviews: 18,
    rating: 4.9
  },
  {
    id: '5',
    name: 'DJI RC 2',
    category: 'Acessórios',
    price: 2800,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFkIQYrVVtGOG_MLireOcgyQJuChGpjcDJbKZ2KBnnUWLQJFkMgxC0c9hpJmNyvVVPyRONuOzzMdq9F2SFBLVl095GlRcdtFLa320WFxTpuMaLzGgp7fXpMOt46Z35QaR69s_05-rhPn_X_Oz8Z9uB9Q5O1ms7jJ1v1zvDqqHsf87vPcmKDH01XwcSTYp-xB7jaXG-bJVQGKoAcULLvC7kY6qRzORf2BNAXVMduI82Y9O8CxnN76qnDEyTyuBTGYg0iqTLrzJ-ow',
    description: 'Next-generation remote controller with 5.5-inch FHD display.',
    specs: {
      flightTime: 'N/A',
      resolution: '1080p',
      maxRange: 'N/A',
      weight: '420g',
      sensor: 'N/A',
      storage: '32GB',
      maxSpeed: 'N/A'
    },
    reviews: 12,
    rating: 4.6
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Mapeamento Agrícola',
    category: 'Agro & Tech',
    description: 'NDVI, ortomosaicos e análise de vigor vegetativo com drones RTK.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgWKIDAsd9zSc5pw88oQIroFcQMacYfMq6xjySrQZIihEwIr38c2xDnytO9lHS7b1elGnoTF_9QA0Mj1-EVN-ps39Vm3eSUDELb_q0LPfXsA3WvKt9Wy4CVnTW1pW3IqyzUYmf7G0_j26gq07Hu3V9QN84O6B64A-fmWuj2QQbvLG6fRMp4c-YZaCBQkHLeg3O3jNGaDROT9Dd1-kxxN0AC4QYUcM-lA-zjx8kyIt9MSjCsxQTMF40IzE5qhutWiZ4AkXnb561Ug',
    basePrice: 450
  },
  {
    id: 's2',
    name: 'Filmagem Aérea',
    category: 'Produção',
    description: 'Produções cinematográficas em 4K/5.1K para eventos e imobiliárias.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdbLExjqxZCPzeri9eALurJHqPefEN7NK6Nq5IfD5YmbDoX1vCRszHWi_YLwLtiUVlQ5-d_5DW0LJ2lTAJqDayt8Y-Wb7JHeV2VS6FVbR8F187BljeJQtarwq-e_ihU6MARlvpcgUCHMjnH_U_YbdhfJpoU2ia_zViqUvEnE2JDIogX2Renv-BobaiqR3uvAV8cVYmN5I_tv7SEoXJ-YfVqP-KnVngOGM1hZKqsbpeGWda8lz0HdL0XIgntFL0ZWWNJhT8emomzA',
    basePrice: 600
  },
  {
    id: 's3',
    name: 'Inspeção de Infraestrutura',
    category: 'Industrial',
    description: 'Análise técnica detalhada de pontes, torres e telhados industriais.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2li28_xK-_orxpTsKAGulYqRNecgXBX6eFxkgGqHiudtLKlLQef0E4pviw0IvpCy_rxDD_qannbKOremglbYwyaSCqilqvaJQTb2Sm3kV_nyGn1MyNea5c6Rh4VzW9_mprmHNfj0jyjT-PPK4sviV4Pjk4lMFoFhp-0WVg0qJPAlY2vU1EqAiw0zsir3M38RgwRHMrhgsILo2pKho4Ip8MD3A-Z8kN45TBwJxZijnTNklg7jK4w0iXdpVGLcUI4G1K_M7GqWIaA',
    basePrice: 800
  },
  {
    id: 's4',
    name: 'Treinamento de Pilotos',
    category: 'Educação',
    description: 'Cursos práticos e teóricos para certificação profissional de operadores.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFkIQYrVVtGOG_MLireOcgyQJuChGpjcDJbKZ2KBnnUWLQJFkMgxC0c9hpJmNyvVVPyRONuOzzMdq9F2SFBLVl095GlRcdtFLa320WFxTpuMaLzGgp7fXpMOt46Z35QaR69s_05-rhPn_X_Oz8Z9uB9Q5O1ms7jJ1v1zvDqqHsf87vPcmKDH01XwcSTYp-xB7jaXG-bJVQGKoAcULLvC7kY6qRzORf2BNAXVMduI82Y9O8CxnN76qnDEyTyuBTGYg0iqTLrzJ-ow',
    basePrice: 1200
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    service: SERVICES[0],
    date: '24 de Out, 2023',
    time: '09:00 AM',
    location: 'Fazenda Santa Fé, MG',
    status: 'Confirmado',
    costs: { base: 450, travel: 75, processing: 120 }
  },
  {
    id: 'b2',
    service: SERVICES[1],
    date: '28 de Out, 2023',
    time: '14:30 PM',
    location: 'Belo Horizonte, MG',
    status: 'Em Progresso',
    costs: { base: 600, travel: 50, processing: 150 }
  },
  {
    id: 'b3',
    service: SERVICES[2],
    date: '15 de Out, 2023',
    time: 'Finalizado',
    location: 'Contagem, MG',
    status: 'Concluído',
    costs: { base: 800, travel: 100, processing: 200 }
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'MD-98234',
    date: '15 de Outubro, 2023',
    status: 'Saiu para Entrega',
    items: [{ product: PRODUCTS[0], quantity: 1 }],
    address: 'Av. Paulista, 1234 - Apto 52, Bela Vista, São Paulo - SP, CEP: 01310-100',
    paymentMethod: 'Cartão de Crédito (Visa final •••• 8842)',
    subtotal: 13599,
    discount: 300
  }
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'Mapeamento Agrícola - Fazenda Santa Fé',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgWKIDAsd9zSc5pw88oQIroFcQMacYfMq6xjySrQZIihEwIr38c2xDnytO9lHS7b1elGnoTF_9QA0Mj1-EVN-ps39Vm3eSUDELb_q0LPfXsA3WvKt9Wy4CVnTW1pW3IqyzUYmf7G0_j26gq07Hu3V9QN84O6B64A-fmWuj2QQbvLG6fRMp4c-YZaCBQkHLeg3O3jNGaDROT9Dd1-kxxN0AC4QYUcM-lA-zjx8kyIt9MSjCsxQTMF40IzE5qhutWiZ4AkXnb561Ug',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    date: '24 Out, 2023',
    duration: '02:45',
    location: 'Uberlândia, MG',
    category: 'Agro'
  },
  {
    id: 'v2',
    title: 'Filmagem Imobiliária - Mansão Belvedere',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdbLExjqxZCPzeri9eALurJHqPefEN7NK6Nq5IfD5YmbDoX1vCRszHWi_YLwLtiUVlQ5-d_5DW0LJ2lTAJqDayt8Y-Wb7JHeV2VS6FVbR8F187BljeJQtarwq-e_ihU6MARlvpcgUCHMjnH_U_YbdhfJpoU2ia_zViqUvEnE2JDIogX2Renv-BobaiqR3uvAV8cVYmN5I_tv7SEoXJ-YfVqP-KnVngOGM1hZKqsbpeGWda8lz0HdL0XIgntFL0ZWWNJhT8emomzA',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    date: '18 Out, 2023',
    duration: '01:30',
    location: 'Belo Horizonte, MG',
    category: 'Produção'
  },
  {
    id: 'v3',
    title: 'Inspeção Técnica - Ponte Rio-Niterói',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2li28_xK-_orxpTsKAGulYqRNecgXBX6eFxkgGqHiudtLKlLQef0E4pviw0IvpCy_rxDD_qannbKOremglbYwyaSCqilqvaJQTb2Sm3kV_nyGn1MyNea5c6Rh4VzW9_mprmHNfj0jyjT-PPK4sviV4Pjk4lMFoFhp-0WVg0qJPAlY2vU1EqAiw0zsir3M38RgwRHMrhgsILo2pKho4Ip8MD3A-Z8kN45TBwJxZijnTNklg7jK4w0iXdpVGLcUI4G1K_M7GqWIaA',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    date: '12 Out, 2023',
    duration: '05:12',
    location: 'Rio de Janeiro, RJ',
    category: 'Industrial'
  },
  {
    id: 'v4',
    title: 'Evento Esportivo - Maratona de BH',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFkIQYrVVtGOG_MLireOcgyQJuChGpjcDJbKZ2KBnnUWLQJFkMgxC0c9hpJmNyvVVPyRONuOzzMdq9F2SFBLVl095GlRcdtFLa320WFxTpuMaLzGgp7fXpMOt46Z35QaR69s_05-rhPn_X_Oz8Z9uB9Q5O1ms7jJ1v1zvDqqHsf87vPcmKDH01XwcSTYp-xB7jaXG-bJVQGKoAcULLvC7kY6qRzORf2BNAXVMduI82Y9O8CxnN76qnDEyTyuBTGYg0iqTLrzJ-ow',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    date: '05 Out, 2023',
    duration: '03:20',
    location: 'Belo Horizonte, MG',
    category: 'Eventos'
  }
];

