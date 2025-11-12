// app/components/MessageList.js
import React from 'react';
import PropTypes from 'prop-types';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { MessageShape } from '@/utils/MessageUtils';

const keyExtractor = (item) => item.id.toString();

export default class MessageList extends React.Component {
  static propTypes = {
    messages: PropTypes.arrayOf(MessageShape).isRequired,
    onPressMessage: PropTypes.func,
  };

  static defaultProps = {
    onPressMessage: () => {},
  };

  renderMessageItem = ({ item }) => {
    const { onPressMessage } = this.props;
    return (
      <View key={item.id} style={styles.messageRow}>
        <TouchableOpacity onPress={() => onPressMessage(item)}>
          {this.renderMessageBody(item)}
        </TouchableOpacity>
      </View>
    );
  };

  renderMessageBody = ({ type, text, uri, coordinate }) => {
    switch (type) {
    case 'location':
            if (!coordinate) return null;
            return (
              <MapView
                style={styles.map}
                initialRegion={{
                  ...coordinate,
                  latitudeDelta: 0.08,
                  longitudeDelta: 0.04,
                }}
              >
                <Marker coordinate={coordinate} />
              </MapView>
            );

      case 'text':
        return (
          <View style={styles.messageBubble}>
            <Text
              style={styles.text}
              numberOfLines={1}
              ellipsizeMode="clip"
              maxFontSizeMultiplier={1}
            >
              {text}
            </Text>
          </View>
        );

      case 'image':
        return <Image style={styles.image} source={{ uri }} />;

      default:
        return null;
    }
  };

  render() {
    const { messages } = this.props;
    return (
      <FlatList
        style={styles.container}
        data={messages}
        renderItem={this.renderMessageItem}
        keyExtractor={keyExtractor}
        keyboardShouldPersistTaps="handled"
      />
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'visible' },

  messageRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginLeft: 60,
    marginBottom: 10,
    paddingRight: 8,
  },

  messageBubble: {
    backgroundColor: '#007aff',
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: 'flex-end',
    maxWidth: '100%',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    flexShrink: 0,
    flexGrow: 0,
  },

  text: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 20,
    textAlignVertical: 'center',
  },

  image: { width: 220, height: 160, borderRadius: 12 },
  map: { width: 220, height: 160, borderRadius: 12 },
});
