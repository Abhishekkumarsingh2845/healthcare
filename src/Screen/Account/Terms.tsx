import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // ya react-native-vector-icons/Ionicons use kar sakte ho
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

const Terms = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <WrapperComponent>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}
        <CustomHeader
          title="Terms & Conditions"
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
  content={`Welcome to the eVisaPro mobile application. By accessing or using our app, you agree to be bound by these Terms and Conditions. Please read them carefully.

1. Use of the App
You agree to use the app only for lawful purposes related to applying for and tracking visa services. Unauthorized access is prohibited.

2. User Information
You must provide accurate information. False or misleading details may result in account termination.

3. Visa Services
We provide visa assistance, but we do not guarantee visa approval. Final decisions rest with embassies/consulates.

4. Payments
Payments are secure and non-refundable once processing begins.

5. Intellectual Property
All designs, logos, and content belong to eVisaPro. Reproduction without consent is prohibited.

6. Termination of Access
We may suspend or terminate your account if terms are violated.

7. Changes to Terms
These terms may be updated. Continued use means acceptance.

8. Contact
For enquiries: info@evisapro.com

--------------------

Privacy Policy

We value your privacy. This policy explains how we collect and use your data.

Information We Collect:
• Personal details (name, email, passport info)
• Usage & device data
• Communication logs

How We Use Data:
• To process visa applications
• Contact and customer support
• Improve services
• Send updates/offers (optional)

Data Sharing:
• Never sold or rented
• Only shared with trusted visa partners when required
• Complies with legal authorities if needed

Cookies
Used for improving experience — optional to disable in browser.

Your Rights:
• Access, correct, delete or restrict your data
• Withdraw consent

Children
Not for users under 18.

For privacy concerns, email: info@evisapro.com
Website: www.evisapro.com
`}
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

export default Terms;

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
