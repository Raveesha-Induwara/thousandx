import ImagePicker from 'react-native-image-crop-picker';
import S3FileUploader from './S3FileUploader';
import {ConnectionType} from '@sezenta/react-native-connection';

export default class ImageUploader {
  // Method to pick an image from the camera
  static cameraPick = async (
    connection: ConnectionType, // Type of connection
    crop?: {width: number; height: number}, // Optional crop dimensions
    onLoading?: (loading: boolean) => void, // Optional callback for loading status
  ): Promise<string> => {
    // Opening the camera with specified options
    const image = await ImagePicker.openCamera({
      width: crop?.width, // Width for cropping
      height: crop?.height, // Height for cropping
      includeBase64: true,
      mediaType: 'photo', // Type of media to pick (photo)
      compressImageQuality: 0.6, // Compression quality of the image
      cropping: !!crop, // Enable cropping if crop dimensions are provided
    });
    // Uploading the picked image using the S3 file uploader and returning the uploaded image URL
    return await new S3FileUploader(connection, onLoading).upload(image);
  };

  // Method to pick an image from the gallery
  static galleryPick = async (
    connection: ConnectionType,
    crop?: {width: number; height: number},
    onLoading?: (loading: boolean) => void,
  ): Promise<string> => {
    // Opening the image gallery with specified options
    const image = await ImagePicker.openPicker({
      width: crop?.width,
      height: crop?.height,
      includeBase64: true,
      mediaType: 'photo',
      compressImageQuality: 0.6,
      cropping: !!crop,
    });
    // Uploading the picked image using the S3 file uploader and returning the uploaded image URL
    return await new S3FileUploader(connection, onLoading).upload(image);
  };
}
