import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  RefreshControl,
} from 'react-native';
import { FontConstants } from '../../utils/fonts';
import VisaApplicationCard from '../../Custom/VisaApplicationCard';
import Flag1 from '../../assets/images/India.svg';
import Flag2 from '../../assets/images/Flag2.svg';
import WrapperComponent from '../../Component/WrapperComponent';
import { moderateScale } from 'react-native-size-matters';
import { deviceWidth, scaleToDeviceHeight } from '../../utils/responsive';
import { color } from '../../utils/colors';
import Search from '../../assets/images/search.svg';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../Navigation/AppRoutes';
import { getApplication } from '../../Api/Home/home';
import { useQuery } from '@tanstack/react-query';

type TabType = 'Applications' | 'Payments';

const Application: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('Applications');
  const navigation = useNavigation();

  const applicationsData = {
    active: [
      {
        id: '1',
        flag: <Flag1 />,
        title: 'Tourist Visa',
        status: 'In Process' as const,
        applicationId: 'US2025001',
        date: 'Jan 15, 2025',
        steps: 3,
      },
      {
        id: '2',
        flag: <Flag1 />,
        title: 'Student Visa',
        status: 'Pending' as const,
        applicationId: 'US2025002',
        date: 'Jan 15, 2025',
        steps: 3,
      },
    ],
    past: [
      {
        id: '3',
        flag: <Flag1 />,
        title: 'Work Visa',
        status: 'Approved' as const,
        applicationId: 'US2025003',
        date: 'Jan 15, 2025',
        steps: 5,
      },
      {
        id: '4',
        flag: <Flag1 />,
        title: 'Tourist Visa',
        status: 'Rejected' as const,
        applicationId: 'US2025004',
        date: 'Jan 15, 2025',
        steps: 2,
      },
    ],
  };

  const paymentsData = [
    {
      id: '1',
      flag: <Flag2 />,
      title: 'Tourist Visa',
      status: 'Paid' as const,
      applicationId: 'US2025001',
      amount: '$450.00',
      date: 'Jan 15, 2025', // Due Date
      invoiceDate: 'Dec 20, 2024',
    },
    {
      id: '2',
      flag: <Flag2 />,
      title: 'Work Visa',
      status: 'Paid' as const,
      applicationId: 'US2025002',
      amount: '$850.00',
      date: 'Jan 15, 2025',
      invoiceDate: 'Dec 20, 2024',
    },
    {
      id: '3',
      flag: <Flag2 />,
      title: 'Student Visa',
      status: 'Paid' as const,
      applicationId: 'US2025003',
      amount: '$750.00',
      date: 'Jan 15, 2025',
      invoiceDate: 'Dec 20, 2024',
    },
    {
      id: '4',
      flag: <Flag2 />,
      title: 'Business Visa',
      status: 'Pending' as const,
      applicationId: 'US2025004',
      amount: '$1,200.00',
      date: 'Jan 15, 2025',
      invoiceDate: 'Dec 20, 2024',
    },
  ];

  const { data, isLoading, error, refetch, isRefetching } = useQuery({
    queryKey: ['applications'],
    queryFn: getApplication,
  });

  console.log('Applications Data in Application Screen::', data);

  return (
    <WrapperComponent>
      <View style={styles.container}>
        {/* Toggle Tabs */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              activeTab === 'Applications' && styles.activeToggle,
            ]}
            onPress={() => setActiveTab('Applications')}
          >
            <Text
              style={[
                styles.toggleText,
                activeTab === 'Applications' && styles.activeToggleText,
              ]}
            >
              Applications
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              activeTab === 'Payments' && styles.activeToggle,
            ]}
            onPress={() => setActiveTab('Payments')}
          >
            <Text
              style={[
                styles.toggleText,
                activeTab === 'Payments' && styles.activeToggleText,
              ]}
            >
              Payments
            </Text>
          </TouchableOpacity>
        </View>

        {/* Applications Tab */}
        {activeTab === 'Applications' && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                onRefresh={refetch}
                colors={['#263741']}
                tintColor="#263741"
              />
            }
          >
            <Text style={styles.sectionTitle}>Active Applications</Text>

            {isLoading ? (
              <Text>Loading...</Text>
            ) : error ? (
              <Text>Error loading applications</Text>
            ) : (
              data?.data?.map((item: any) => (
                <VisaApplicationCard
                  key={item._id}
                  flag={<Flag1 />}
                  title={item.name}
                  status={'In Process'}
                  applicationId={item.applicationNumber}
                  date={new Date(item.travelDate).toDateString()}
                  steps={3} // if steps info is available
                  variant="application"
                  onTitle={() => navigation.navigate(AppRoutes.CaseDetail)}
                />
              ))
            )}
          </ScrollView>
        )}

        {/* Payments Tab */}
        {activeTab === 'Payments' && (
          <View style={{ flex: 1 }}>
            <View style={styles.searchContainer}>
              <Search width={18} height={18} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search Payments"
                placeholderTextColor="#888"
              />
            </View>
            <FlatList
              data={paymentsData}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <VisaApplicationCard
                  flag={item.flag}
                  title={item.title}
                  status={item.status}
                  applicationId={item.applicationId}
                  amount={item.amount}
                  date={item.date}
                  invoiceDate={item.invoiceDate}
                  variant="payment"
                  onTitle={() => navigation.navigate(AppRoutes.PaymentDetail)}
                />
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}
      </View>
    </WrapperComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: scaleToDeviceHeight(20),
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 1,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: scaleToDeviceHeight(12),
    borderRadius: 14,
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: '#263741',
  },
  toggleText: {
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,
    fontSize: moderateScale(16),
  },
  activeToggleText: {
    fontFamily: FontConstants.SemiBold,
    color: '#fff',
    fontSize: moderateScale(16),
  },
  sectionTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: moderateScale(16),
    marginVertical: 10,
  },
  scrollContent: {
    paddingBottom: 80,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 12,
    marginBottom: 12,
    height: moderateScale(50),
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: moderateScale(14),

    fontFamily: FontConstants.Regular,
    color: color.normalBlack,
  },
});

export default Application;
