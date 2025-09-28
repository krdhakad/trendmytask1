import React, { useCallback } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  Dimensions,
  Pressable,
  SafeAreaView,
  BackHandler,
  Alert,
  Platform,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Images } from '../assets';
import { AppTexts } from '../utils/AppTexts';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { height, width } = Dimensions.get('window');

type RootStackParamList = {
  FashionAdvisor: undefined;
  FaceUpload: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'FashionAdvisor'>;
};

export default function FashionAdvisorScreen({ navigation }: Props) {
  useFocusEffect(
    useCallback(() => {
      const onHardwareBackPress = () => {
        if (Platform.OS === 'android') {
          Alert.alert(
            'Exit App',
            'Do you want to exit the app?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
            ],
            { cancelable: true }
          );
          return true;
        }
        return false;
      };

      const backHandler = BackHandler.addEventListener('hardwareBackPress', onHardwareBackPress);

      const beforeRemoveListener = navigation.addListener('beforeRemove', (e) => {
        e.preventDefault();
        if (Platform.OS === 'android') {
          Alert.alert(
            'Exit App',
            'Do you want to exit the app?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
            ],
            { cancelable: true }
          );
        } else {
          navigation.dispatch(e.data.action);
        }
      });

      return () => {
        backHandler.remove();   // ✅ सही तरीका
        beforeRemoveListener();
      };
    }, [navigation])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Image source={Images.fashionBg} style={styles.modelImage} resizeMode="contain" />
        <View style={styles.textBoxContainer}>
          <Text style={styles.advisorText}>{AppTexts.fashionAdvisorText}</Text>
          <Pressable
            style={({ pressed }) => [styles.nextButton, pressed && { opacity: 0.7 }]}
            onPress={() => navigation.navigate('FaceUpload')}
          >
            <Image source={Images.nextArrow} style={styles.nextIcon} resizeMode="contain" />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const BOX_HEIGHT = height * 0.20;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#fff', paddingTop: height * 0.05 },
  modelImage: { width: '100%', height: height * 0.70, alignSelf: 'center' },
  textBoxContainer: {
    width: width * 0.9,
    position: 'absolute',
    bottom: height * 0.05,
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    height: BOX_HEIGHT,
    borderRadius: 12,
    padding: 15,
    justifyContent: 'space-between',
  },
  advisorText: { fontSize: 18, color: 'grey', lineHeight: 24, fontWeight: '600' },
  nextButton: { alignSelf: 'flex-end', padding: 10 },
  nextIcon: { width: 50, height: 50 },
});
