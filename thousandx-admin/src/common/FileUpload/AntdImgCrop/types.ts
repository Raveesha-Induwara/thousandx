import type {
  Dispatch,
  ForwardedRef,
  MutableRefObject,
  SetStateAction,
} from 'react';
import type { CropperProps, default as Cropper } from 'react-easy-crop';
import type { Area } from 'react-easy-crop/types';
import { UploadFile } from 'antd';

export type ImgCropProps = {
  shape?: 'rect' | 'round';
  grid?: boolean;
  quality?: number;
  fillColor?: string;
  width: number;
  height: number;

  zoom?: boolean;
  rotate?: boolean;
  minZoom?: number;
  maxZoom?: number;

  modalTitle?: string;
  modalWidth?: number | string;
  modalOk?: string;
  modalCancel?: string;
  modalMaskTransitionName?: string;
  modalClassName?: string;
  modalTransitionName?: string;
  onModalOk?: (file: void | boolean | string | Blob | File) => void;
  onModalCancel?: () => void;

  beforeCrop?: (
    file: UploadFile,
    fileList: UploadFile[]
  ) => boolean | Promise<boolean>;
  onUploadFail?: (err: Error) => void;
  cropperProps?: Partial<CropperProps>;

  children: JSX.Element;
};

export type EasyCropRef = {
  rotateVal: number;
  setZoomVal: Dispatch<SetStateAction<number>>;
  setRotateVal: Dispatch<SetStateAction<number>>;
  cropPixelsRef: MutableRefObject<Area>;
};

export type EasyCropProps = Required<
  Pick<
    ImgCropProps,
    | 'shape'
    | 'grid'
    | 'zoom'
    | 'rotate'
    | 'minZoom'
    | 'maxZoom'
    | 'cropperProps'
  >
> & {
  cropperRef: ForwardedRef<Cropper>;
  image: string;
  aspect: number;
};

export type OnModalOk = NonNullable<ImgCropProps['onModalOk']>;
