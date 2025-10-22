import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppRoutes } from "./AppRoutes";
import Splash from "../Screen/Auth/Splash";
import Onboard from "../Screen/Auth/Onboard";
import Welcome from "../Screen/Auth/Welcome";
import VerifyAccount from "../Screen/Auth/VerifyAccount";
import CreateAccount from "../Screen/Auth/CreateAccount";
import TravelInfo from "../Screen/Auth/TravelInfo";
import Home from "../Screen/Home/Home";
import NotificationsScreen from "../Screen/Auth/Notification";
import Notification from "../Screen/Auth/Notification";
import VisaScreen from "../Screen/Home/VisaScreen";
import Application from "../Screen/Application/Application";
import CaeDetails from "../Screen/Application/CaseDetail";
import CreateApplication from "../Screen/Application/CreateApplication";
import Payment from "../Screen/Payment/Payment";
import PaymentDetail from "../Screen/Payment/PaymentDetail";
import Document from "../Screen/Documents/Document";
import Account from "../Screen/Account/Account";
import Terms from "../Screen/Account/Terms";
import Privacy from "../Screen/Account/Privacy";
import About from "../Screen/Account/About";
import BottomTabs from "./BottomTabs";
import Profile from "../Screen/Account/Profile";
import WebViewScreen from "../Screen/Home/WebViewScreen";


const RootStackNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={AppRoutes.Splash} component={Splash} />
      <Stack.Screen name={AppRoutes.Onboarding} component={Onboard} />
      <Stack.Screen name={AppRoutes.Welcome} component={Welcome} />
      <Stack.Screen name={AppRoutes.VerifyAccount} component={VerifyAccount} />
      <Stack.Screen name={AppRoutes.CreateAccount} component={CreateAccount} />
      <Stack.Screen name={AppRoutes.TravelInfo} component={TravelInfo} />

      {/* ✅ Bottom Tabs wrapper */}
      <Stack.Screen name="MainTabs" component={BottomTabs} />

      {/* Other non-tab stack screens */}
      <Stack.Screen name={AppRoutes.Notification} component={Notification} />
      <Stack.Screen name={AppRoutes.NewVisa} component={VisaScreen} />
      <Stack.Screen name={AppRoutes.CreateApplication} component={CreateApplication} />
      <Stack.Screen name={AppRoutes.CaseDetail} component={CaeDetails} />
      <Stack.Screen name={AppRoutes.Payment} component={Payment} />
      <Stack.Screen name={AppRoutes.PaymentDetail} component={PaymentDetail} />
      <Stack.Screen name={AppRoutes.Terms} component={Terms} />
      <Stack.Screen name={AppRoutes.Privacy} component={Privacy} />
      <Stack.Screen name={AppRoutes.About} component={About} />
            <Stack.Screen name={AppRoutes.Profile} component={Profile} />
            <Stack.Screen name={AppRoutes.WebView} component={WebViewScreen} />


    </Stack.Navigator>
  );
};
export default RootStackNavigator