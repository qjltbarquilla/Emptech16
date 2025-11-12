// components/Status.js
import React from "react";
import { Platform, StyleSheet, View, Text, StatusBar } from "react-native";
import Constants from "expo-constants";
import NetInfo from "@react-native-community/netinfo";

export default class Status extends React.Component {
  state = { isConnected: true }; // default to online

  componentDidMount() {
    // 1) Initial connectivity
    NetInfo.fetch().then((state) => this.setState({ isConnected: !!state.isConnected }));

    // 2) Subscribe to changes
    this.unsub = NetInfo.addEventListener((state) =>
      this.setState({ isConnected: !!state.isConnected })
    );

    if (Platform.OS === "android") {
      StatusBar.setTranslucent(true);
      StatusBar.setBackgroundColor("transparent");
    }
  }

  componentWillUnmount() {
    this.unsub?.();
  }

  render() {
    const { isConnected } = this.state;
    const backgroundColor = isConnected ? "white" : "red";

    const statusBarEl = (
      <StatusBar
        translucent
        animated={false}
        barStyle={isConnected ? "dark-content" : "light-content"}
        backgroundColor={Platform.OS === "android" ? "transparent" : backgroundColor}
      />
    );

    return (
      <>
        {statusBarEl}

        {/* Fill behind the system icons on both platforms */}
        <View style={[styles.topStatusFill, { backgroundColor }]} />

        {/* Message bubble layer per rubric (only when DISCONNECTED) */}
        <View style={styles.messageContainer} pointerEvents="none">
          {!isConnected && (
            <View style={styles.bubble}>
              <Text style={styles.text}>No Network Connection!</Text>
            </View>
          )}
        </View>
      </>
    );
  }
}

// ---- styles required by the activity ----
const statusHeight =
  Platform.OS === "ios"
    ? Constants.statusBarHeight
    : (StatusBar.currentHeight ?? Constants.statusBarHeight ?? 24);

const styles = StyleSheet.create({
  topStatusFill: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: statusHeight,
    zIndex: 1000,
    elevation: 2,
  },
  // a) messageContainer
  messageContainer: {
    zIndex: 1000,
    elevation: 2,
    position: "absolute",
    top: statusHeight + 20,
    left: 0,
    right: 0,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "none",
  },
  // b) bubble
  bubble: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "red",
  },
  // c) text
  text: { color: "white" },
});
