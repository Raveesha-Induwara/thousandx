import React, {
  CSSProperties,
  FC,
  PropsWithChildren,
  useCallback,
  useRef,
  useState,
} from 'react';
import { Button, Input, Modal, Spin, Upload } from 'antd';
import { RcFile, UploadChangeParam } from 'antd/lib/upload';
import { CloseOutlined, EditOutlined, UploadOutlined } from '@ant-design/icons';
import * as querystring from 'querystring';
import ImgCrop, { ImgCropProps } from './AntdImgCrop';
import { useConnection } from '@sezenta/connection';

// import ImageViewer from './ImageViewer';
export type FileUploadExProps = {
  value?: string[];
  allowClear?: boolean;
  showEdit?: boolean;
  imageStyle?: CSSProperties;
  editButtonStyle?: CSSProperties;
  onChange?: (url?: string[]) => void;
  type?: string;
  accept?: string;
  acceptSize?: number;
  beforeUpload?: (file: RcFile, list: RcFile[]) => boolean;
  image?: Omit<ImgCropProps, 'children'> & {
    crop?: boolean;
    width?: number;
    height?: number;
  };
  s3Key?: string;
  placeholder?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
  justifyContent?: CSSProperties;
  buttonName?: string;
};

type Props = {
  buttonName?: string;
  accept?: string;
  acceptSize?: number;
};
const FileDaggerEmpty: FC<Props> = (props) => {
  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <UploadOutlined />
      <span style={{ fontSize: 14, fontWeight: 500 }}>Drag &amp; Drop</span>
      {props.accept && (
        <span style={{ fontSize: 12, color: '#9999A3' }}>
          File types: {props.accept}
        </span>
      )}
      {props.acceptSize && (
        <span style={{ fontSize: 12, color: '#9999A3' }}>
          No larger than {props.acceptSize}MB
        </span>
      )}
      <Button
        style={{ height: 33, fontSize: 14 }}
        type={'primary'}
        size={'small'}
      >
        {props.buttonName}
      </Button>
    </div>
  );
};

