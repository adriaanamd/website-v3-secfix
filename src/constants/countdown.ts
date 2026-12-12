export const RELEASE_DATE = new Date('2026-01-17T00:00:00Z').getTime();

let timeOffset = 0;
let isSynced = false;

const syncTimeWithServer = async (): Promise<void> => {
  try {
    const requestStart = Date.now();
    const response = await fetch('https://worldtimeapi.org/api/timezone/Etc/UTC');
    const requestEnd = Date.now();

    if (!response.ok) {
      return;
    }

    const data = await response.json();
    const serverTime = new Date(data.utc_datetime).getTime();
    if (!Number.isFinite(serverTime)) {
      return;
    }

    const networkLatency = (requestEnd - requestStart) / 2;
    const actualServerTime = serverTime + networkLatency;
    timeOffset = requestEnd - actualServerTime;
    isSynced = true;
  } catch {
    timeOffset = 0;
  }
};

if (Date.now() < RELEASE_DATE) {
  syncTimeWithServer();
  setInterval(syncTimeWithServer, 5 * 60 * 1000);
}

export const getAccurateUTCTime = (): number => Date.now() - timeOffset;
export const isTimeSynced = (): boolean => isSynced;

export const calculateTimeLeft = (targetDate: number) => {
  const now = getAccurateUTCTime();
  const difference = targetDate - now;

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isExpired: false,
    };
  }

  return {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: true,
  };
};
