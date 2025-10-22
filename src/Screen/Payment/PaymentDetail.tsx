import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import CustomHeader from '../../Custom/CustomHeader';
import VisaTopCard from '../../Custom/VisaTopCard';
import Flag1 from '../../assets/images/Flag2.svg'
import EmailIcon from '../../assets/images/EmailLight.svg'
import CallIcon from '../../assets/images/lightCall.svg'
import WhatsAppIcon from '../../assets/images/lightWp.svg'
import CaseManagerCard from '../../Custom/CaseManagerCard';
import WrapperComponent from '../../Component/WrapperComponent';
import CustomButton from '../../Component/CustomBottom';
import { color } from '../../utils/colors';
import { FontConstants } from '../../utils/fonts';
import { moderateScale } from 'react-native-size-matters';
import { deviceWidth } from '../../utils/responsive';

const PaymentDetail = () => {
  // 🔥 state rakhenge
  const [isPaid, setIsPaid] = useState(false);

  return (
    <WrapperComponent>
      <CustomHeader
        title="Payment Details"
        showBackArrow
        titleStyle={{
          fontFamily: FontConstants.SemiBold,
          fontSize: moderateScale(16),
        }}
      />

      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Visa Card */}
          {isPaid ? (
            <VisaTopCard
              flag={<Flag1 width={32} height={20} />}
              title="Business Visa"
              applicationId="US2025001"
              status="Paid"
              amount="$4,500.00"
              dueDate="Jan 15, 2025"
            />
          ) : (
            <VisaTopCard
              flag={<Flag1 width={32} height={20} />}
              title="Tourist Visa"
              applicationId="US2025001"
              status="In Process"
              amount="$160.00"
              dueDate="Feb 15, 2025"
            />
          )}

          {/* Pay Now button */}
          {!isPaid && (
            <CustomButton
              title="Pay Now"
              customStyle={styles.button}
              OnButtonPress={() => setIsPaid(true)} // 👈 yaha se update hoga
            />
          )}
 <View style={styles.divider} />
          {/* Case Manager */}
          <CaseManagerCard
            image="https://randomuser.me/api/portraits/women/44.jpg"
            name="Sarah Johnson"
            role="Senior Visa Consultant"
            EmailIcon={<EmailIcon />}
            CallIcon={<CallIcon />}
            WhatsAppIcon={<WhatsAppIcon />}
            variant="inline"
          />
        </ScrollView>
      </View>
    </WrapperComponent>
  );
};

export default PaymentDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { padding: 16, gap: 20 },
  button: {
    backgroundColor: color.buttonColor,
  },
  divider: {
  height: 1,
  backgroundColor: '#C4C8CB',
  marginVertical: 6,
  width: deviceWidth*0.95,
},
});
