import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import {REACT_APP_SUPABASE_URL, REACT_APP_SUPABASE_ANON_KEY} from '.env';

const supabaseUrl = REACT_APP_SUPABASE_URL
const supabaseKey = REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export const useLiveScore = (matchId) => {
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!matchId) return;

    // 1. Initial Fetch of the current match state
    const fetchInitialScore = async () => {
      const { data, error } = await supabase
        .from('matches')
        .select(`*, team1:team1Id(teamName), team2:team2Id(teamName)`)
        .eq('id', matchId)
        .single();

      if (!error) setMatch(data);
      setLoading(false);
    };

    fetchInitialScore();

    // 2. Realtime Subscription
    const channel = supabase
      .channel(`live-match-${matchId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'matches',
          filter: `id=eq.${matchId}`,
        },
        (payload) => {
          console.log('Real-time update:', payload.new);
          // Update state with the new data from our SQL triggers
          setMatch((prev) => ({ ...prev, ...payload.new }));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [matchId]);

  return { match, loading };
};