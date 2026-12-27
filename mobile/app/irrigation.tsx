import { Text, View } from 'react-native';
import { Button, Card, Chip, BackHeader, HealthBar, Hero, Icon, IconBadge, Screen } from '../src/components/ui';
import { irrigation, weather } from '../src/data/agri';
import { palette } from '../src/theme';

export default function Irrigation() {
  return (
    <Screen>
      <BackHeader title="Irrigation" subtitle="Soil moisture & watering schedule" />
      <Hero>
        <View className="flex-row items-center gap-4">
          <IconBadge icon="water-percent" color="#ffffff" soft="rgba(255,255,255,0.18)" size={60} />
          <View className="flex-1">
            <Text className="text-3xl font-extrabold text-white">{weather.soilMoisture}% avg moisture</Text>
            <Text className="text-mint">Rain expected Tuesday — skip heavy irrigation Monday.</Text>
          </View>
        </View>
      </Hero>
      {irrigation.map((p) => (
        <Card key={p.crop} mode="elevated" className="rounded-3xl bg-white" elevation={1}>
          <Card.Content className="gap-3 p-5">
            <View className="flex-row items-center gap-3">
              <IconBadge icon={p.icon} color={p.color} soft="#f2f7ee" size={50} />
              <View className="flex-1">
                <Text className="font-extrabold text-ink">{p.crop}</Text>
                <Text className="text-sm text-muted">{p.plot}</Text>
              </View>
              <Text className="text-lg font-extrabold" style={{ color: p.moisture < 45 ? '#dc2626' : palette.sky }}>{p.moisture}%</Text>
            </View>
            <HealthBar value={p.moisture} color={p.moisture < 45 ? '#dc2626' : palette.sky} />
            <View className="flex-row items-center gap-2">
              <Icon name="clock-outline" size={16} color={palette.muted} />
              <Text className="text-sm font-semibold text-muted">{p.next}</Text>
            </View>
          </Card.Content>
        </Card>
      ))}
      <Button mode="contained" icon="water-pump" contentStyle={{ height: 52 }} className="rounded-2xl">Start pump schedule</Button>
    </Screen>
  );
}
