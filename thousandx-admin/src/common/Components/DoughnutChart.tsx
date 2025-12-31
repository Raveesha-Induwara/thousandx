import { useConnection } from "@sezenta/connection";
import { Card } from "antd";
import { toPercentage } from "chart.js/dist/helpers/helpers.core";
import { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";

const DonutChart = () => {
  const connection = useConnection();
  const [labels, setLabels] = useState([]);
  const [count, setCount] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const resp = connection.get("bookings/summary");
      resp.then((res) => {
        const labels = res.data.map(
          (item: { serviceCategory: string; count: number }) => {
            return item.serviceCategory;
          }
        );
        setLabels(labels);
        const data = res.data.map(
          (item: { serviceCategory: string; count: number }) => {
            return item.count;
          }
        );
        setCount(data);
      });
    } catch (e) {
      console.log("Failed to fetch data", e);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 3000);
    }
  }, [connection]);

  const data = {
    labels: labels, //["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
    datasets: [
      {
        label: "Booking Count",
        data: count, //[12, 19, 3, 5, 2, 3],
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
          "rgba(50, 255, 150, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
          "rgba(50, 255, 150, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "left" as const,
      },
      CategoryScale: {},
    },
  };

  return (
    <Card
      title="Service Booking Summary"
      loading={loading}
      style={{ width: 500, height: 'auto' }}
      className="border-1 border-black"
    >
      <Doughnut options={options} data={data} />
    </Card>
  );
};

export default DonutChart;
