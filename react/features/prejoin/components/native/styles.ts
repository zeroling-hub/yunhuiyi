import { Platform } from 'react-native';

import BaseTheme from '../../../base/ui/components/BaseTheme.native';
import { modernNative } from '../../../base/ui/Tokens';

export const preJoinStyles = {

    joinButton: {
        borderRadius: modernNative.shape.radiusLarge,
        marginTop: BaseTheme.spacing[3],
        width: 352
    },

    // Microphone / camera toggles: dark line icons on a transparent
    // background, light press feedback, 48dp touch targets.
    buttonStylesBorderless: {
        iconStyle: {
            color: modernNative.color.textPrimary,
            fontSize: BaseTheme.spacing[4]
        },
        style: {
            backgroundColor: 'transparent',
            borderRadius: modernNative.shape.radiusMedium,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginHorizontal: BaseTheme.spacing[2],
            marginVertical: BaseTheme.spacing[1],
            height: 48,
            width: 48
        },
        underlayColor: modernNative.color.fillPressed
    },

    // Muted / camera off: orange-red slashed icon, still transparent background.
    toggledButtonStylesBorderless: {
        iconStyle: {
            color: modernNative.color.dangerOrange,
            fontSize: BaseTheme.spacing[4]
        },
        style: {
            backgroundColor: 'transparent',
            borderRadius: modernNative.shape.radiusMedium,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginHorizontal: BaseTheme.spacing[2],
            marginVertical: BaseTheme.spacing[1],
            height: 48,
            width: 48
        },
        underlayColor: modernNative.color.fillPressed
    },

    contentWrapper: {
        flex: 1,
        flexDirection: 'row'
    },

    largeVideoContainer: {
        height: '50%'
    },

    largeVideoContainerWide: {
        height: '100%',
        marginRight: 'auto',
        position: 'absolute',
        width: '50%'
    },

    contentContainer: {
        alignItems: 'center',

        // Light lower panel (was the black block).
        backgroundColor: modernNative.color.card,
        bottom: BaseTheme.spacing[0],
        display: 'flex',
        height: '50%',
        justifyContent: 'center',
        position: 'absolute',
        width: '100%',
        zIndex: 1
    },

    contentContainerWide: {
        alignItems: 'center',
        backgroundColor: modernNative.color.card,
        height: '100%',
        justifyContent: 'center',
        left: '50%',
        padding: BaseTheme.spacing[3],
        position: 'absolute',
        width: '50%'
    },

    toolboxContainer: {
        alignItems: 'center',
        backgroundColor: modernNative.color.card,
        borderColor: modernNative.color.border,
        borderRadius: modernNative.shape.radiusLarge,
        borderWidth: 1,
        display: 'flex',
        flexDirection: 'row',
        height: 64,
        justifyContent: 'space-between',
        marginBottom: BaseTheme.spacing[3],
        paddingHorizontal: BaseTheme.spacing[2],
        paddingVertical: BaseTheme.spacing[1],
        width: 'auto',
        shadowColor: '#1F2329',
        shadowOffset: {
            height: 2,
            width: 0
        },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2
    },

    customInput: {
        width: 352,
        ...Platform.select({ ios: { textAlign: 'center' } })
    },

    errorContainer: {
        backgroundColor: modernNative.color.danger,
        borderBottomRightRadius: modernNative.shape.radiusMedium,
        borderBottomLeftRadius: modernNative.shape.radiusMedium,
        boxSizing: 'border-box',
        marginTop: -BaseTheme.spacing[2],
        overflow: 'visible',
        wordBreak: 'normal',
        width: 352
    },

    error: {
        padding: BaseTheme.spacing[1],
        color: modernNative.color.textOnPrimary,
        textAlign: 'center'
    },

    preJoinRoomName: {
        ...BaseTheme.typography.heading5,
        color: modernNative.color.textPrimary,
        textAlign: 'center'
    },

    conferenceInfo: {
        alignSelf: 'center',
        marginTop: BaseTheme.spacing[3],
        paddingHorizontal: BaseTheme.spacing[3],
        paddingVertical: BaseTheme.spacing[1],
        position: 'absolute',
        maxWidth: 273,
        zIndex: 1
    },

    displayRoomNameBackdrop: {
        backgroundColor: modernNative.color.glassStrong,
        borderColor: modernNative.color.border,
        borderRadius: modernNative.shape.radiusCapsule,
        borderWidth: 1,
        paddingHorizontal: BaseTheme.spacing[3],
        paddingVertical: BaseTheme.spacing[1],
        shadowColor: '#1F2329',
        shadowOffset: {
            height: 1,
            width: 0
        },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 1
    },

    recordingWarning: {
        display: 'flex',
        justifyContent: 'center',
        lineHeight: 22,
        marginBottom: BaseTheme.spacing[2],
        marginTop: BaseTheme.spacing[1],
        width: 'auto'
    },

    recordingWarningText: {
        color: modernNative.color.textSecondary
    },

    unsafeRoomWarningContainer: {
        height: '100%',
        width: '100%',
        backgroundColor: modernNative.color.card,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: modernNative.color.textPrimary
    },

    unsafeRoomContentContainer: {
        justifySelf: 'center',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: BaseTheme.spacing[4]
    },

    unsafeRoomContentContainerWide: {
        alignItems: 'center',
        justifySelf: 'center',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        marginLeft: BaseTheme.spacing[7],
        paddingHorizontal: BaseTheme.spacing[6]
    },

    warningText: {
        ...BaseTheme.typography.bodyLongRegularLarge,
        color: modernNative.color.textPrimary,
        textAlign: 'center',
        marginBottom: BaseTheme.spacing[4]
    },

    warningIconWrapper: {
        backgroundColor: BaseTheme.palette.warning01,
        borderRadius: BaseTheme.shape.circleRadius,
        padding: BaseTheme.spacing[4],
        marginBottom: BaseTheme.spacing[4],
        zIndex: 0

    },

    warningIcon: {
        color: modernNative.color.textPrimary,
        fontSize: BaseTheme.spacing[7]
    }
};
