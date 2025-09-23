import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";

import BellIcon from "../../assets/images/NotificationBell.svg";
import MenuIcon from "../../assets/images/menu.svg";
import News from "../../assets/images/News.svg";
import { FontConstants } from "../../utils/fonts";
import { deviceWidth } from "../../utils/responsive";
import { moderateScale } from "react-native-size-matters";
import WrapperComponent from "../../Component/WrapperComponent";
import { useNavigation } from "@react-navigation/native";
import { AppRoutes } from "../../Navigation/AppRoutes";
import Clock from '../../assets/images/Clock.svg'

const { width } = Dimensions.get("window");

const newsData = [
  {
    id: "1",
    title: "New Visa Requirements for Europe",
    subtitle:
      "Updated guidelines for tourist visas effective from March 2025...",
    image: News,
    time: "2 hours ago",
  },
  {
    id: "2",
    title: "Special Discount on Student Visas",
    subtitle: "Get 20% off on all student visa applications this month...",
    image: News,
    time: "2 hours ago",
  },
  {
    id: "3",
    title: "New Visa Requirements for Europe",
    subtitle:
      "Updated guidelines for tourist visas effective from March 2025...",
    image: News,
    time: "2 hours ago",
  },
  {
    id: "4",
    title: "Special Discount on Student Visas",
    subtitle: "Get 20% off on all student visa applications this month...",
    image: News,
    time: "2 hours ago",
  },
];

const Home = () => {
  const navigation = useNavigation();

  const renderCard = ({ item }: any) => {
    const Icon = item.image;

    return (
      <View style={styles.card}>
  <TouchableOpacity
    style={styles.cardImage}
    onPress={() => navigation.navigate(AppRoutes.NewVisa)}
  >
    {/* Background image (SVG or Image) */}
    <View style={StyleSheet.absoluteFillObject}>
      <Icon width={deviceWidth - 30} height="100%" />
    </View>

    {/* Time Badge */}
    <View style={styles.badge}>
      <Clock/>
      <Text style={styles.badgeText}>{item.time}</Text>
    </View>

    {/* Overlay text */}
    <View style={styles.overlay}>

      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
    </View>
  </TouchableOpacity>
</View>

    );
  };

  return (
    <WrapperComponent>
      <View style={{ flex: 1, backgroundColor: "#fff", marginTop: 20 }}>
        {/* Custom Header */}
        <View style={styles.header}>
          <View style={{ flexDirection: "row", gap: 20 }}>
            <TouchableOpacity onPress={()=>navigation.navigate(AppRoutes.Profile)}> <MenuIcon width={24} height={24} /></TouchableOpacity>
            
            <Text style={styles.headerText}>Welcome Saleem</Text>
          </View>
          <BellIcon width={24} height={24} />
        </View>

        {/* Section Title */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Latest News</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* News List */}
        <FlatList
          data={newsData}
          keyExtractor={(item) => item.id}
          renderItem={renderCard}
          contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 15 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </WrapperComponent>
  );
};

export default Home;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  headerText: {
    fontFamily: FontConstants.SemiBold,
    fontSize: 18,
    color: "#000",
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: 16,
    color: "#000",
  },
  viewAll: {
    fontFamily: FontConstants.Medium,
    fontSize: 14,
    color: "#676767",
  },
  card: {
    marginBottom: 15,
    borderRadius: 12,
    overflow: "hidden",
  },
  cardImage: {
  width: deviceWidth  *0.95,
  height: moderateScale(260),
  borderRadius: 12,
  overflow: "hidden",
  justifyContent: "flex-end", // overlay bottom me rahega
},

  badge: {
    position: "absolute",
    top: 10,
    right: 40,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    elevation: 2,
    flexDirection:'row',
    gap:5,
    alignItems:'center'
  },
  badgeText: {
    fontSize: moderateScale(10),
    fontFamily: FontConstants.Medium,
    color: "#000",
  },
  overlay: {
    padding: 15,
    
  },
  cardTitle: {
    fontFamily: FontConstants.Bold,
    fontSize: moderateScale(16),
    color: "#fff",
 
    
  },
  cardSubtitle: {
    fontFamily: FontConstants.Medium,
    fontSize: moderateScale(14),
    color: "#fff",
    
  },
});
