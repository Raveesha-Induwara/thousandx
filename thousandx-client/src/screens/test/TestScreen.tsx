import {Screen} from '../../navigation/RootNavigation';
import {ScrollView, Text, View} from 'react-native';
import {Button, KeyboardAvoidingView} from '../../components/rneui';
import React from 'react';
import {MasterData, useMasterData} from '../../common/MasterData.tsx';
import Form from '../../components/form';

export const TestScreen: Screen<'Test'> = () => {
  const {getMasterDataValue} = useMasterData();

  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="mt-5 p-8 pb-0 pt-0 flex bg-white h-full">
          {/* <Text>{getMasterDataValue('2')}</Text> */}
          {/* <Text>{JSON.stringify(getMasterDataType('City'))}</Text> */}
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

          <Button>Grrr</Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
