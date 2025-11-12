import {
  FlatList,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewToken,
  Dimensions,
  Text,
} from 'react-native';
import React, { useCallback, useRef, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Typography from '../../Component/Typography';
import { FontConstants } from '../../utils/fonts';
import { color } from '../../utils/colors';
import WrapperComponent from '../../Component/WrapperComponent';
import { moderateVerticalScale, scale } from 'react-native-size-matters';
import CustomButton from '../../Component/CustomBottom';
import { ONBOARD_DATA } from '../../Custom/ONBOARD_DATA';
import { AppRoutes } from '../../Navigation/AppRoutes';
import {
  ANDROID_BOTTOM_MARGIN,
  scaleToDeviceHeight,
  scaleToDeviceWidth,
} from '../../utils/responsive';
import { useSelector } from 'react-redux';

const { width: deviceWidth, height: deviceHeight } = Dimensions.get('window');

type renderItemProps = {
  id: number;
  image: React.FC<any>; // SVG Component
  title: string;
  body: string;
};

type OnboardScreenNavigationProp = {
  reset: (params: { index: number; routes: { name: keyof any }[] }) => void;
  navigate: (screen: keyof any) => void;
};

type OnboardScreenProps = {
  navigation: OnboardScreenNavigationProp;
};

const Onboard = ({ navigation }: OnboardScreenProps) => {
  const screenInset = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const _renderItem = useCallback(
    ({ item }: { item: renderItemProps; index: number }) => {
      const SvgImage = item.image;
      return (
        <View style={{ width: deviceWidth }}>
          {/* Image */}

          <SvgImage
            width={scaleToDeviceHeight(deviceWidth)}
            height={scaleToDeviceHeight(deviceHeight * 0.55)}
            preserveAspectRatio="xMidYMid meet"
            style={styles.img}
          />

          <View
            style={{
              alignItems: 'center',
              paddingHorizontal: moderateVerticalScale(14),
              gap: scale(10),
            }}
          >
            {/* Title */}
            {/* <Typography
          content={item.title}
          fontSize={scale(deviceWidth * 0.07)}
          fontFamily={FontConstants.SemiBold}
          color={color.normalBlack}
          style={styles.title}
        /> */}
            <Text
              allowFontScaling={false}
              style={{
                fontSize: scale(26),
                fontFamily: FontConstants.SemiBold,
              }}
            >
              {item.title}
            </Text>
            {/* Body */}
            {/* <Typography
          content={item.body}
           fontSize={scaleToDeviceWidth(deviceWidth * (14 / 375))}
          fontFamily={FontConstants.Regular}
          color={color.normalBlack}
          style={styles.body}
        /> */}
            <Text
              allowFontScaling={false}
              style={{
                fontSize: scale(14),
                fontFamily: FontConstants.Regular,
                lineHeight: scale(28),
              }}
            >
              {item.body}
            </Text>
          </View>
        </View>
      );
    },
    [],
  );

  const onViewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: ViewToken[];
  }) => {
    const currentIndex = viewableItems?.[0]?.index ?? 0;
    setActiveIndex(currentIndex);
  };

  const OnClickNext = () => {
    if (flatListRef.current) {
      const nextIndex = activeIndex + 1;
      if (nextIndex < ONBOARD_DATA.length) {
        flatListRef.current.scrollToIndex({ animated: true, index: nextIndex });
        setActiveIndex(nextIndex);
      } else {
        navigation.reset({ index: 0, routes: [{ name: AppRoutes.Welcome }] });
      }
    }
  };
  // Yeh hook ke andar rakho
  const onViewRef = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const currentIndex = viewableItems?.[0]?.index ?? 0;
      setActiveIndex(currentIndex);
    },
  );

  const fcmToken = useSelector((state: any) => state.auth.fcmToken);
  console.log('FCM Token from Redux:', fcmToken);
  return (
    <WrapperComponent>
      <View style={styles.main}>
        {/* Skip button */}
        {activeIndex < ONBOARD_DATA.length - 1 && (
          <TouchableOpacity
            style={[
              styles.skip,
              {
                top: Platform.OS === 'ios' ? screenInset.top + -40 : 20,
              },
            ]}
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: AppRoutes.Welcome }],
              })
            }
          >
            <Typography
              fontSize={scale(13)}
              content="Skip"
              color={color.normalBlack}
              fontFamily={FontConstants.Regular}
            />
          </TouchableOpacity>
        )}

        {/* Slides */}
        <FlatList
          ref={flatListRef}
          showsHorizontalScrollIndicator={false}
          horizontal
          bounces={false}
          pagingEnabled
          data={ONBOARD_DATA}
          renderItem={_renderItem}
          keyExtractor={item => `row-${item.id}`}
          viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
          onViewableItemsChanged={onViewRef.current}
          snapToInterval={deviceWidth} // 👈 add this
          decelerationRate="fast"
          snapToAlignment="center"
        />

        {/* Dots + Button */}
        <View
          style={{
            bottom:
              Platform.OS === 'ios'
                ? screenInset.bottom - 20
                : ANDROID_BOTTOM_MARGIN,
            width: deviceWidth,
            alignItems: 'center',
          }}
        >
          {/* Dots */}
          <View style={styles.dotView}>
            {ONBOARD_DATA.map((_, i) => (
              <View
                key={i}
                style={activeIndex === i ? styles.fdot : styles.bdot}
              />
            ))}
          </View>

          {/* Button */}
          <CustomButton
            title={
              activeIndex === ONBOARD_DATA.length - 1 ? 'Get Started' : 'Next'
            }
            OnButtonPress={OnClickNext}
            backgroundColor={color.buttonColor}
            customStyle={styles.button}
          />
        </View>
      </View>
    </WrapperComponent>
  );
};

export default Onboard;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: color.white,
  },
  skip: {
    position: 'absolute',
    right: 20,
    zIndex: 10,
  },
  imgContainer: {
    width: deviceWidth,
    height: deviceHeight * 0.45,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  img: {
    resizeMode: 'contain',
  },

  title: {
    // textAlign: "center",
    // marginTop: 10,
  },

  body: {
    color: '#6B6B6B',
    lineHeight: moderateVerticalScale(22),

    width: deviceWidth, // 👈 left-right se gap
  },

  dotView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: Platform.OS === 'ios' ? 0 : 20,
  },
  bdot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#BFE0F4',
    marginHorizontal: 6,
  },
  fdot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#263741',
    marginHorizontal: 6,
  },
  button: {
    width: deviceWidth * 0.9,
    borderRadius: 12,
    alignSelf: 'center',
    marginTop: 20,
  },
});
