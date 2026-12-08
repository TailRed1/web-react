import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import { useNavigate } from "react-router";

export function useNavigateCountdown() {
    const navigate = useNavigate();

    const [secondsLeft, setSecondsLeft] = useState(0);

    const timerRef = useRef(null);

    const startCountdown = useCallback(
        (seconds, to, options = {}) => {
            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
            }

            let remaining = seconds;

            setSecondsLeft(remaining);

            timerRef.current = setInterval(() => {
                remaining -= 1;

                setSecondsLeft(remaining);

                if (remaining <= 0) {
                    clearInterval(timerRef.current);

                    timerRef.current = null;

                    navigate(to, options);
                }
            }, 1000);
        },
        [navigate]
    );

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    return {
        secondsLeft,
        startCountdown,
    };
}