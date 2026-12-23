import kitchen from '../assets/industrial-kitchen.png';
import plant from '../assets/industrial-cleaning.png';
import coldRoom from '../assets/cold-room.png';
import transport from '../assets/refrigerated-transport.png';
import drains from '../assets/floor-drain.png';
import tanks from '../assets/water-tanks.png';
import extraction from '../assets/extraction-system.png';
import control from '../assets/quality-control.png';

export const services = [
  {
    id: 'cocinas-industriales',
    title: 'Cocinas industriales',
    description: 'Saneamiento de líneas, superficies de contacto y equipos de cocina industrial.',
    image: kitchen,
    alt: 'Cocina industrial con superficies y equipos de acero inoxidable.',
  },
  {
    id: 'plantas-de-produccion',
    title: 'Plantas de producción',
    description: 'Limpieza y desinfección integral de áreas de proceso en instalaciones alimentarias.',
    image: plant,
    alt: 'Operarios con equipos de protección limpiando una planta de producción.',
  },
  {
    id: 'cuartos-frios',
    title: 'Cuartos fríos',
    description: 'Higiene de cámaras de refrigeración y congelación, con atención a superficies y equipos.',
    image: coldRoom,
    alt: 'Cámara de refrigeración industrial con paneles y equipos de frío.',
  },
  {
    id: 'vehiculos-refrigerados',
    title: 'Vehículos refrigerados',
    description: 'Limpieza y desinfección de compartimentos de carga para el transporte de alimentos.',
    image: transport,
    alt: 'Vehículo refrigerado con la zona de carga abierta en un muelle logístico.',
  },
  {
    id: 'drenajes-y-trampas-de-grasa',
    title: 'Drenajes y trampas de grasa',
    description: 'Limpieza de sistemas de drenaje y manejo de residuos para entornos de producción.',
    image: drains,
    alt: 'Rejilla de drenaje de acero inoxidable en el suelo de una planta.',
  },
  {
    id: 'tanques-de-agua',
    title: 'Tanques de agua',
    description: 'Lavado y desinfección de tanques, reservorios y sistemas de almacenamiento.',
    image: tanks,
    alt: 'Tanques sanitarios de almacenamiento y tuberías de acero inoxidable.',
  },
  {
    id: 'sistemas-de-extraccion',
    title: 'Sistemas de extracción',
    description: 'Limpieza de campanas, filtros y sistemas de extracción en instalaciones industriales.',
    image: extraction,
    alt: 'Campana y filtros de un sistema de extracción de acero inoxidable.',
  },
  {
    id: 'control-atp',
    title: 'Control microbiológico y ATP',
    description: 'Verificación de la higiene y seguimiento de las condiciones de superficies.',
    image: control,
    alt: 'Técnico con un instrumento de verificación de higiene y un hisopo.',
  },
] as const;
