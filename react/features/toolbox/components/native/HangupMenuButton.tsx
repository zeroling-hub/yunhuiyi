import React, { useCallback } from 'react';
import { Text, TouchableHighlight, View, ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { openSheet } from '../../../base/dialog/actions';
import { IconHangup } from '../../../base/icons/svg';
import Icon from '../../../base/icons/components/Icon';
import { modernNative } from '../../../base/ui/Tokens';

import HangupMenu from './HangupMenu';

/**
 * DingTalk-style hangup pill: red capsule, white icon and white label.
 */
const hangupMenuButtonStyles = {
    button: {
        alignItems: 'center',
        backgroundColor: modernNative.color.danger,
        borderRadius: 29,
        flexDirection: 'column',
        height: 58,
        justifyContent: 'center',
        marginHorizontal: 2,
        marginVertical: 4,
        width: 58
    },
    column: {
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center'
    },
    label: {
        color: modernNative.color.textOnPrimary,
        fontSize: modernNative.fontSize.label,
        marginTop: 1
    }
} as const;

/**
 * Button for showing the hangup menu.
 *
 * @returns {JSX.Element} - The hangup menu button.
 */
const HangupMenuButton = (): JSX.Element => {
    const dispatch = useDispatch();
    const { t } = useTranslation();

    const onSelect = useCallback(() => {
        dispatch(openSheet(HangupMenu));
    }, [ dispatch ]);

    return (
        <TouchableHighlight
            accessibilityLabel = { t('toolbar.accessibilityLabel.hangup') }
            accessibilityRole = 'button'
            onPress = { onSelect }
            style = { hangupMenuButtonStyles.button as ViewStyle }
            underlayColor = 'rgba(0, 0, 0, 0.15)'>
            <View style = { hangupMenuButtonStyles.column as ViewStyle }>
                <Icon
                    color = { modernNative.color.textOnPrimary }
                    size = { 24 }
                    src = { IconHangup } />
                <Text style = { hangupMenuButtonStyles.label }>
                    { t('toolbar.hangup') }
                </Text>
            </View>
        </TouchableHighlight>
    );
};

export default HangupMenuButton;
