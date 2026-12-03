import React from 'react';

interface Props {
  current: number;
  total:   number;
}

/**
 * 播放進度顯示徽章（格式：44 / 400 (11%)），嵌入底部控制列並隨其自動隱藏。
 */
const PlaybackProgressBadge: React.FC<Props> = ({ current, total }) => {
  if (total <= 0) return null;

  const clamped = Math.max(0, Math.min(current, total));
  const percent = Math.round((clamped / total) * 100);

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '8px 16px',
        backgroundColor: '#222',
        color: '#e5e7eb',
        border: '1px solid #444',
        borderRadius: '5px',
        fontSize: '0.95rem',
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        userSelect: 'none',
      }}
      title={`本輪進度：已播放 ${clamped} 張，共 ${total} 張 (${percent}%)`}
    >
      <span>{`${clamped} / ${total} (${percent}%)`}</span>
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          width: `${percent}%`,
          height: '3px',
          backgroundColor: '#3b82f6',
          transition: 'width 0.3s ease',
        }}
      />
    </div>
  );
};

export default PlaybackProgressBadge;
