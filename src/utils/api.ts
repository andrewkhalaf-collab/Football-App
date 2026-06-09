export async function fetchFootballData(endpoint: string) {
  const response = await fetch(`/api/football/${endpoint}`);

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to fetch');
  }

  return response.json();
}
