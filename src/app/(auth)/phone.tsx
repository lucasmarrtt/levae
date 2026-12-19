
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Keyboard,
  Pressable,
  TextInput,
  View,
  type TextInputInstance,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { EZ } from '@/components/motion';
import { Icon, type IconName } from '@/components/ui/icon';
import { Press } from '@/components/ui/press';
import { font, T } from '@/components/ui/text';
import { AuthBody, AuthFrame } from '@/features/auth/frame';
import { Rise, useFocusActive } from '@/features/auth/motion';
import { ProgressHeader } from '@/features/auth/parts';
import { phoneFmt } from '@/lib/format';
import { AuthError, auth } from '@/services/auth';
import { toast } from '@/store/ui';
import { useTheme } from '@/theme/ThemeProvider';

const SOCIAL: { label: string; icon?: IconName }[] = [
  { label: 'Apple', icon: 'phone_iphone' },
  { label: 'Google' },
  { label: 'Email', icon: 'mail' },
];

function digitsOf(text: string) {
  let d = text.replace(/\D/g, '');

  if (d.length > 10 && d[0] === '1') {
    d = d.slice(1);
  }

  return d.slice(0, 10);
}

export default function PhoneScreen() {
  const router = useRouter();
  const { c } = useTheme();
  const on = useFocusActive();

  const input = useRef<TextInputInstance>(null);

  const [digits, setDigits] = useState('');
  const [focus, setFocus] = useState(false);
  const [sending, setSending] = useState(false);

  const ok = digits.length === 10;

  const next = async () => {
    if (!ok || sending) return;

    Keyboard.dismiss();
    setSending(true);

    try {
      await auth().startVerification(digits);

      router.push({
        pathname: '/otp',
        params: { phone: digits },
      });
    } catch (err) {
      toast(
        "Couldn't send a code",
        err instanceof AuthError ? err.message : 'Please try again.',
        'error',
      );
    } finally {
      setSending(false);
    }
  };

  const social = () => {
    Keyboard.dismiss();

    if (!auth().social) {
      toast(
        'Use your phone number',
        "Apple, Google and email sign-in aren't set up yet",
        'info',
      );
      return;
    }

    router.push({
      pathname: '/name',
      params: { first: 'Maya', last: 'Chen' },
    });
  };

  return (
    <AuthFrame>
      <AuthBody bottom={30}>
        <ProgressHeader
          on={on}
          fill={[1, 0, 0]}
          delays={[250, 250, 250]}
          label="1/3"
        />

        <Rise
          on={on}
          delay={80}
          style={{ marginTop: 34, gap: 10 }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: c.accent,
              }}
            />

            <T w="b7" s={11.5} ls={0.12} upper color={c.accentText}>
              Welcome to Kerb
            </T>
          </View>

          <T
            w="d8"
            s={34}
            lh={1.02}
            ls={-0.035}
            accessibilityRole="header"
          >
            {"What's your\nphone number?"}
          </T>

          <T w="b5" s={15} lh={1.5} color={c.text2}>
            We'll text you a code to keep your account secure.
          </T>
        </Rise>

        <Rise
          on={on}
          delay={160}
          style={{ marginTop: 28, height: 70 }}
        >
          {/* box-shadow: 0 0 0 5px var(--accent-soft) while focused */}

          <Animated.View
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: -5,
              left: -5,
              right: -5,
              bottom: -5,
              borderRadius: 27,
              backgroundColor: c.accentSoft,
              opacity: focus ? 1 : 0,
              transitionProperty: 'opacity',
              transitionDuration: 300,
            }}
          />

          <Animated.View
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              borderRadius: 22,
              borderWidth: 2,
              borderColor: focus ? c.text1 : 'rgba(0,0,0,0)',
              backgroundColor: c.surface2,
              transitionProperty: 'borderColor',
              transitionDuration: 250,
            }}
          >
            <Pressable
              onPress={() => input.current?.focus()}
              accessibilityRole="button"
              accessibilityLabel="Country code: United States, plus 1"
              style={{
                alignSelf: 'stretch',
                paddingLeft: 18,
                paddingRight: 12,
                borderRightWidth: 1,
                borderRightColor: c.lineStrong,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <View style={{ gap: 1 }}>
                <T w="b7" s={11} ls={0.06} color={c.text3}>
                  US
                </T>

                <T w="b7" s={17}>
                  +1
                </T>
              </View>

              <Icon name="expand_more" size={18} color={c.text3} />
            </Pressable>

            <TextInput
              ref={input}
              value={phoneFmt(digits)}
              onChangeText={(t) => setDigits(digitsOf(t))}
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
              onSubmitEditing={next}
              placeholder="(415) 555-0132"
              placeholderTextColor={c.text3}
              keyboardType="phone-pad"
              inputMode="tel"
              textContentType="telephoneNumber"
              autoComplete="tel-national"
              returnKeyType="done"
              selectionColor={c.text1}
              cursorColor={c.text1}
              maxFontSizeMultiplier={1.2}
              accessibilityLabel="Mobile number"
              style={[
                font('b6', 21),
                {
                  flex: 1,
                  minWidth: 0,
                  alignSelf: 'stretch',
                  paddingHorizontal: 14,
                  paddingVertical: 0,
                  letterSpacing: 0.02 * 21,
                  fontVariant: ['tabular-nums'],
                  color: c.text1,
                  includeFontPadding: false,
                },
              ]}
            />

            <Animated.View
              style={{
                width: 30,
                height: 30,
                marginRight: 16,
                borderRadius: 15,
                backgroundColor: c.ok,
                alignItems: 'center',
                justifyContent: 'center',
                transform: [{ scale: ok ? 1 : 0 }],
                transitionProperty: 'transform',
                transitionDuration: 420,
                transitionTimingFunction: EZ.pop,
              }}
            >
              <Icon name="check" size={18} weight={700} color="#FFFFFF" />
            </Animated.View>
          </Animated.View>
        </Rise>

        <Rise
          on={on}
          delay={200}
          style={{ marginTop: 10, paddingHorizontal: 4 }}
        >
          <Animated.Text
            maxFontSizeMultiplier={1.3}
            accessibilityLiveRegion="polite"
            style={[
              font('b5', 13),
              {
                color: ok ? c.ok : c.text3,
                transitionProperty: 'color',
                transitionDuration: 250,
              },
            ]}
          >
            {ok
              ? 'Looks good - tap Continue for your code'
              : 'US numbers only in this prototype'}
          </Animated.Text>
        </Rise>

        <Rise on={on} delay={240} style={{ marginTop: 22 }}>
          <Press
            onPress={next}
            scale={0.98}
            haptic={ok ? 'medium' : 'light'}
            accessibilityRole="button"
            accessibilityLabel="Continue"
            accessibilityState={{ disabled: !ok }}
            style={{ borderRadius: 30 }}
          >
            <Animated.View
              style={{
                height: 60,
                paddingLeft: 22,
                paddingRight: 8,
                borderRadius: 30,
                backgroundColor: ok ? c.inv : c.surface2,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                transitionProperty: 'backgroundColor',
                transitionDuration: 300,
              }}
            >
              <Animated.Text
                maxFontSizeMultiplier={1.3}
                style={[
                  font('b7', 17),
                  {
                    color: ok ? c.invInk : c.text3,
                    transitionProperty: 'color',
                    transitionDuration: 300,
                  },
                ]}
              >
                {sending ? 'Sending code...' : 'Continue'}
              </Animated.Text>

              <Animated.View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: ok ? c.accent : c.surface3,
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: [
                    { translateX: ok ? 0 : -4 },
                    { rotate: ok ? '0deg' : '-30deg' },
                  ],
                  transitionProperty: ['transform', 'backgroundColor'],
                  transitionDuration: [420, 300],
                  transitionTimingFunction: [EZ.spring, 'ease'],
                }}
              >
                <Icon
                  name="arrow_forward"
                  size={22}
                  color={ok ? c.accentInk : c.text3}
                />
              </Animated.View>
            </Animated.View>
          </Press>
        </Rise>

        <Rise
          on={on}
          delay={300}
          style={{
            marginTop: 26,
            marginBottom: 16,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <View style={{ flex: 1, height: 1, backgroundColor: c.line }} />

          <T w="b6" s={12} color={c.text3}>
            or continue with
          </T>

          <View style={{ flex: 1, height: 1, backgroundColor: c.line }} />
        </Rise>

        <Rise
          on={on}
          delay={360}
          style={{ flexDirection: 'row', gap: 10 }}
        >
          {SOCIAL.map((s) => (
            <View key={s.label} style={{ flex: 1, minWidth: 0 }}>
              <Press
                onPress={social}
                accessibilityRole="button"
                accessibilityLabel={`Continue with ${s.label}`}
                style={{
                  height: 56,
                  borderRadius: 18,
                  borderWidth: 1,
                  borderColor: c.lineStrong,
                  backgroundColor: c.bg,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                {s.icon ? (
                  <Icon
                    name={s.icon}
                    size={20}
                    fill={s.icon === 'phone_iphone'}
                  />
                ) : (
                  <T w="d8" s={17}>
                    G
                  </T>
                )}

                <T w="b6" s={14} numberOfLines={1}>
                  {s.label}
                </T>
              </Press>
            </View>
          ))}
        </Rise>

        <View style={{ flexGrow: 1, minHeight: 20 }} />

        <Rise
          on={on}
          delay={420}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            paddingVertical: 14,
            paddingHorizontal: 16,
            borderRadius: 18,
            backgroundColor: c.surface2,
          }}
        >
          <View
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor: c.bg,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="shield_lock" size={21} fill color={c.accentText} />
          </View>

          <T w="b5" s={12.5} lh={1.45} color={c.text2} style={{ flex: 1 }}>
            Your number stays private. Drivers and couriers only ever see a
            masked line.
          </T>
        </Rise>

        <Rise on={on} delay={460} style={{ marginTop: 12 }}>
          <T w="b5" s={11.5} lh={1.5} center color={c.text3}>
            Msg & data rates may apply. By continuing you agree to receive SMS
            from Kerb.
          </T>
        </Rise>
      </AuthBody>
    </AuthFrame>
  );
}
