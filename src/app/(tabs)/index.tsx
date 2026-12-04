import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TariqLogo } from '@/components/tariq-logo';
import { spacing, useColors } from '@/constants/theme';
import { evaluate, formatNumber, pretty } from '@/lib/calculator';

type KeyKind = 'num' | 'op' | 'fn' | 'eq' | 'clear';

type KeyDef = {
  label: string;
  kind: KeyKind;
  flex?: number;
  onPress: () => void;
  a11y: string;
};

export default function CalculatorScreen() {
  const colors = useColors();
  const [expr, setExpr] = useState('');
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [error, setError] = useState(false);

  const live = useMemo(() => {
    if (!expr) return null;
    return evaluate(expr);
  }, [expr]);

  const display = useMemo(() => {
    if (error) return 'خطأ في التعبير';
    if (justEvaluated) return expr ? pretty(expr) : '0';
    if (live !== null) return formatNumber(live);
    return expr ? pretty(expr) : '0';
  }, [error, expr, justEvaluated, live]);

  const inputNum = useCallback(
    (d: string) => {
      setError(false);
      setExpr((prev) => {
        const base = justEvaluated ? '' : prev;
        if (d === '0' && base === '0') return base;
        if (base === '0') return d;
        return base + d;
      });
      setJustEvaluated(false);
    },
    [justEvaluated],
  );

  const inputDot = useCallback(() => {
    setError(false);
    setExpr((prev) => {
      const base = justEvaluated ? '' : prev;
      const seg = base.match(/[0-9.]*$/)?.[0] ?? '';
      if (seg.includes('.')) return base;
      return seg === '' ? `${base}0.` : `${base}.`;
    });
    setJustEvaluated(false);
  }, [justEvaluated]);

  const inputOp = useCallback(
    (op: string) => {
      setError(false);
      setExpr((prev) => {
        if (!prev) return op === '-' ? '-' : prev;
        const last = prev.slice(-1);
        if ('+-*/'.includes(last)) {
          if (op === '-' && (last === '*' || last === '/')) return prev + '-';
          return prev.slice(0, -1) + op;
        }
        return prev + op;
      });
      setJustEvaluated(false);
    },
    [],
  );

  const clearAll = useCallback(() => {
    setExpr('');
    setJustEvaluated(false);
    setError(false);
  }, []);

  const backspace = useCallback(() => {
    setError(false);
    if (justEvaluated) {
      setExpr('');
      setJustEvaluated(false);
      return;
    }
    setExpr((prev) => prev.slice(0, -1));
  }, [justEvaluated]);

  const percent = useCallback(() => {
    setError(false);
    setJustEvaluated(false);
    setExpr((prev) => {
      const m = prev.match(/([0-9.]+)$/);
      if (!m) return prev;
      const num = Number(m[1]);
      if (!Number.isFinite(num)) return prev;
      return prev.slice(0, prev.length - m[1].length) + String(num / 100);
    });
  }, []);

  const toggleSign = useCallback(() => {
    setError(false);
    setJustEvaluated(false);
    setExpr((prev) => {
      const m = prev.match(/([0-9.]+)$/);
      if (!m) return prev;
      const start = prev.length - m[1].length;
      const before = prev.slice(0, start);
      const prevChar = before.slice(-1);
      if (prevChar === '-' && (before.length === 1 || '+-*/'.includes(before.slice(-2, -1)))) {
        return before.slice(0, -1) + m[1];
      }
      return `${before}-${m[1]}`;
    });
  }, []);

  const equals = useCallback(() => {
    if (!expr) return;
    const value = evaluate(expr);
    if (value === null) {
      setError(true);
      return;
    }
    setError(false);
    setExpr(formatNumber(value));
    setJustEvaluated(true);
  }, [expr]);

  const rows: KeyDef[][] = useMemo(
    () => [
      [
        { label: 'AC', kind: 'clear', onPress: clearAll, a11y: 'مسح الكل' },
        { label: '⌫', kind: 'fn', onPress: backspace, a11y: 'حذف' },
        { label: '%', kind: 'fn', onPress: percent, a11y: 'نسبة مئوية' },
        { label: '÷', kind: 'op', onPress: () => inputOp('/'), a11y: 'قسمة' },
      ],
      [
        { label: '7', kind: 'num', onPress: () => inputNum('7'), a11y: 'سبعة' },
        { label: '8', kind: 'num', onPress: () => inputNum('8'), a11y: 'ثمانية' },
        { label: '9', kind: 'num', onPress: () => inputNum('9'), a11y: 'تسعة' },
        { label: '×', kind: 'op', onPress: () => inputOp('*'), a11y: 'ضرب' },
      ],
      [
        { label: '4', kind: 'num', onPress: () => inputNum('4'), a11y: 'أربعة' },
        { label: '5', kind: 'num', onPress: () => inputNum('5'), a11y: 'خمسة' },
        { label: '6', kind: 'num', onPress: () => inputNum('6'), a11y: 'ستة' },
        { label: '−', kind: 'op', onPress: () => inputOp('-'), a11y: 'طرح' },
      ],
      [
        { label: '1', kind: 'num', onPress: () => inputNum('1'), a11y: 'واحد' },
        { label: '2', kind: 'num', onPress: () => inputNum('2'), a11y: 'اثنان' },
        { label: '3', kind: 'num', onPress: () => inputNum('3'), a11y: 'ثلاثة' },
        { label: '+', kind: 'op', onPress: () => inputOp('+'), a11y: 'جمع' },
      ],
      [
        { label: '±', kind: 'fn', onPress: toggleSign, a11y: 'تغيير الإشارة' },
        { label: '0', kind: 'num', flex: 2, onPress: () => inputNum('0'), a11y: 'صفر' },
        { label: '.', kind: 'num', onPress: inputDot, a11y: 'فاصلة عشرية' },
        { label: '=', kind: 'eq', onPress: equals, a11y: 'يساوي' },
      ],
    ],
    [backspace, clearAll, equals, inputDot, inputNum, inputOp, percent, toggleSign],
  );

  const keyColor = (kind: KeyKind) => {
    if (kind === 'eq') return colors.gold;
    if (kind === 'op') return colors.teal;
    if (kind === 'clear') return colors.danger;
    if (kind === 'fn') return colors.goldSoft;
    return colors.text;
  };

  const keyBg = (kind: KeyKind) => (kind === 'eq' ? colors.gold : colors.key);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.inner}>
        {/* Header / brand */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TariqLogo size={58} />
          <View style={styles.brand}>
            <Text style={[styles.brandName, { color: colors.goldSoft }]}>طارق</Text>
            <Text style={[styles.brandSub, { color: colors.muted }]}>الآلة الحاسبة</Text>
          </View>
        </View>

        {/* Display */}
        <View
          style={[
            styles.display,
            { backgroundColor: colors.display, borderColor: colors.border },
          ]}>
          <Text
            numberOfLines={1}
            style={[styles.expr, { color: colors.muted }]}>
            {expr ? pretty(expr) : ' '}
          </Text>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.4}
            style={[
              styles.result,
              { color: error ? colors.danger : colors.text },
              error && styles.resultError,
            ]}>
            {display}
          </Text>
        </View>

        {/* Keypad */}
        <View style={styles.pad}>
          {rows.map((row, rowIndex) => (
            <View key={`row-${rowIndex}`} style={styles.row}>
              {row.map((key) => (
                <Pressable
                  key={key.label}
                  accessibilityRole="button"
                  accessibilityLabel={key.a11y}
                  onPress={key.onPress}
                  style={({ pressed }) => [
                    styles.key,
                    {
                      flex: key.flex ?? 1,
                      backgroundColor: keyBg(key.kind),
                      borderColor: key.kind === 'eq' ? colors.gold : colors.border,
                    },
                    pressed && { backgroundColor: key.kind === 'eq' ? colors.goldSoft : colors.keyPressed, transform: [{ scale: 0.96 }] },
                  ]}>
                  <Text
                    allowFontScaling={false}
                    style={[
                      styles.keyLabel,
                      { color: keyColor(key.kind) },
                      key.kind === 'op' && styles.keyOp,
                      key.kind === 'eq' && styles.keyEq,
                      key.kind === 'clear' && styles.keyClear,
                    ]}>
                    {key.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          ))}
        </View>

        <Text style={[styles.foot, { color: colors.muted }]}>صُنع بواسطة طارق</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: spacing.md, paddingTop: spacing.sm, paddingBottom: spacing.sm },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  brand: { flex: 1, gap: 2 },
  brandName: { fontSize: 26, fontWeight: '900', letterSpacing: 0.5 },
  brandSub: { fontSize: 12, letterSpacing: 2, fontWeight: '500' },
  display: {
    marginTop: spacing.md,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 118,
    justifyContent: 'flex-end',
  },
  expr: {
    fontSize: 15,
    textAlign: 'left',
    writingDirection: 'ltr',
    minHeight: 20,
  },
  result: {
    fontSize: 44,
    fontWeight: '700',
    textAlign: 'left',
    writingDirection: 'ltr',
    marginTop: 6,
  },
  resultError: { fontSize: 26 },
  pad: { flex: 1, marginTop: spacing.md, gap: 10 },
  row: { flex: 1, flexDirection: 'row', gap: 10 },
  key: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
    borderWidth: StyleSheet.hairlineWidth,
  },
  keyLabel: { fontSize: 22, fontWeight: '600' },
  keyOp: { fontSize: 24, fontWeight: '700' },
  keyEq: { fontSize: 26, fontWeight: '800', color: '#1A1206' },
  keyClear: { fontSize: 19, fontWeight: '700' },
  foot: { textAlign: 'center', fontSize: 11, letterSpacing: 1, marginTop: spacing.sm },
});
