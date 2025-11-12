import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Ionicons } from '@expo/vector-icons'; // ya react-native-vector-icons/Ionicons use kar sakte ho
import { color } from '../../utils/colors';
import { FontConstants } from '../../utils/fonts';
import Typography from '../../Component/Typography';
import {
  scale,
  moderateVerticalScale,
  moderateScale,
} from 'react-native-size-matters';
import CustomHeader from '../../Custom/CustomHeader';
import WrapperComponent from '../../Component/WrapperComponent';

const About = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <WrapperComponent>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}
        <CustomHeader
          title="About EVisa"
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateScale(16),
          }}
          showBackArrow
        />

        {/* Scrollable Content */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Typography
            content="About eVisaPro
At eVisaPro, we make travel dreams come true by simplifying the visa process. Whether you're planning a holiday, visiting loved ones, or attending a business event, we help you apply for tourist and visit visas to destinations around the world - including the Schengen region, UK, USA, Canada, Australia, and more.
Our app offers a seamless way to track your visa application, upload documents, connect with your assigned visa specialist, and get real-time updates - all in one place.
With a strong focus on speed, simplicity, and transparency, eVisaPro is your trusted travel partner across the GCC.
For more, visit: www.eVisaPro.com
Contact: info@evisapro.com"
            fontSize={moderateVerticalScale(13)}
            fontFamily={FontConstants.Regular}
            color="#6C757D"
            style={styles.body}
          />
        </ScrollView>
      </View>
    </WrapperComponent>
  );
};

export default About;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: scale(15),
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  body: {
    marginBottom: 12,
    lineHeight: moderateVerticalScale(20),
    textAlign: 'justify',
  },
});
