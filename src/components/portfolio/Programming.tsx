import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ExternalLink, Code2, Github, Trophy, Flame, GitBranch } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { studio } from "@/components/studio/studioStore";

type LeetCodeStats = {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number;
  reputation: number;
  submissionCount: number;
  profileUrl: string;
};

type GitHubStats = {
  username: string;
  publicRepos: number;
  followers: number;
  following: number;
  profileUrl: string;
};

const LEETCODE_USERNAME = "sahdevalish0";
const GITHUB_USERNAME = "Alishron";
const LEETCODE_API_URL = `https://leetcode-stats-api.vercel.app/${LEETCODE_USERNAME}`;
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}`;

export function Programming() {
  const [selectedTab, setSelectedTab] = useState<"leetcode" | "github">("leetcode");
  const [leetcodeStats, setLeetcodeStats] = useState<LeetCodeStats | null>(null);
  const [githubStats, setGithubStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAllStats() {
      try {
        const [leetcodeResponse, githubResponse] = await Promise.all([
          fetch(LEETCODE_API_URL),
          fetch(GITHUB_API_URL),
        ]);

        if (leetcodeResponse.ok) {
          const leetcodeData = await leetcodeResponse.json();
          const totalSubmissionEntry = Array.isArray(leetcodeData.totalSubmissionNum)
            ? leetcodeData.totalSubmissionNum.find((entry: { difficulty?: string }) => entry.difficulty === "All")
            : Array.isArray(leetcodeData.totalSubmissions)
            ? leetcodeData.totalSubmissions.find((entry: { difficulty?: string }) => entry.difficulty === "All")
            : undefined;

          setLeetcodeStats({
            username: LEETCODE_USERNAME,
            totalSolved: Number(leetcodeData.totalSolved ?? 0),
            easySolved: Number(leetcodeData.easySolved ?? 0),
            mediumSolved: Number(leetcodeData.mediumSolved ?? 0),
            hardSolved: Number(leetcodeData.hardSolved ?? 0),
            ranking: Number(leetcodeData.ranking ?? 0),
            reputation: Number(leetcodeData.reputation ?? 0),
            submissionCount: Number(totalSubmissionEntry?.submissions ?? 0),
            profileUrl: `https://leetcode.com/${LEETCODE_USERNAME}`,
          });
          studio.setTelemetry({
            leetcodeSolved: Number(leetcodeData.totalSolved ?? 0),
            leetcodeEasy: Number(leetcodeData.easySolved ?? 0),
            leetcodeMedium: Number(leetcodeData.mediumSolved ?? 0),
            leetcodeHard: Number(leetcodeData.hardSolved ?? 0),
          });
        }

        if (githubResponse.ok) {
          const githubData = await githubResponse.json();
          setGithubStats({
            username: GITHUB_USERNAME,
            publicRepos: githubData.public_repos ?? 0,
            followers: githubData.followers ?? 0,
            following: githubData.following ?? 0,
            profileUrl: `https://github.com/${GITHUB_USERNAME}`,
          });
          studio.setTelemetry({
            githubRepos: githubData.public_repos ?? 0,
            githubFollowers: githubData.followers ?? 0,
          });
        }

        if (!leetcodeResponse.ok && !githubResponse.ok) {
          throw new Error("Unable to reach coding profile APIs right now.");
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load programming profiles."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAllStats();
  }, []);

  return (
    <section id="programming" className="relative px-6 py-28">
      <div className="studio-column">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end lg:flex-col lg:items-start xl:flex-row xl:items-end">
          <SectionHeading
            index="05"
            eyebrow="Programming"
            title="Live coding"
            emphasis="telemetry."
            subtitle="Real-time metrics pulled directly from my LeetCode and GitHub profiles."
          />

          {/* Physical Switch Tabs */}
          <div className="mb-14 flex gap-2 rounded-2xl border border-[#141413]/10 bg-white p-1.5 shadow-sm self-start md:self-end lg:self-start xl:self-end">
            <button
              onClick={() => setSelectedTab("leetcode")}
              data-cursor-hover
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                selectedTab === "leetcode"
                  ? "bg-[#141413] text-[#faf8f5]"
                  : "text-[#57554e] hover:text-[#141413]"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>LeetCode</span>
            </button>
            <button
              onClick={() => setSelectedTab("github")}
              data-cursor-hover
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                selectedTab === "github"
                  ? "bg-[#141413] text-[#faf8f5]"
                  : "text-[#57554e] hover:text-[#141413]"
              }`}
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="editorial-card mx-auto max-w-md rounded-3xl p-12 text-center font-mono text-xs text-[#57554e]">
            Fetching live stats...
          </div>
        ) : error && !leetcodeStats && !githubStats ? (
          <div className="editorial-card mx-auto max-w-md rounded-3xl p-10 text-center text-sm text-[#dc2626]">
            {error}
          </div>
        ) : selectedTab === "leetcode" && leetcodeStats ? (
          <LeetCodeView stats={leetcodeStats} />
        ) : selectedTab === "github" && githubStats ? (
          <GitHubView stats={githubStats} />
        ) : (
          <div className="editorial-card mx-auto max-w-md rounded-3xl p-10 text-center text-sm text-[#57554e]">
            Profile data unavailable right now.
          </div>
        )}
      </div>
    </section>
  );
}

function LeetCodeView({ stats }: { stats: LeetCodeStats }) {
  return (
    <div className="flex items-center justify-center">
      <StudioDisplay3D>
        <div className="flex h-full w-full flex-col justify-between bg-[#faf8f5] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#141413]/10 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <Trophy className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#141413]">LeetCode</h3>
                <p className="font-mono text-[11px] text-[#57554e]">@{stats.username}</p>
              </div>
            </div>
            <span className="font-hand text-lg font-semibold text-[#d95d39] -rotate-2">
              problem solving ☕
            </span>
          </div>

          <div className="my-5 text-center">
            <div className="font-display text-5xl font-bold tracking-tight text-[#141413] sm:text-6xl">
              {stats.totalSolved}
            </div>
            <div className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#57554e]">
              Problems Solved
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#141413]/10 bg-white p-3.5">
                <div className="font-display text-xl font-bold text-[#2563eb]">
                  {stats.ranking > 0 ? `#${stats.ranking}` : "—"}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#57554e]">
                  Global Rank
                </div>
              </div>
              <div className="rounded-2xl border border-[#141413]/10 bg-white p-3.5">
                <div className="font-display text-xl font-bold text-[#141413]">
                  {stats.submissionCount}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#57554e]">
                  Submissions
                </div>
              </div>
            </div>
          </div>

          <a
            href={stats.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#141413] px-4 py-3 text-xs font-semibold text-[#faf8f5] transition hover:bg-[#d95d39]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open LeetCode Profile</span>
          </a>
        </div>
      </StudioDisplay3D>
    </div>
  );
}

