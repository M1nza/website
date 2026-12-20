import reviewedRepositories from './repositories.json';

export type RepositoryName = keyof typeof reviewedRepositories;
export const repositories = reviewedRepositories;
export const repositoryNames = Object.keys(repositories) as RepositoryName[];
const githubOwner = 'M1nza';

export function repositoryUrl(name: RepositoryName) {
  return `https://github.com/${githubOwner}/${name}`;
}

export function repositoryFile(name: RepositoryName, path: string) {
  const branch = repositories[name].branch.split('/').map(encodeURIComponent).join('/');
  return `${repositoryUrl(name)}/blob/${branch}/${path.split('/').map(encodeURIComponent).join('/')}`;
}
