export async function getRepos(username: string) {
    try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`, {
            next: { revalidate: 3600 },
        });

        if (!res.ok) {
            throw new Error("Failed to fetch repositories");
        }

        const repos = await res.json();
        return repos.map((repo: any) => ({
            title: repo.name,
            description: repo.description || "Нет описания",
            tags: [repo.language].filter(Boolean),
            link: repo.html_url,
            stars: repo.stargazers_count,
        }));
    } catch (error) {
        console.error(error);
        return [];
    }
}
