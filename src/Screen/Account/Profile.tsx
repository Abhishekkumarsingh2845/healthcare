import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { useMutation } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { moderateScale, scale } from 'react-native-size-matters';
import { updateProfile } from '../../Api/Profile/updateProfile';
import ProficPic from '../../assets/images/ProfilePicEdit.svg';
import CustomTextInput from '../../Custom/CustomTextInput';
import { color } from '../../utils/colors';
import { FontConstants } from '../../utils/fonts';
import {
  scaleToDeviceHeight,
  scaleToDeviceWidth,
} from '../../utils/responsive';
import DropDownIcon from '../../assets/images/Dropdown.svg';
import ProfileIcon from '../../assets/images/Profile.svg';
import WrapperComponent from '../../Component/WrapperComponent';
import CustomHeader from '../../Custom/CustomHeader';
import { openGallery, uploadImageUrl } from '../../utils/imagehandler';
import CountryPicker, {
  Country,
  CountryCode,
} from 'react-native-country-picker-modal';

const Profile = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [countryCode, setCountryCode] = useState<CountryCode>('AE');
  const [callingCode, setCallingCode] = useState('971');
  const [withCountryModal, setWithCountryModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleProfileImage = async () => {
    setLoading(true);

    const result = await openGallery('photo');

    if (!result.status || !result.response) {
      Toast.show({ type: 'error', text1: 'Image not selected' });
      setLoading(false);
      return;
    }

    // Ensure response is an array before indexing
    const responseArray = Array.isArray(result.response) ? result.response : [];

    if (responseArray.length === 0) {
      Toast.show({ type: 'error', text1: 'Image not selected' });
      setLoading(false);
      return;
    }

    const pick = responseArray[0] as {
      uri: string;
      type?: string;
      fileName?: string;
    };

    const fileData = {
      uri: pick.uri,
      type: pick.type || 'image/jpeg',
      name: pick.fileName || `photo_${Date.now()}.jpg`,
    };
    const uploadRes = await uploadImageUrl(fileData);

    setLoading(false);
    console.log('image getting though the uploadImageUrl', uploadRes.imageUrl);

    if (uploadRes.status) {
      setProfileImage(uploadRes.imageUrl);
      Toast.show({ type: 'success', text1: 'Profile image updated' });
    } else {
      Toast.show({ type: 'error', text1: 'Upload failed' });
    }
  };
  // ✅ TanStack Mutation for updating profile
  const updateProfileMutation = useMutation({
    mutationFn: (body: {
      name: string;
      email: string;
      phone: string;
      profileImage?: string;
    }) => {
      console.log('📤 Request Body Sent to API:', body);
      return updateProfile(body);
    },

    onSuccess: res => {
      console.log('✅ Full API Success Response:', res);
      console.log('update dataed', res);
      Toast.show({
        type: 'success',
        text1: 'Profile Updated Successfully',
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setProfileImage(null);
    },

    onError: (error: any) => {
      console.log('❌ Update Error Details:', {
        message: error?.message,
        responseData: error?.response?.data,
        status: error?.response?.status,
        headers: error?.response?.headers,
        fullError: error,
      }); // ✅ log all possible error info

      Toast.show({
        type: 'error',
        text1: 'Update Failed',
        text2:
          error?.response?.data?.message ||
          error?.message ||
          'Something went wrong',
      });
    },
  });

  const handleUpdate = () => {
    const trimmedPhone = phone.trim();

    // ✅ Phone number validation
    if (trimmedPhone.length < 7 || trimmedPhone.length > 15) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid Phone Number',
        text2: 'Phone number must be between 7 to 15 digits',
      });
    }

    const body = {
      name: fullName,
      email: email.toLowerCase(),
      phone: trimmedPhone,
      profile: profileImage,
    };
    updateProfileMutation.mutate(body);
  };

  return (
    <WrapperComponent>
      <View style={styles.container}>
        <CustomHeader
          title="Profile"
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateScale(16),
          }}
          showBackArrow
        />

        {/* Profile Image */}
        <View style={styles.imageContainer}>
          <View style={styles.profileWrapper}>
            <Image
              source={
                profileImage
                  ? { uri: profileImage } // ✅ show uploaded image
                  : require('../../assets/images/Profile.png')
              }
              style={styles.profileImage}
            />

            {/* <ProfileIcon width={100} height={100} /> */}
          </View>
          <TouchableOpacity
            style={styles.editIcon}
            onPress={handleProfileImage}
          >
            <ProficPic width={28} height={28} />
          </TouchableOpacity>
        </View>

        {/* Input Fields */}
        <CustomTextInput
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
        />
        <CustomTextInput
          label="Email"
          placeholder="Enter your email address"
          value={email}
          onChangeText={text => setEmail(text.toLowerCase())}
        />

        {/* Phone Number */}
        <Text style={styles.label}>Phone Number</Text>
        {/* <Text style={styles.label}>Mobile Number</Text> */}
        <View style={styles.phoneRow}>
          <TouchableOpacity
            style={styles.countryContainer}
            onPress={() => setWithCountryModal(true)}
          >
            <CountryPicker
              countryCode={countryCode}
              withFilter
              withFlag
              withCallingCode
              withAlphaFilter
              withEmoji
              onSelect={(country: Country) => {
                setCountryCode(country.cca2);
                setCallingCode(country.callingCode[0]);
              }}
              visible={withCountryModal}
              onClose={() => setWithCountryModal(false)}
            />

            <Text style={styles.countryCode}>+{callingCode}</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.phoneInput}
            placeholder="Enter your phone number"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={phone}
            maxLength={15}
            onChangeText={text => setPhone(text.replace(/[^0-9]/g, ''))}
          />
        </View>

        {/* Upload Button */}
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={handleUpdate}
          disabled={updateProfileMutation.isPending}
        >
          <Text style={styles.uploadButtonText}>
            {updateProfileMutation.isPending ? 'Updating...' : 'Upload Profile'}
          </Text>
        </TouchableOpacity>
      </View>
    </WrapperComponent>
  );
};

