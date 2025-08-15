import type { FC } from "react";

const Fallback: FC = () => {
  return (
    <div className="z-50 h-screen w-screen bg-white">
      <p>Fallback</p>
    </div>
  );
};

export default Fallback;
