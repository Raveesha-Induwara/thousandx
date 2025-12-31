import React, {FC} from 'react';
import {Input} from '../rneui';
import {InputProps} from '@rneui/base';
import {View} from 'react-native';
import classnames from 'classnames';

export const StringInput: FC<InputProps> = props => {
  return (
    <View
      className={classnames('mt-4 -mx-3', {
        '-mb-87': props.multiline,
      })}>
      <Input {...props} inputContainerStyle="mx-1 px-3 border-2 rounded-md" />
    </View>
  );
};
