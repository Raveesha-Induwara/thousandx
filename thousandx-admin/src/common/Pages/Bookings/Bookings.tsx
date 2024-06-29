import { FC, useEffect, useMemo, useState } from "react";
import { AdminTitle } from "../AdminPanelContext";
import { useConnection } from "@sezenta/connection";
import { LoadingOutlined } from "@ant-design/icons";
import { Table } from "antd";

export const Bookings: FC = () => {
  const connection = useConnection();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [bookingData, setBookingData] = useState<any>();

  useEffect(() => {
    try {
      const response = connection.get("bookings/details");
      response.then((res) => {
        setBookingData(res.data);
      });
    } catch (e) {
      console.log("Failed to fetch client data", e);
    } finally {
      setTimeout(() => {
        setIsLoading(false)
      }, 2000)
    }
  }, [connection]);

  const clientTableColumns = useMemo(
    () => [
      {
        key: "bookingID",
        title: "Booking ID",
        dataIndex: "bookingID",
      },
      {
        key: "status",
        title: "Status",
        dataIndex: "status",
      },
      {
        key: "clientID",
        title: "Client Name",
        dataIndex: "clientName",
      },
      {
        key: "taskerID",
        title: "Tasker Name",
        dataIndex: "taskerName",
      },
      // {
      //   key: "jobDescription",
      //   title: "Job Description",
      //   dataIndex: "jobDescription",
      // },
      {
        key: "scheduledDate",
        title: "Schedule Date",
        dataIndex: "scheduledDate",
      },
      {
        key: "time",
        title: "Time",
        dataIndex: "timeSlot",
      },
      {
        key: "paymentMethod",
        title: "Payment Method",
        dataIndex: "paymentMethod",
      },
      // {
      //   key: "invoiceID",
      //   title: "Invoice ID",
      //   dataIndex: "invoiceID",
      // },
    ],
    []
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-svh">
        <LoadingOutlined style={{ fontSize: 24 }} spin />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <AdminTitle>Booking Details</AdminTitle>
      <Table
        columns={clientTableColumns}
        dataSource={bookingData}
        rowKey={"id"}
      />
    </div>
  );
};
