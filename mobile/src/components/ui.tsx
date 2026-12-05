import { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button as PaperButton, Card as PaperCard, TextInput as PaperTextInput } from 'react-native-paper';
import { withUniwind } from 'uniwind';

/** Paper components wrapped so they accept Uniwind `className`. */
export const Button = withUniwind(PaperButton);
export const Card = withUniwind(PaperCard);
export const TextInput = withUniwind(PaperTextInput);

export function Screen({ children, tabs = false }: { children: ReactNode; tabs?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      className="flex-1 bg-chalk"
      contentContainerClassName="px-5 gap-4"
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: tabs ? 24 : insets.bottom + 24 }}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

export function Heading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View className="gap-1">
      <Text className="text-3xl font-bold text-ink">{title}</Text>
      {subtitle ? <Text className="text-base text-muted">{subtitle}</Text> : null}
    </View>
  );
}

export function MasteryBar({ value, mastered }: { value: number; mastered?: boolean }) {
  return (
    <View className="h-2 w-full overflow-hidden rounded-full bg-mint">
      <View
        className={`h-2 rounded-full ${mastered ? 'bg-leaf' : 'bg-saffron'}`}
        style={{ width: `${Math.max(2, Math.min(100, value))}%` }}
      />
    </View>
  );
}

export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-1 rounded-2xl border border-line bg-white p-4">
      <Text className="text-2xl font-bold text-ink">{value}</Text>
      <Text className="text-sm text-muted">{label}</Text>
    </View>
  );
}
