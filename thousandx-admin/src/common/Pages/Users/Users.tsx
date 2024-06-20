import React, {
  FC,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AdminTitle } from "../AdminPanelContext";
import { Button, message, Table } from "antd";
import { useParams } from "react-router-dom";
import { CopyOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { useConnection } from "@sezenta/connection";
import { useDataTable } from "../../DataTable";
import { DataEditModal, DataEditModalInstance } from "../../DataEditModal";

export const Users: FC = () => {
  const connection = useConnection();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState<boolean>(false);
  const [clientFocused, setClientFocused] = useState<boolean>(true);
  const [taskerFocused, setTaskerFocused] = useState<boolean>(false);
  const [clientData, setClientData] = useState<any>();
  const [taskerData, setTaskerData] = useState<any>();
  //const [] = useMasterData();

  useEffect(() => {
    try {
      const response = connection.get("admin/clients");
      response.then((res) => {
        setClientData(res.data);
      });
    } catch (e) {
      console.log("Failed to fetch client data", e);
    }
  }, [connection]);

  useEffect(() => {
    try {
      const response = connection.get("admin/taskers");
      response.then((res) => {
        setTaskerData(res.data);
      });
    } catch (e) {
      console.log("Failed to fetch client data", e);
    }
  }, [connection]);

  //   const schema = useMemo(() => {
  //     let custom = undefined;
  //     try {
  //       custom = JSON.parse(masterData?.data?.schema ?? "[]");
  //       if (!Array.isArray(custom)) {
  //         console.log(
  //           "Failed to parse schema",
  //           masterData?.data.schema,
  //           "Schema is not an array"
  //         );
  //         custom = undefined;
  //       }
  //     } catch (e) {
  //       console.log("Failed to parse schema", masterData?.data?.schema, e);
  //     }
  //     const createSchema: any = [
  //       {
  //         id: "name",
  //         type: {
  //           object: [
  //             {
  //               type: "string",
  //               id: "en",
  //               name: "Name (English)",
  //               options: {
  //                 rules: [
  //                   { required: true, message: "English name is required" },
  //                 ],
  //               },
  //             },
  //             {
  //               type: "string",
  //               id: "si",
  //               name: "Name (Sinhala)",
  //             },
  //             {
  //               type: "string",
  //               id: "ta",
  //               name: "Name (Tamil)",
  //             },
  //           ],
  //         },
  //       },
  //     ];
  //     if (custom) {
  //       createSchema.push({
  //         id: "data",
  //         type: {
  //           object: custom,
  //         },
  //       });
  //     }
  //     const editSchema = [
  //       ...createSchema,
  //       {
  //         id: "status",
  //         type: "select",
  //         name: "Status",
  //         props: {
  //           options: ["Active", "Inactive"],
  //         },
  //       },
  //     ];
  //     return { createSchema, editSchema };
  //   }, [masterData?.data?.schema]);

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

  return (
    <div className="flex flex-col gap-4">
      {clientFocused && <AdminTitle>Clients Users</AdminTitle>}
      {taskerFocused && <AdminTitle>Tasker Users</AdminTitle>}
      <div className="flex justify-end gap-4">
        <Button
          loading={loading}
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
