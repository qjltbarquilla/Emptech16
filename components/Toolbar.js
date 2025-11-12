// app/components/Toolbar.js
import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import PropTypes from "prop-types";

const EmojiButton = ({ emoji, onPress, label }) => (
  <TouchableOpacity onPress={onPress} style={styles.emojiBtn} accessibilityRole="button" accessibilityLabel={label}>
    {/* IMPORTANT: no `color` here, or emojis will lose their native color */}
    <Text style={styles.emoji}>{emoji}</Text>
  </TouchableOpacity>
);

EmojiButton.propTypes = {
  emoji: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  label: PropTypes.string,
};

export default class Toolbar extends React.Component {
  static propTypes = {
    isFocused: PropTypes.bool.isRequired,
    onChangeFocus: PropTypes.func,
    onSubmit: PropTypes.func,
    onPressCamera: PropTypes.func,
    onPressLocation: PropTypes.func,
  };
  static defaultProps = {
    onChangeFocus: () => {},
    onSubmit: () => {},
    onPressCamera: () => {},
    onPressLocation: () => {},
  };

  state = { text: "" };
  setInputRef = r => (this.input = r);

  componentDidUpdate(prev) {
    if (prev.isFocused !== this.props.isFocused && this.input) {
      this.props.isFocused ? this.input.focus() : this.input.blur();
    }
  }

  handleFocus = () => this.props.onChangeFocus(true);
  handleBlur = () => this.props.onChangeFocus(false);
  handleChangeText = text => this.setState({ text });
  handleSubmitEditing = () => {
    const { text } = this.state;
    if (!text) return;
    this.props.onSubmit(text);
    this.setState({ text: "" });
  };

  render() {
    const { onPressCamera, onPressLocation } = this.props;
    const { text } = this.state;

    return (
      <View style={styles.toolbar}>
        {/* Full-color native emojis */}
        <EmojiButton emoji="📷" label="Camera" onPress={onPressCamera} />
        <EmojiButton emoji="📍" label="Location" onPress={onPressLocation} />

        <View style={styles.inputContainer}>
          <TextInput
            ref={this.setInputRef}
            style={styles.input}
            placeholder="Type something!"
            placeholderTextColor="rgba(0,0,0,0.35)"
            underlineColorAndroid="transparent"
            blurOnSubmit={false}
            value={text}
            onChangeText={this.handleChangeText}
            onSubmitEditing={this.handleSubmitEditing}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            returnKeyType="send"
          />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "white",
  },
  emojiBtn: {
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 2,
    paddingHorizontal: 2,
  },
  // No color here — lets emojis render in native full color.
  emoji: {
    fontSize: 22,
    lineHeight: 24,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.10)",
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: "rgba(0,0,0,0.03)",
  },
  input: { flex: 1, fontSize: 18 },
});
