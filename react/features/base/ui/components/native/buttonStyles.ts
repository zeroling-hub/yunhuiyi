import BaseTheme from '../../../ui/components/BaseTheme.native';
import { modernNative } from '../../../ui/Tokens';

const BUTTON_HEIGHT = BaseTheme.spacing[7];

const button = {
    borderRadius: modernNative.shape.radiusMedium,
    display: 'flex',
    height: BUTTON_HEIGHT,
    justifyContent: 'center'
};

const buttonLabel = {
    ...BaseTheme.typography.bodyShortBold
};

export default {
    button: {
        ...button
    },

    buttonLabel: {
        ...buttonLabel,
        color: modernNative.color.textPrimary
    },

    buttonLabelDisabled: {
        ...buttonLabel,
        color: modernNative.color.textHint
    },

    buttonContent: {
        height: BUTTON_HEIGHT
    },

    buttonDisabled: {
        ...button,
        backgroundColor: modernNative.color.primarySoft
    },

    buttonLabelPrimary: {
        ...buttonLabel,
        color: modernNative.color.textOnPrimary
    },

    buttonLabelPrimaryText: {
        ...buttonLabel,
        color: modernNative.color.primary
    },

    buttonLabelSecondary: {
        ...buttonLabel,
        color: modernNative.color.textPrimary
    },

    buttonLabelDestructive: {
        ...buttonLabel,
        color: modernNative.color.textOnPrimary
    },

    buttonLabelDestructiveText: {
        ...buttonLabel,
        color: modernNative.color.danger
    },

    buttonLabelTertiary: {
        ...buttonLabel,
        color: modernNative.color.primary,
        marginHorizontal: BaseTheme.spacing[2],
        textAlign: 'center'
    },

    buttonLabelTertiaryDisabled: {
        ...buttonLabel,
        color: modernNative.color.textHint,
        textAlign: 'center'
    }
};
