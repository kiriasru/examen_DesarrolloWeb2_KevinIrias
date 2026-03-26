'use client';
import { fetchAvgValueByCategory } from '@/services/api';
import { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
  } from 'chart.js';

  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
  );

export default function page() {


 const [charData, setCharData] = useState<any>({
    labels: [],
    datasets: [
        {
            label: 'Valor promedio por categoria',
            data: [],
            fill: true,
            borderColor: 'rgb(54, 162, 235)',
            tension: 0.1,
        }
    ]
 });


 useEffect(() => {
    fetchAvgValueByCategory().then((data) => {
        const labels = data.map((item: any) => item.categoryCode);
        const values = data.map((item: any) => item.avg_value);

        setCharData({
            labels: labels,
            datasets: [
                {
                    label: 'Valor promedio por categoria',
                    data: values,
                }
            ]
        });


    });
 }, []);



  return (
    <div>
        {
            charData ? (
                <div> <Line data={charData} /></div>
            ) : (
                <p>Informacion cargando....</p>
            )
        }
    </div>
  )
}