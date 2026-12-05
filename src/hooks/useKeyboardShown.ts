import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

export function useKeyboardShown() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const ios = Platform.OS === 'ios';

    const showEvent = ios ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = ios ? 'keyboardWillHide' : 'keyboardDidHide';

    const showListener = Keyboard.addListener(showEvent, () => {
      setShown(true);
    });

    const hideListener = Keyboard.addListener(hideEvent, () => {
      setShown(false);
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  return shown;
}