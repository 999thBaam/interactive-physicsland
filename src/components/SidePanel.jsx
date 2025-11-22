import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { panelVariants, fadeInUp, staggerContainer } from '../utils/animations';
import { getChapterById, getChapterSubtopicCount } from '../data/curriculumLoader';
import './SidePanel.css';

const SidePanel = ({ building, onClose }) => {
    if (!building) return null;

    // Get curriculum data for this building
    const chapterData = getChapterById(building.chapterId);
    const subtopicCount = getChapterSubtopicCount(building.chapterId);

    return (
        <AnimatePresence>
            <motion.div
                className="side-panel blueprint-panel"
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
            >
                {/* Close button */}
                <button className="close-btn" onClick={onClose}>
                    <span>✕</span>
                </button>

                {/* Panel content */}
                <motion.div
                    className="panel-content"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Building header */}
                    <motion.div className="panel-header" variants={fadeInUp}>
                        <div className="building-icon" style={{ color: building.districtColor }}>
                            <svg width="40" height="40" viewBox="0 0 40 40">
                                <rect
                                    x="5"
                                    y="5"
                                    width="30"
                                    height="30"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                />
                                <line x1="20" y1="5" x2="20" y2="35" stroke="currentColor" strokeWidth="1" />
                                <line x1="5" y1="20" x2="35" y2="20" stroke="currentColor" strokeWidth="1" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="building-name">{building.name}</h2>
                            <p className="district-label tech-label" style={{ color: building.districtColor }}>
                                {building.districtName}
                            </p>
                        </div>
                    </motion.div>

                    {/* Building description */}
                    <motion.div className="panel-section" variants={fadeInUp}>
                        <h3 className="section-title">Overview</h3>
                        <p className="building-description">{building.description}</p>
                        {chapterData && (
                            <div className="chapter-stats">
                                <span className="stat-item">
                                    <span className="stat-label">Topics:</span>
                                    <span className="stat-value">{chapterData.topics?.length || 0}</span>
                                </span>
                                <span className="stat-item">
                                    <span className="stat-label">Subtopics:</span>
                                    <span className="stat-value">{subtopicCount}</span>
                                </span>
                            </div>
                        )}
                    </motion.div>

                    {/* Topics list from curriculum */}
                    {chapterData && chapterData.topics && (
                        <motion.div className="panel-section" variants={fadeInUp}>
                            <h3 className="section-title">Topics Covered</h3>
                            <div className="topics-list">
                                {chapterData.topics.map((topic, index) => (
                                    <motion.div
                                        key={topic.id}
                                        className="topic-item blueprint-card"
                                        variants={fadeInUp}
                                        whileHover={{ scale: 1.02, borderColor: building.districtColor }}
                                    >
                                        <div className="topic-header">
                                            <div className="topic-number tech-label" style={{ color: building.districtColor }}>
                                                {String(index + 1).padStart(2, '0')}
                                            </div>
                                            <div className="topic-info">
                                                <div className="topic-name">{topic.title}</div>
                                                {topic.subtopics && (
                                                    <div className="topic-meta tech-label">
                                                        {topic.subtopics.length} subtopics
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Learning resources */}
                    <motion.div className="panel-section" variants={fadeInUp}>
                        <h3 className="section-title">Learning Resources</h3>
                        <div className="resources-grid">
                            <div className="resource-card blueprint-card">
                                <div className="resource-icon">📖</div>
                                <div className="resource-label">Concept Notes</div>
                            </div>
                            <div className="resource-card blueprint-card">
                                <div className="resource-icon">🎥</div>
                                <div className="resource-label">Video Lectures</div>
                            </div>
                            <div className="resource-card blueprint-card">
                                <div className="resource-icon">📝</div>
                                <div className="resource-label">Practice Problems</div>
                            </div>
                            <div className="resource-card blueprint-card">
                                <div className="resource-icon">🧪</div>
                                <div className="resource-label">Simulations</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Action buttons */}
                    <motion.div className="panel-actions" variants={fadeInUp}>
                        <button
                            className="blueprint-button primary-btn"
                            style={{
                                borderColor: building.districtColor,
                                color: building.districtColor
                            }}
                        >
                            Start Learning
                        </button>
                        <button className="blueprint-button secondary-btn">
                            View Progress
                        </button>
                    </motion.div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default SidePanel;