function GitHubView({ stats }: { stats: GitHubStats }) {
  return (
    <div className="flex items-center justify-center">
      <StudioDisplay3D>
        <div className="flex h-full w-full flex-col justify-between bg-[#faf8f5] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#141413]/10 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3f1ec] text-[#141413]">
                <GitBranch className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#141413]">GitHub</h3>
                <p className="font-mono text-[11px] text-[#57554e]">@{stats.username}</p>
              </div>
            </div>
            <span className="font-hand text-lg font-semibold text-[#2563eb] rotate-2">
              open source ⚡
            </span>
          </div>

          <div className="my-5 text-center">
            <div className="font-display text-5xl font-bold tracking-tight text-[#141413] sm:text-6xl">
              {stats.publicRepos}
            </div>
            <div className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#57554e]">
              Public Repositories
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#141413]/10 bg-white p-3.5">
                <div className="font-display text-xl font-bold text-[#2563eb]">
                  {stats.followers}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#57554e]">
                  Followers
                </div>
              </div>
              <div className="rounded-2xl border border-[#141413]/10 bg-white p-3.5">
                <div className="font-display text-xl font-bold text-[#141413]">
                  {stats.following}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#57554e]">
                  Following
                </div>
              </div>
            </div>
          </div>

          <a
            href={stats.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#141413] px-4 py-3 text-xs font-semibold text-[#faf8f5] transition hover:bg-[#d95d39]"
          >
            <Flame className="h-3.5 w-3.5" />
            <span>Open GitHub Profile</span>
          </a>
        </div>
      </StudioDisplay3D>
    </div>
  );
}

function StudioDisplay3D({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-140, 140], [7, -7]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-140, 140], [-7, 7]), {
    stiffness: 150,
    damping: 20,
  });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{ perspective: 1100 }}
      className="w-full max-w-md"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        <div
          className="overflow-hidden rounded-[2rem] border-[6px] border-[#e6e3db] bg-white shadow-2xl shadow-[#141413]/10"
          style={{ minHeight: "340px" }}
        >
          {children}
        </div>
        <div className="mx-auto h-5 w-16 bg-gradient-to-b from-[#d6d3c9] to-[#e6e3db]" />
        <div className="mx-auto h-2.5 w-36 rounded-full bg-[#d6d3c9] shadow-sm" />
      </motion.div>
    </motion.div>
  );
}
