import React, { FC, useEffect, useMemo, useState } from "react";
import { AdminTitle } from "../AdminPanelContext";
import { useConnection } from "@sezenta/connection";
import { Table } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export const AdminUsers: FC = () => {
  const connection = useConnection();
  const [adminData, setAdminData] = useState<any>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const response = connection.get("admin/admin-users");
      response.then((res) => {
        setAdminData(res.data);
      });
    } catch (e) {
      console.log("Failed to fetch client data", e);
    } finally {
      setTimeout(() => {
        setIsLoading(false)
      }, 2000)
    }
  }, [connection]);

  const adminTableColumns = useMemo(
    () => [
      {
        key: "name",
        title: "Name",
        dataIndex: "name",
        //sorter: true,
        // render: (val: any) => {
        //   return val.en;
        // },
      },
      {
        key: "status",
        title: "Status",
        dataIndex: "status",
      },
      {
        key: "email",
        title: "Email",
        dataIndex: "email",
        valueType: "email",
      },
    ],
    []
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <LoadingOutlined style={{ fontSize: 24 }} spin />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <AdminTitle>Admin Users</AdminTitle>
      <Table columns={adminTableColumns} dataSource={adminData} rowKey={"id"} />
    </div>
  );
};
