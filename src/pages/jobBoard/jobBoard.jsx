import { useEffect, useState } from "react";

const API = "https://hacker-news.firebaseio.com/v0";
const PAGE_SIZE = 6;

// Fetch the details of PAGE_SIZE jobs starting at `start`, in parallel
function fetchJobs(ids, start) {
  const pageIds = ids.slice(start, start + PAGE_SIZE);
  return Promise.all(
    pageIds.map((id) => fetch(`${API}/item/${id}.json`).then((res) => res.json()))
  );
}

export default function JobBoardPage() {
  const [jobIds, setJobIds] = useState([]); // all job ids (fetched once)
  const [jobs, setJobs] = useState([]); // job details shown so far
  const [loading, setLoading] = useState(true);

  // On mount: get all ids, then the first page of jobs
  useEffect(() => {
    let ignore = false; // avoid setting state twice in StrictMode / after unmount
    (async () => {
      const ids = await fetch(`${API}/jobstories.json`).then((res) => res.json());
      const firstPage = await fetchJobs(ids, 0);
      if (ignore) return;
      setJobIds(ids);
      setJobs(firstPage);
      setLoading(false);
    })();
    return () => {
      ignore = true;
    };
  }, []);

  const loadMore = async () => {
    setLoading(true);
    const nextPage = await fetchJobs(jobIds, jobs.length);
    setJobs((prev) => [...prev, ...nextPage]);
    setLoading(false);
  };

  const hasMore = jobs.length < jobIds.length;

  return (
    <div style={{ padding: 20, maxWidth: 600 }}>
      <h2>Hacker News Jobs Board</h2>

      {jobs.map((job) => (
        <div key={job.id} style={{ border: "1px solid #ccc", padding: 12, marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>
            {job.url ? (
              <a href={job.url} target="_blank" rel="noopener noreferrer">
                {job.title}
              </a>
            ) : (
              job.title
            )}
          </h3>
          <p style={{ margin: "8px 0 0" }}>
            By {job.by} · {new Date(job.time * 1000).toLocaleString()}
          </p>
        </div>
      ))}

      {loading && <p>Loading...</p>}

      {!loading && hasMore && <button onClick={loadMore}>Load more jobs</button>}
    </div>
  );
}
