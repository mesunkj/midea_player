import { useCallback, useRef, useState } from 'react';

interface PlaybackProgressResult {
  /** 本輪目前已顯示的不重複圖片張數 */
  seenCount: number;
  /** 由 GridCell 呼叫，回報目前顯示的圖片索引與步長 */
  reportImageShown: (imageIndex: number, step?: number) => void;
}

/**
 * 追蹤目前播放輪次的圖片瀏覽進度（不影響各格既有計時器與操作）。
 *
 * - 每個框框顯示圖片時回報其索引，使用 Set 累計本輪已看過的不重複張數。
 * - 當整輪所有圖片都已顯示過（且總數大於單頁格數）後，下一輪新圖進來時自動歸零重新累計。
 */
export function usePlaybackProgress(images: string[]): PlaybackProgressResult {
  const seenRef = useRef<Set<number>>(new Set());
  const lastImagesRef = useRef<string[]>(images);
  const totalRef = useRef<number>(images.length);
  const [seenCount, setSeenCount] = useState<number>(0);

  totalRef.current = images.length;

  // 若圖片清單陣列被替換（例如重新掃描），同步重置本輪紀錄
  if (lastImagesRef.current !== images) {
    lastImagesRef.current = images;
    seenRef.current = new Set();
  }

  const reportImageShown = useCallback((imageIndex: number, step: number = 1) => {
    const total = totalRef.current;
    if (total <= 0 || imageIndex < 0 || imageIndex >= total) return;

    const seen = seenRef.current;

    // 已看滿一整輪且總數大於單頁格數時，收到已出現過的索引代表進入新一輪
    if (seen.size >= total && total > step && seen.has(imageIndex)) {
      seen.clear();
    }

    const prevSize = seen.size;
    seen.add(imageIndex);
    if (seen.size !== prevSize) {
      setSeenCount(seen.size);
    }
  }, []);

  const safeSeenCount = images.length === 0 ? 0 : Math.min(seenCount, images.length);

  return {
    seenCount: safeSeenCount,
    reportImageShown,
  };
}
