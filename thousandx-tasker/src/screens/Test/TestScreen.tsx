import {Screen} from '../../navigation/RootNavigation.tsx';
import {ScrollView, View} from 'react-native';
import {Button, KeyboardAvoidingView, Text} from '../../components/rneui.tsx';
import React from 'react';
import {useMasterData} from '../../common/MasterData.tsx';
import Form from '../../components/form/index.ts';

export const TestScreen: Screen<'Test'> = () => {
  // const navigation = useNav();
  // const {t} = useTranslation();
  const {getMasterDataValue, getMasterDataType} = useMasterData();
  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex bg-white h-full">
          <Text>{getMasterDataValue('2')}</Text>
          <Text>{JSON.stringify(getMasterDataType('City'))}</Text>

          <Form
            onValuesChange={(values: any) =>
              console.log('Value changed', JSON.stringify(values))
            }>
            <Form.Items
              schema={[
                {
                  id: 'city',
                  name: 'City',
                  type: 'enum',
                  props: {type: 'City'},
                },
              ]}
            />
          </Form>
          <Button>Grrr</Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
