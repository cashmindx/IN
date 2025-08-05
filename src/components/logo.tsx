import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/inflowcash.jpg"
      width={32}
      height={32}
      alt="InFlowCash Logo"
      className="rounded-md"
    />
  );
}
