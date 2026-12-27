import React from 'react';

import { IconCalendar, IconGear, IconRestore } from '../base/icons/svg';
import { modernNative } from '../base/ui/Tokens';

import TabIcon from './components/TabIcon';

/**
 * Colors of the bottom navigation. Kept for callers that need the palette;
 * the bar itself (WelcomeTabBar) applies them to the icon and label only -
 * never to a background.
 */
export const ACTIVE_TAB_COLOR = modernNative.color.primary;
export const INACTIVE_TAB_COLOR = modernNative.color.textMuted;

/**
 * Icon renderers consumed through each Screen's `options.tabBarIcon` by the
 * fully custom {@code WelcomeTabBar}. No bar styling lives here anymore: the
 * library's own tab bar (its background view, active indicator, item
 * backgrounds) is not rendered at all, so none of those options apply.
 */
export const recentListTabBarOptions = {
    tabBarIcon: ({ focused }: { focused: boolean; }) => (
        <TabIcon
            focused = { focused }
            src = { IconRestore } />
    )
};

export const calendarListTabBarOptions = {
    tabBarIcon: ({ focused }: { focused: boolean; }) => (
        <TabIcon
            focused = { focused }
            src = { IconCalendar } />
    )
};

export const settingsTabBarOptions = {
    tabBarIcon: ({ focused }: { focused: boolean; }) => (
        <TabIcon
            focused = { focused }
            src = { IconGear } />
    )
};
