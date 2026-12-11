import { useCallback, useEffect, useReducer } from 'react';
import { setActivation, init, extractFeature, similarity } from 'face-recognition-sdk';

// Keep the license key out of source control.
const LICENSE_KEY = 'YOUR_LICENSE_KEY';
const MATCH_THRESHOLD = 0.8;

type Phase = 'starting' | 'idle' | 'busy';
type State = { phase: Phase; message: string };
type Action = { type: 'set'; phase: Phase; message: string };

function reducer(_: State, action: Action): State {
  return { phase: action.phase, message: action.message };
}

export function useVerification(referenceUri: string) {
  const [state, dispatch] = useReducer(reducer, { phase: 'starting', message: 'Starting...' });

  useEffect(() => {
    (async () => {
      const activation = await setActivation(LICENSE_KEY);
      const code = activation === 0 ? await init() : activation;
      dispatch({
        type: 'set',
        phase: 'idle',
        message: code === 0 ? 'Ready' : `Engine error (${code})`,
      });
    })().catch((err) => dispatch({ type: 'set', phase: 'idle', message: String(err) }));
  }, []);

  const check = useCallback(
    async (probeUri: string) => {
      dispatch({ type: 'set', phase: 'busy', message: 'Checking...' });
      try {
        const [probe, reference] = await Promise.all([
          extractFeature(probeUri),
          extractFeature(referenceUri),
        ]);
        const score = await similarity(probe, reference);
        const verdict = score >= MATCH_THRESHOLD ? 'Match' : 'No match';
        dispatch({ type: 'set', phase: 'idle', message: `${verdict} (${score.toFixed(2)})` });
      } catch (err) {
        dispatch({ type: 'set', phase: 'idle', message: 'Check failed: ' + String(err) });
      }
    },
    [referenceUri]
  );

  return { ...state, check };
}
