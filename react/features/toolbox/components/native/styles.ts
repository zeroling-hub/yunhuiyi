import ColorSchemeRegistry from '../../../base/color-scheme/ColorSchemeRegistry';
import BaseTheme from '../../../base/ui/components/BaseTheme.native';
import { modernNative } from '../../../base/ui/Tokens';

const BUTTON_SIZE = 58;
const ICON_SIZE = 24;

// Toolbox, toolbar:

/**
 * The style of toolbar buttons.
 * Buttons are vertical stacks (icon + optional label) with a large touch
 * target and a transparent default background (DingTalk-like clean bar).
 */
const toolbarButton = {
    alignItems: 'center',
    borderRadius: BaseTheme.spacing[2],
    borderWidth: 0,
    flex: 0,
    flexDirection: 'column',
    height: BUTTON_SIZE,
    justifyContent: 'center',
    marginHorizontal: 2,
    marginVertical: 4,
    width: BUTTON_SIZE
};

/**
 * The icon style of the toolbar buttons.
 */
const toolbarButtonIcon = {
    alignSelf: 'center',
    color: modernNative.color.textPrimary,
    fontSize: ICON_SIZE
};

/**
 * The text label rendered under a toolbar button icon.
 */
const toolbarButtonLabel = {
    color: modernNative.color.textSecondary,
    fontSize: modernNative.fontSize.label,
    lineHeight: 14,
    marginTop: 1,
    maxWidth: BUTTON_SIZE - 4,
    textAlign: 'center'
};


/**
 * The icon style of toolbar buttons which display white icons.
 */
const whiteToolbarButtonIcon = {
    ...toolbarButtonIcon,
    color: BaseTheme.palette.icon01
};

/**
 * The style of reaction buttons.
 */
const reactionButton = {
    ...toolbarButton,
    backgroundColor: 'transparent',
    alignItems: 'center',
    marginTop: 0,
    marginHorizontal: 0
};

const gifButton = {
    ...reactionButton,
    backgroundColor: '#000'
};

/**
 * The style of the emoji on the reaction buttons.
 */
const reactionEmoji = {
    fontSize: 20,
    color: modernNative.color.textPrimary
};

const reactionMenu = {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: modernNative.color.pillGray
};

/**
 * The Toolbox and toolbar related styles.
 */
const styles = {

    sheetGestureRecognizer: {
        alignItems: 'stretch',
        flexDirection: 'column'
    },

    /**
     * The style of the toolbar.
     *
     * Modernized as a clean light capsule (white, thin border, soft shadow)
     * that hovers above the video.
     */
    toolbox: {
        alignItems: 'center',

        // Floating frosted-glass capsule (no native blur lib): translucent
        // white, bright highlight edge, soft shadow.
        backgroundColor: modernNative.color.glass,
        borderColor: modernNative.color.glassEdge,
        borderRadius: modernNative.shape.radiusCapsule,
        borderWidth: 1,
        elevation: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: modernNative.spacing.sm,
        marginHorizontal: modernNative.spacing.sm,
        minHeight: 68,
        overflow: 'hidden',
        paddingHorizontal: modernNative.spacing.xs,
        shadowColor: '#1F2329',
        shadowOffset: {
            height: 4,
            width: 0
        },
        shadowOpacity: 0.14,
        shadowRadius: 16
    },

    /**
     * The style of the root/top-level container of {@link Toolbox}.
     */
    toolboxContainer: {
        alignItems: 'center',
        backgroundColor: 'transparent',
        flexDirection: 'column',
        maxWidth: 580,
        marginHorizontal: 'auto',
        marginVertical: BaseTheme.spacing[0],
        paddingHorizontal: modernNative.spacing.xs,
        width: '100%'
    },

    toolboxButtonIconContainer: {
        alignItems: 'center',
        borderRadius: BaseTheme.shape.borderRadius,
        height: BaseTheme.spacing[7],
        justifyContent: 'center',
        width: BaseTheme.spacing[7]
    }
};

export default styles;

/**
 * Color schemed styles for the @{Toolbox} component.
 */
ColorSchemeRegistry.register('Toolbox', {
    /**
     * Styles for buttons in the toolbar.
     */
    buttonStyles: {
        iconStyle: toolbarButtonIcon,
        style: toolbarButton
    },

    buttonStylesBorderless: {
        iconStyle: toolbarButtonIcon,
        labelStyle: toolbarButtonLabel,
        style: {
            ...toolbarButton,
            backgroundColor: 'transparent'
        },
        underlayColor: modernNative.color.fillPressed
    },

    /**
     * Toggled (off) styles for the audio/video buttons: the muted / camera
     * off icons carry an orange-red slash, on a transparent background.
     */
    mutedToggledButtonStyles: {
        iconStyle: {
            ...toolbarButtonIcon,
            color: modernNative.color.dangerOrange
        },
        labelStyle: toolbarButtonLabel,
        style: {
            ...toolbarButton,
            backgroundColor: 'transparent'
        },
        underlayColor: modernNative.color.fillPressed
    },

    /**
     * Toggled (active) styles for the screen sharing button: a soft blue
     * capsule with the brand blue icon - never a solid color block.
     */
    shareToggledButtonStyles: {
        iconStyle: {
            ...toolbarButtonIcon,
            color: modernNative.color.primary
        },
        labelStyle: {
            ...toolbarButtonLabel,
            color: modernNative.color.primary
        },
        style: {
            ...toolbarButton,
            backgroundColor: modernNative.color.primarySoft
        },
        underlayColor: modernNative.color.pillGray
    },

    backgroundToggle: {
        backgroundColor: BaseTheme.palette.ui04
    },

    hangupMenuContainer: {
        marginHorizontal: BaseTheme.spacing[2],
        marginVertical: BaseTheme.spacing[2]
    },

    hangupButton: {
        flex: 1,
        marginHorizontal: BaseTheme.spacing[2],
        marginVertical: BaseTheme.spacing[2]
    },

    hangupButtonStyles: {
        iconStyle: whiteToolbarButtonIcon,
        labelStyle: {
            ...toolbarButtonLabel,
            color: BaseTheme.palette.icon01
        },
        style: {
            ...toolbarButton,
            backgroundColor: modernNative.color.danger,
            borderRadius: BUTTON_SIZE / 2,
            width: BUTTON_SIZE
        },
        underlayColor: 'rgba(0, 0, 0, 0.15)'
    },

    reactionDialog: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: 'transparent'
    },

    overflowReactionMenu: {
        ...reactionMenu,
        padding: BaseTheme.spacing[3]
    },

    reactionMenu: {
        ...reactionMenu,
        paddingHorizontal: BaseTheme.spacing[3],
        borderRadius: modernNative.shape.radiusLarge,
        width: 360
    },

    reactionRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    reactionButton: {
        gifButton,
        style: reactionButton,
        underlayColor: modernNative.color.fillPressed,
        emoji: reactionEmoji
    },

    emojiAnimation: {
        color: modernNative.color.textPrimary,
        position: 'absolute',
        zIndex: 1001,
        elevation: 2,
        fontSize: 20,
        left: '50%',
        top: '100%'
    },

    /**
     * Legacy toggled styles kept for backwards compatibility: mapped to the
     * muted (off state) look.
     */
    toggledButtonStyles: {
        iconStyle: {
            ...toolbarButtonIcon,
            color: modernNative.color.dangerOrange
        },
        labelStyle: toolbarButtonLabel,
        style: {
            ...toolbarButton,
            backgroundColor: 'transparent'
        },
        underlayColor: modernNative.color.fillPressed
    }
});
