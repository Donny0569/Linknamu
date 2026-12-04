import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <section className="mb-8 text-center">
      <div className="mx-auto mb-5 grid size-24 place-items-center overflow-hidden rounded-full bg-emerald-700 text-4xl font-bold text-white shadow-md sm:size-30 sm:text-5xl">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            width={240}
            height={240}
            className="size-full object-cover"
            priority
          />
        ) : (
          <span aria-hidden="true">{profile.name.charAt(0)}</span>
        )}
      </div>
      <h1 className="mb-1.5 text-2xl font-bold">{profile.name}</h1>
      <p className="text-base text-stone-500">{profile.bio}</p>
    </section>
  );
}
