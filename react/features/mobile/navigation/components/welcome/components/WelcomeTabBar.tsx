import React from 'react';
import { Pressable, StyleProp, Text, View, ViewStyle, TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { modernNative } from '../../../../../base/ui/Tokens';

/**
 * Geometry of the floating capsule (dp).
 */
const TAB_BAR_HEIGHT = 72;
const TAB_BAR_MARGIN = 12;
const TAB_BAR_RADIUS = 28;

/**
 * The single - and only - background of the bottom navigation.
 *
 * React Navigation's own BottomTabBar paints extra layers (its background
 * view, the active indicator, item backgrounds) that cannot be fully
 * suppressed through styles. This component replaces it entirely through the
 * navigator's `tabBar` prop, so the whole bar is exactly one translucent
 * capsule with icons and labels floating directly on it.
 */
const capsuleStyle = {
    position: 'absolute',
    left: TAB_BAR_MARGIN,
    right: TAB_BAR_MARGIN,
    height: TAB_BAR_HEIGHT,
    borderRadius: TAB_BAR_RADIUS,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderWidth: 1,
    borderColor: 'rgba(229, 230, 235, 0.9)',
    elevation: 6,
    shadowColor: '#1F2329',
    shadowOffset: {
        height: 4,
        width: 0
    },
    shadowOpacity: 0.12,
    shadowRadius: 12
} as ViewStyle;

/**
 * Horizontal row inside the capsule. Transparent: the capsule above is the
 * one and only background.
 */
const rowStyle = {
    backgroundColor: 'transparent',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0,
    elevation: 0,
    shadowOpacity: 0
} as ViewStyle;

/**
 * A single tab. Transparent at all times; the selected state is expressed by
 * color only. No background, pill, indicator or divider is ever drawn.
 */
const tabStyle = {
    backgroundColor: 'transparent',
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    paddingVertical: 0
} as ViewStyle;

/**
 * Label under the icon. Transparent, single line.
 */
const labelStyle: TextStyle = {
    backgroundColor: 'transparent',
    fontSize: 11,
    lineHeight: 14,
    marginTop: 4
};

export { TAB_BAR_HEIGHT, TAB_BAR_MARGIN };

/**
 * A fully custom bottom tab bar: one translucent floating capsule, nothing
 * painted inside it apart from the icons and labels.
 *
 * @param {BottomTabBarProps} props - The props handed over by the bottom tab
 * navigator to a custom `tabBar` renderer.
 * @returns {ReactElement}
 */
export default function WelcomeTabBar({ descriptors, insets, navigation, state }: BottomTabBarProps) {
    // Prefer the navigator-provided insets (they already account for the
    // safe area provider), fall back to the hook if absent.
    const hookInsets = useSafeAreaInsets();
    const bottomInset = insets?.bottom ?? hookInsets.bottom;

    return (
        <View
            pointerEvents = 'box-none'
            style = { [
                capsuleStyle,
                { bottom: bottomInset + TAB_BAR_MARGIN }
            ] as StyleProp<ViewStyle> }>
            <View
                pointerEvents = 'box-none'
                style = { rowStyle }>
                { state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const focused = state.index === index;
                    const color = focused ? modernNative.color.primary : modernNative.color.textMuted;
                    const label = options.tabBarLabel ?? options.title ?? route.name;

                    const onPress = () => {
                        // Mirrors what the default bar does: emit tabPress (the
                        // Screen-level `listeners` react to it) and navigate
                        // unless the event was prevented or already focused.
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true
                        });

                        if (!focused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key
                        });
                    };

                    return (
                        <Pressable
                            accessibilityLabel = { options.tabBarAccessibilityLabel
                                ?? (typeof label === 'string' ? label : undefined) }
                            accessibilityRole = 'button'
                            accessibilityState = { focused ? { selected: true } : {} }
                            android_ripple = { null }
                            key = { route.key }
                            onLongPress = { onLongPress }
                            onPress = { onPress }
                            style = { tabStyle as StyleProp<ViewStyle> }>
                            { options.tabBarIcon?.({ focused, color, size: 22 }) }
                            { typeof label === 'string' && (
                                <Text
                                    numberOfLines = { 1 }
                                    style = { [ labelStyle, { color } ] as StyleProp<TextStyle> }>
                                    { label }
                                </Text>
                            ) }
                        </Pressable>
                    );
                }) }
            </View>
        </View>
    );
}
