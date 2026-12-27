import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { GestureResponderEvent, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import CalendarList from '../../../../../calendar-sync/components/CalendarList.native';
import { isCalendarEnabled } from '../../../../../calendar-sync/functions.native';
import RecentList from '../../../../../recent-list/components/RecentList.native';
import {
    calendarListTabBarOptions,
    recentListTabBarOptions,
    settingsTabBarOptions
} from '../../../../../welcome/constants';
import { screen } from '../../../routes';
import SettingsNavigationContainer
    from '../../settings/components/SettingsNavigationContainer';
import WelcomeTabBar, { TAB_BAR_HEIGHT, TAB_BAR_MARGIN } from './WelcomeTabBar';

const WelcomePage = createBottomTabNavigator();

/**
 * The type of the React {@code Component} props of {@link WelcomePageTabs}.
 */
interface IProps {

    /**
     * Renders the lists disabled.
     */
    disabled: boolean;

    /**
     * Callback to be invoked when pressing the list container.
     */
    onListContainerPress?: (e?: GestureResponderEvent) => void;

    /**
     * Callback to be invoked when settings screen is focused.
     */
    onSettingsScreenFocused: Function;
}


const WelcomePageTabs = ({ disabled, onListContainerPress, onSettingsScreenFocused }: IProps) => {
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();

    // Reserve the capsule's footprint (height + its two margins + the system
    // safe area) so no list content ends up covered by it.
    const screenBottomInset = insets.bottom + TAB_BAR_HEIGHT + TAB_BAR_MARGIN * 2;

    // flex: 1 is required: without it the wrapper collapses to zero height and
    // the nested settings navigator / lists render nothing (blank page).
    // Opaque white: the scene must NOT be transparent, otherwise it shows the
    // root NavigationContainer theme background (#F7F8FA) as a grey band
    // under the capsule. The reserved bottom padding is part of this same
    // white surface - no separate strip is ever drawn.
    const sceneStyle = useMemo(() => ({
        backgroundColor: '#FFFFFF',
        flex: 1,
        paddingBottom: screenBottomInset
    }) as ViewStyle, [ screenBottomInset ]);

    const RecentListScreen = useCallback(() =>
        (
            <View style = { sceneStyle }>
                <RecentList
                    disabled = { disabled }
                    onListContainerPress = { onListContainerPress } />
            </View>
        ), [ disabled, onListContainerPress, sceneStyle ]);

    const calendarEnabled = useSelector(isCalendarEnabled);

    const CalendarListScreen = useCallback(() =>
        (
            <View style = { sceneStyle }>
                <CalendarList
                    disabled = { disabled } />
            </View>
        ), [ disabled, sceneStyle ]);

    const SettingsScreen = useCallback(() =>
        (
            <View style = { sceneStyle }>
                <SettingsNavigationContainer
                    isInWelcomePage = { true } />
            </View>
        ), [ sceneStyle ]);

    return (
        <WelcomePage.Navigator
            backBehavior = { 'none' }
            screenOptions = {{ headerShown: false }}
            tabBar = { props => <WelcomeTabBar { ...props } /> }>
            <WelcomePage.Screen
                listeners = {{
                    tabPress: () => {
                        onSettingsScreenFocused(false);
                    }
                }}
                name = { screen.welcome.tabs.recent }
                options = {{
                    ...recentListTabBarOptions,
                    title: t('welcomepage.recentList')
                }}>
                { RecentListScreen }
            </WelcomePage.Screen>
            {
                calendarEnabled
            && <WelcomePage.Screen
                listeners = {{
                    tabPress: () => {
                        onSettingsScreenFocused(false);
                    }
                }}
                name = { screen.welcome.tabs.calendar }
                options = {{
                    ...calendarListTabBarOptions,
                    title: t('welcomepage.calendar')
                }}>
                { CalendarListScreen }
            </WelcomePage.Screen>
            }
            <WelcomePage.Screen
                listeners = {{
                    tabPress: () => {
                        onSettingsScreenFocused(true);
                    }
                }}
                name = { screen.settings.main }
                options = {{
                    ...settingsTabBarOptions,
                    title: t('welcomepage.settings')
                }}>
                { SettingsScreen }
            </WelcomePage.Screen>
        </WelcomePage.Navigator>
    );
};

export default WelcomePageTabs;
