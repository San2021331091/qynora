import { Text, View } from 'react-native';
import { Card, Chip, BackHeader, IconBadge, Screen } from '../src/components/ui';
import { alerts } from '../src/data/agri';

export default function Notifications() {
  return (
    <Screen>
      <BackHeader title="Notifications" subtitle="Weather, disease & price alerts" />
      {alerts.map((a) => (
        <Card key={a.id} mode="elevated" className="rounded-3xl bg-white" elevation={1} style={a.unread ? { borderWidth: 1.5, borderColor: '#bbf7d0' } : undefined}>
          <Card.Content className="flex-row gap-3 p-5">
            <IconBadge icon={a.icon} color={a.color} soft={a.soft} size={52} />
            <View className="flex-1 gap-1">
              <View className="flex-row items-start justify-between gap-2">
                <Text className="flex-1 font-extrabold text-ink">{a.title}</Text>
                {a.unread ? <View className="mt-1 h-2.5 w-2.5 rounded-full bg-leaf" /> : null}
              </View>
              <Text className="text-sm leading-5 text-muted">{a.body}</Text>
              <Text className="text-xs font-bold text-muted">{a.time}</Text>
            </View>
          </Card.Content>
        </Card>
      ))}
      <Chip icon="check-all" style={{ alignSelf: 'center', backgroundColor: '#dcfce7' }}>Mark all as read</Chip>
    </Screen>
  );
}
