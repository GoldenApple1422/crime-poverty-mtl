//Helper function to fetch
export default async function fetchApi(url){
  const response = await fetch(url);
  if(!response.ok){
    throw new Error(response.status + ': ' + response.statusText);
  }
  const data = await response.json();
  return data;
}
