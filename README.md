# Student ID Verification using FaceOnLive SDK React Native TypeScript

> Check that a student using campus services is the enrolled person.

**Engine:** React Native module, on device  
**Deployment:** Offline on device  
**Language:** TypeScript  
**SDK repo:** [Face-Recognition-SDK-ReactNative](https://github.com/FaceOnLive/Face-Recognition-SDK-ReactNative)

## About the use case

Campus systems use the check for library, lab and exam access. Limit results to the access decision.

## Files

- `App.tsx`
- `src/useVerification.ts`
- `package.json`

## Run it

1. Run `npm install`.
2. Link the `face-recognition-sdk` module as described in its README.
3. Run `npx react-native run-android` or `run-ios`.

## How it works

```
Camera  ->  App (TypeScript)  ->  FaceOnLive engine on device  ->  decision
```

The SDK does the biometric work on-premise. This project only moves data between the screen and the SDK and turns the result into a decision.

## Troubleshooting

- **Activation fails.** Licenses are bound to the app ID or bundle ID. Check that the key was issued for this app.
- **UI freezes.** Run engine calls on a background thread, never the main thread.

Thanks for looking. The backend layer is intentionally small so you can swap in your own service code.
