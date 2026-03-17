import { useState, useEffect } from "react";

function useFetch(url) {

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {

    fetch(url)
      .then(res => {
        if (!res.ok) {
          setError(true)
          setLoading(false)
        } else {
          return res.json()
        }
      })
      .then(result => {
        if (result) {
          setData(result.users)
          setLoading(false)
        }
      })

  }, [url])

  return { data, loading, error };
}

export default useFetch;