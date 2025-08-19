import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="https://placehold.co/40x40.png"
      width={40}
      height={40}
      alt="InFlowCash Logo"
      className="rounded-md"
      data-ai-hint="logo abstract"
    />
  );
}
