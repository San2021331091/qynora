import { useLocalSearchParams } from 'expo-router';
import { Image, Text, View } from 'react-native';
import { Button, Card, Chip, BackHeader, Hero, IconBadge, Screen } from '../../src/components/ui';
import { diseases } from '../../src/data/agri';

export default function DiseaseDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const d = diseases.find((x) => x.id === id) ?? diseases[0];
  const blocks = [
    { t: 'Symptoms', i: 'magnify', c: '#0284c7', s: '#e0f2fe', body: d.symptoms },
    { t: 'Treatment', i: 'medical-bag', c: '#dc2626', s: '#fee2e2', body: d.treatment },
    { t: 'Prevention', i: 'shield-check-outline', c: '#16a34a', s: '#dcfce7', body: d.prevention },
  ];
  return (
    <Screen>
      <BackHeader title={d.name} subtitle={`${d.bangla} · ${d.crop}`} />
      <View className="overflow-hidden rounded-[28px]">
        <Image source={d.image} resizeMode="cover" style={{ width: '100%', height: 190 }} />
        <Chip compact style={{ position: 'absolute', bottom: 14, left: 14, backgroundColor: 'rgba(10,46,31,0.82)' }} textStyle={{ color: '#ffffff', fontWeight: '800' }}>{d.name} on {d.crop}</Chip>
      </View>
      <Hero>
        <View className="flex-row items-center gap-4">
          <IconBadge icon={d.icon} color="#ffffff" soft="rgba(255,255,255,0.18)" size={64} />
          <View className="flex-1 gap-2">
            <Chip compact style={{ backgroundColor: d.color, alignSelf: 'flex-start' }} textStyle={{ color: '#fff', fontWeight: '800' }}>{d.severity} risk in Sylhet now</Chip>
            <Text className="text-mint">Humid nights this week favour spread. Act within 24–48 hours for best control.</Text>
          </View>
        </View>
      </Hero>
      {blocks.map((b) => (
        <Card key={b.t} mode="elevated" className="rounded-3xl bg-white" elevation={1}>
          <Card.Content className="gap-3 p-5">
            <View className="flex-row items-center gap-3">
              <IconBadge icon={b.i} color={b.c} soft={b.s} size={46} />
              <Text className="text-lg font-extrabold text-ink">{b.t}</Text>
            </View>
            <Text className="leading-6 text-muted">{b.body}</Text>
          </Card.Content>
        </Card>
      ))}
      <Button mode="contained" icon="bell-plus-outline" contentStyle={{ height: 52 }} className="rounded-2xl">Set spray reminder</Button>
      <Button mode="outlined" icon="phone-outline" contentStyle={{ height: 50 }} className="rounded-2xl">Ask agriculture officer</Button>
    </Screen>
  );
}
