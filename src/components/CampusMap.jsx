import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { campusData } from '../data/campusData';
import { buildingVariants, districtAnimations } from '../utils/animations';
import './CampusMap.css';

const CampusMap = ({ onBuildingClick, selectedBuilding, completedBuildings = [] }) => {
    const [hoveredBuilding, setHoveredBuilding] = useState(null);
    const [viewBox, setViewBox] = useState({ x: 0, y: 0, width: 800, height: 700 });
    const [zoom, setZoom] = useState(1);

    const handleZoomIn = () => {
        setZoom(prev => Math.min(prev * 1.3, 3));
    };

    const handleZoomOut = () => {
        setZoom(prev => Math.max(prev / 1.3, 0.5));
    };

    const handleReset = () => {
        setZoom(1);
        setViewBox({ x: 0, y: 0, width: 800, height: 700 });
    };

    const renderBuilding = (building, district) => {
        const isHovered = hoveredBuilding === building.id;
        const isSelected = selectedBuilding === building.id;
        const isCompleted = completedBuildings.includes(building.id);

        const state = isSelected ? 'active' : isCompleted ? 'completed' : isHovered ? 'hover' : 'idle';

        let element;

        if (building.shape === 'rect') {
            element = (
                <motion.rect
                    {...building.coords}
                    variants={buildingVariants}
                    initial="idle"
                    animate={state}
                    className={`building district-${district.id}`}
                    stroke={district.color}
                    strokeWidth="2"
                    fill={isCompleted ? `${district.color}40` : `${district.color}20`}
                    onMouseEnter={() => setHoveredBuilding(building.id)}
                    onMouseLeave={() => setHoveredBuilding(null)}
                    onClick={() => onBuildingClick(building.id)}
                    style={{ cursor: 'pointer' }}
                />
            );
        } else if (building.shape === 'circle') {
            element = (
                <motion.circle
                    {...building.coords}
                    variants={buildingVariants}
                    initial="idle"
                    animate={state}
                    className={`building district-${district.id}`}
                    stroke={district.color}
                    strokeWidth="2"
                    fill={isCompleted ? `${district.color}40` : `${district.color}20`}
                    onMouseEnter={() => setHoveredBuilding(building.id)}
                    onMouseLeave={() => setHoveredBuilding(null)}
                    onClick={() => onBuildingClick(building.id)}
                    style={{ cursor: 'pointer' }}
                />
            );
        } else if (building.shape === 'path') {
            element = (
                <motion.path
                    d={building.coords.d}
                    variants={buildingVariants}
                    initial="idle"
                    animate={state}
                    className={`building district-${district.id}`}
                    stroke={district.color}
                    strokeWidth="2"
                    fill={isCompleted ? `${district.color}40` : `${district.color}20`}
                    onMouseEnter={() => setHoveredBuilding(building.id)}
                    onMouseLeave={() => setHoveredBuilding(null)}
                    onClick={() => onBuildingClick(building.id)}
                    style={{ cursor: 'pointer' }}
                />
            );
        }

        return (
            <g key={building.id}>
                {element}

                {/* Building label on hover */}
                <AnimatePresence>
                    {isHovered && (
                        <motion.g
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <rect
                                x={building.shape === 'circle' ? building.coords.x - 60 : building.coords.x}
                                y={building.shape === 'circle' ? building.coords.y - building.coords.r - 30 : building.coords.y - 25}
                                width="120"
                                height="20"
                                fill="rgba(10, 26, 47, 0.95)"
                                stroke={district.color}
                                strokeWidth="1"
                                rx="3"
                            />
                            <text
                                x={building.shape === 'circle' ? building.coords.x : building.coords.x + 60}
                                y={building.shape === 'circle' ? building.coords.y - building.coords.r - 15 : building.coords.y - 10}
                                textAnchor="middle"
                                fill={district.color}
                                fontSize="10"
                                fontFamily="var(--font-mono)"
                                className="tech-label"
                            >
                                {building.name}
                            </text>
                        </motion.g>
                    )}
                </AnimatePresence>
            </g>
        );
    };

    const renderDistrictDecorations = (district) => {
        const decorations = [];

        // Add district-specific animated decorations
        if (district.id === 'mechanics') {
            // Rotating gear decoration
            decorations.push(
                <motion.g
                    key="gear"
                    animate={districtAnimations.mechanics.gear}
                >
                    <circle
                        cx={district.position.x + 50}
                        cy={district.position.y + 50}
                        r="20"
                        fill="none"
                        stroke={district.color}
                        strokeWidth="2"
                        opacity="0.3"
                    />
                    {[0, 60, 120, 180, 240, 300].map(angle => (
                        <line
                            key={angle}
                            x1={district.position.x + 50}
                            y1={district.position.y + 50}
                            x2={district.position.x + 50 + Math.cos(angle * Math.PI / 180) * 25}
                            y2={district.position.y + 50 + Math.sin(angle * Math.PI / 180) * 25}
                            stroke={district.color}
                            strokeWidth="2"
                            opacity="0.3"
                        />
                    ))}
                </motion.g>
            );
        } else if (district.id === 'waves') {
            // Wave ripple decoration
            [0, 1, 2].map(i => {
                decorations.push(
                    <motion.path
                        key={`wave-${i}`}
                        d={`M ${district.position.x + 200} ${district.position.y + 20 + i * 15} Q ${district.position.x + 250} ${district.position.y + 10 + i * 15}, ${district.position.x + 300} ${district.position.y + 20 + i * 15}`}
                        fill="none"
                        stroke={district.color}
                        strokeWidth="1.5"
                        opacity="0.3"
                        animate={districtAnimations.waves.ripple}
                    />
                );
            });
        } else if (district.id === 'electromagnetism') {
            // Circuit path decoration
            decorations.push(
                <motion.path
                    key="circuit"
                    d={`M ${district.position.x} ${district.position.y} L ${district.position.x + 50} ${district.position.y} L ${district.position.x + 50} ${district.position.y + 50}`}
                    fill="none"
                    stroke={district.color}
                    strokeWidth="2"
                    strokeDasharray="10 5"
                    opacity="0.4"
                    animate={districtAnimations.electromagnetism.flow}
                />
            );
        } else if (district.id === 'optics') {
            // Light beam decoration
            decorations.push(
                <motion.line
                    key="beam"
                    x1={district.position.x + 200}
                    y1={district.position.y}
                    x2={district.position.x + 300}
                    y2={district.position.y + 50}
                    stroke={district.color}
                    strokeWidth="2"
                    opacity="0.5"
                    animate={districtAnimations.optics.beam}
                />
            );
        } else if (district.id === 'modern-physics') {
            // Particle trail decoration
            [0, 1, 2, 3].map(i => {
                decorations.push(
                    <motion.circle
                        key={`particle-${i}`}
                        cx={district.position.x + 20}
                        cy={district.position.y + 20}
                        r="3"
                        fill={district.color}
                        opacity="0.6"
                        animate={districtAnimations.modernPhysics.particle}
                        transition={{ delay: i * 0.5 }}
                    />
                );
            });
        }

        return decorations;
    };

    return (
        <div className="campus-map-container">
            {/* Zoom Controls */}
            <div className="zoom-controls">
                <button className="blueprint-button zoom-btn" onClick={handleZoomIn}>
                    +
                </button>
                <button className="blueprint-button zoom-btn" onClick={handleZoomOut}>
                    −
                </button>
                <button className="blueprint-button zoom-btn" onClick={handleReset}>
                    ⟲
                </button>
            </div>

            {/* SVG Campus Map */}
            <svg
                className="campus-svg"
                viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width / zoom} ${viewBox.height / zoom}`}
                preserveAspectRatio="xMidYMid meet"
            >
                {/* Background grid */}
                <defs>
                    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                        <path
                            d="M 50 0 L 0 0 0 50"
                            fill="none"
                            stroke="rgba(33, 230, 193, 0.1)"
                            strokeWidth="1"
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Render all districts */}
                {campusData.districts.map(district => (
                    <g key={district.id} className={`district-group district-${district.id}`}>
                        {/* District decorations */}
                        {renderDistrictDecorations(district)}

                        {/* District label */}
                        <text
                            x={district.position.x}
                            y={district.position.y - 10}
                            fill={district.color}
                            fontSize="14"
                            fontWeight="600"
                            fontFamily="var(--font-mono)"
                            className="tech-label"
                        >
                            {district.name.toUpperCase()}
                        </text>

                        {/* District buildings */}
                        {district.buildings.map(building => renderBuilding(building, district))}
                    </g>
                ))}
            </svg>
        </div>
    );
};

export default CampusMap;
