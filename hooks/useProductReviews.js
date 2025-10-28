import { useState, useEffect } from 'react';

export const useProductReviews = (productId) => {
  const [reviewStats, setReviewStats] = useState({
    averageRating: 0,
    totalReviews: 0,
    loading: true,
    error: null
  });

  useEffect(() => {
    const fetchReviewStats = async () => {
      if (!productId) return;
      
      try {
        setReviewStats(prev => ({ ...prev, loading: true, error: null }));
        
        const response = await fetch(`/api/reviews?productId=${productId}&limit=1`);
        const data = await response.json();

        if (data.success) {
          setReviewStats({
            averageRating: data.stats.averageRating || 0,
            totalReviews: data.stats.totalReviews || 0,
            loading: false,
            error: null
          });
        } else {
          setReviewStats(prev => ({
            ...prev,
            loading: false,
            error: data.message
          }));
        }
      } catch (error) {
        setReviewStats(prev => ({
          ...prev,
          loading: false,
          error: 'Failed to fetch review stats'
        }));
      }
    };

    fetchReviewStats();
  }, [productId]);

  return reviewStats;
};