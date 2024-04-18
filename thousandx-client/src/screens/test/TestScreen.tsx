import {Screen} from '../../navigation/RootNavigation';
import {ScrollView, View} from 'react-native';
import {
  Button,
  Image,
  KeyboardAvoidingView,
  Text,
} from '../../components/rneui';
import React, {useState} from 'react';
import {useMasterData} from '../../common/MasterData.tsx';
import Form from '../../components/form';
import ImageUploader from '../../components/upload/ImageUploader.ts';
import {useConnection} from '@sezenta/react-native-connection';

export const TestScreen: Screen<'Test'> = () => {
  // const navigation = useNav();
  // const {t} = useTranslation();
  const connection = useConnection();
  const {getMasterDataValue, getMasterDataType} = useMasterData();
  const [loading, setLoading] = useState<boolean>(false);
  const [image, setImage] = useState<string>();

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex bg-white h-full">
          <Text>{getMasterDataValue('2')}</Text>
          <Text>{JSON.stringify(getMasterDataType('City'))}</Text>
          {/* <MasterData children={'40'} /> */}

          <Form
            onValuesChange={values => {
              console.log('Value changed', JSON.stringify(values));
              console.log(getMasterDataValue(values.province));
            }}>
            <Form.Items
              schema={[
                {
                  id: 'province',
                  name: 'Province',
                  type: 'enum',
                  props: {type: 'Province'},
                },
                {
                  id: 'district',
                  name: 'District',
                  type: 'enum',
                  props: {type: 'District'},
                },
              ]}
            />
          </Form>

          <Button
            loading={loading}
            onPress={async () => {
              setLoading(true);
              try {
                const url = await ImageUploader.galleryPick(connection, {
                  width: 100,
                  height: 100,
                });
                setImage(url);
                console.log('URL', url);
              } catch (e) {
                console.log('Error', e);
              } finally {
                setLoading(false);
              }
            }}>
            Open gallery
          </Button>
          <Image source={{uri: image}} style={{width: 100, height: 100}} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
