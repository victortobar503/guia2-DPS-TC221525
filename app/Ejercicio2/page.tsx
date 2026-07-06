import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

interface Jugador {
  id: number;
  nombre: string;
  altura: string;
  peso: string;
  foto: string;
}

interface Equipo {
  id: number;
  nombre: string;
  plantilla: Jugador[];
}

interface EquiposProps {
  equipos: Equipo[];
}

const Equipos = ({ equipos }: EquiposProps) => (
  <div className={styles.container__list}>
    <h2>Equipos de Fútbol</h2>

    {equipos.map((equipo) => (
      <div key={equipo.id} className={styles.card}>
        <h3>{equipo.nombre}</h3>

        {equipo.plantilla.map((j) => (
          <div key={j.id} className={styles.jugador}>
            <Image
              src={j.foto}
              alt={j.nombre}
              width={110}
              height={110}
              className={styles.foto}
            />

            <div>
              <strong>{j.nombre}</strong>

              <p>Altura: {j.altura} m</p>

              <p>Peso: {j.peso}</p>
            </div>
          </div>
        ))}
      </div>
    ))}
  </div>
);

const equiposData: Equipo[] = [
  {
    id: 1,
    nombre: "Real Madrid",
    plantilla: [
      {
        id: 1,
        nombre: "Vinicius Jr.",
        altura: "1.76",
        peso: "73 Kg",
        foto: "/img/vinicius.jpg",
      },
      {
        id: 2,
        nombre: "Jude Bellingham",
        altura: "1.86",
        peso: "75 Kg",
        foto: "/img/bellingham.jpg",
      },
      {
        id: 3,
        nombre: "Kylian Mbappé",
        altura: "1.78",
        peso: "73 Kg",
        foto: "/img/mbappe.jpg",
      },
      {
        id: 4,
        nombre: "Thibaut Courtois",
        altura: "2.00",
        peso: "96 Kg",
        foto: "/img/courtois.jpg",
      },
    ],
  },

  {
    id: 2,
    nombre: "Barcelona",
    plantilla: [
      {
        id: 1,
        nombre: "Lamine Yamal",
        altura: "1.80",
        peso: "67 Kg",
        foto: "/img/yamal.jpg",
      },
      {
        id: 2,
        nombre: "Dani Olmo",
        altura: "1.82",
        peso: "73 Kg",
        foto: "/img/olmo.jpg",
      },
      {
        id: 3,
        nombre: "Gavi",
        altura: "1.73",
        peso: "68 Kg",
        foto: "/img/gavi.jpg",
      },
      {
        id: 4,
        nombre: "Pedri",
        altura: "1.74",
        peso: "60 Kg",
        foto: "/img/pedri.jpg",
      },
    ],
  },

  {
    id: 3,
    nombre: "Inter Miami",
    plantilla: [
      {
        id: 1,
        nombre: "Lionel Messi",
        altura: "1.70",
        peso: "72 Kg",
        foto: "/img/messi.jpg",
      },
      {
        id: 2,
        nombre: "Luis Suárez",
        altura: "1.82",
        peso: "86 Kg",
        foto: "/img/suarez.jpg",
      },
      {
        id: 3,
        nombre: "Sergio Busquets",
        altura: "1.89",
        peso: "76 Kg",
        foto: "/img/busquets.jpg",
      },
      {
        id: 4,
        nombre: "Jordi Alba",
        altura: "1.70",
        peso: "68 Kg",
        foto: "/img/alba.jpg",
      },
    ],
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
        <Link href="/" className={styles.volver}>
  ← Volver al inicio
</Link>
      <h1>Mi Aplicación de Fútbol</h1>

      <Equipos equipos={equiposData} />
    </main>
  );
}