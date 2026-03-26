'use client';
import { useEffect, useState } from 'react'
import { Pie } from 'react-chartjs-2';
import { fetchCountProductByBrand } from '@/services/api';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

export default function page() {

  const [charData, setCharData] = useState<any>({
    labels: [],
    responsive: true,
    maintainAspectRatio: false,
    datasets: [
      {
        label: 'Cantidad de productos por marca',
        data: [],
        backgroundColor: ['rgba(255, 214, 0, 1)', 'rgba(213, 0, 0, 1)', 'rgba(25, 118, 210, 1)',],
      }
    ]
  });

  useEffect(() => {
    fetchCountProductByBrand().then((data) => {

        const marcas = data.map((item: any) => item.brandCode);
        const cantidades = data.map((item: any) => item.product_count);

        setCharData({
        labels: marcas,
        datasets: [
          {
            label: 'Cantidad de productos por marca',
            data: cantidades,
            backgroundColor: [
              'rgba(255, 214, 0, 1)', 'rgba(213, 0, 0, 1)', 'rgba(25, 118, 210, 1)',],
          }

            ]
          });
        });
      }, []);

  return (
    <div>
        {
            charData ? (
                <div> <Pie data={charData} /></div>
            ) : (
                <p>Informacion cargando...</p>
            )
        }
    </div>
  )
}