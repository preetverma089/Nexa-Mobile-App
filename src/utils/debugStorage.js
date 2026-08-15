import AsyncStorage from '@react-native-async-storage/async-storage';

export const debugStorage = async () => {
  const keys = await AsyncStorage.getAllKeys();
  const items = await AsyncStorage.getMany(keys);
  console.log('AsyncStorage contents:', items);
  return items;
};

export default debugStorage;
