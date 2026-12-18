/**
 * @format
 */

// Load first: it provides crypto.getRandomValues, which @dfns/sdk needs.
import 'react-native-get-random-values'
import { AppRegistry } from 'react-native'

import App from './App'
import { name as appName } from './app.json'

AppRegistry.registerComponent(appName, () => App)
