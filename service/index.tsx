"use server"

export const GetAll = async (URL: string) => {
  const res = await fetch(`http://localhost:4000${URL}`, {
    next: { revalidate:60}
  });

  if (!res.ok) {
    throw new Error(`Fetch error: ${res.status}`);
  }

  const data = await res.json();
  return data;
};