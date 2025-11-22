import React from 'react';
import { motion } from 'framer-motion';
import { campusData, getAllBuildings } from '../data/campusData';
import { progressBarVariants } from '../utils/animations';
import './ProgressIndicator.css';

const ProgressIndicator = ({ completedBuildings, getDistrictProgress, getOverallProgress }) => {
    const allBuildings = getAllBuildings();
    const overallProgress = getOverallProgress(allBuildings.length);

    return (
        <div className="progress-indicator">
            <div className="progress-header">
                <h3 className="progress-title tech-label">Campus Progress</h3>
                <div className="overall-percentage">
                    {overallProgress.percentage}%
                </div>
            </div>

            <div className="overall-progress">
                <div className="progress-bar">
                    <motion.div
                        className="progress-fill"
                        custom={overallProgress.percentage}
                        variants={progressBarVariants}
                        initial="initial"
                        animate="animate"
                    />
                </div>
                <div className="progress-stats tech-label">
                    {overallProgress.completed} / {overallProgress.total} Buildings
                </div>
            </div>

            <div className="district-progress-list">
                {campusData.districts.map(district => {
                    const progress = getDistrictProgress(district.id, allBuildings);
                    return (
                        <div key={district.id} className="district-progress-item">
                            <div className="district-info">
                                <div
                                    className="district-color-dot"
                                    style={{ backgroundColor: district.color }}
                                />
                                <span className="district-name">{district.name}</span>
                            </div>
                            <div className="district-stats">
                                <span className="tech-label">{progress.completed}/{progress.total}</span>
                                <div className="progress-bar small">
                                    <motion.div
                                        className="progress-fill"
                                        style={{ backgroundColor: district.color }}
                                        custom={progress.percentage}
                                        variants={progressBarVariants}
                                        initial="initial"
                                        animate="animate"
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProgressIndicator;
