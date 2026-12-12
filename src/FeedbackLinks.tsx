import { Alert, Linking, Pressable, Text, View } from 'react-native';

const links = [
  ['Rate This App', 'https://apps.apple.com/app/id6835624387?action=write-review'],
  ['Contact Support', 'https://kajonesco-bit.github.io/pitch-counter-app/support.html'],
] as const;

export function FeedbackLinks({ color = '#1556A4' }: { color?: string }) {
  return (
    <View>
      {links.map(([label, url]) => (
        <Pressable key={label} accessibilityRole="link" accessibilityLabel={label}
          style={{ minHeight: 48, justifyContent: 'center', paddingHorizontal: 12 }}
          onPress={() => void Linking.openURL(url).catch(() => Alert.alert('Unable to open link', url))}>
          <Text style={{ color, fontSize: 17, textAlign: 'center' }}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
