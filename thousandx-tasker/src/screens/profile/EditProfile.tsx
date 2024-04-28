import {
  Keyboard,
  View,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {Screen, useNav} from '../../navigation/RootNavigation';
import {Button, KeyboardAvoidingView} from '../../components/rneui';
import Form, {setValidationErrors} from '../../components/form';
import {useTranslation} from 'react-i18next';
import {useConnection} from '@sezenta/react-native-connection';
import ImageUploader from '../../components/upload/ImageUploader';
import Icon from 'react-native-vector-icons/FontAwesome6';
import {Colors} from '../../utils/Colors';

export const EditProfileScreen: Screen<'EditProfile'> = ({route}) => {
  const [form] = Form.useForm();
  const {t} = useTranslation();
  const connection = useConnection();

  const screenWidth = Dimensions.get('window').width;

  const [image, setImage] = useState<string>();

  const submit = () => {};

  const RPW = (percentage: number) => {
    return (percentage / 100) * screenWidth;
  };

  const selectImage = async () => {
    const url = await ImageUploader.galleryPick(connection, {
      width: 100,
      height: 100,
    });
    setImage(url);
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: RPW(2)}}>
        <View className="mt-12 flex flex-row justify-center">
          <TouchableOpacity onPress={() => {}}>
            <Image
              source={require('../../assets/app-images/emptyProfile.jpg')}
              className="w-40 h-40 rounded-full"
            />
          </TouchableOpacity>
          <View className="">
            <TouchableOpacity
              className="absolute bottom-0 right-0 mb-6 mr-6 rounded-lg p-1.5 bg-secondaryBlue"
              onPress={() => selectImage()}>
              <Icon name="edit" size={20} color={Colors.PrimaryWhite} />
            </TouchableOpacity>
          </View>
        </View>
        <View className="content-center px-7">
          <Form form={form} onFinish={submit}>
            <Form.Items
              className="bg-primaryYellow"
              schema={[
                {
                  id: 'firstName',
                  type: 'string',
                  name: t('First Name'),
                  props: {placeholder: t('First Name')},
                  options: {
                    rules: [
                      {required: true, message: t('First Name is required')},
                    ],
                  },
                },
                {
                  id: 'lastName',
                  type: 'string',
                  name: t('Last Name'),
                  props: {placeholder: t('Last Name')},
                  options: {
                    rules: [
                      {required: true, message: t('Last Name is required')},
                    ],
                  },
                },
                {
                  id: 'email',
                  type: 'email',
                  name: t('Email'),
                  props: {placeholder: t('Email address')},
                  options: {
                    rules: [
                      {required: false, message: t('Email is required')},
                      {
                        type: 'email',
                        message: t('Should be a valid email'),
                      },
                    ],
                  },
                },
                {
                  id: 'city',
                  name: 'Home Town',
                  type: 'enum',
                  props: {type: 'City'},
                },
              ]}
            />
          </Form>
        </View>

        {/* Button */}
        <View className="mb-8" style={{marginHorizontal: RPW(8)}}>
          <Button
            title={'Save changes'}
            secondary
            onPress={() => {
              Keyboard.dismiss();
              form.submit();
            }}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
