// 메인(About Me)에 나오는 내용입니다. 이 파일만 고치면 됩니다.

export const profile = {
	name: "Hyunseo Shin",
	tagline: "Interested in web hacking and AI for security",
	team: "CyKor",
	email: "selen0328@gmail.com",
	linkedin: "https://www.linkedin.com/in/hyunseo-shin-bb074632a/",
};

type Entry = {
	what: string;
	/** 둘째 줄 */
	where?: string;
	when: string;
	link?: string;
};

/** 오래된 것부터 적습니다. */
export const experience: Entry[] = [
	{ what: "Korea University", where: "Department of Cyber Defense", when: "Mar 2023 – Feb 2027" },
	{
		what: "Best of the Best 14th",
		where: "Vulnerability Analysis Track",
		when: "2025",
	},
	{ what: "THEORI", where: "Researcher Intern, Xint", when: "Jul 2026 – Present" },
	{
		what: "Korea University",
		where: "Master's Student, Department of Cybersecurity",
		when: "Mar 2027 –",
	},
];

export const activities: Entry[] = [
	{ what: "CyKor seminar instructor", when: "2024, 2025, 2026" },
	{ what: "CyKor Recruiting CTF challenge author", when: "2024, 2025" },
	{ what: "CyKor CTF challenge author", when: "2025" },
	{ what: "KoS CTF challenge author", when: "2025" },
	{ what: "Korea University AI education volunteer group", when: "2026" },
];

export const presentations: Entry[] = [
	{
		what: "Building an AI-Based Vulnerability Detection Workflow",
		where: "OWASP Seoul Chapter May Seminar",
		when: "May 2026",
		link: "/blog/ai-vulnerability-workflow/",
	},
	{
		what: "AI Bug Hunting in Practice",
		where: "CyKor X GoN Joint Seminar",
		when: "Jun 2026",
	},
	{
		what: "Automating Android Deep Link Vulnerability Analysis with LLM Agents",
		where: "BISC Conference",
		when: "Nov 2026",
		link: "/blog/lead-android-deeplink/",
	},
];

export const awards: Entry[] = [
	{ what: "고려대학교 해커톤 HACKUTHON", where: "1st Place", when: "2023" },
	{ what: "제5회 KOSPO 부산·울산 정보보안 경진대회", where: "장려상", when: "2024" },
	{ what: "숭실대 해킹방어대회 대학부", where: "최우수상", when: "2025" },
	{ what: "HackerOne South Korea", where: "1st Place", when: "Jan – Jun 2026" },
	{ what: "핵테온 세종", where: "우수상", when: "2026" },
	{ what: "DEF CON CTF 34", where: "4위 (Cold Fusion)", when: "2026" },
	{ what: "ACDC 학생부", where: "우승 (C+)", when: "2026" },
];

/** 합계는 자동으로 계산됩니다. */
export const zeroDays: { year: string; found: [string, number][] }[] = [
	{
		year: "2026",
		found: [
			["Mobile App Deeplink Session Hijacking", 20],
			["Nextcloud", 16],
			["BigBlueButton", 14],
			["Discourse", 8],
			["n8n", 8],
			["Matomo", 7],
			["ownCloud", 4],
			["TYPO3", 3],
			["Kadence Blocks", 3],
			["Grafana", 2],
			["Apache Airflow", 2],
			["Protobuf", 2],
			["Mattermost", 2],
			["Slack", 2],
			["X", 2],
			["GlotPress", 1],
			["Sensei Pro", 1],
			["GitLab", 1],
			["Dovecot", 1],
			["Mautic", 1],
			["PHP", 1],
			["Argo CD", 1],
			["Lark", 1],
			["Krisp", 1],
		],
	},
	{ year: "2025", found: [["Nextcloud", 2]] },
];

export const teamProject = {
	name: "BoB 14th team weblover",
	topic: "Multi-Agent System (MAS) Vulnerability Research",
	cves: [
		"CVE-2026-25051",
		"CVE-2025-15514",
		"CVE-2026-0621",
		"CVE-2026-25631",
		"CVE-2026-27966",
		"CVE-2026-33665",
		"CVE-2026-3357",
		"CVE-2026-3345",
	],
};

export const papers: Entry[] = [
	{
		what: "다중 에이전트 시스템의 공격 표면 분석을 통한 공격 벡터 도출",
		where: "한국정보보호학회",
		when: "",
	},
	{
		what: "LEAD: LLM 기반 Android 딥링크 세션 탈취 취약점 정적 분석",
		where: "한국정보보호학회 동계학술대회 (CISC-W'26)",
		when: "Oct 2026",
		link: "/blog/lead-android-deeplink-ko/",
	},
];
