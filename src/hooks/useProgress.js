import { useState, useEffect } from 'react';

const STORAGE_KEY = 'physicsland_progress';

export const useProgress = () => {
    const [completedBuildings, setCompletedBuildings] = useState([]);
    const [currentBuilding, setCurrentBuilding] = useState(null);

    // Load progress from localStorage on mount
    useEffect(() => {
        const savedProgress = localStorage.getItem(STORAGE_KEY);
        if (savedProgress) {
            try {
                const parsed = JSON.parse(savedProgress);
                setCompletedBuildings(parsed.completedBuildings || []);
                setCurrentBuilding(parsed.currentBuilding || null);
            } catch (error) {
                console.error('Failed to load progress:', error);
            }
        }
    }, []);

    // Save progress to localStorage whenever it changes
    useEffect(() => {
        const progressData = {
            completedBuildings,
            currentBuilding,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progressData));
    }, [completedBuildings, currentBuilding]);

    const markBuildingComplete = (buildingId) => {
        if (!completedBuildings.includes(buildingId)) {
            setCompletedBuildings(prev => [...prev, buildingId]);
        }
    };

    const markBuildingIncomplete = (buildingId) => {
        setCompletedBuildings(prev => prev.filter(id => id !== buildingId));
    };

    const setActiveBuildingId = (buildingId) => {
        setCurrentBuilding(buildingId);
    };

    const isBuildingCompleted = (buildingId) => {
        return completedBuildings.includes(buildingId);
    };

    const getDistrictProgress = (districtId, buildings) => {
        const districtBuildings = buildings.filter(b => b.districtId === districtId);
        const completedCount = districtBuildings.filter(b =>
            completedBuildings.includes(b.id)
        ).length;

        return {
            total: districtBuildings.length,
            completed: completedCount,
            percentage: districtBuildings.length > 0
                ? Math.round((completedCount / districtBuildings.length) * 100)
                : 0
        };
    };

    const getOverallProgress = (totalBuildings) => {
        return {
            total: totalBuildings,
            completed: completedBuildings.length,
            percentage: totalBuildings > 0
                ? Math.round((completedBuildings.length / totalBuildings) * 100)
                : 0
        };
    };

    const resetProgress = () => {
        setCompletedBuildings([]);
        setCurrentBuilding(null);
        localStorage.removeItem(STORAGE_KEY);
    };

    return {
        completedBuildings,
        currentBuilding,
        markBuildingComplete,
        markBuildingIncomplete,
        setActiveBuildingId,
        isBuildingCompleted,
        getDistrictProgress,
        getOverallProgress,
        resetProgress
    };
};
