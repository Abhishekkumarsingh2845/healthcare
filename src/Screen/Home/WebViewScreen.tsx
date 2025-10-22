import React from "react";
import { View, StyleSheet } from "react-native";

import CustomHeader from "../../Custom/CustomHeader";
import WebView from "react-native-webview";


interface WebviewScreenProps {
  route: {
    params: {
      url: string;
      title?: string;
    };
  };
}

const WebViewScreen: React.FC<WebviewScreenProps> = ({ route }) => {
  const { url, title } = route.params;
  console.log("url::",url)

  return (
    <View style={styles.container}>
      <CustomHeader title={title || "Article"} showBackArrow={true} />
      <WebView source={{ uri: url }} style={styles.webview} />
    </View>
  );
};

export default WebViewScreen;

const styles = StyleSheet.create({
  container: { flex: 1,  },
  webview: { flex: 1 },
});
