// Campus data structure defining all districts and buildings based on actual curriculum
export const campusData = {
    districts: [
        {
            id: 'mechanics',
            name: 'Mechanics Quadrant',
            theme: 'Motion, forces, energy, and rotational dynamics',
            color: '#2196F3',
            position: { x: 100, y: 150 },
            buildings: [
                {
                    id: 'CH_PHY_01',
                    name: 'Kinematics Hall',
                    description: 'Motion in one and two dimensions, projectile motion, relative motion',
                    shape: 'rect',
                    coords: { x: 120, y: 180, width: 90, height: 65 },
                    chapterId: 'CH_PHY_01'
                },
                {
                    id: 'CH_PHY_02',
                    name: "Newton's Laws Center",
                    description: 'Forces, friction, and laws of motion',
                    shape: 'rect',
                    coords: { x: 120, y: 265, width: 90, height: 65 },
                    chapterId: 'CH_PHY_02'
                },
                {
                    id: 'CH_PHY_03',
                    name: 'Work, Power & Energy Wing',
                    description: 'Work, energy, power, and circular motion',
                    shape: 'rect',
                    coords: { x: 120, y: 350, width: 90, height: 65 },
                    chapterId: 'CH_PHY_03'
                },
                {
                    id: 'CH_PHY_04',
                    name: 'Center of Mass Laboratory',
                    description: 'Center of mass and collision dynamics',
                    shape: 'rect',
                    coords: { x: 230, y: 180, width: 90, height: 65 },
                    chapterId: 'CH_PHY_04'
                },
                {
                    id: 'CH_PHY_05',
                    name: 'Rotational Dynamics Lab',
                    description: 'Rotational motion, torque, and angular momentum',
                    shape: 'circle',
                    coords: { x: 275, y: 290, r: 45 },
                    chapterId: 'CH_PHY_05'
                },
                {
                    id: 'CH_PHY_06',
                    name: 'Gravitation Observatory',
                    description: 'Universal gravitation, planetary motion, satellites',
                    shape: 'rect',
                    coords: { x: 230, y: 350, width: 90, height: 65 },
                    chapterId: 'CH_PHY_06'
                },
                {
                    id: 'CH_PHY_07',
                    name: 'Fluids Research Center',
                    description: 'Fluid mechanics, pressure, buoyancy, and flow',
                    shape: 'rect',
                    coords: { x: 120, y: 435, width: 90, height: 65 },
                    chapterId: 'CH_PHY_07'
                }
            ]
        },
        {
            id: 'thermodynamics',
            name: 'Thermodynamics Sector',
            theme: 'Heat, temperature, and energy transfer',
            color: '#FF5722',
            position: { x: 370, y: 100 },
            buildings: [
                {
                    id: 'CH_PHY_08',
                    name: 'Thermal Expansion Lab',
                    description: 'Thermal properties and expansion of matter',
                    shape: 'rect',
                    coords: { x: 390, y: 130, width: 95, height: 60 },
                    chapterId: 'CH_PHY_08'
                },
                {
                    id: 'CH_PHY_09',
                    name: 'Kinetic Theory Workshop',
                    description: 'Kinetic theory of gases and molecular behavior',
                    shape: 'rect',
                    coords: { x: 390, y: 210, width: 95, height: 60 },
                    chapterId: 'CH_PHY_09'
                },
                {
                    id: 'CH_PHY_10',
                    name: 'Thermodynamics Center',
                    description: 'Laws of thermodynamics and heat engines',
                    shape: 'rect',
                    coords: { x: 390, y: 290, width: 95, height: 60 },
                    chapterId: 'CH_PHY_10'
                },
                {
                    id: 'CH_PHY_11',
                    name: 'Heat Transfer Institute',
                    description: 'Conduction, convection, and radiation',
                    shape: 'rect',
                    coords: { x: 390, y: 370, width: 95, height: 60 },
                    chapterId: 'CH_PHY_11'
                }
            ]
        },
        {
            id: 'waves',
            name: 'Waves & Oscillations District',
            theme: 'Wave motion, sound, and oscillations',
            color: '#00BCD4',
            position: { x: 550, y: 150 },
            buildings: [
                {
                    id: 'CH_PHY_12',
                    name: 'Oscillations Pavilion',
                    description: 'Simple harmonic motion and oscillatory systems',
                    shape: 'rect',
                    coords: { x: 570, y: 180, width: 100, height: 55 },
                    chapterId: 'CH_PHY_12'
                },
                {
                    id: 'CH_PHY_13',
                    name: 'Wave Mechanics Hall',
                    description: 'Wave motion, superposition, interference, and sound',
                    shape: 'path',
                    coords: { d: 'M 570 255 Q 620 235, 670 255 Q 620 275, 570 255 Z' },
                    chapterId: 'CH_PHY_13'
                }
            ]
        },
        {
            id: 'electromagnetism',
            name: 'Electricity & Magnetism Hub',
            theme: 'Electric and magnetic fields, circuits, and induction',
            color: '#9C27B0',
            position: { x: 350, y: 470 },
            buildings: [
                {
                    id: 'CH_PHY_14',
                    name: 'Electrostatics Building',
                    description: 'Electric charge, field, potential, and Gauss law',
                    shape: 'rect',
                    coords: { x: 370, y: 490, width: 90, height: 65 },
                    chapterId: 'CH_PHY_14'
                },
                {
                    id: 'CH_PHY_15',
                    name: 'Capacitance Laboratory',
                    description: 'Capacitors, dielectrics, and energy storage',
                    shape: 'rect',
                    coords: { x: 370, y: 575, width: 90, height: 65 },
                    chapterId: 'CH_PHY_15'
                },
                {
                    id: 'CH_PHY_16',
                    name: 'Current Electricity Center',
                    description: 'Circuits, resistance, Kirchhoff laws, and DC circuits',
                    shape: 'rect',
                    coords: { x: 480, y: 490, width: 90, height: 65 },
                    chapterId: 'CH_PHY_16'
                },
                {
                    id: 'CH_PHY_17',
                    name: 'Magnetism Tower',
                    description: 'Magnetic fields, forces, and effects of current',
                    shape: 'rect',
                    coords: { x: 480, y: 575, width: 90, height: 65 },
                    chapterId: 'CH_PHY_17'
                },
                {
                    id: 'CH_PHY_18',
                    name: 'Electromagnetic Induction Lab',
                    description: 'Faraday law, Lenz law, and induced EMF',
                    shape: 'rect',
                    coords: { x: 590, y: 490, width: 90, height: 65 },
                    chapterId: 'CH_PHY_18'
                },
                {
                    id: 'CH_PHY_19',
                    name: 'AC Circuits Institute',
                    description: 'Alternating current, impedance, and resonance',
                    shape: 'rect',
                    coords: { x: 590, y: 575, width: 90, height: 65 },
                    chapterId: 'CH_PHY_19'
                }
            ]
        },
        {
            id: 'optics',
            name: 'Optics Peninsula',
            theme: 'Light, reflection, refraction, and optical instruments',
            color: '#FFC107',
            position: { x: 100, y: 550 },
            buildings: [
                {
                    id: 'CH_PHY_24',
                    name: 'Geometrical Optics Observatory',
                    description: 'Ray optics, mirrors, lenses, and optical instruments',
                    shape: 'circle',
                    coords: { x: 170, y: 600, r: 50 },
                    chapterId: 'CH_PHY_24'
                },
                {
                    id: 'CH_PHY_25',
                    name: 'Wave Optics Laboratory',
                    description: 'Interference, diffraction, polarization, and wave nature of light',
                    shape: 'rect',
                    coords: { x: 240, y: 570, width: 100, height: 60 },
                    chapterId: 'CH_PHY_25'
                }
            ]
        },
        {
            id: 'modern-physics',
            name: 'Modern Physics Research Park',
            theme: 'Quantum mechanics, atomic structure, and nuclear physics',
            color: '#E91E63',
            position: { x: 550, y: 350 },
            buildings: [
                {
                    id: 'CH_PHY_20',
                    name: 'Atomic Structure Center',
                    description: 'Atomic models, spectra, and quantum theory',
                    shape: 'circle',
                    coords: { x: 600, y: 385, r: 40 },
                    chapterId: 'CH_PHY_20'
                },
                {
                    id: 'CH_PHY_21',
                    name: 'Dual Nature Laboratory',
                    description: 'Wave-particle duality and photoelectric effect',
                    shape: 'rect',
                    coords: { x: 570, y: 445, width: 85, height: 55 },
                    chapterId: 'CH_PHY_21'
                },
                {
                    id: 'CH_PHY_22',
                    name: 'X-Ray Research Facility',
                    description: 'X-rays, production, and applications',
                    shape: 'rect',
                    coords: { x: 675, y: 370, width: 75, height: 50 },
                    chapterId: 'CH_PHY_22'
                },
                {
                    id: 'CH_PHY_23',
                    name: 'Nuclear Physics Reactor',
                    description: 'Nuclear reactions, radioactivity, and particle physics',
                    shape: 'rect',
                    coords: { x: 675, y: 440, width: 75, height: 60 },
                    chapterId: 'CH_PHY_23'
                }
            ]
        }
    ]
};

// Helper function to get all buildings across districts
export const getAllBuildings = () => {
    return campusData.districts.flatMap(district =>
        district.buildings.map(building => ({
            ...building,
            districtId: district.id,
            districtName: district.name,
            districtColor: district.color
        }))
    );
};

// Helper function to get building by ID
export const getBuildingById = (buildingId) => {
    for (const district of campusData.districts) {
        const building = district.buildings.find(b => b.id === buildingId);
        if (building) {
            return {
                ...building,
                districtId: district.id,
                districtName: district.name,
                districtColor: district.color
            };
        }
    }
    return null;
};

// Helper function to get district by ID
export const getDistrictById = (districtId) => {
    return campusData.districts.find(d => d.id === districtId);
};

// Helper function to get buildings by district
export const getBuildingsByDistrict = (districtId) => {
    const district = getDistrictById(districtId);
    return district ? district.buildings : [];
};
