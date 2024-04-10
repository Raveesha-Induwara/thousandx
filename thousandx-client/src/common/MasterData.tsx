import React, {
  FC,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Text} from '../components/rneui.tsx';
import {StyledProps} from 'nativewind';
import {TextProps} from '@rneui/base';
import {useConnection} from '@sezenta/react-native-connection';
import axios from 'axios';

export type MasterData = {name: string; id: string} & Record<string, any>;
export type MasterDataStore = Record<string, Record<string, MasterData>>;
export type MasterDataData = {
  masterData: MasterDataStore;
  names: Record<string, string>;
};

export const MasterDataContext = React.createContext<MasterDataData>({} as any);

export const MasterDataProvider: FC<PropsWithChildren> = props => {
  const [masterData, setMasterData] = useState<MasterDataStore>({});
  const [names, setNames] = useState<Record<string, string>>({});
  const {i18n} = useTranslation();
  const language = i18n.language;
  const connection = useConnection();

  const prepare = useCallback((data: any) => {
    const newMd = Object.fromEntries(
      Object.entries(data).map(e => [
        e[0],
        Object.fromEntries(
          Object.entries(e[1] as any).map(v => [
            v[0],
            typeof v[1] === 'string'
              ? {_id: v[0], name: v[1]}
              : {_id: v[0], ...(v[1] as any)},
          ]),
        ),
      ]),
    );
    setNames(
      Object.fromEntries(
        Object.entries(newMd)
          .flatMap(v => Object.entries(v[1]))
          .map(x => [x[0], (x[1] as any).name]),
      ),
    );
    setMasterData(newMd as any);
  }, []);

  useEffect(() => {
    const handler = async () => {
      //console.log('AMMOOOOOOOOOOOOOOOO');
      const currentFilename = await AsyncStorage.getItem(
        `masterdata.${language}.name`,
      );
      //console.log('AMMOOOOOOOOOOOOOOOO NAME', currentFilename);
      if (currentFilename) {
        //console.log('ASS D RD', currentFilename);
        const lengthStr = await AsyncStorage.getItem(
          `masterdata.${language}.data-length`,
        );
        //console.log('AMMOOOOOOOOOOOOOOOO', lengthStr);
        if (lengthStr) {
          const length = parseInt(lengthStr, 10);
          //console.log('APPAAAAAAAAAAAA', length);
          const dataArr = await Promise.all(
            [...Array(length)].map((_, index) =>
              AsyncStorage.getItem(`masterdata.${language}.data-${index}`),
            ),
          );
          const asyncData = dataArr.join();
          const data = JSON.parse(asyncData ?? '{}');
          prepare(data);
          //console.log('AMMOOOOOOOOOOOOOOOO Done', lengthStr);
        }
      }
      const file = await connection.get('master-data/active/file');
      const filename = `${file.data.filename}/${language}.json`;
      if (currentFilename !== filename) {
        //console.log('FILE', filename);
        const resp = await axios.get(`${filename}`);
        const data = resp.data;
        prepare(data);
        await AsyncStorage.setItem(`masterdata.${language}.name`, filename);
        const str = JSON.stringify(data);
        const length = str.length;
        const chunkSize = 1024 * 1024;
        let count = 0;
        for (let i = 0; i < length; i += chunkSize) {
          await AsyncStorage.setItem(
            `masterdata.${language}.data-${count}`,
            str.substring(i, Math.min(length, i + chunkSize)),
          );
          ++count;
        }
        await AsyncStorage.setItem(
          `masterdata.${language}.data-length`,
          `${count}`,
        );
        //console.log('AYYOOOOOOOOOOO', count);
      }
    };
    handler().then();
  }, [connection, language, prepare]);

  return (
    <MasterDataContext.Provider value={{masterData, names}}>
      {props.children}
    </MasterDataContext.Provider>
  );
};

export const useMasterData = () => {
  const ctx = useContext(MasterDataContext);
  const getMasterDataValue = useCallback(
    (id?: string, defaultValue?: string): string =>
      id ? ctx.names[id] ?? defaultValue ?? '' : defaultValue ?? '',
    [ctx.names],
  );
  const getMasterDataType = useCallback(
    (type: string) => ctx.masterData[type],
    [ctx.masterData],
  );
  return {
    context: ctx,
    getMasterDataType,
    getMasterDataValue,
  };
};

export const MasterData: FC<
  StyledProps<React.PropsWithChildren<TextProps>> & {
    value?: string;
    children?: string;
  }
> = props => {
  const md = useMasterData();
  return (
    <Text {...props}>
      {md.getMasterDataValue(props.value ?? props.children)}
    </Text>
  );
};
