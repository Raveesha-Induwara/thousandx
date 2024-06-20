import React, {
  FC,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AdminTitle } from '../AdminPanelContext';
import { Button, message, Table } from 'antd';
import { useParams } from 'react-router-dom';
import { CopyOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useConnection } from '@sezenta/connection';
import {useDataTable} from "../../DataTable";
import {DataEditModal, DataEditModalInstance} from "../../DataEditModal";

export const MasterDataPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState<boolean>(false);
  const { tableProps, updateFilter } = useDataTable(`master-data`, {
      defaultSort: {column: '_id', direction: 'ASC'},
    eventConfig: {
      name: 'MASTER_DATA',
      add: { type: id ?? '-1' },
      updates: ['_id'],
    },
  });
  const editModal = useRef<DataEditModalInstance>(null);
  const [masterData, setMasterData] = useState<any>();
  const connection = useConnection();
  
  useEffect(() => {
    connection
      .get(`master-data/${id}`)
      .then((value) => value.data)
      .then(setMasterData);
    updateFilter({ type: id });
  }, [connection, id, updateFilter]);

  const schema = useMemo(() => {
    let custom = undefined;
    try {
      custom = JSON.parse(masterData?.data?.schema ?? '[]');
      if (!Array.isArray(custom)) {
        console.log(
          'Failed to parse schema',
          masterData?.data.schema,
          'Schema is not an array'
        );
        custom = undefined;
      }
    } catch (e) {
      console.log('Failed to parse schema', masterData?.data?.schema, e);
    }
    const createSchema: any = [
        {
            id: 'name',
            type: {
                object: [
                    {
                        type: 'string',
                        id: 'en',
                        name: 'Name (English)',
                        options: {
                            rules: [{ required: true, message: 'English name is required' }],
                        },
                    },
                    {
                        type: 'string',
                        id: 'si',
                        name: 'Name (Sinhala)',
                    },
                    {
                        type: 'string',
                        id: 'ta',
                        name: 'Name (Tamil)',
                    },
                ],
            },
        },
    ];
    if (custom) {
      createSchema.push({
        id: 'data',
        type: {
          object: custom,
        },
      });
    }
    const editSchema = [
      ...createSchema,
      {
        id: 'status',
        type: 'select',
        name: 'Status',
        props: {
          options: ['Active', 'Inactive'],
        },
      },
    ];
    return { createSchema, editSchema };
  }, [masterData?.data?.schema]);

  const columns = useMemo(
    () => [
      {
        key: '_id',
        title: 'ID',
        dataIndex: '_id',
        sorter: true,
      },
      {
        key: 'name',
        title: 'Name',
        dataIndex: 'name',
        sorter: true,
          render: (val: any) => {
            return val.en;
          }
      },
      {
        key: 'status',
        title: 'Status',
        dataIndex: 'status',
      },
      {
        key: 'actions',
        title: 'Actions',
        dataIndex: 'id',
        render: (_: any, record: any) => (
          <div>
            <Button
              shape="circle"
              type="link"
              onClick={() =>
                editModal.current?.edit(
                  record,
                  schema.editSchema,
                  `Edit ${masterData?.name.en}`,
                  `master-data/${record._id}`
                )
              }
            >
              <EditOutlined />
            </Button>
            <Button
              shape="circle"
              type="link"
              onClick={() =>
                editModal.current?.duplicate(
                  record,
                  schema.createSchema,
                  `Duplicate ${record?.name.en}`,
                  `master-data`,
                  (newRecord: any) => {
                    newRecord.type = parseInt(id ?? '-1');
                    return newRecord;
                  }
                )
              }
            >
              <CopyOutlined />
            </Button>
          </div>
        ),
      },
    ],
    [masterData?.name, schema.editSchema, schema.createSchema, id]
  );

  const publish = useCallback(() => {
    setLoading(true);
    connection
      .post('master-data/generate/s3/file')
      .then(() => message.success('Successfully published master data changes'))
      .catch(() => message.error('Failed to publish master data changes'))
      .finally(() => setLoading(false));
  }, [connection]);

  return (
    <div className="flex flex-col gap-4">
      <AdminTitle>{masterData?.name.en ?? ''}</AdminTitle>
      <div className="flex justify-end gap-4">
        <Button loading={loading} type="default" onClick={publish}>
          Publish
        </Button>
        <Button
          icon={<PlusOutlined />}
          type="primary"
          onClick={() =>
            editModal.current?.create(
              schema.createSchema,
              `Create ${masterData?.name.en}`,
              `master-data`,
              (record: any) => {
                record.type = id ?? '-1';
                return record;
              }
            )
          }
        >
          Add New
        </Button>
      </div>
      <Table columns={columns} rowKey={'id'} {...tableProps} />
      <DataEditModal ref={editModal} type="MASTER_DATA" />
    </div>
  );
};