export const FileUpload: React.FC<PropsWithChildren<FileUploadExProps>> = (
  props
) => {
  const fileUrl = useRef<Record<string, string>>({});
  const { accept, acceptSize } = props;
  const [loading, setLoading] = useState<boolean>(false);
  const connection = useConnection();

  const checkFile = useCallback(
    (file: any) => {
      if (accept) {
        const extension = `.${file.name.split('.').reverse()[0].toLowerCase()}`;
        if (
          accept
            .split(',')
            .map((a) => a.trim())
            .indexOf(extension) === -1
        ) {
          Modal.error({
            title: 'Invalid file selected',
            content: `Please select a valid file with extension ${accept}`,
          });
          return false;
        }
      }

      if (acceptSize) {
        if (file.size > acceptSize * 1024 * 1024) {
          Modal.error({
            title: 'Invalid file selected',
            content: `Please choose a file size no more than ${acceptSize} Mb`,
          });
          return false;
        }
      }

      return true;
    },
    [accept, acceptSize]
  );

  const req = useCallback(
    (info: any) => {
      if (!checkFile(info.file)) {
        return;
      }

      setLoading(true);
      connection
        .post('files/pre-signed-url', {
          fileName: info.file.name,
          mimeType: info.file.type,
          mask: true,
        })
        .then((response) => {
          const value = response.data;
          const urlPath = value.upload.substring(0, value.upload.indexOf('?'));
          const query = value.upload.substring(value.upload.indexOf('?') + 1);
          const url: any = querystring.parse(query);
          fileUrl.current[info.file.uid] = value.download;
          const xhr = new XMLHttpRequest();
          const awsSecurityToken = url['x-amz-security-token'];
          delete url['x-amz-security-token'];
          xhr.open('PUT', `${urlPath}?${querystring.encode(url)}`, true);
          if (awsSecurityToken) {
            xhr.setRequestHeader('x-amz-security-token', awsSecurityToken);
          }
          xhr.onprogress = (e) => {
            // info.onProgress({ percent: (e.loaded / e.total) * 100 });
            info.onProgress(e);
          };
          xhr.onabort = () => {
            info.onError(new Error('aborted'), undefined, info.file);
          };
          xhr.onerror = () => {
            info.onError(new Error('error'), undefined, info.file);
          };

          xhr.onloadstart = () => {
            info.onProgress(0);
          };
          xhr.onload = (event) => {
            if (xhr.status === 200) {
              info.onSuccess(event, info);
            } else {
              info.onError(new Error(`error ${xhr.status}`));
            }
          };
          xhr.setRequestHeader('Content-Type', info.file.type);
          xhr.send(info.file);
        })
        .catch((e) => {
          setLoading(false);
        });
    },
    [checkFile, connection]
  );

  const onChange = useCallback(
    (info: UploadChangeParam) => {
      if (info.fileList.filter((v) => v.status !== 'done').length === 0) {
        props.onChange?.(info.fileList.map((f) => fileUrl.current[f.uid]));
        setLoading(false);
      } else if (
        info.fileList.filter((v) => v.status === 'uploading').length === 0
      ) {
        setLoading(false);
      }
    },
    [props]
  );

  const renderUploader = useCallback(() => {
    const { type } = props;
    const prp: any = { ...props };
    delete prp.accept;
    delete prp.showUploadList;
    delete prp.onChange;
    delete prp.customRequest;
    delete prp.beforeUpload;
    if (type === 'drag') {
      return (
        <Upload.Dragger
          {...prp}
          id={props.id}
          className={props.className}
          style={props.style}
          showUploadList={false}
          onChange={onChange}
          customRequest={req}
          accept={props.accept}
          beforeUpload={props.beforeUpload && props.beforeUpload}
        >
          <Spin spinning={loading}>
            {props.children ? (
              props.children
            ) : props.image ? (
              props.value?.[0] ? (
                <img
                  style={{
                    marginBottom: -24,
                    marginTop: -16,
                    ...props.imageStyle,
                  }}
                  alt="Upload"
                  width={props.image.width ?? 100}
                  height={props.image.height ?? props.image.width ?? 100}
                  src={props.value?.[0]}
                />
              ) : (
                <FileDaggerEmpty
                  accept={props.accept}
                  acceptSize={props.acceptSize}
                  buttonName={props.buttonName ?? 'Upload Now'}
                />
              )
            ) : (
              <span>{props.value?.[0]}</span>
            )}
          </Spin>
          {props.value && props.allowClear !== false && (
            <Button
              danger
              shape={'circle'}
              size={'small'}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // fileUrl.current = undefined;
                props.onChange?.(undefined);
              }}
              style={{
                position: 'absolute',
                top: -15,
                right: -15,
                minWidth: 30,
                minHeight: 30,
                maxWidth: 30,
                maxHeight: 30,
                padding: 0,
              }}
            >
              <CloseOutlined />
            </Button>
          )}
          {props.showEdit && (
            <Button
              shape={'circle'}
              size={'small'}
              style={{
                position: 'absolute',
                bottom: -15,
                right: -15,
                minWidth: 30,
                minHeight: 30,
                maxWidth: 30,
                maxHeight: 30,
                padding: 0,
                ...props.editButtonStyle,
              }}
            >
              <EditOutlined />
            </Button>
          )}
        </Upload.Dragger>
      );
    }
    return (
      <Upload
        {...props}
        id={props.id}
        className={props.className}
        style={props.style}
        name="avatar"
        action={''}
        showUploadList={false}
        customRequest={req}
        accept={props.accept}
        onChange={onChange}
        type={'select'}
      >
        {props.children && props.children}
        {!props.children && (
          <Input.Search
            placeholder={props.placeholder}
            enterButton={<UploadOutlined />}
            loading={loading}
            value={props.value?.[0]?.split('/').reverse()[0]}
          />
        )}
      </Upload>
    );
  }, [loading, onChange, props, req]);
  if (props.image && props.image.crop) {
    return (
      <ImgCrop
        rotate={true}
        shape={'rect'}
        minZoom={0.5}
        beforeCrop={checkFile}
        cropperProps={{ restrictPosition: false, objectFit: 'contain' }}
        {...props.image}
      >
        {renderUploader()}
      </ImgCrop>
    );
  }
  return renderUploader();
};
