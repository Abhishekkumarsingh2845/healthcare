import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  ActivityIndicator,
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
import { useSelector } from "react-redux";
import { RootState } from "../../Redux/store";
import { useQuery } from "@tanstack/react-query";
import { getBanner } from "../../Api/Home/home";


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
  const user = useSelector((state: RootState) => state.auth.user);

  const { data: bannerData, isLoading, error } = useQuery({
    queryKey: ["banner"],
    queryFn: getBanner,
  });

  // ✅ Combine pinned + normal banners
  const combinedBanners = [
    ...(bannerData?.pinnedBanners || []),
    ...(bannerData?.normalBanners || []),
  ];

 const renderCard = ({ item }: any) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.cardImage}
        onPress={() => navigation.navigate(AppRoutes.NewVisa,{
          bannerId:item?._id
        })}
        activeOpacity={0.9}
      >
        {/* Banner Image */}
        <Image
          source={{ uri: item.contentImage }}
          style={StyleSheet.absoluteFillObject}
          resizeMode="cover"
        />

        {/* Semi-transparent dark overlay */}
        <View style={styles.darkOverlay} />

        {/* Optional Badge (Top-right) */}
        <View style={styles.badge}>
          <Clock />
          <Text style={styles.badgeText}>2h ago</Text>
        </View>

        {/* Text Overlay (Bottom-left) */}
        <View style={styles.textOverlay}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSubtitle} numberOfLines={2}>
            {item.description}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};


  return (
    <WrapperComponent>
      <View style={{ flex: 1, backgroundColor: "#fff", marginTop: 20 }}>
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flexDirection: "row", gap: 20 }}>
            <TouchableOpacity onPress={() => navigation.navigate(AppRoutes.Profile)}>
              <MenuIcon width={24} height={24} />
            </TouchableOpacity>
            <Text style={styles.headerText}>Welcome {user?.name}</Text>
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

        {/* Banners List */}
        {isLoading ? (
          <ActivityIndicator size="large" color="#000" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={combinedBanners}
            keyExtractor={(item) => item._id}
            renderItem={renderCard}
            contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 15 }}
            showsVerticalScrollIndicator={false}
          />
        )}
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
    width: deviceWidth * 0.95,
    height: moderateScale(220),
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)", // dark layer on image
  },
  badge: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 5,
  },
  badgeText: {
    fontSize: moderateScale(10),
    fontFamily: FontConstants.Medium,
    color: "#000",
  },
  textOverlay: {
    position: "absolute",
    bottom: 15,
    left: 15,
    right: 15,
  },
  cardTitle: {
    fontFamily: FontConstants.Bold,
    fontSize: moderateScale(16),
    color: "#fff",
  },
  cardSubtitle: {
    fontFamily: FontConstants.Medium,
    fontSize: moderateScale(13),
    color: "#f5f5f5",
    marginTop: 5,
  },
})