export default Profile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
    paddingHorizontal: scale(20),
    paddingTop: scale(20),
  },
  headerTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: scale(16),
    textAlign: 'center',
    marginBottom: scale(20),
    color: color.normalBlack,
  },
  label: {
    fontSize: scale(13),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
    marginBottom: scale(6),
  },
  imageContainer: { alignItems: 'center', marginBottom: scale(25) },
  profileWrapper: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(45),
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: scale(120),
    backgroundColor: color.white,
    borderRadius: scale(20),
    padding: scale(4),
    elevation: 3,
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
    height: scaleToDeviceHeight(58),
    width: scaleToDeviceWidth(80),
    borderRadius: scaleToDeviceWidth(12),
    paddingHorizontal: scaleToDeviceWidth(20),
    paddingVertical: scaleToDeviceHeight(14),
    gap: 4,
  },
  countryCode: {
    fontSize: moderateScale(14),
    fontFamily: FontConstants.Medium,
    color: '#667085',
  },
  phoneInput: {
    flex: 1,
    height: scaleToDeviceHeight(58),
    borderWidth: 1,
    borderColor: '#EAEAEA',
    paddingHorizontal: scale(12),
    backgroundColor: '#fff',
    borderRadius: scaleToDeviceWidth(12),
    fontSize: moderateScale(16),
    color: color.normalBlack,
    fontFamily: FontConstants.Regular,
  },
  uploadButton: {
    backgroundColor: '#1F2937',
    borderRadius: scale(10),
    paddingVertical: scale(12),
    alignItems: 'center',
    marginTop: scale(20),
  },
  uploadButtonText: {
    color: color.white,
    fontFamily: FontConstants.Medium,
    fontSize: scale(15),
  },
  profileImage: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    resizeMode: 'cover',
  },
});
