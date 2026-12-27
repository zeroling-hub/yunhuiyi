import BaseTheme from '../../../ui/components/BaseTheme.native';
import { modernNative } from '../../../ui/Tokens';

export default {
    inputContainer: {
        display: 'flex',
        flexDirection: 'column'
    },

    label: {
        ...BaseTheme.typography.bodyShortRegularLarge,
        lineHeight: 0,
        color: modernNative.color.textSecondary,
        marginBottom: BaseTheme.spacing[2]
    },

    fieldContainer: {
        position: 'relative'
    },

    icon: {
        position: 'absolute',
        zIndex: 1,
        top: 14,
        left: 14
    },

    input: {
        ...BaseTheme.typography.bodyShortRegularLarge,
        backgroundColor: modernNative.color.backgroundLight,
        borderColor: modernNative.color.border,
        borderRadius: modernNative.shape.radiusLarge,
        borderWidth: 1,
        color: modernNative.color.textPrimary,
        paddingHorizontal: BaseTheme.spacing[3],
        height: 48,
        lineHeight: 20
    },

    inputDisabled: {
        color: modernNative.color.textHint
    },

    inputFocused: {
        borderColor: modernNative.color.primary
    },

    inputError: {
        borderColor: modernNative.color.textError
    },

    iconInput: {
        paddingLeft: BaseTheme.spacing[6]
    },

    inputMultiline: {
        height: BaseTheme.spacing[10],
        paddingTop: BaseTheme.spacing[2]
    },

    clearableInput: {
        paddingRight: BaseTheme.spacing[6]
    },

    clearButton: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        position: 'absolute',
        right: 0,
        top: 5,
        width: BaseTheme.spacing[6],
        height: 48
    },

    clearIcon: {
        color: modernNative.color.textSecondary
    },

    bottomLabel: {
        ...BaseTheme.typography.labelRegular,
        color: modernNative.color.textMuted,
        marginTop: BaseTheme.spacing[2]
    },

    bottomLabelError: {
        color: modernNative.color.textError
    }
};
