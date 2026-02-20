import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { motion, useInView } from 'framer-motion';
// Three.js imported via React Three Fiber
import './styles/Skills.css';

const skillCategories = [
  {
    name: 'Languages',
    color: '#00E5FF',
    skills: ['C', 'C++', 'Java', 'JavaScript', 'Python'],
  },
  {
    name: 'Frontend',
    color: '#7B61FF',
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    name: 'Database',
    color: '#00FFFF',
    skills: ['MySQL'],
  },
  {
    name: 'Core Concepts',
    color: '#ff006e',
    skills: ['OOP', 'DBMS', 'AI/ML Basics'],
  },
  {
    name: 'Tools',
    color: '#FFD700',
    skills: ['Git', 'VS Code'],
  },
];

/* ── 3D Skill Node ── */
function SkillNode({ position, skill, color, index }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      <group ref={meshRef} position={position}>
        <mesh>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            transparent
            opacity={0.8}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.08}
            wireframe
          />
        </mesh>
        <Html center distanceFactor={8} style={{ pointerEvents: 'none' }}>
          <div className="skill-3d-label" style={{ color }}>
            {skill}
          </div>
        </Html>
      </group>
    </Float>
  );
}

/* ── Central Core ── */
function CentralCore() {
  const coreRef = useRef();
  
  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      coreRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={coreRef}>
      <mesh>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.7, 0]} />
        <meshBasicMaterial
          color="#7B61FF"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

/* ── Orbit Ring ── */
function OrbitRing({ radius, color, speed }) {
  const ringRef = useRef();
  
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * speed;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.003, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.15} />
    </mesh>
  );
}

/* ── 3D Skills Scene ── */
function SkillsScene() {
  const allSkills = useMemo(() => {
    const skills = [];
    let index = 0;
    skillCategories.forEach((cat, catIdx) => {
      const radius = 1.8 + catIdx * 0.7;
      cat.skills.forEach((skill, skillIdx) => {
        const angle = (skillIdx / cat.skills.length) * Math.PI * 2 + catIdx * 0.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (Math.random() - 0.5) * 1.5;
        skills.push({
          skill,
          color: cat.color,
          position: [x, y, z],
          index: index++,
        });
      });
    });
    return skills;
  }, []);

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={0.4} color="#00E5FF" />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#7B61FF" />

      <CentralCore />

      {skillCategories.map((cat, i) => (
        <OrbitRing
          key={cat.name}
          radius={1.8 + i * 0.7}
          color={cat.color}
          speed={0.1 + i * 0.05}
        />
      ))}

      {allSkills.map((s) => (
        <SkillNode
          key={s.skill}
          position={s.position}
          skill={s.skill}
          color={s.color}
          index={s.index}
        />
      ))}
    </>
  );
}

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="skills-section" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        SKILLS
      </motion.h2>

      <motion.div
        className="skills-3d-container"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <Canvas
          camera={{ position: [0, 2, 6], fov: 50 }}
          dpr={[1, 1.5]}
          style={{ height: '500px' }}
        >
          <SkillsScene />
        </Canvas>
      </motion.div>

      <motion.div
        className="skills-legend"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        {skillCategories.map((cat) => (
          <div key={cat.name} className="legend-item">
            <div className="legend-color" style={{ background: cat.color, boxShadow: `0 0 10px ${cat.color}40` }} />
            <div className="legend-info">
              <span className="legend-name">{cat.name}</span>
              <span className="legend-skills">{cat.skills.join(' • ')}</span>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
