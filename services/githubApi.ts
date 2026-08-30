import axios, { AxiosError } from 'axios';
import { GitHubUser, GitHubRepo } from '../types/github';
// import { GITHUB_TOKEN } from '@env'; // via react-native-dotenv, optional

const BASE_URL = 'https://api.github.com';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    Accept: 'application/vnd.github+json',
    // ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
  },
});

export class GitHubApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

function handleError(err: unknown): never {
  const axiosErr = err as AxiosError;
  if (axiosErr.response?.status === 404) {
    throw new GitHubApiError('User not found.', 404);
  }
  if (axiosErr.response?.status === 403) {
    throw new GitHubApiError(
      'Rate limit exceeded. Try again later or add a token.',
      403,
    );
  }
  if (axiosErr.code === 'ECONNABORTED') {
    throw new GitHubApiError('Request timed out. Check your connection.');
  }
  throw new GitHubApiError('Something went wrong. Please try again.');
}

export async function fetchUser(username: string): Promise<GitHubUser> {
  try {
    const { data } = await client.get<GitHubUser>(`/users/${username}`);
    return data;
  } catch (err) {
    handleError(err);
  }
}

export async function fetchUserRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const { data } = await client.get<GitHubRepo[]>(
      `/users/${username}/repos`,
      { params: { sort: 'updated', per_page: 30 } },
    );
    return data;
  } catch (err) {
    handleError(err);
  }
}
