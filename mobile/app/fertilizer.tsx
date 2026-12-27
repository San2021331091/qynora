import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button, Card, Chip, BackHeader, Hero, Icon, IconBadge, Screen, SegmentedButtons } from '../src/components/ui';
import { crops } from '../src/data/agri';
import { palette } from '../src/theme';

const dose: Record<string, { urea: number; tsp: number; mop: number; note: string }> = {
  'boro-rice': { urea: 75, tsp: 45, mop: 35, note: 'Split urea in 3 doses: basal, tillering, panicle initiation.' },
  potato: { urea: 95, tsp: 60, mop: 70, note: 'Apply half urea at planting, rest at earthing-up.' },
  tomato: { urea: 80, tsp: 55, mop: 50, note: 'Side-dress after first fruit set for better size.' },
  chilli: { urea: 65, tsp: 40, mop: 45, note: 'Light frequent doses; excess nitrogen drops flowers.' },
  mustard: { urea: 55, tsp: 35, mop: 25, note: 'Add gypsum 40 kg/acre for oil content.' },
};

export default function Fertilizer() {
  const [cropId, setCropId] = useState('boro-rice');
  const [acre, setAcre] = useState(1.8);
  const d = dose[cropId];
  const rows = [
    { name: 'Urea', icon: 'flask-outline', color: palette.sky, soft: '#e0f2fe', kg: d.urea * acre, price: 27 },
    { name: 'TSP', icon: 'flask', color: '#0f766e', soft: '#ccfbf1', kg: d.tsp * acre, price: 29 },
    { name: 'MoP (Potash)', icon: 'flask-plus-outline', color: palette.violet, soft: '#ede9fe', kg: d.mop * acre, price: 31 },
  ];
  const total = rows.reduce((a, r) => a + r.kg * r.price, 0);
  return (
    <Screen>
      <BackHeader title="Fertilizer Calculator" subtitle="Right dose, no waste — BRRI/BARI recommendation" />
      <Text className="font-extrabold text-ink">Select crop</Text>
      <View className="flex-row flex-wrap gap-2">
        {crops.map((c) => (
          <Chip key={c.id} selected={cropId === c.id} icon={c.icon} onPress={() => setCropId(c.id)}
            style={{ backgroundColor: cropId === c.id ? '#dcfce7' : '#ffffff' }}>{c.name}</Chip>
        ))}
      </View>
      <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
        <Card.Content className="gap-4 p-5">
          <View className="flex-row items-center justify-between">
            <Text className="font-extrabold text-ink">Land size</Text>
            <Text className="text-lg font-extrabold text-leaf">{acre.toFixed(1)} acre</Text>
          </View>
          <SegmentedButtons value={String(acre)} onValueChange={(v) => setAcre(Number(v))}
            buttons={[0.5, 1, 1.8, 3].map((a) => ({ value: String(a), label: `${a}` }))} />
          <View className="flex-row items-center justify-between">
            <Pressable onPress={() => setAcre(Math.max(0.1, +(acre - 0.1).toFixed(1)))} className="h-11 w-11 items-center justify-center rounded-full bg-chalk"><Icon name="minus" color={palette.ink} /></Pressable>
            <Text className="text-sm text-muted">Adjust by 0.1 acre</Text>
            <Pressable onPress={() => setAcre(+(acre + 0.1).toFixed(1))} className="h-11 w-11 items-center justify-center rounded-full bg-mint"><Icon name="plus" color={palette.leaf} /></Pressable>
          </View>
        </Card.Content>
      </Card>
      {rows.map((r) => (
        <Card key={r.name} mode="elevated" className="rounded-3xl bg-white" elevation={1}>
          <Card.Content className="flex-row items-center gap-3 p-4">
            <IconBadge icon={r.icon} color={r.color} soft={r.soft} size={52} />
            <View className="flex-1">
              <Text className="font-extrabold text-ink">{r.name}</Text>
              <Text className="text-sm text-muted">৳{r.price}/kg · {(r.kg / 50).toFixed(1)} bags</Text>
            </View>
            <View className="items-end">
              <Text className="text-xl font-extrabold text-ink">{Math.round(r.kg)} kg</Text>
              <Text className="text-sm font-bold text-leaf">৳{Math.round(r.kg * r.price).toLocaleString('en-IN')}</Text>
            </View>
          </Card.Content>
        </Card>
      ))}
      <Hero>
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-sm font-bold uppercase tracking-widest text-sprout">Total cost</Text>
            <Text className="text-4xl font-extrabold text-white">৳{Math.round(total).toLocaleString('en-IN')}</Text>
          </View>
          <Icon name="calculator-variant" size={48} color="#fbbf24" />
        </View>
        <Text className="mt-3 text-mint">{d.note}</Text>
      </Hero>
      <Button mode="contained" icon="bell-plus-outline" contentStyle={{ height: 52 }} className="rounded-2xl">Save & set reminder</Button>
    </Screen>
  );
}
