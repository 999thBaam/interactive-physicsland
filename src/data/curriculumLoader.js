// Load and parse all curriculum JSON files
import kinematics from '../Curriculum /physics copy/CH_PHY_01_kinematics.json';
import newtonsLaws from '../Curriculum /physics copy/CH_PHY_02_newtons_laws.json';
import wpeCircular from '../Curriculum /physics copy/CH_PHY_03_wpe_circular.json';
import com from '../Curriculum /physics copy/CH_PHY_04_com.json';
import rotationalMotion from '../Curriculum /physics copy/CH_PHY_05_rotational_motion.json';
import gravitation from '../Curriculum /physics copy/CH_PHY_06_gravitation.json';
import fluids from '../Curriculum /physics copy/CH_PHY_07_fluids.json';
import thermalExpansion from '../Curriculum /physics copy/CH_PHY_08_thermal_expansion.json';
import ktg from '../Curriculum /physics copy/CH_PHY_09_ktg.json';
import thermodynamics from '../Curriculum /physics copy/CH_PHY_10_thermodynamics.json';
import heatTransfer from '../Curriculum /physics copy/CH_PHY_11_heat_transfer.json';
import oscillations from '../Curriculum /physics copy/CH_PHY_12_oscillations.json';
import waves from '../Curriculum /physics copy/CH_PHY_13_waves.json';
import electrostatics from '../Curriculum /physics copy/CH_PHY_14_electrostatics.json';
import capacitance from '../Curriculum /physics copy/CH_PHY_15_capacitance.json';
import currentElectricity from '../Curriculum /physics copy/CH_PHY_16_current_electricity.json';
import meec from '../Curriculum /physics copy/CH_PHY_17_MEEC.json';
import emi from '../Curriculum /physics copy/CH_PHY_18_EMI.json';
import ac from '../Curriculum /physics copy/CH_PHY_19_AC.json';
import atomicStructure from '../Curriculum /physics copy/CH_PHY_20_atomic_structure.json';
import dualNature from '../Curriculum /physics copy/CH_PHY_21_dual_nature.json';
import xRays from '../Curriculum /physics copy/CH_PHY_22_X_rays.json';
import nuclearPhysics from '../Curriculum /physics copy/CH_PHY_23_nuclearphysics.json';
import geometricalOptics from '../Curriculum /physics copy/CH_PHY_24_geometrical_optics.json';
import waveOptics from '../Curriculum /physics copy/CH_PHY_25_wave_optics.json';

// All curriculum chapters
export const curriculumChapters = [
    kinematics,
    newtonsLaws,
    wpeCircular,
    com,
    rotationalMotion,
    gravitation,
    fluids,
    thermalExpansion,
    ktg,
    thermodynamics,
    heatTransfer,
    oscillations,
    waves,
    electrostatics,
    capacitance,
    currentElectricity,
    meec,
    emi,
    ac,
    atomicStructure,
    dualNature,
    xRays,
    nuclearPhysics,
    geometricalOptics,
    waveOptics
];

// Helper function to get chapter by ID
export const getChapterById = (chapterId) => {
    return curriculumChapters.find(chapter => chapter.id === chapterId);
};

// Helper function to get all topics for a chapter
export const getChapterTopics = (chapterId) => {
    const chapter = getChapterById(chapterId);
    return chapter ? chapter.topics : [];
};

// Helper function to count total subtopics in a chapter
export const getChapterSubtopicCount = (chapterId) => {
    const chapter = getChapterById(chapterId);
    if (!chapter || !chapter.topics) return 0;

    return chapter.topics.reduce((total, topic) => {
        return total + (topic.subtopics ? topic.subtopics.length : 0);
    }, 0);
};
