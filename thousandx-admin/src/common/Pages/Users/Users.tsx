import { FC, useEffect, useMemo, useState } from "react";
import { AdminTitle } from "../AdminPanelContext";
import { Button, Table } from "antd";
import { useConnection } from "@sezenta/connection";
import { LoadingOutlined } from "@ant-design/icons";

export const Users: FC = () => {
  const connection = useConnection();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [clientFocused, setClientFocused] = useState<boolean>(true);
  const [taskerFocused, setTaskerFocused] = useState<boolean>(false);
  const [clientData, setClientData] = useState<any>();
  const [taskerData, setTaskerData] = useState<any>();

  useEffect(() => {
    setIsLoading(true);
    try {
      const response = connection.get("client/details");
      response.then((res) => {
        setClientData(res.data);
      });
    } catch (e) {
      console.log("Failed to fetch client data", e);
    } finally {
      setIsLoading(false);
    }
  }, [connection]);

  useEffect(() => {
    setIsLoading(true);
    try {
      const response = connection.get("tasker/details");
      response.then((res) => {
        setTaskerData(res.data);
      });
    } catch (e) {
      console.log("Failed to fetch client data", e);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    }
  }, [connection]);

  const clientTableColumns = useMemo(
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
        key: "mobile",
        title: "Mobile No",
        dataIndex: "phone",
        valueType: "phone",
      },
      {
        key: "email",
        title: "Email",
        dataIndex: "email",
        valueType: "email",
      },
      {
        key: "city",
        title: "City",
        dataIndex: "city",
      },
    ],
    []
  );

  const taskerTableColumns = useMemo(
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
        key: "mobile",
        title: "Mobile No",
        dataIndex: "phone",
      },
      {
        key: "email",
        title: "Email",
        dataIndex: "email",
      },
      {
        key: "service_type",
        title: "Service Type",
        dataIndex: "serviceType",
      },
      {
        key: "service",
        title: "Service Category",
        dataIndex: "serviceCategory",
      },
      {
        key: "service",
        title: "Service",
        dataIndex: "subServiceCategory",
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
      {clientFocused && <AdminTitle>Clients Users</AdminTitle>}
      {taskerFocused && <AdminTitle>Tasker Users</AdminTitle>}
      <div className="flex justify-end gap-4">
        <Button
          onFocus={() => {
            setClientFocused(true);
            setTaskerFocused(false);
          }}
          type={clientFocused ? "primary" : "default"}
        >
          Client
        </Button>
        <Button
          onFocus={() => {
            setClientFocused(false);
            setTaskerFocused(true);
          }}
          type={taskerFocused ? "primary" : "default"}
        >
          Tasker
        </Button>
      </div>
      {clientFocused && (
        <Table
          columns={clientTableColumns}
          dataSource={clientData}
          rowKey={"id"}
        />
      )}
      {taskerFocused && (
        <Table
          columns={taskerTableColumns}
          dataSource={taskerData}
          rowKey={"id"}
        />
      )}
    </div>
  );
};
