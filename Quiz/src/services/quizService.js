
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const quizService = {
  // Original methods
  saveQuizResult: (quizId, score, subject) => {
    const userId = localStorage.getItem('userId');
    const results = JSON.parse(localStorage.getItem(`quizResults_${userId}`) || '{}');

    const newResult = {
      date: new Date().toISOString(),
      score,
      subject,
      quizId
    };

    if (!results[quizId]) {
      results[quizId] = [];
    }
    results[quizId].push(newResult);
    localStorage.setItem(`quizResults_${userId}`, JSON.stringify(results));
    this.checkAndUpdateAchievements(userId, results);
  },

  getUserStats: () => {
    const userId = localStorage.getItem('userId');
    const results = JSON.parse(localStorage.getItem(`quizResults_${userId}`) || '{}');
    const attemptedQuizzes = JSON.parse(localStorage.getItem('attemptedQuizzes') || '{}');
    let totalScore = 0;
    let totalAttempts = 0;
    const subjectStats = {};

    Object.values(results).flat().forEach(result => {
      totalScore += result.score;
      totalAttempts++;

      if (!subjectStats[result.subject]) {
        subjectStats[result.subject] = {
          attempts: 0,
          totalScore: 0
        };
      }

      subjectStats[result.subject].attempts++;
      subjectStats[result.subject].totalScore += result.score;
    });

    return {
      averageScore: totalAttempts ? (totalScore / totalAttempts).toFixed(2) : 0,
      totalAttempts,
      subjectStats: Object.entries(subjectStats).reduce((acc, [subject, stats]) => ({
        ...acc,
        [subject]: {
          attempts: stats.attempts,
          avgScore: (stats.totalScore / stats.attempts).toFixed(2)
        }
      }), {})
    };
  },

  getRecentActivity: (limit = 5) => {
    const userId = localStorage.getItem('userId');
    const results = JSON.parse(localStorage.getItem(`quizResults_${userId}`) || '{}');

    return Object.values(results)
      .flat()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit)
      .map(activity => ({
        date: new Date(activity.date).toLocaleDateString(),
        description: `Completed ${activity.subject} quiz with score: ${activity.score}%`
      }));
  },

  checkAndUpdateAchievements: (userId, results) => {
    const achievements = [];
    const totalAttempts = Object.values(results).flat().length;
    if (totalAttempts >= 5) achievements.push('Quiz Explorer: Complete 5 quizzes');
    if (totalAttempts >= 10) achievements.push('Quiz Master: Complete 10 quizzes');
    const highScores = Object.values(results).flat().filter(r => r.score >= 90).length;
    if (highScores >= 3) achievements.push('Excellence: Score 90%+ in 3 quizzes');

    localStorage.setItem(`achievements_${userId}`, JSON.stringify(achievements));
  },

  // Leaderboard endpoints
  getGlobalLeaderboard: (page = 1, limit = 10) => {
    return axios.get(`${API_BASE_URL}/leaderboard/global`, {
      params: { page, limit }
    });
  },

  getWeeklyLeaderboard: () => {
    return axios.get(`${API_BASE_URL}/leaderboard/weekly`);
  },

  getUserLeaderboardPosition: (email) => {
    return axios.get(`${API_BASE_URL}/leaderboard/user/${email}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  },

  // Analytics endpoints
  getUserAnalytics: (email) => {
    return axios.get(`${API_BASE_URL}/analytics/user/${email}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  },

  getQuizAnalytics: (quizName) => {
    return axios.get(`${API_BASE_URL}/analytics/quiz/${quizName}`);
  },

  // Search & Pagination endpoints
  searchQuizzes: (query = '', difficulty = '', category = '', page = 1, limit = 10) => {
    return axios.get(`${API_BASE_URL}/quizzes/search`, {
      params: { q: query, difficulty, category, page, limit }
    });
  },

  getPaginatedQuizzes: (page = 1, limit = 10, difficulty = '', category = '') => {
    return axios.get(`${API_BASE_URL}/quizzes/paginated`, {
      params: { page, limit, difficulty, category }
    });
  },

  // OTP endpoints
  sendOTP: (email, purpose = 'email-verification') => {
    return axios.post(`${API_BASE_URL}/auth/send-otp`, {
      email,
      purpose
    });
  },

  verifyOTP: (email, otp, purpose = 'email-verification') => {
    return axios.post(`${API_BASE_URL}/auth/verify-otp`, {
      email,
      otp,
      purpose
    });
  },

  // Quiz Room endpoints
  createQuizRoom: (quizName, maxParticipants = 5, timePerQuestion = 30) => {
    return axios.post(`${API_BASE_URL}/quiz-rooms/create`, {
      quizName,
      maxParticipants,
      timePerQuestion
    }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  },

  getQuizRoom: (roomId) => {
    return axios.get(`${API_BASE_URL}/quiz-rooms/${roomId}`);
  },

  submitQuizAttempt: (quizName, score, answers, timeTaken) => {
    return axios.post(`${API_BASE_URL}/quiz-attempt`, {
      quizName,
      score,
      answers,
      timeTaken
    }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }
}; 