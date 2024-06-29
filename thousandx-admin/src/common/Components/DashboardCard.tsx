import { Card, Space, Statistic, Typography } from "antd";
import { useState } from "react";

interface TabCardProps {
  icon: JSX.Element;
  title: string;
  value: number;
}

interface DashboardCardProps {
  icon: JSX.Element;
  title: string;
  value: number;
  border: boolean;
}

export const TabCard: React.FC<TabCardProps> = (item: TabCardProps) => {
  return (
    <Space direction="horizontal">
      {item.icon}
    <Statistic
      className="-mt-2 border-black"
      valueStyle={{ fontSize: 28, color: "#000", paddingTop: 0 }}
      title={
        <Typography.Text className="text-black text-lg">
          {item.title}
        </Typography.Text>
      }
      value={item.value}
      //prefix={item.icon}
    />
    </Space>
  );
};

export const DashboardCard: React.FC<DashboardCardProps> = (
  item: DashboardCardProps
) => {
  const [loading, setLoading] = useState(true);
  setTimeout(() => {
    setLoading(false);
  }, 2000);

  return (
    <Card
      style={{ width: 250 }}
      className={"border-black"}
      bordered={item.border}
    >
      {/* <Space direction="horizontal"> */}
      <div>
        <Statistic
          className="-mt-2 border-black"
          valueStyle={{ fontSize: 28, color: "#000" }}
          title={
            <Typography.Text className="text-black text-lg">
              {item.title}
            </Typography.Text>
          }
          value={item.value}
          loading={loading}
          prefix={item.icon}
        />
      </div>
    </Card>
  );
};
