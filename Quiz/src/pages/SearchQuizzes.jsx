import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './SearchQuizzes.css';

export default function SearchQuizzes() {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const [category, setCategory] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        searchQuizzes();
    }, [searchQuery, difficulty, category, currentPage]);

    const searchQuizzes = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:5000/api/quizzes/search', {
                params: {
                    q: searchQuery,
                    difficulty: difficulty,
                    category: category,
                    page: currentPage,
                    limit: 10
                }
            });
            setQuizzes(response.data.quizzes);
            setTotalPages(response.data.pagination.pages);
        } catch (error) {
            console.error('Error searching quizzes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleQuizClick = (quizName) => {
        navigate(`/quiz/${quizName}`);
    };

    return (
        <div className="search-quizzes-container">
            <div className="search-header">
                <h1>🔍 Find Quizzes</h1>
            </div>

            <div className="filter-section">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search by quiz name or category..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="search-input"
                    />
                </div>

                <div className="filters">
                    <select
                        value={difficulty}
                        onChange={(e) => {
                            setDifficulty(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="filter-select"
                    >
                        <option value="">All Difficulties</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>

                    <select
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="filter-select"
                    >
                        <option value="">All Categories</option>
                        <option value="frontend">Frontend</option>
                        <option value="backend">Backend</option>
                        <option value="database">Database</option>
                        <option value="react">React</option>
                        <option value="nextjs">Next.js</option>
                        <option value="os">Operating System</option>
                        <option value="system-design">System Design</option>
                        <option value="data-science">Data Science</option>
                    </select>
                </div>
            </div>

            <div className="quizzes-grid">
                {loading ? (
                    <div className="loading">Loading quizzes...</div>
                ) : quizzes.length > 0 ? (
                    quizzes.map((quiz) => (
                        <div key={quiz._id} className="quiz-card">
                            <div className="quiz-card-header">
                                <h3>{quiz.name}</h3>
                                <span className={`difficulty-badge ${quiz.difficulty?.toLowerCase()}`}>
                                    {quiz.difficulty}
                                </span>
                            </div>

                            <p className="quiz-description">{quiz.description}</p>

                            <div className="quiz-meta">
                                <span className="meta-item">
                                    <i>❓</i> {quiz.totalQuestions} Questions
                                </span>
                                <span className="meta-item">
                                    <i>⏱️</i> {quiz.timeLimit} mins
                                </span>
                                <span className="meta-item">
                                    <i>📚</i> {quiz.category}
                                </span>
                            </div>

                            <button
                                onClick={() => handleQuizClick(quiz.name)}
                                className="start-quiz-btn"
                            >
                                Start Quiz
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="no-results">
                        <p>No quizzes found. Try adjusting your filters.</p>
                    </div>
                )}
            </div>

            {quizzes.length > 0 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                        className="pagination-btn"
                    >
                        ← Previous
                    </button>

                    <div className="page-info">
                        Page <span>{currentPage}</span> of <span>{totalPages}</span>
                    </div>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                        className="pagination-btn"
                    >
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
}
