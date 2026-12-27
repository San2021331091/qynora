import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Text, View } from 'react-native';
import { Button, Card, Chip, BackHeader, HealthBar, Hero, Icon, IconBadge, Ring, Screen, SectionHeader, Stat } from '../../src/components/ui';
import { crops } from '../../src/data/agri';
import { palette } from '../../src/theme';

export default function CropDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const c = crops.find((x) => x.id === id) ?? crops[0];
  const stages = ['Germination', 'Vegetative', c.stage, 'Maturity', 'Harvest'];
  return (
    <Screen>
      <BackHeader title={c.name} subtitle={`${c.bangla} · ${c.area} · Planted ${c.planted}`} />
      <View className="overflow-hidden rounded-[28px]">
        <Image source={c.image} resizeMode="cover" style={{ width: '100%', height: 210 }} />
        <Chip compact style={{ position: 'absolute', bottom: 14, left: 14, backgroundColor: 'rgba(10,46,31,0.82)' }} textStyle={{ color: '#ffffff', fontWeight: '800' }}>{c.name} · {c.area}</Chip>
      </View>
      <Hero>
        <View className="flex-row items-center gap-4">
          <IconBadge icon={c.icon} color="#ffffff" soft="rgba(255,255,255,0.18)" size={64} />
          <View className="flex-1 gap-1">
            <Chip compact style={{ backgroundColor: '#f59e0b', alignSelf: 'flex-start' }} textStyle={{ color: '#0a2e1f', fontWeight: '800' }}>{c.stage}</Chip>
            <Text className="text-2xl font-extrabold text-white">Day {c.day} of {c.totalDays}</Text>
            <Text className="text-mint">Expected harvest: {c.harvest}</Text>
          </View>
          <Ring value={c.health} size={92} color="#4ade80" label="health" />
        </View>
        <View className="mt-5 gap-2">
          <HealthBar value={(c.day / c.totalDays) * 100} color="#f59e0b" />
          <View className="flex-row justify-between">
            <Text className="text-xs font-bold text-mint">Planted {c.planted}</Text>
            <Text className="text-xs font-bold text-white">{Math.round((c.day / c.totalDays) * 100)}% grown</Text>
            <Text className="text-xs font-bold text-mint">{c.harvest}</Text>
          </View>
        </View>
      </Hero>
      <View className="flex-row gap-3">
        <Stat label="Health score" value={`${c.health}%`} icon="heart-pulse" color={palette.leaf} soft="#dcfce7" />
        <Stat label="Water status" value={c.water.split(' ')[0]} icon="water" color={palette.sky} soft="#e0f2fe" />
        <Stat label="Area" value={c.area.split(' ')[0]} icon="ruler-square" color={palette.violet} soft="#ede9fe" />
      </View>
      <SectionHeader title="Growth stages" />
      <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
        <Card.Content className="gap-4 p-5">
          {stages.map((s, i) => {
            const state = i < 2 ? 'done' : i === 2 ? 'current' : 'todo';
            return (
              <View key={s + i} className="flex-row items-center gap-3">
                <View className="h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: state === 'done' ? palette.leaf : state === 'current' ? '#f59e0b' : '#eef6ee' }}>
                  <Icon name={state === 'done' ? 'check' : state === 'current' ? 'sprout' : 'circle-outline'} size={17} color={state === 'todo' ? palette.muted : '#fff'} />
                </View>
                <Text className={`flex-1 font-bold ${state === 'todo' ? 'text-muted' : 'text-ink'}`}>{s}</Text>
                {state === 'current' ? <Chip compact style={{ backgroundColor: '#fef3c7' }} textStyle={{ color: '#b45309', fontWeight: '800' }}>Now</Chip> : null}
              </View>
            );
          })}
        </Card.Content>
      </Card>
      <Card mode="elevated" className="rounded-3xl" style={{ backgroundColor: '#fff7ed' }} elevation={1}>
        <Card.Content className="flex-row items-center gap-3 p-5">
          <IconBadge icon="clipboard-check-outline" color={palette.coral} soft="#ffedd5" size={50} />
          <View className="flex-1">
            <Text className="font-extrabold text-ink">Next task</Text>
            <Text className="text-sm text-muted">{c.nextTask} — recommended within 2 days based on stage & weather.</Text>
          </View>
        </Card.Content>
      </Card>
      <View className="flex-row gap-3">
        <Button mode="contained" icon="calculator-variant" className="flex-1 rounded-2xl" contentStyle={{ height: 50 }} onPress={() => router.push('/fertilizer')}>Fertilizer</Button>
        <Button mode="contained-tonal" icon="bug" className="flex-1 rounded-2xl" contentStyle={{ height: 50 }} onPress={() => router.push('/diseases')}>Diseases</Button>
      </View>
    </Screen>
  );
}
