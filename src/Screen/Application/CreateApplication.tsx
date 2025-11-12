import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import { color } from '../../utils/colors';
import { FontConstants } from '../../utils/fonts';
import CustomTextInput from '../../Custom/CustomTextInput';
import WrapperComponent from '../../Component/WrapperComponent';
import CustomHeader from '../../Custom/CustomHeader';
import DropDownicon from '../../assets/images/Dropdown.svg';
import {
  scaleToDeviceHeight,
  scaleToDeviceWidth,
} from '../../utils/responsive';
import CustomButton from '../../Component/CustomBottom';
import Toast from 'react-native-toast-message';
import { createUser } from '../../Api/Auth/auth';
import DateTimePicker from 'react-native-modal-datetime-picker';
import CountryPicker, {
  CountryCode,
  Country,
} from 'react-native-country-picker-modal';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../Navigation/AppRoutes';

const CreateApplication = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [phoneCode, setPhoneCode] = useState('+91');

  const [countryCode, setCountryCode] = useState<CountryCode>('IN');
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const nav = useNavigation<any>();

  const handleSubmit = async () => {
    if (!fullName || !email || !phone || !destination || !travelDate) {
      return Toast.show({
        type: 'error',
        text1: 'All fields are required',
      });
    }
    const [day, month, year] = travelDate.split('/');
    const formattedDateForApi = `${year}-${month}-${day}`;
    setLoading(true);
    try {
      const response = await createUser({
        name: fullName,
        email,
        phoneNumber: phone,
        countryCode: '+91',
        travelDestination: destination,
        travelDate: formattedDateForApi,
      });

      Toast.show({
        type: 'success',
        text1: 'Application Submitted',
        text2: 'We have received your details.',
      });

      console.log('✅ Response:', response.data);
      nav.navigate(AppRoutes.Application);
      setFullName('');
      setEmail('');
      setPhone('');
      setDestination('');
      setTravelDate('');
      setCountryCode('IN');
      setPhoneCode('+91');
    } catch (error) {
      console.error('❌ Error submitting application:', error);
      Toast.show({
        type: 'error',
        text1: 'Submission Failed',
        text2:
          error?.response?.data?.message ||
          'Something went wrong. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <WrapperComponent>
      <CustomHeader
        title="Application"
        showBackArrow
        titleStyle={{
          fontFamily: FontConstants.SemiBold,
          fontSize: moderateScale(16),
        }}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <CustomTextInput
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
        />

        <CustomTextInput
          label="Email"
          placeholder="Enter your email Address"
          value={email}
          onChangeText={setEmail}
        />
        <Text style={styles.label}>Phone Number</Text>
        <View style={styles.phoneRow}>
          <TouchableOpacity
            style={styles.countryContainer}
            onPress={() => setShowCountryPicker(true)}
          >
            <Text style={styles.countryCode}>{phoneCode}</Text>
            <DropDownicon style={{ alignSelf: 'center' }} />
          </TouchableOpacity>

          <TextInput
            style={styles.phoneInput}
            placeholder="Enter Your Phone Number"
            keyboardType="phone-pad"
            value={phone}
            maxLength={10}
            onChangeText={setPhone}
          />
        </View>

        {showCountryPicker && (
          <CountryPicker
            countryCode={countryCode}
            withFilter
            withFlag
            withEmoji
            withCallingCode
            withCountryNameButton={false}
            visible={showCountryPicker}
            onSelect={(country: Country) => {
              setCountryCode(country.cca2);
              setPhoneCode(`+${country.callingCode[0]}`);
              setShowCountryPicker(false);
            }}
            onClose={() => setShowCountryPicker(false)}
          />
        )}

        <CustomTextInput
          label="Preferred Travel Destination"
          placeholder="Select Travel destination"
          value={destination}
          onChangeText={setDestination}
        />

        {/* ✅ Travel Date */}
        <TouchableOpacity
          onPress={() => {
            console.log('📅 Opening Date Picker...');
          }}
        >
          <CustomTextInput
            label="Travel Date"
            placeholder="mm/dd/yyyy"
            value={travelDate}
            onfocusprops={() => {
              setShowDatePicker(true);
            }}
            editable={false} // prevents manual typing
          />
        </TouchableOpacity>

        {/* ✅ Fixed Date Picker */}
        <DateTimePicker
          isVisible={showDatePicker}
          mode="date"
          date={travelDate ? new Date(travelDate) : new Date()} // ✅ always provide valid Date object
          onConfirm={selectedDate => {
            const formattedDate = selectedDate.toLocaleDateString('en-GB');
            setTravelDate(formattedDate);
            setShowDatePicker(false);
            console.log('📆 Selected Date:', formattedDate);
          }}
          onCancel={() => setShowDatePicker(false)}
        />

        <CustomButton
          title={loading ? 'Submitting...' : 'Submit Application'}
          OnButtonPress={handleSubmit}
          customStyle={{
            backgroundColor: color.buttonColor,
            height: moderateScale(52),
          }}
          disabled={loading}
        />
      </ScrollView>
    </WrapperComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(16),
    backgroundColor: '#fff',
  },
  label: {
    fontSize: scale(13),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
    marginBottom: scale(6),
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleToDeviceHeight(18),
    gap: 12,
  },
  countryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    backgroundColor: '#fff',
    height: scaleToDeviceHeight(48),
    width: scaleToDeviceWidth(80),
    borderRadius: scaleToDeviceWidth(12),
  },
  countryCode: {
    fontSize: moderateScale(16),
    fontFamily: FontConstants.Medium,
    color: '#667085',
    right: moderateScale(4),
  },
  phoneInput: {
    flex: 1,
    height: scaleToDeviceHeight(52),
    borderWidth: 1,
    borderColor: '#EAEAEA',
    backgroundColor: '#fff',
    borderRadius: scaleToDeviceWidth(12),
    fontSize: moderateScale(16),
    textAlign: 'center',
    color: color.lightBlack,
    fontFamily: FontConstants.Regular,
  },
});

export default CreateApplication;
