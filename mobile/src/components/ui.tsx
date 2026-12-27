import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Avatar, Button as PaperButton, Card as PaperCard, Chip as PaperChip, List as PaperList, ProgressBar, Searchbar as PaperSearchbar, SegmentedButtons as PaperSegmented, Switch as PaperSwitch, FAB as PaperFAB, TextInput as PaperTextInput } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { withUniwind } from 'uniwind';
import { palette } from '../theme';

/** Paper components wrapped so they accept Uniwind `className`. */
export const Button = withUniwind(PaperButton);
const CardBase = withUniwind(PaperCard);
export const Card = Object.assign(CardBase, { Content: withUniwind(PaperCard.Content), Actions: withUniwind(PaperCard.Actions) });
export const Chip = withUniwind(PaperChip);
export const TextInput = withUniwind(PaperTextInput);
export { Avatar, ProgressBar };
export const List = PaperList;
export const Searchbar = withUniwind(PaperSearchbar);
export const SegmentedButtons = PaperSegmented;
export const Switch = PaperSwitch;
export const FAB = withUniwind(PaperFAB);

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;
export function Icon({ name, size = 22, color = palette.leaf }: { name: string; size?: number; color?: string }) {
  return <MaterialCommunityIcons name={name as IconName} size={size} color={color} />;
}

export function Screen({ children, tabs = false }: { children: ReactNode; tabs?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView className="flex-1 bg-chalk" contentContainerClassName="px-5 gap-4 w-full self-center"
      contentContainerStyle={{ maxWidth: 1120, paddingTop: insets.top + 14, paddingBottom: insets.bottom + 40 }}
      keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

export function Heading({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: string }) {
  return (
    <View className="gap-1">
      {eyebrow ? <Text className="text-xs font-bold uppercase tracking-widest text-leaf">{eyebrow}</Text> : null}
      <Text className="text-3xl font-extrabold text-ink">{title}</Text>
      {subtitle ? <Text className="text-base text-muted">{subtitle}</Text> : null}
    </View>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-lg font-bold text-ink">{title}</Text>
      {action ? (
        <Pressable onPress={onAction}><Text className="font-semibold text-leaf">{action}</Text></Pressable>
      ) : null}
    </View>
  );
}

export function IconBadge({ icon, color, soft, size = 48 }: { icon: string; color: string; soft: string; size?: number }) {
  return (
    <View className="items-center justify-center rounded-2xl" style={{ width: size, height: size, backgroundColor: soft }}>
      <Icon name={icon} size={size * 0.52} color={color} />
    </View>
  );
}

export function HealthBar({ value, color }: { value: number; color?: string }) {
  const c = color ?? (value >= 80 ? palette.leaf : value >= 65 ? palette.saffron : '#dc2626');
  return (<View style={{ height: 8 }}><ProgressBar progress={value / 100} color={c} style={{ height: 8, borderRadius: 99, backgroundColor: '#e2efe4' }} /></View>);
}

export function Stat({ label, value, icon, color, soft }: { label: string; value: string; icon: string; color: string; soft: string }) {
  return (
    <Card mode="elevated" className="flex-1 rounded-3xl bg-white" elevation={1}>
      <Card.Content className="gap-2 p-4">
        <IconBadge icon={icon} color={color} soft={soft} size={40} />
        <Text numberOfLines={1} className="text-lg font-extrabold text-ink">{value}</Text>
        <Text className="text-xs font-medium text-muted">{label}</Text>
      </Card.Content>
    </Card>
  );
}

/** Deep-green hero card with soft decorative circles (gradient feel without extra deps). */
export function Hero({ children }: { children: ReactNode }) {
  return (
    <View className="overflow-hidden rounded-[28px] bg-forest p-6" style={{ shadowColor: palette.forest, shadowOpacity: 0.35, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 6 }}>
      <View className="absolute -right-10 -top-14 h-44 w-44 rounded-full" style={{ backgroundColor: 'rgba(74,222,128,0.18)' }} />
      <View className="absolute -bottom-16 right-16 h-36 w-36 rounded-full" style={{ backgroundColor: 'rgba(245,158,11,0.16)' }} />
      <View className="absolute -left-8 bottom-0 h-24 w-24 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />
      {children}
    </View>
  );
}

export const MasteryBar = HealthBar;

export function useWide() {
  const { width } = require('react-native').useWindowDimensions();
  return { width, wide: width >= 900, tablet: width >= 640 };
}

export function Ring({ value, size = 118, color = palette.leaf, label }: { value: number; size?: number; color?: string; label: string }) {
  return (
    <View className="items-center justify-center rounded-full" style={{ width: size, height: size, backgroundColor: '#e2efe4' }}>
      <View className="absolute rounded-full" style={{ width: size, height: size, backgroundColor: color, opacity: 0.9,
        // @ts-ignore web conic gradient ring; native falls back to solid soft ring
        backgroundImage: `conic-gradient(${color} ${value * 3.6}deg, #e2efe4 0deg)` }} />
      <View className="items-center justify-center rounded-full bg-white" style={{ width: size - 18, height: size - 18 }}>
        <Text className="text-2xl font-extrabold text-ink">{value}%</Text>
        <Text className="px-2 text-center text-[10px] font-semibold text-muted">{label}</Text>
      </View>
    </View>
  );
}

export function Sparkline({ data, color = palette.leaf, height = 44 }: { data: number[]; color?: string; height?: number }) {
  const max = Math.max(...data), min = Math.min(...data);
  return (
    <View className="flex-row items-end gap-1" style={{ height }}>
      {data.map((v, i) => (
        <View key={i} className="flex-1 rounded-t-md" style={{ height: 6 + ((v - min) / Math.max(1, max - min)) * (height - 6), backgroundColor: i === data.length - 1 ? color : color + '55' }} />
      ))}
    </View>
  );
}

export function BackHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const router = require('expo-router').useRouter();
  return (
    <View className="flex-row items-center gap-3">
      <Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full bg-white" style={{ elevation: 2 }}>
        <Icon name="arrow-left" color={palette.ink} />
      </Pressable>
      <View className="flex-1">
        <Text className="text-2xl font-extrabold text-ink">{title}</Text>
        {subtitle ? <Text className="text-sm text-muted">{subtitle}</Text> : null}
      </View>
    </View>
  );
}
