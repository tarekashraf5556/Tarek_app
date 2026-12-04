import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { TariqLogo } from '@/components/tariq-logo';
import { Card } from '@/components/ui';
import { spacing, useColors } from '@/constants/theme';

export default function AboutScreen() {
  const colors = useColors();
  return (
    <Screen>
      <View style={styles.hero}>
        <TariqLogo size={96} />
        <Text style={[styles.name, { color: colors.goldSoft }]}>طارق</Text>
        <Text style={[styles.tag, { color: colors.muted }]}>الآلة الحاسبة</Text>
      </View>

      <Card>
        <Text style={[styles.cardTitle, { color: colors.text }]}>عن التطبيق</Text>
        <Text style={[styles.body, { color: colors.muted }]}>
          آلة حاسبة سريعة وبسيطة بواجهة عربية، تعمل بدون إنترنت ولا تجمع أي بيانات.
        </Text>
      </Card>

      <Card>
        <Text style={[styles.cardTitle, { color: colors.text }]}>المميزات</Text>
        <Text style={[styles.body, { color: colors.muted }]}>• جمع وطرح وضرب وقسمة</Text>
        <Text style={[styles.body, { color: colors.muted }]}>• نسبة مئوية وتغيير الإشارة</Text>
        <Text style={[styles.body, { color: colors.muted }]}>• نتيجة فورية أثناء الكتابة</Text>
        <Text style={[styles.body, { color: colors.muted }]}>• حذف آخر رقم ومسح الكل</Text>
      </Card>

      <Card>
        <Text style={[styles.cardTitle, { color: colors.text }]}>الإصدار</Text>
        <Text style={[styles.body, { color: colors.muted }]}>1.0.0</Text>
      </Card>

      <Text style={[styles.foot, { color: colors.muted }]}>صُنع بواسطة طارق</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.lg },
  name: { fontSize: 30, fontWeight: '900', letterSpacing: 0.5 },
  tag: { fontSize: 13, letterSpacing: 2 },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: spacing.sm },
  body: { fontSize: 14, lineHeight: 22 },
  foot: { textAlign: 'center', fontSize: 11, letterSpacing: 1, marginTop: spacing.md },
});
