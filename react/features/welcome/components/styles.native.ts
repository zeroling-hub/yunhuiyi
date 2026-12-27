import { StyleSheet } from 'react-native';

import { BoxModel } from '../../base/styles/components/styles/BoxModel';
import BaseTheme from '../../base/ui/components/BaseTheme.native';
import { modernNative } from '../../base/ui/Tokens';

export const AVATAR_SIZE = 104;

/**
 * The default color of text on the WelcomePage.
 */
const TEXT_COLOR = modernNative.color.textPrimary;

/**
 * The styles of the React {@code Components} of the feature welcome including
 * {@code WelcomePage} and {@code BlankPage}.
 *
 * Light, DingTalk-inspired home screen: pure white page, a custom header,
 * a white input card with the always visible join button, and a floating
 * frosted-glass tab bar.
 */
export default {

    blankPageText: {
        color: TEXT_COLOR,
        fontSize: 18
    },

    /**
     * View that is rendered when there is no welcome page.
     */
    blankPageWrapper: {
        ...StyleSheet.absoluteFill,
        alignItems: 'center',
        backgroundColor: modernNative.color.card,
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center'
    },

    /**
     * Join button style.
     */
    button: {
        alignItems: 'center',
        backgroundColor: modernNative.color.primary,
        borderColor: modernNative.color.primary,
        borderRadius: modernNative.shape.radiusMedium,
        borderWidth: 1,
        height: 48,
        justifyContent: 'center',
        paddingHorizontal: BaseTheme.spacing[4]
    },

    /**
     * Disabled (empty room name) join button: soft blue, keeps its height so
     * the layout never jumps.
     */
    buttonDisabled: {
        backgroundColor: modernNative.color.primarySoft,
        borderColor: modernNative.color.primarySoft
    },

    joinButtonContainer: {
        marginTop: BaseTheme.spacing[3]
    },

    joinButtonLabel: {
        textTransform: 'none'
    },

    joinButtonLabelDisabled: {
        textTransform: 'none',
        color: modernNative.color.primary
    },

    joinButtonText: {
        alignSelf: 'center',
        color: modernNative.color.textOnPrimary,
        fontSize: modernNative.fontSize.medium
    },

    enterRoomText: {
        color: modernNative.color.textSecondary,
        fontSize: modernNative.fontSize.small,
        marginBottom: BaseTheme.spacing[2]
    },

    /**
     * Custom light page header.
     */
    headerSafeArea: {
        backgroundColor: modernNative.color.card
    },

    header: {
        alignItems: 'center',
        borderBottomColor: modernNative.color.border,
        borderBottomWidth: StyleSheet.hairlineWidth,
        flexDirection: 'row',
        minHeight: 60,
        paddingHorizontal: modernNative.spacing.md,
        paddingVertical: modernNative.spacing.sm
    },

    headerIconContainer: {
        alignItems: 'center',
        backgroundColor: modernNative.color.primarySoft,
        borderRadius: modernNative.shape.radiusMedium,
        height: 44,
        justifyContent: 'center',
        width: 44
    },

    headerIcon: {
        color: modernNative.color.primary
    },

    headerTextContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        marginLeft: modernNative.spacing.sm
    },

    headerTitle: {
        color: modernNative.color.textPrimary,
        fontSize: modernNative.fontSize.large,
        fontWeight: '600',
        lineHeight: 26
    },

    headerSubtitle: {
        color: modernNative.color.textMuted,
        fontSize: 12,
        lineHeight: 18
    },

    /**
     * White card grouping the room label, the input and the join button.
     */
    inputCard: {
        backgroundColor: modernNative.color.card,
        borderColor: modernNative.color.border,
        borderRadius: modernNative.shape.radiusLarge,
        borderWidth: 1,
        marginTop: modernNative.spacing.md,
        padding: modernNative.spacing.md,
        shadowColor: '#1F2329',
        shadowOffset: {
            height: 2,
            width: 0
        },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2
    },

    /**
     * Container for the button on the hint box.
     */
    hintButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'center'
    },

    /**
     * Container for the hint box.
     */
    hintContainer: {
        flexDirection: 'column',
        overflow: 'hidden'
    },

    /**
     * The text of the hint box.
     */
    hintText: {
        color: modernNative.color.textSecondary,
        fontSize: 13,
        lineHeight: 18,
        textAlign: 'left'
    },

    /**
     * Container for the text on the hint box.
     */
    hintTextContainer: {
        marginBottom: 2 * BoxModel.margin
    },

    /**
     * Container for the items in the side bar.
     */
    itemContainer: {
        flexDirection: 'column',
        paddingTop: 10
    },

    messageContainer: {
        backgroundColor: modernNative.color.primarySoft,
        borderRadius: modernNative.shape.radiusMedium,
        marginVertical: BaseTheme.spacing[1],
        paddingHorizontal: BaseTheme.spacing[2],
        paddingVertical: 2 * BaseTheme.spacing[2]
    },

    roomNameInputContainer: {
        height: '0%',
        opacity: 0
    },

    /**
     * Top-level screen style. Pure white, no dark areas anywhere.
     */
    page: {
        backgroundColor: modernNative.color.card,
        flex: 1,
        flexDirection: 'column'
    },

    /**
     * The styles for reduced UI mode.
     */
    reducedUIContainer: {
        alignItems: 'center',
        backgroundColor: modernNative.color.primary,
        flex: 1,
        justifyContent: 'center'
    },

    reducedUIText: {
        color: TEXT_COLOR,
        fontSize: 12
    },

    /**
     * Container for room name input box and 'join' button.
     */
    roomContainer: {
        alignSelf: 'stretch',
        flexDirection: 'column',
        paddingHorizontal: modernNative.spacing.md,
        paddingVertical: modernNative.spacing.xs
    },

    /**
     * The container of the label of the audio-video switch.
     */
    switchLabel: {
        paddingHorizontal: 3
    },

    /**
     * Room input style.
     */
    textInput: {
        backgroundColor: modernNative.color.card,
        borderColor: modernNative.color.border,
        borderRadius: modernNative.shape.radiusLarge,
        borderWidth: 1,
        color: TEXT_COLOR,
        fontSize: 23,
        height: 50,
        padding: 4,
        textAlign: 'center'
    },

    /**
     * Application title style.
     */
    title: {
        color: TEXT_COLOR,
        fontSize: modernNative.fontSize.large,
        marginBottom: 2 * BoxModel.margin,
        textAlign: 'center'
    },

    insecureRoomNameWarningContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: BaseTheme.spacing[1]
    },

    insecureRoomNameWarningIcon: {
        color: BaseTheme.palette.warning02,
        fontSize: 24,
        marginRight: 10
    },

    insecureRoomNameWarningText: {
        color: modernNative.color.textPrimary,
        flex: 1
    },

    /**
     * The style of the top-level container of {@code WelcomePage}.
     */
    welcomePage: {
        backgroundColor: modernNative.color.card,
        flex: 1,
        overflow: 'hidden'
    },

    customInput: {
        fontSize: 18,
        letterSpacing: 0,
        color: TEXT_COLOR
    },

    recentList: {
        backgroundColor: modernNative.color.card,
        flex: 1,
        overflow: 'hidden'
    },

    recentListDisabled: {
        backgroundColor: modernNative.color.card,
        flex: 1,
        opacity: 0.8,
        overflow: 'hidden'
    }
};
