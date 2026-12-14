import { Alert } from 'react-native';

export function comingLater(title: string) {
  Alert.alert(title, 'Viene después. El servidor todavía no lo permite.');
}
