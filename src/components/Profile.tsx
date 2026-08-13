import Image from "next/image";

interface ProfileProps {
  name: string;
  bio: string;
  imageUrl?: string;
}

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-neutral-200 text-2xl font-semibold text-neutral-500 ring-2 ring-black/5 dark:bg-neutral-800 dark:text-neutral-400 dark:ring-white/10 sm:h-28 sm:w-28">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${name} 프로필 사진`}
            fill
            sizes="112px"
            className="object-cover"
            priority
          />
        ) : (
          <span aria-hidden>{name.charAt(0).toUpperCase()}</span>
        )}
      </div>
      <div>
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
          {name}
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          {bio}
        </p>
      </div>
    </div>
  );
}
