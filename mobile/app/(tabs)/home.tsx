import { useRouter } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { Avatar, Button, Card, Chip, Heading, HealthBar, Hero, Icon, IconBadge, Ring, Screen, SectionHeader, Stat } from '../../src/components/ui';
import { alerts, crops, farmer, tasks, weather } from '../../src/data/agri';
import { palette } from '../../src/theme';

export default function Home() {
  const router = useRouter();
  const avgHealth = Math.round(crops.reduce((a, c) => a + c.health, 0) / crops.length);
  return (
    <Screen tabs>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <Avatar.Text size={48} label="SS" style={{ backgroundColor: palette.leaf }} labelStyle={{ fontWeight: '800' }} />
          <View>
            <Text className="text-sm text-muted">Assalamu alaikum,</Text>
            <Text className="text-lg font-extrabold text-ink">{farmer.name}</Text>
          </View>
        </View>
        <Pressable onPress={() => router.push('/notifications')} className="h-11 w-11 items-center justify-center rounded-full bg-white" style={{ elevation: 2 }}>
          <Icon name="bell-outline" color={palette.ink} />
          <View className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose" />
        </Pressable>
      </View>

      <Hero>
        <View className="flex-row items-start justify-between">
          <View className="gap-1">
            <View className="flex-row items-center gap-1">
              <Icon name="map-marker" size={16} color="#86efac" />
              <Text className="font-semibold text-mint">{farmer.village}</Text>
            </View>
            <Text className="text-5xl font-extrabold text-white">{weather.temp}°C</Text>
            <Text className="text-mint">{weather.condition} · Rain {weather.rainChance}%</Text>
          </View>
          <Icon name="weather-partly-cloudy" size={64} color="#fbbf24" />
        </View>
        <View className="mt-5 flex-row gap-2">
          {weather.forecast.slice(0, 5).map((f) => (
            <View key={f.day} className="flex-1 items-center gap-1 rounded-2xl py-3" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}>
              <Text className="text-xs font-bold text-mint">{f.day}</Text>
              <Icon name={f.icon} size={20} color="#ffffff" />
              <Text className="text-sm font-extrabold text-white">{f.hi}°</Text>
              <Text className="text-xs text-mint">{f.rain}% rain</Text>
            </View>
          ))}
        </View>
      </Hero>

      <Pressable onPress={() => router.push('/detect')} accessibilityLabel="Open Crop Doctor AI plant disease detection">
        <Card mode="elevated" className="rounded-[26px]" style={{ backgroundColor: '#dcfce7', borderWidth: 1.5, borderColor: palette.leaf }} elevation={2}>
          <Card.Content className="flex-row items-center gap-3 p-4">
            <IconBadge icon="doctor" color="#ffffff" soft={palette.leaf} size={56} />
            <View className="flex-1 gap-1">
              <View className="self-start rounded-full px-2 py-0.5" style={{ backgroundColor: palette.saffron }}><Text className="text-[10px] font-extrabold text-white">NEW · ML FEATURE</Text></View>
              <Text className="text-lg font-extrabold text-ink">Crop Doctor AI</Text>
              <Text className="text-sm leading-5 text-muted">Plant disease detection — snap a leaf photo, get AI diagnosis & treatment.</Text>
            </View>
            <View className="items-center gap-1 rounded-2xl px-3 py-2" style={{ backgroundColor: palette.forest }}>
              <Icon name="camera-outline" size={20} color="#ffffff" />
              <Text className="text-[11px] font-extrabold text-white">Diagnose</Text>
            </View>
          </Card.Content>
        </Card>
      </Pressable>

      <View className="flex-row gap-3">
        <Stat label="Crop health (avg)" value={`${avgHealth}%`} icon="heart-pulse" color={palette.leaf} soft="#dcfce7" />
        <Stat label="Soil moisture" value={`${weather.soilMoisture}%`} icon="water-percent" color={palette.sky} soft="#e0f2fe" />
        <Stat label="Humidity" value={`${weather.humidity}%`} icon="water-outline" color={palette.violet} soft="#ede9fe" />
      </View>

      <Card mode="elevated" className="rounded-3xl" style={{ backgroundColor: '#fff7ed' }} elevation={1}>
        <Card.Content className="flex-row gap-3 p-4">
          <IconBadge icon="alert-decagram" color="#dc2626" soft="#fee2e2" />
          <View className="flex-1 gap-1">
            <Text className="font-extrabold text-ink">{alerts[1].title}</Text>
            <Text className="text-sm text-muted">{alerts[1].body}</Text>
          </View>
        </Card.Content>
      </Card>

      <SectionHeader title="Today's farm tasks" action="Calendar" onAction={() => router.push('/(tabs)/calendar')} />
      <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
        <Card.Content className="gap-4 p-5">
          {tasks.map((t) => (
            <View key={t.id} className="flex-row items-center gap-3">
              <IconBadge icon={t.done ? 'check-circle' : t.icon} color={t.done ? palette.leaf : t.color} soft={t.done ? '#dcfce7' : '#f2f7ee'} size={42} />
              <View className="flex-1">
                <Text className={`font-bold ${t.done ? 'text-muted line-through' : 'text-ink'}`}>{t.title}</Text>
                <Text className="text-xs text-muted">{t.time}</Text>
              </View>
              <Chip compact selected={!t.done} style={{ backgroundColor: t.done ? '#dcfce7' : '#fef3c7' }}>{t.done ? 'Done' : 'Pending'}</Chip>
            </View>
          ))}
        </Card.Content>
      </Card>

      <SectionHeader title="My crops" action="See all" onAction={() => router.push('/(tabs)/crops')} />
      {crops.slice(0, 3).map((c) => (
        <Pressable key={c.id} onPress={() => router.push(`/crop/${c.id}`)}>
          <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
            <Card.Content className="gap-3 p-5">
              <View className="flex-row items-center gap-3">
                <Image source={c.image} resizeMode="cover" style={{ width: 58, height: 58, borderRadius: 16 }} />
                <View className="flex-1">
                  <Text className="text-lg font-extrabold text-ink">{c.name} <Text className="text-sm font-semibold text-muted">{c.bangla}</Text></Text>
                  <Text className="text-sm text-muted">{c.stage} · Day {c.day}/{c.totalDays} · {c.area}</Text>
                </View>
                <Text className="text-lg font-extrabold" style={{ color: c.color }}>{c.health}%</Text>
              </View>
              <HealthBar value={c.health} color={c.color} />
            </Card.Content>
          </Card>
        </Pressable>
      ))}

      <SectionHeader title="Crop health summary" action="Advisory" onAction={() => router.push('/(tabs)/advisory')} />
      <Card mode="elevated" className="rounded-[26px] bg-white" elevation={1}>
        <Card.Content className="flex-row items-center gap-5 p-5">
          <Ring value={avgHealth} label="Overall healthy" />
          <View className="flex-1 gap-3">
            {crops.slice(0,4).map((c) => (
              <View key={c.id} className="flex-row items-center gap-2">
                <View className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                <Text className="w-20 text-sm font-bold text-ink">{c.name}</Text>
                <View className="flex-1"><HealthBar value={c.health} color={c.color} /></View>
                <Text className="text-sm font-extrabold text-ink">{c.health}%</Text>
              </View>
            ))}
          </View>
        </Card.Content>
      </Card>
      <Button mode="contained" icon="calculator-variant" contentStyle={{ height: 52 }} className="rounded-2xl" onPress={() => router.push('/fertilizer')}>
        Fertilizer calculator
      </Button>
    </Screen>
  );
}
