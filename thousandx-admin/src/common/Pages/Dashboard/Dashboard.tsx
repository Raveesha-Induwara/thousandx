import { FC, useEffect, useState } from "react";
import { AdminTitle } from "../AdminPanelContext";
import { useConnection } from "@sezenta/connection";
import { Card, Space } from "antd";
import { DashboardCard, TabCard } from "../../Components/DashboardCard";
import { BarChart } from "../../Components/BarChart";
import DoughnutChart from "../../Components/DoughnutChart";
import {
  DollarCircleOutlined,
  ToolOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  MdOutlineCancel,
  MdFileDownloadDone,
  MdOutlineDiscount,
} from "react-icons/md";
import { AiOutlineShoppingCart } from "react-icons/ai";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { set } from "radash";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const Dashboard: FC = () => {
  const connection = useConnection();
  const [loading, setLoading] = useState<boolean>(true);
  const [bookingCount, setBookingCount] = useState<number>(0);
  const [category, setCategory] = useState<number>(0);
  const [consumers, setConsumers] = useState<number>(0);
  const [taskers, setTaskers] = useState<number>(0);
  const [admin, setAdmin] = useState<number>(0);
  const [ongoing, setOngoing] = useState<number>(0);
  const [completed, setCompleted] = useState<number>(0);
  const [cancelled, setCancelled] = useState<number>(0);
  const [revenue, setRevenue] = useState([
    {
      totalRevenue: 0,
    },
  ]);

  //
  useEffect(() => {
    try {
      const res1 = connection.get("client/total-clients");
      res1.then((res) => {
        setConsumers(res.data);
      });
      const res2 = connection.get("tasker/total-taskers");
      res2.then((res) => {
        setTaskers(res.data);
      });
      const res6 = connection.get("admin/user-count");
      res6.then((res) => {
        setAdmin(res.data);
      });
      const res3 = connection.get("bookings/total-bookings");
      res3.then((res) => {
        setBookingCount(res.data);
      });
      const res4 = connection.get("booking/invoice/total-revenue");
      res4.then((res) => {
        setRevenue(res.data);
      });
      const res5 = connection.get("bookings/status-count");
      res5.then((res) => {
        let bookingData: Array<{ _id: string; count: number }> = res.data;
        bookingData.map((item: { _id: string; count: number }) => {
          if (item._id === "ongoing") {
            setOngoing(item.count);
          }
          if (item._id === "completed") {
            setCompleted(item.count);
          }
          if (item._id === "cancelled") {
            setCancelled(item.count);
          }
          return null;
        });
      });
      const res7 = connection.get("master-data/all/42");
      res7.then((res) => {
        setCategory(res.data.total);
      });
    } catch (e) {
      console.log("Failed to fetch client data", e);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  }, [connection]);

  // --------------------------------------------------------------------
  const [activeTabKey, setActiveTabKey] = useState<string>("Total");
  const [activeUserTabKey, setActiveUserTabKey] = useState<string>("Admin");
  const onTabChange = (key: string) => {
    setActiveTabKey(key);
  };
  const onUserTabChange = (key: string) => {
    setActiveUserTabKey(key);
  };

  const tabList = [
    {
      key: "Total",
      tab: "Total",
    },
    {
      key: "Ongoing",
      tab: "Ongoing",
    },
    {
      key: "Completed",
      tab: "Completed",
    },
    {
      key: "Cancelled",
      tab: "Cancelled",
    },
  ];

  const userTabList = [
    {
      key: "Admin",
      tab: "Admin",
    },
    {
      key: "Tasker",
      tab: "Tasker",
    },
    {
      key: "Client",
      tab: "Client",
    },
  ];

  const contentList: Record<string, React.ReactNode> = {
    Total: (
      <TabCard
        icon={
          <MdOutlineDiscount className="text-5xl p-2 mr-2 rounded-full text-purple-600 bg-purple-200" />
        }
        title={"Total Bookings"}
        value={bookingCount}
      />
    ),
    Ongoing: (
      <TabCard
        icon={
          <AiOutlineShoppingCart className="text-5xl p-2 mr-2 rounded-full text-blue-600 bg-blue-200" />
        }
        title={"Ongoing Bookings"}
        value={ongoing}
      />
    ),
    Completed: (
      <TabCard
        icon={
          <MdFileDownloadDone className="text-5xl p-1 mr-2 rounded-full text-green-600 bg-green-200" />
        }
        title={"Completed Bookings"}
        value={completed}
      />
    ),
    Cancelled: (
      <TabCard
        icon={
          <MdOutlineCancel className="text-5xl p-1 mr-2 rounded-full text-red-600 bg-red-200" />
        }
        title={"Cancelled Bookings"}
        value={cancelled}
      />
    ),
  };

  const userContentList: Record<string, React.ReactNode> = {
    Admin: (
      <TabCard
        icon={
          <UserOutlined className="text-3xl p-2 mr-2 rounded-full text-purple-600 bg-purple-200" />
        }
        title={"Admin Users"}
        value={admin}
      />
    ),
    Tasker: (
      <TabCard
        icon={
          <UserOutlined className="text-3xl p-2 mr-2 rounded-full text-purple-600 bg-purple-200" />
        }
        title={"Service Providers"}
        value={taskers}
      />
    ),
    Client: (
      <TabCard
        icon={
          <UserOutlined className="text-3xl p-2 mr-2 rounded-full text-purple-600 bg-purple-200" />
        }
        title={"Consumers"}
        value={consumers}
      />
    ),
  };
  // --------------------------------------------------------------------

  return (
    <>
      <div className="flex flex-col gap-6">
        <AdminTitle>Dashboard</AdminTitle>
      </div>
      <Space size={20} direction="horizontal" className="items-start">
        <Space size={20} direction="vertical" className="items-start">
          <Space size={20} direction="horizontal" className="items-start">
            <Card
              title="Bookings Summary"
              loading={loading}
              style={{ width: "auto" }}
              //extra={<a href="#">More</a>}
              tabList={tabList}
              activeTabKey={activeTabKey}
              onTabChange={onTabChange}
              className="border-1 border-black"
            >
              {contentList[activeTabKey]}
            </Card>

            <Card
              title="Users Summary"
              loading={loading}
              style={{ width: "100%" }}
              tabList={userTabList}
              activeTabKey={activeUserTabKey}
              onTabChange={onUserTabChange}
              className="border-1 border-black"
            >
              {userContentList[activeUserTabKey]}
            </Card>

            <Space size={10} direction="vertical">
              <DashboardCard
                icon={
                  <ToolOutlined className="text-2xl p-2 mr-2 rounded-3xl text-blue-600 bg-blue-300" />
                }
                title={"Service Category"}
                value={category}
                border={true}
              />
              <DashboardCard
                icon={
                  <DollarCircleOutlined className="text-2xl p-2 mr-2 rounded-3xl text-red-600 bg-red-200" />
                }
                title={"Revenue"}
                value={revenue[0].totalRevenue}
                border={true}
              />
            </Space>
          </Space>
          <BarChart />
        </Space>
        <DoughnutChart />
      </Space>
    </>
  );
};
