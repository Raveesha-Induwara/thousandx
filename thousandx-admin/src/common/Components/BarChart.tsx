import { useConnection } from "@sezenta/connection";
import { Card } from "antd";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

export const BarChart = () => {
  const connection = useConnection();
  const [bookingData, setBookingData] = useState<any>({
    labels: [],
    datasets: [],
  });
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const resp = connection.get("booking/invoice/daily-revenue");
      resp.then((res: { data: any[]; }) => {
        const dates: Array<string> = res.data.map(
          (item: { _id: string; totalRevenue: number }) => {
            return item._id;
          }
        );
        const revenue: Array<number> = res.data.map(
          (item: { _id: string; totalRevenue: number }) => {
            return item.totalRevenue;
          }
        );

        const dataSource = {
          labels: dates,
          datasets: [
            {
              label: "Total revenue",
              data: revenue,
              backgroundColor: "rgba(54, 162, 235, 1)",
            },
          ],
        };

        setBookingData(dataSource);
      });
    } catch (e) {
      console.log("Failed to fetch data", e);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  }, [connection]);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      // title: {
      //   display: true,
      //   text: "Daily Revenue",
      // },
      CategoryScale: {},
    },
  };

  return (
    <Card
      title="Daily Revenue"
      loading={loading}
      style={{ width: 920, height: 'auto' }}
      className="border-1 border-black"
    >
      <Bar options={options} data={bookingData} />
    </Card>
  );
};
