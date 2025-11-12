// app/(tabs)/app.js
import React from "react";
import {
  SafeAreaView,
  View,
  StyleSheet,
  StatusBar,
  Alert,
  BackHandler,
  Image,
  TouchableWithoutFeedback,
} from "react-native";
import * as Location from "expo-location";

import Status from "@/components/Status";
import MessageList from "@/components/MessageList";
import Toolbar from "@/components/Toolbar";
import {
  createTextMessage,
  createImageMessage,
  createLocationMessage,
} from "@/utils/MessageUtils";

const initialMessages = [
  createLocationMessage({ latitude: 37.78825, longitude: -122.4324 }),
  createTextMessage("Hello"),
  createTextMessage("World"),
  createImageMessage("https://picsum.photos/400/300"),
];

export default function HomeScreen() {
  const [messages, setMessages] = React.useState(initialMessages);
  const [fullscreenImageUri, setFullscreenImageUri] = React.useState(null);
  const [isInputFocused, setIsInputFocused] = React.useState(false);

  const handlePressMessage = (m) => {
    switch (m.type) {
      case "text":
        Alert.alert("Delete message?", "This will remove the selected text bubble.", [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => setMessages((prev) => prev.filter((x) => x.id !== m.id)),
          },
        ]);
        break;
      case "image":
        setIsInputFocused(false);
        setFullscreenImageUri(m.uri);
        break;
      default:
        break;
    }
  };

  React.useEffect(() => {
    if (!fullscreenImageUri) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      setFullscreenImageUri(null);
      return true;
    });
    return () => sub.remove();
  }, [fullscreenImageUri]);

  const handleChangeFocus = (focused) => setIsInputFocused(focused);

  const handleSubmit = (text) => {
    if (!text?.trim()) return;
    setMessages((prev) => [...prev, createTextMessage(text.trim())]);
  };

  const handlePressToolbarCamera = () => {
    Alert.alert("Camera", "Hook up your camera flow here (ImagePicker, etc.)");
  };

  const handlePressToolbarLocation = async () => {
    try {
      setIsInputFocused(false);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Location permission needed",
          "Enable location access to share your location."
        );
        return;
      }

      const { coords } = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = coords;

      setMessages((prev) => [
        ...prev,
        createLocationMessage({ latitude, longitude }),
      ]);
    } catch (e) {
      Alert.alert("Couldn't get location", e?.message ?? "Unknown error");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Status />

      <View style={styles.content}>
        <MessageList messages={messages} onPressMessage={handlePressMessage} />
        <View style={styles.toolbar}>
          <Toolbar
            isFocused={isInputFocused}
            onChangeFocus={handleChangeFocus}
            onSubmit={handleSubmit}
            onPressCamera={handlePressToolbarCamera}
            onPressLocation={handlePressToolbarLocation}
          />
        </View>
      </View>

      <View style={styles.inputMethodEditor} />

      {fullscreenImageUri && (
        <View style={styles.fullscreenOverlay}>
          <TouchableWithoutFeedback onPress={() => setFullscreenImageUri(null)}>
            <Image
              style={styles.fullscreenImage}
              source={{ uri: fullscreenImageUri }}
              resizeMode="contain"
            />
          </TouchableWithoutFeedback>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { flex: 1, backgroundColor: "#fff" },

  toolbar: {
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.04)",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },

  inputMethodEditor: { flex: 1, backgroundColor: "#fff" },

  fullscreenOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  fullscreenImage: { width: "100%", height: "100%" },
});
