import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from "react-native-reanimated";

/**
 * react-native-drax reads SharedValues during render internally.
 * Disable strict mode until the library is updated for Reanimated 4.
 */
configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: false,
});
