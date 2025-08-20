import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/inflow-logo.png"
      width={40}
      height={40}
      alt="InFlowCash Logo"
      className="rounded-md"
    />
  );
}
