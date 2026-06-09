import { useEffect, useState } from 'react';
import { jollyApi } from '../services/jollyApi.js';

export function useBootstrap() {
  const [state, setState] = useState({
    status: 'loading',
    data: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    jollyApi
      .getBootstrap({ signal: controller.signal })
      .then((data) => setState({ status: 'ready', data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ status: 'error', data: null, error });
        }
      });

    return () => controller.abort();
  }, []);

  return state;
}
