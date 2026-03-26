'use client';
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {

    const router = useRouter();
    return (
        <div>
            <main className="flex flex-col items-center justify-between p-24">

                <button type="button" onClick={() => router.push('/valor-promedio')}>Cargar grafico lineal</button>
                <button type="button" onClick={() => router.push('/cantidad-por-marca')}>Cargar grafico de pastel</button>

            </main>
        </div>
    );
}