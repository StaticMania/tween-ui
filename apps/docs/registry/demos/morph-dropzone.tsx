'use client';

import MorphDropzone, { type DropzoneUpload } from '@/registry/tweenui/morph-dropzone';

const fakeUpload: DropzoneUpload = (item, { onProgress, signal }) =>
  new Promise((resolve, reject) => {
    let percent = 0;
    const step = Math.max(4, 2_000_000 / Math.max(item.size, 1));
    const timer = window.setInterval(() => {
      percent = Math.min(100, percent + step * (0.6 + Math.random() * 0.8));
      onProgress(percent);
      if (percent >= 100) {
        window.clearInterval(timer);
        resolve();
      }
    }, 180);
    signal.addEventListener('abort', () => {
      window.clearInterval(timer);
      reject(new Error('Cancelled'));
    });
  });

const MorphDropzoneDemo = () => {
  return (
    <div className="flex w-full justify-center px-6 text-[#12161F] dark:text-white">
      <MorphDropzone
        note="Images, PDF or video, up to 20 MB each"
        maxSize={20 * 1024 * 1024}
        onUpload={fakeUpload}
      />
    </div>
  );
};

export default MorphDropzoneDemo;
