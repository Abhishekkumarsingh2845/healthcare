import React from "react";
import { View, TextInput, FlatList, StyleSheet } from "react-native";
// jo card abhi banaya
import Flag2 from '../../assets/images/Flag2.svg'
import VisaApplicationCard from "../../Custom/VisaApplicationCard";
import { useNavigation } from "@react-navigation/native";
import { AppRoutes } from "../../Navigation/AppRoutes";

const paymentsData = [
  {
    id: "1",
    flag: <Flag2 />,
    title: "Tourist Visa",
    status: "Paid" as const,
    applicationId: "US2025001",
    amount: "$450.00",
    date: "Jan 15, 2025", // Due Date
    invoiceDate: "Dec 20, 2024",
  },
  {
    id: "2",
       flag: <Flag2 />,
    title: "Work Visa",
    status: "Paid" as const,
    applicationId: "US2025001",
    amount: "$850.00",
    date: "Jan 15, 2025",
    invoiceDate: "Dec 20, 2024",
  },
  {
    id: "3",
    flag: <Flag2 />,
    title: "Student Visa",
    status: "Paid" as const,
    applicationId: "US2025001",
    amount: "$750.00",
    date: "Jan 15, 2025",
    invoiceDate: "Dec 20, 2024",
  },
  {
    id: "4",
        flag: <Flag2 />,
    title: "Business Visa",
    status: "Pending" as const,
    applicationId: "US2025001",
    amount: "$1,200.00",
    date: "Jan 15, 2025",
    invoiceDate: "Dec 20, 2024",
    
  },
];

const Payment = () => {
    const navigation=useNavigation()
  return (
    <View style={styles.container}>
      {/* Search bar */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search Payments"
        placeholderTextColor="#888"
      />

      {/* Payment cards */}
      <FlatList
        data={paymentsData}
        keyExtractor={(item) => item.id}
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
            
            onTitle={()=>navigation.navigate(AppRoutes.PaymentDetail)}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Payment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    padding: 16,
  },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 14,
  },
});
