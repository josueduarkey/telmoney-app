import FontAwesome from '@expo/vector-icons/FontAwesome';
import { View } from 'react-native';

export const whatsappGreen = '#25D366';

export function WhatsAppLogo({ size = 20, color = whatsappGreen }: { size?: number; color?: string }) {
  return <FontAwesome name="whatsapp" size={size} color={color} accessibilityLabel="WhatsApp" />;
}

export function WhatsAppTile({ size = 56 }: { size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        backgroundColor: whatsappGreen,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <WhatsAppLogo size={size * 0.6} color="#FFFFFF" />
    </View>
  );
}
