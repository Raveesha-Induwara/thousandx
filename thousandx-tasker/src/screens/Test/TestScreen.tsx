import {Screen} from '../../navigation/RootNavigation.tsx';
import {ScrollView, View} from 'react-native';
import {Button, KeyboardAvoidingView, Text} from '../../components/rneui.tsx';
import React from 'react';
import {useMasterData} from '../../common/MasterData.tsx';
import Form from '../../components/form/index.ts';
import {useUser} from '@sezenta/react-native-connection';

export const TestScreen: Screen<'Test'> = () => {
  // const navigation = useNav();
  // const {t} = useTranslation();
  const user = useUser();
  const {getMasterDataValue, getMasterDataType} = useMasterData();
  const cityData = JSON.stringify(getMasterDataType('City'));

  console.log(user);
  return (
    <KeyboardAvoidingView>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        className="bg-white h-screen">
        <View className="p-8 pb-0 pt-0 flex bg-white h-full">
          {/* <Text>{getMasterDataValue('2')}</Text>
          <Text>{cityData}</Text> */}

          <Form
            onValuesChange={(values: any) =>
              console.log('Value changed', JSON.stringify(values))
            }>
            <Form.Items
              schema={[
                {
                  id: 'district',
                  name: 'District',
                  type: 'enum',
                  props: {type: 'District'},
                },
                {
                  id: 'city',
                  name: 'City',
                  type: 'enum',
                  props: (value: any) => {
                    return {
                      type: 'Sub Service Category',
                      filter: (v: any) => {
                        console.log(v);
                        return v.district === value.district;
                      },
                    };
                  },
                },
              ]}
            />
          </Form>
          <Button>Submit</Button>
          <Text>{user.lastName}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
