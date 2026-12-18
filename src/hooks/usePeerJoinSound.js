import { useEffect, useRef } from "react";
import { Audio } from "expo-av";

const PLAY_COOLDOWN_MS = 2000;

/**
 * Plays a short chime when the peer joins after the local user is already in session.
 * Skips the first known presence value so joining an occupied room does not play a sound.
 */
export const usePeerJoinSound = (isPeerPresent) => {
  const previousPresentRef = useRef(undefined);
  const lastPlayedAtRef = useRef(0);
  const soundRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const loadSound = async () => {
      try {
        const { sound } = await Audio.Sound.createAsync(
          require("../../assets/sounds/peer-join.wav"),
          { volume: 0.6, shouldPlay: false }
        );
        if (!isMounted) {
          await sound.unloadAsync();
          return;
        }
        soundRef.current = sound;
      } catch (error) {
        console.error("Failed to load peer join sound", error);
      }
    };

    loadSound();

    return () => {
      isMounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
        soundRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isPeerPresent === null) return;

    const previous = previousPresentRef.current;
    previousPresentRef.current = isPeerPresent;

    if (previous === undefined) return;
    if (previous !== false || isPeerPresent !== true) return;

    const now = Date.now();
    if (now - lastPlayedAtRef.current < PLAY_COOLDOWN_MS) return;
    lastPlayedAtRef.current = now;

    const sound = soundRef.current;
    if (!sound) return;

    sound
      .replayAsync()
      .catch(() => sound.playFromPositionAsync(0).catch(() => {}));
  }, [isPeerPresent]);
};
