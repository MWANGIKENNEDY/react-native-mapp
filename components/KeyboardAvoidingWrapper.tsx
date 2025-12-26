import React, { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  View,
} from 'react-native';
import { useTheme } from 'react-native-paper';

interface KeyboardAvoidingWrapperProps {
  children: ReactNode;
  style?: any;
  contentContainerStyle?: any;
  showsVerticalScrollIndicator?: boolean;
  keyboardVerticalOffset?: number;
}

export default function KeyboardAvoidingWrapper({ 
  children, 
  style,
  contentContainerStyle,
  showsVerticalScrollIndicator = false,
  keyboardVerticalOffset
}: KeyboardAvoidingWrapperProps) {
  const theme = useTheme();
  
  const defaultOffset = Platform.OS === 'ios' ? 0 : 20;
  const offset = keyboardVerticalOffset !== undefined ? keyboardVerticalOffset : defaultOffset;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }, style]}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={offset}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={[styles.scrollContainer, contentContainerStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={showsVerticalScrollIndicator}
            bounces={false}
          >
            {children}
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
});