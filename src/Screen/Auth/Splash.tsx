import React, { useEffect } from 'react';
import { StyleSheet, View, Image,Text, SafeAreaViewBase } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import WrapperComponent from '../../Component/WrapperComponent';
import  SplashLogo from '../../assets/images/SplashLogo.svg'
import { AppRoutes } from '../../Navigation/AppRoutes';


type NavigationProps = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

const Splash = () => {
  const navigation = useNavigation<NavigationProps>();

  useEffect(() => {
    const timer = setTimeout(() => {
      // 👇 Yaha decide karna hai kis screen pe jaana hai
      navigation.navigate(AppRoutes.Onboarding); 
      // ya navigation.navigate('Auth');
    }, 2000);

    return () => clearTimeout(timer); // cleanup
  }, [navigation]);

  return (
   <WrapperComponent>
    <View style={styles.mainView}>
        <SplashLogo width={250} height={40}/>
    </View>

   </WrapperComponent>
  );
};

export default Splash;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    resizeMode: 'contain',
    width: 180,
    height: 180,
  },
});
