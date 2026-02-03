
import Image from 'next/image';

const Logo = () => {
  return (
    <div className="flex items-center">
      <div className="relative h-16 w-40 sm:h-20 sm:w-48 -left-14 sm:-left-16">
        <Image
          src="/lg.png"
          alt="Jogan Logo"
          fill
          className="object-contain drop-shadow-lg"
          priority
        />
      </div>
    </div>
  );
};

export default Logo;