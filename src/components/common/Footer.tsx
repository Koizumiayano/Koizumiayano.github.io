import { profile } from "../../data/profile";
import { FaGithub } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-text text-white">
      <div className="mx-auto max-w-content px-gutter py-12">

        <div>
          <h2 className="text-card font-bold">
            {profile.name}
          </h2>

          <p className="mt-2 text-caption text-secondary">
            Personal Portfolio
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-6">

          {profile.x && (
            <a
              href={profile.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              X
            </a>
          )}

        <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHubプロフィールを開く（別タブ）"
        className="relative -top-[12px]flex flex-wrap items-center gap-6"
        >
        <FaGithub
        size={28}
        aria-hidden="true"
        />
</a>

          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-accent"
            >
              Email
            </a>
          )}

        </div>

        <div className="mt-8 border-t border-white/20 pt-6">
          <p className="text-caption text-secondary">
            © {new Date().getFullYear()} {profile.name}.
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}