import { useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { Button, Card, Chip, FAB, Heading, HealthBar, Icon, IconBadge, Screen, useWide } from '../../src/components/ui';
import { crops, farmer } from '../../src/data/agri';
import { palette } from '../../src/theme';

export default function Crops() {
  const router = useRouter(); const { tablet } = useWide();
  return (
    <Screen tabs>
      <Heading eyebrow={farmer.farm} title="My Crops" subtitle={`${crops.length} crops growing on ${farmer.land} · Rabi season`} />
      <View className="flex-row gap-2">
        <Chip selected icon="sprout" style={{ backgroundColor: '#dcfce7' }}>All crops</Chip>
        <Chip icon="water">Needs water</Chip>
        <Chip icon="alert-outline">At risk</Chip>
      </View>
      <View className="flex-row flex-wrap gap-4">
      {crops.map((c) => (
        <Pressable key={c.id} onPress={() => router.push(`/crop/${c.id}`)} style={{ width: tablet ? '48.5%' : '100%' }}>
          <Card mode="elevated" className="overflow-hidden rounded-[26px] bg-white" elevation={2}>
            <View>
              <Image source={c.image} resizeMode="cover" style={{ width: '100%', height: 148 }} />
              <Chip compact style={{ position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(255,255,255,0.92)' }} textStyle={{ color: c.color, fontWeight: '800' }}>{c.health}% healthy</Chip>
            </View>
            <Card.Content className="gap-4 p-5">
              <View className="flex-row items-center gap-3">
                <IconBadge icon={c.icon} color={c.color} soft={c.soft} size={58} />
                <View className="flex-1 gap-1">
                  <Text className="text-xl font-extrabold text-ink">{c.name}</Text>
                  <Text className="text-sm text-muted">{c.bangla} · {c.area} · Planted {c.planted}</Text>
                </View>
                <Chip compact style={{ backgroundColor: c.soft }} textStyle={{ color: c.color, fontWeight: '800' }}>{c.stage}</Chip>
              </View>
              <View className="gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-sm font-semibold text-muted">Growth · Day {c.day} of {c.totalDays}</Text>
                  <Text className="text-sm font-extrabold text-ink">{Math.round((c.day / c.totalDays) * 100)}%</Text>
                </View>
                <HealthBar value={(c.day / c.totalDays) * 100} color={c.color} />
                <View className="flex-row justify-between">
                  <Text className="text-sm font-semibold text-muted">Crop health</Text>
                  <Text className="text-sm font-extrabold" style={{ color: c.health >= 80 ? palette.leaf : palette.saffron }}>{c.health}%</Text>
                </View>
                <HealthBar value={c.health} />
              </View>
              <View className="flex-row items-center gap-2 rounded-2xl bg-chalk p-3">
                <Icon name="clipboard-check-outline" size={18} color={c.color} />
                <Text className="flex-1 text-sm font-semibold text-ink">Next: {c.nextTask}</Text>
                <Icon name="chevron-right" size={18} color={palette.muted} />
              </View>
            </Card.Content>
          </Card>
        </Pressable>
      ))}
      </View>
      <Button mode="contained-tonal" icon="plus" contentStyle={{ height: 52 }} className="rounded-2xl">Add a crop</Button>
    </Screen>
  );
}
