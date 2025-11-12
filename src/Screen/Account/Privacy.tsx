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

const Privacy = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <WrapperComponent>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}
        <CustomHeader
          title="Privacy & Policy"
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
            content={`At eVisaPro, we value your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, share, and safeguard your data when you use our website, mobile app, and services.
Information We Collect
We may collect the following types of information:
Personal Information: Name, phone number, email address, nationality, passport details, and other information required to process your visa application.
Usage Data: Information about how you use our website or app (e.g., pages visited, time spent).
Device Information: IP address, browser type, operating system, and device identifiers.
Communication Records: Emails, WhatsApp messages, or phone call logs with our counselors.

How We Use Your Information
Your information is used to:
Process your visa application and offer end-to-end guidance.
Contact you for consultations, follow-ups, and updates.
Improve our website, mobile app, and overall customer experience.
Send promotional offers, newsletters, or important announcements (you may opt out anytime).
Comply with legal obligations or respond to lawful requests.

How We Share Your Information
We do not sell or rent your personal information.
However, we may share your data with:
Authorized Visa Experts & Partner Agents (only when needed to process your visa).
Third-party Service Providers: For cloud hosting, CRM systems, payment gateways, or communication tools.
Legal Authorities: When required by applicable law or to enforce our policies.

Cookies & Tracking
Our website may use cookies to enhance user experience, remember preferences, and analyze site traffic.
You can manage cookie preferences in your browser settings.
Data Security
We implement reasonable security measures to protect your personal data from unauthorized access, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
Your Rights
Depending on your jurisdiction, you may have the right to:
To exercise your rights, please contact us at info@evisapro.com.
Access, correct, or delete your personal information.
Withdraw consent or object to data processing.
Request data portability or restrict processing.

Children’s Privacy
Our services are not intended for individuals under the age of 18. We do not knowingly collect data from minors.
Changes to This Policy
We may update this Privacy Policy from time to time. Changes will be reflected on this page with a revised “Effective Date.” We encourage you to review it periodically.
Contact Us
If you have any questions or concerns regarding this Privacy Policy or our data practices, please reach out to us:
eVisaPro
Email: info@evisapro.com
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

export default Privacy;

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
