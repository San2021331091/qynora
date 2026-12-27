import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Card, Chip, Heading, Hero, Icon, IconBadge, Screen, SectionHeader, useWide } from '../../src/components/ui';
import { diseases, tips } from '../../src/data/agri';
import { palette } from '../../src/theme';

export default function Advisory() {
  const router = useRouter(); const { tablet } = useWide();
  return (
    <Screen tabs>
      <Heading eyebrow="Krishi poramorsho" title="Advisory" subtitle="Expert tips, disease guides & seasonal advice" />
      <Pressable onPress={() => router.push('/detect')} accessibilityLabel="Open Crop Doctor AI plant disease detection">
        <Hero>
          <View className="flex-row items-center gap-4">
            <IconBadge icon="doctor" color="#ffffff" soft="rgba(255,255,255,0.18)" size={58} />
            <View className="flex-1 gap-1">
              <View className="flex-row items-center gap-2">
                <Text className="text-xl font-extrabold text-white">Crop Doctor AI</Text>
                <View className="rounded-full px-2 py-0.5" style={{ backgroundColor: palette.saffron }}><Text className="text-[10px] font-extrabold text-white">NEW · ML</Text></View>
              </View>
              <Text className="text-mint">Leaf photo pathan, rog shonakto korun — AI plant disease detection in seconds.</Text>
            </View>
            <Icon name="camera-outline" size={30} color="#fbbf24" />
          </View>
          <View className="mt-4 flex-row items-center gap-2 self-start rounded-full bg-white px-4 py-2">
            <Icon name="stethoscope" size={16} color={palette.forest} />
            <Text className="text-sm font-extrabold" style={{ color: palette.forest }}>Diagnose a leaf now</Text>
            <Icon name="arrow-right" size={16} color={palette.forest} />
          </View>
        </Hero>
      </Pressable>
      <View className="flex-row flex-wrap gap-3">
        {[
          { t:'Disease & Pest', i:'bug', c:'#dc2626', s:'#fee2e2', r:'/diseases' },
          { t:'Fertilizer Calc', i:'calculator-variant', c:palette.violet, s:'#ede9fe', r:'/fertilizer' },
          { t:'Irrigation', i:'water', c:palette.sky, s:'#e0f2fe', r:'/irrigation' },
          { t:'Crop Calendar', i:'calendar-month', c:palette.coral, s:'#ffedd5', r:'/(tabs)/calendar' },
        ].map((x) => (
          <Pressable key={x.t} onPress={() => router.push(x.r as any)} style={{ width: tablet ? '23.5%' : '47.5%' }}>
            <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
              <Card.Content className="items-center gap-2 p-4">
                <IconBadge icon={x.i} color={x.c} soft={x.s} size={52} />
                <Text className="text-center text-sm font-extrabold text-ink">{x.t}</Text>
              </Card.Content>
            </Card>
          </Pressable>
        ))}
      </View>
      <SectionHeader title="Disease alerts near you" action="All diseases" onAction={() => router.push('/diseases')} />
      {diseases.slice(0, 2).map((d) => (
        <Pressable key={d.id} onPress={() => router.push(`/disease/${d.id}`)}>
          <Card mode="elevated" className="rounded-3xl bg-white" elevation={1}>
            <Card.Content className="flex-row items-center gap-3 p-4">
              <IconBadge icon={d.icon} color={d.color} soft={d.soft} size={52} />
              <View className="flex-1">
                <Text className="font-extrabold text-ink">{d.name} · {d.crop}</Text>
                <Text className="text-sm text-muted" numberOfLines={2}>{d.symptoms}</Text>
              </View>
              <Chip compact style={{ backgroundColor: d.soft }} textStyle={{ color: d.color, fontWeight: '800' }}>{d.severity}</Chip>
            </Card.Content>
          </Card>
        </Pressable>
      ))}
      <SectionHeader title="Farming tips" />
      <View className="flex-row flex-wrap gap-3">
        {tips.map((t) => (
          <Card key={t.id} mode="elevated" className="rounded-3xl bg-white" elevation={1} style={{ width: tablet ? '48.5%' : '100%' }}>
            <Card.Content className="gap-3 p-5">
              <View className="flex-row items-center justify-between">
                <IconBadge icon={t.icon} color={t.color} soft={t.soft} size={46} />
                <Chip compact style={{ backgroundColor: t.soft }} textStyle={{ color: t.color, fontWeight: '800' }}>{t.tag}</Chip>
              </View>
              <Text className="text-base font-extrabold leading-6 text-ink">{t.title}</Text>
              <Text className="text-sm leading-5 text-muted">{t.body}</Text>
              <Text className="text-xs font-bold text-muted">{t.mins} min read</Text>
            </Card.Content>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
