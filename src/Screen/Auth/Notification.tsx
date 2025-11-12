import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Image,
} from 'react-native';
import CustomHeader from '../../Custom/CustomHeader';
import WrapperComponent from '../../Component/WrapperComponent';
import { FontConstants } from '../../utils/fonts';
import { color } from '../../utils/colors';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { useQuery } from '@tanstack/react-query';
import { getNotification } from '../../Api/Notification/notify';

const THEME = '#263741';

const Notification = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotification,
  });

  const notifications = data || [];

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={THEME} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <Text style={{ textAlign: 'center', color: THEME }}>
          Failed to load notifications.
        </Text>
      </View>
    );
  }

  return (
    <WrapperComponent>
      <View style={styles.container}>
        <CustomHeader
          showBackArrow={true}
          title="Notifications"
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateScale(24),
            color: THEME,
          }}
        />

        <FlatList
          data={notifications}
          keyExtractor={item => item._id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 10 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {item.imageUrl && (
                <Image
                  source={{ uri: item.imageUrl }}
                  style={styles.image}
                  resizeMode="cover"
                />
              )}

              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>

                <Text style={styles.message}>
                  {item.message?.replace(/<\/?[^>]+(>|$)/g, '')}
                </Text>

                <Text style={styles.date}>
                  {new Date(item.createdAt).toLocaleString()}
                </Text>
              </View>
            </View>
          )}
        />
      </View>
    </WrapperComponent>
  );
};

export default Notification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FA',
    padding: 15,
  },

  title: {
    fontFamily: FontConstants.SemiBold,
    fontSize: moderateScale(16),
    color: THEME,
  },
  message: {
    fontFamily: FontConstants.Regular,
    fontSize: moderateScale(14),
    color: '#4e5a65',
    marginTop: 5,
    marginBottom: 8,
  },
  date: {
    fontFamily: FontConstants.Regular,
    fontSize: moderateScale(12),
    color: '#6c7a86',
    textAlign: 'right',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 4,
    borderLeftColor: THEME,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
    alignItems: 'flex-start',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
  },
  content: {
    flex: 1,
  },
});
