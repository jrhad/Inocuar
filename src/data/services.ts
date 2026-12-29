import fanCleaning from '../assets/industrial-fan-cleaning.webp';
import coldRoomDiffuser from '../assets/cold-room-diffuser.webp';
import washroomDescaling from '../assets/washroom-descaling.webp';
import floorRestoration from '../assets/floor-restoration.webp';
import environmentalFogging from '../assets/environmental-fogging.webp';
import dryDisinfection from '../assets/dry-disinfection.webp';
import type { ImageMetadata } from 'astro';
import {
  Bath,
  Building2,
  ChefHat,
  CloudFog,
  Cylinder,
  Fan,
  Grid3X3,
  Snowflake,
  SprayCan,
  Truck,
  WavesHorizontal,
  Wind,
} from '@lucide/astro';
import kitchen from '../assets/industrial-kitchen.png';
import plant from '../assets/food-plant.png';
import coldRoom from '../assets/cold-room.png';
import transport from '../assets/refrigerated-transport.png';
import drains from '../assets/floor-drain.png';
import tanks from '../assets/water-tanks.png';
import extraction from '../assets/extraction-system.png';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: typeof Fan;
  photo?: { src: ImageMetadata; alt: string };
  featured?: boolean;
}

export const services: readonly Service[] = [
  {
    id: 'sistemas-de-extraccion',
    title: 'Sistemas de extracción',
    description:
      'Lavado y desinfección de campanas, filtros, ductos y turbinas en cocinas comerciales e industriales.',
    icon: Fan,
    photo: { src: extraction, alt: 'Campana de acero inoxidable con filtros de extracción.' },
    featured: true,
  },
  {
    id: 'cocinas-industriales',
    title: 'Equipos de cocción',
    description:
      'Limpieza correctiva de hornos, freidoras y estufas, con despiece para retirar grasa e incrustaciones en puntos de difícil acceso.',
    icon: ChefHat,
    photo: { src: kitchen, alt: 'Equipos de cocción en una cocina industrial.' },
  },
  {
    id: 'plantas-de-produccion',
    title: 'Estructuras, techos y paneles',
    description:
      'Remoción de grasa y suciedad en plantas de alimentos, con personal calificado para trabajos en altura y horarios coordinados con la operación.',
    icon: Building2,
    photo: { src: plant, alt: 'Estructuras y equipos en el interior de una planta de alimentos.' },
  },
  {
    id: 'drenajes-y-trampas-de-grasa',
    title: 'Drenajes y trampas de grasa',
    description:
      'Limpieza preventiva y correctiva de drenajes, canaletas y trampas de grasa en plantas de alimentos y entornos industriales.',
    icon: WavesHorizontal,
    photo: { src: drains, alt: 'Rejilla de drenaje en el piso de una planta.' },
  },
  {
    id: 'cuartos-frios',
    title: 'Cámaras de refrigeración y congelación',
    description:
      'Limpieza y desinfección de cámaras y cuartos fríos con personal equipado para trabajar a bajas temperaturas.',
    icon: Snowflake,
    photo: { src: coldRoom, alt: 'Cámara industrial con paneles y unidades de refrigeración.' },
  },
  {
    id: 'desinfeccion-en-seco',
    title: 'Desinfección en seco',
    description:
      'Desinfección aerotransportada de superficies con fumígeno de ultradifusión, aplicada por personal capacitado en plantas de alimentos.',
    icon: CloudFog,
    photo: {
      src: dryDisinfection,
      alt: 'Aplicación de desinfección en seco en una sala de procesamiento vacía.',
    },
  },
  {
    id: 'control-ambiental',
    title: 'Control ambiental',
    description:
      'Nebulización o termonebulización para apoyar el control microbiológico en plantas de producción y zonas de procesamiento de alimentos.',
    icon: SprayCan,
    photo: {
      src: environmentalFogging,
      alt: 'Técnico equipado para nebulización en una instalación industrial.',
    },
  },
  {
    id: 'recuperacion-de-pisos',
    title: 'Recuperación de pisos difíciles',
    description:
      'Limpieza de pisos porosos con equipos especializados y un procedimiento estandarizado para apoyar el control microbiológico.',
    icon: Grid3X3,
    photo: {
      src: floorRestoration,
      alt: 'Limpieza mecanizada de un piso industrial con equipo especializado.',
    },
  },
  {
    id: 'banos-y-reduccion-de-sarro',
    title: 'Baños y reducción de sarro',
    description:
      'Limpieza correctiva y reducción de incrustaciones de sarro en baños de plantas, restaurantes, hoteles y casinos.',
    icon: Bath,
    photo: {
      src: washroomDescaling,
      alt: 'Limpieza de depósitos minerales en grifería de un baño institucional.',
    },
  },
  {
    id: 'difusores',
    title: 'Difusores de cuartos fríos',
    description:
      'Limpieza y desinfección de difusores en cámaras de refrigeración y congelación para reducir el riesgo de contaminación cruzada.',
    icon: Wind,
    photo: {
      src: coldRoomDiffuser,
      alt: 'Limpieza de la rejilla de un difusor en una cámara de refrigeración.',
    },
  },
  {
    id: 'vehiculos-refrigerados',
    title: 'Saneamiento de vehículos',
    description:
      'Lavado, desinfección y control de plagas para vehículos de transporte de alimentos, con opciones de restauración interna del furgón.',
    icon: Truck,
    photo: { src: transport, alt: 'Vehículo refrigerado con el furgón abierto en un muelle.' },
  },
  {
    id: 'ventiladores-y-extractores',
    title: 'Ventiladores y extractores',
    description:
      'Limpieza, desengrase y desinfección de aspas, rejillas y carcasas en cocinas comerciales, industriales e institucionales.',
    icon: Fan,
    photo: {
      src: fanCleaning,
      alt: 'Limpieza de una rejilla desmontada de ventilación industrial.',
    },
  },
  {
    id: 'tanques-de-agua',
    title: 'Tanques de agua potable',
    description:
      'Retiro de sedimentos, lavado y desinfección de tanques de almacenamiento de agua potable, con informe técnico de la intervención.',
    icon: Cylinder,
    photo: { src: tanks, alt: 'Tanques de almacenamiento y tuberías de acero inoxidable.' },
  },
];
