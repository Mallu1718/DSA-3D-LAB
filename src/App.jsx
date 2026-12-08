import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Play,
  Sparkles,
  Layers,
  GitCommit,
  Network,
  Cpu,
  Terminal,
  CheckCircle2,
  Circle,
  BookOpen,
  Code2,
  Sliders,
  RotateCcw,
  Award,
  Zap,
  LayoutDashboard,
  Menu,
  X,
  ArrowRight,
  Activity,
  Box,
  Grid,
  Share2,
  Compass,
  Clock,
  ChevronDown,
  Pause,
  Plus,
  Trash2,
  Eye,
  ListOrdered,
  AlertTriangle
} from 'lucide-react';

// ============================================================================
// DATA & CONSTANTS: 11 DSA MODULES IN EXACT CURRICULUM ORDER
// ============================================================================
const DSA_TOPICS = [
  {
    id: 'intro-dsa',
    title: 'Introduction to Data Structures',
    shortDesc: 'Foundational memory layout, Abstract Data Types (ADTs), pointer addressing, and asymptotic Big-O analysis.',
    category: 'Foundations',
    difficulty: 'Beginner',
    timeComplexity: 'O(1) – O(n)',
    spaceComplexity: 'O(n)',
    accent: 'from-cyan-400 via-sky-500 to-indigo-600',
    glow: 'shadow-cyan-500/20',
    badgeColor: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
    iconType: 'intro',
    concepts: ['Abstract Data Types', 'Contiguous vs Linked Memory', 'Asymptotic Big-O Notation', 'Pointer & Reference Models']
  },
  {
    id: 'stack',
    title: 'Stack',
    shortDesc: 'LIFO linear structure with O(1) push, pop, and peek memory frame mechanics.',
    category: 'Linear',
    difficulty: 'Beginner',
    timeComplexity: 'O(1) Push/Pop',
    spaceComplexity: 'O(n)',
    accent: 'from-cyan-400 to-blue-600',
    glow: 'shadow-cyan-500/20',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    iconType: 'stack',
    concepts: ['LIFO Principle', 'Call Stack Frames', 'Overflow & Underflow', 'Expression Evaluation']
  },
  {
    id: 'queue',
    title: 'Queue',
    shortDesc: 'FIFO buffer architecture supporting circular ring buffers and priority scheduling.',
    category: 'Linear',
    difficulty: 'Beginner',
    timeComplexity: 'O(1) Enq/Deq',
    spaceComplexity: 'O(n)',
    accent: 'from-blue-500 to-indigo-600',
    glow: 'shadow-blue-500/20',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    iconType: 'queue',
    concepts: ['FIFO Ordering', 'Front & Rear Pointers', 'Circular Ring Buffer', 'BFS Task Scheduling']
  },
  {
    id: 'singly-linked-list',
    title: 'Singly Linked List',
    shortDesc: 'Dynamic heap-allocated nodes linked via unidirectional memory reference pointers.',
    category: 'Linked Structures',
    difficulty: 'Beginner',
    timeComplexity: 'O(n) Search',
    spaceComplexity: 'O(n)',
    accent: 'from-indigo-500 to-purple-600',
    glow: 'shadow-indigo-500/20',
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    iconType: 'linked',
    concepts: ['Node & Next Pointer', 'Head Traversal', 'O(1) Head Insertion', 'Pointer Reversal']
  },
  {
    id: 'circular-linked-list',
    title: 'Circular Linked List',
    shortDesc: 'Closed-loop topology where the tail node references the head for continuous cycling.',
    category: 'Linked Structures',
    difficulty: 'Intermediate',
    timeComplexity: 'O(n) Search',
    spaceComplexity: 'O(n)',
    accent: 'from-purple-500 to-pink-600',
    glow: 'shadow-purple-500/20',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    iconType: 'circular',
    concepts: ['Closed Loop Topology', 'Round-Robin Scheduling', 'Cycle Detection', 'Tail Pointer Optimization']
  },
  {
    id: 'tower-of-hanoi',
    title: 'Tower of Hanoi',
    shortDesc: 'Classic recursive divide-and-conquer puzzle demonstrating exponential call trees.',
    category: 'Recursion',
    difficulty: 'Intermediate',
    timeComplexity: 'O(2ⁿ)',
    spaceComplexity: 'O(n)',
    accent: 'from-amber-400 to-orange-600',
    glow: 'shadow-amber-500/20',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    iconType: 'hanoi',
    concepts: ['Recursive Subproblems', 'Auxiliary Peg Logic', '2ⁿ - 1 Optimal Moves', 'Recursion Stack Depth']
  },
  {
    id: 'sparse-matrix',
    title: 'Sparse Matrix',
    shortDesc: 'Memory-compressed representation storing only non-zero coordinates (COO / CSR).',
    category: 'Matrices',
    difficulty: 'Intermediate',
    timeComplexity: 'O(nnz)',
    spaceComplexity: 'O(nnz)',
    accent: 'from-emerald-400 to-teal-600',
    glow: 'shadow-emerald-500/20',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    iconType: 'matrix',
    concepts: ['3-Tuple (Row, Col, Val)', 'CSR Compression', 'Fast Transpose', 'Zero-Element Pruning']
  },
  {
    id: 'binary-tree',
    title: 'Binary Tree',
    shortDesc: 'Hierarchical non-linear structure where each parent branches into at most two children.',
    category: 'Trees',
    difficulty: 'Intermediate',
    timeComplexity: 'O(n) Search',
    spaceComplexity: 'O(n)',
    accent: 'from-sky-400 to-cyan-600',
    glow: 'shadow-sky-500/20',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    iconType: 'tree',
    concepts: ['Root, Leaf & Height', 'Complete vs Full Trees', 'Parent-Child Pointers', 'Subtree Decomposition']
  },
  {
    id: 'binary-search-tree',
    title: 'Binary Search Tree',
    shortDesc: 'Ordered binary tree invariant enabling logarithmic average search, floor, and ceiling queries.',
    category: 'Trees',
    difficulty: 'Intermediate',
    timeComplexity: 'O(log n) Avg',
    spaceComplexity: 'O(n)',
    accent: 'from-blue-400 to-violet-600',
    glow: 'shadow-blue-500/20',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    iconType: 'bst',
    concepts: ['Left < Root < Right', 'In-order Sorted Yield', 'Hibbard Deletion', 'O(n) Worst-Case Skew']
  },
  {
    id: 'avl-tree',
    title: 'AVL Tree',
    shortDesc: 'Self-balancing BST enforcing strict height balance factors via LL, RR, LR, RL rotations.',
    category: 'Advanced Trees',
    difficulty: 'Advanced',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(n)',
    accent: 'from-fuchsia-500 to-purple-700',
    glow: 'shadow-fuchsia-500/20',
    badgeColor: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
    iconType: 'avl',
    concepts: ['Balance Factor {-1,0,1}', 'Single & Double Rotations', 'Guaranteed O(log n)', 'Height Re-computation']
  },
  {
    id: 'tree-traversals',
    title: 'Tree Traversals',
    shortDesc: 'Systematic DFS (Inorder, Preorder, Postorder) and BFS (Level-Order) visiting strategies.',
    category: 'Algorithms',
    difficulty: 'Intermediate',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h) / O(w)',
    accent: 'from-teal-400 to-indigo-600',
    glow: 'shadow-teal-500/20',
    badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    iconType: 'traversal',
    concepts: ['Preorder (N-L-R)', 'Inorder (L-N-R)', 'Postorder (L-R-N)', 'Level-Order Queue BFS']
  }
];

// ============================================================================
// CUSTOM SVG MINI-VISUALIZATIONS FOR TOPIC CARDS
// ============================================================================
const TopicMiniGraphic = ({ type }) => {
  switch (type) {
    case 'intro':
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          <rect x="12" y="14" width="22" height="14" rx="3" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1.3" />
          <rect x="46" y="14" width="22" height="14" rx="3" fill="rgba(129,140,248,0.3)" stroke="#818cf8" strokeWidth="1.3" />
          <circle cx="40" cy="43" r="7" fill="rgba(192,132,252,0.35)" stroke="#c084fc" strokeWidth="1.4" />
          <path d="M23 28 L35 38 M57 28 L45 38 M34 21 H46" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="2 2" />
        </svg>
      );
    case 'stack':
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          <path d="M22 10 V52 H58 V10" fill="none" stroke="rgba(56,189,248,0.4)" strokeWidth="2" strokeLinecap="round" />
          <rect x="26" y="40" width="28" height="8" rx="2" fill="rgba(56,189,248,0.3)" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="26" y="29" width="28" height="8" rx="2" fill="rgba(129,140,248,0.4)" stroke="#818cf8" strokeWidth="1.2" />
          <rect x="26" y="15" width="28" height="8" rx="2" fill="rgba(192,132,252,0.6)" stroke="#e879f9" strokeWidth="1.4" className="animate-bounce" />
        </svg>
      );
    case 'queue':
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          <line x1="12" y1="20" x2="68" y2="20" stroke="rgba(96,165,250,0.4)" strokeWidth="2" />
          <line x1="12" y1="40" x2="68" y2="40" stroke="rgba(96,165,250,0.4)" strokeWidth="2" />
          <rect x="16" y="24" width="12" height="12" rx="2.5" fill="rgba(56,189,248,0.5)" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="33" y="24" width="12" height="12" rx="2.5" fill="rgba(99,102,241,0.5)" stroke="#818cf8" strokeWidth="1.2" />
          <rect x="50" y="24" width="12" height="12" rx="2.5" fill="rgba(168,85,247,0.5)" stroke="#c084fc" strokeWidth="1.2" />
          <path d="M66 30 H76 M73 27 L76 30 L73 33" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'linked':
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          <rect x="8" y="23" width="16" height="14" rx="3" fill="rgba(99,102,241,0.35)" stroke="#818cf8" strokeWidth="1.3" />
          <rect x="32" y="23" width="16" height="14" rx="3" fill="rgba(139,92,246,0.4)" stroke="#a78bfa" strokeWidth="1.3" />
          <rect x="56" y="23" width="16" height="14" rx="3" fill="rgba(192,132,252,0.45)" stroke="#e879f9" strokeWidth="1.3" />
          <path d="M24 30 H32 M48 30 H56" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="24" cy="30" r="1.5" fill="#38bdf8" />
          <circle cx="48" cy="30" r="1.5" fill="#38bdf8" />
        </svg>
      );
    case 'circular':
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          <circle cx="40" cy="30" r="17" fill="none" stroke="rgba(168,85,247,0.35)" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="40" cy="13" r="5" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="55" cy="38" r="5" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.5" />
          <circle cx="25" cy="38" r="5" fill="#1e1b4b" stroke="#ec4899" strokeWidth="1.5" />
        </svg>
      );
    case 'hanoi':
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          <line x1="10" y1="48" x2="70" y2="48" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="18" x2="22" y2="48" stroke="#475569" strokeWidth="2" />
          <line x1="40" y1="18" x2="40" y2="48" stroke="#475569" strokeWidth="2" />
          <line x1="58" y1="18" x2="58" y2="48" stroke="#475569" strokeWidth="2" />
          <rect x="12" y="41" width="20" height="5" rx="2" fill="#f59e0b" />
          <rect x="15" y="34" width="14" height="5" rx="2" fill="#38bdf8" />
          <rect x="35" y="41" width="10" height="5" rx="2" fill="#a855f7" />
        </svg>
      );
    case 'matrix':
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const active = (r === 0 && c === 1) || (r === 1 && c === 3) || (r === 2 && c === 0);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={18 + c * 11}
                  y={14 + r * 11}
                  width="9"
                  height="9"
                  rx="1.5"
                  fill={active ? 'rgba(52,211,153,0.65)' : 'rgba(30,41,59,0.6)'}
                  stroke={active ? '#34d399' : 'rgba(148,163,184,0.2)'}
                  strokeWidth="1"
                />
              );
            })
          )}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 60" className="w-20 h-14 overflow-visible">
          <line x1="40" y1="15" x2="24" y2="32" stroke="rgba(129,140,248,0.6)" strokeWidth="1.5" />
          <line x1="40" y1="15" x2="56" y2="32" stroke="rgba(129,140,248,0.6)" strokeWidth="1.5" />
          <line x1="24" y1="32" x2="15" y2="47" stroke="rgba(56,189,248,0.5)" strokeWidth="1.3" />
          <line x1="24" y1="32" x2="32" y2="47" stroke="rgba(56,189,248,0.5)" strokeWidth="1.3" />
          <line x1="56" y1="32" x2="48" y2="47" stroke="rgba(192,132,252,0.5)" strokeWidth="1.3" />
          <circle cx="40" cy="15" r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="24" cy="32" r="4.5" fill="#0f172a" stroke="#818cf8" strokeWidth="1.5" />
          <circle cx="56" cy="32" r="4.5" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
          <circle cx="15" cy="47" r="3.5" fill="#38bdf8" />
          <circle cx="32" cy="47" r="3.5" fill="#818cf8" />
          <circle cx="48" cy="47" r="3.5" fill="#e879f9" />
        </svg>
      );
  }
};

// ============================================================================
// INTERACTIVE 3D HERO VIEWPORT (Three.js + OrbitControls)
// ============================================================================
const Hero3DViewport = ({ activeMode, onSelectMode, onLaunchDemo }) => {
  const heroMountRef = useRef(null);
  const [heroReady, setHeroReady] = useState(false);
  const modeRef = useRef(activeMode);

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
          if (existing.dataset.loaded === 'true') return resolve();
          existing.addEventListener('load', () => resolve());
          return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => {
          s.dataset.loaded = 'true';
          resolve();
        };
        s.onerror = reject;
        document.head.appendChild(s);
      });

    (async () => {
      try {
        if (!window.THREE) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        if (window.THREE && !window.THREE.OrbitControls) {
          await loadScript(
            'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js'
          );
        }
        setHeroReady(true);
      } catch (err) {
        console.error('Hero 3D initialization error:', err);
      }
    })();
  }, []);

  useEffect(() => {
    if (!heroReady || !heroMountRef.current || !window.THREE) return;

    const THREE = window.THREE;
    const container = heroMountRef.current;
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 120);
    camera.position.set(0, 1.4, 8.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.enablePan = false;
      controls.minDistance = 4.5;
      controls.maxDistance = 14;
      controls.target.set(0, 0, 0);
      controls.update();
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.9));
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xc084fc, 1.8, 22);
    rimLight.position.set(-5, -2, 5);
    scene.add(rimLight);

    const structureGroup = new THREE.Group();
    scene.add(structureGroup);

    const buildModeGeometry = (mode) => {
      while (structureGroup.children.length > 0) {
        structureGroup.remove(structureGroup.children[0]);
      }

      if (mode === 'stack') {
        const colors = [0x06b6d4, 0x3b82f6, 0x8b5cf6, 0xd946ef];
        colors.forEach((hex, idx) => {
          const box = new THREE.Mesh(
            new THREE.BoxGeometry(2.3 - idx * 0.12, 0.52, 1.6 - idx * 0.08),
            new THREE.MeshStandardMaterial({
              color: hex,
              emissive: hex,
              emissiveIntensity: 0.32,
              roughness: 0.25,
              metalness: 0.7
            })
          );
          box.position.set(0, -1.25 + idx * 0.82, 0);
          structureGroup.add(box);
        });
      } else if (mode === 'ring') {
        const torus = new THREE.Mesh(
          new THREE.TorusGeometry(2.0, 0.045, 16, 64),
          new THREE.MeshBasicMaterial({ color: 0xa855f7 })
        );
        torus.rotation.x = Math.PI / 2.3;
        structureGroup.add(torus);

        const count = 6;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2;
          const x = Math.cos(angle) * 2.0;
          const z = Math.sin(angle) * 2.0;
          const node = new THREE.Mesh(
            new THREE.SphereGeometry(0.36, 24, 24),
            new THREE.MeshStandardMaterial({
              color: i === 0 ? 0x22d3ee : 0x818cf8,
              emissive: i === 0 ? 0x06b6d4 : 0x4f46e5,
              emissiveIntensity: 0.45,
              roughness: 0.2,
              metalness: 0.75
            })
          );
          node.position.set(x, 0, z);
          structureGroup.add(node);
        }
      } else {
        // Default: Binary Tree 3D constellation
        const coords = [
          { pos: [0, 1.55, 0], color: 0x22d3ee, r: 0.42 },
          { pos: [-1.45, 0.15, 0.2], color: 0x6366f1, r: 0.35 },
          { pos: [1.45, 0.15, -0.2], color: 0xc084fc, r: 0.35 },
          { pos: [-2.2, -1.25, 0.3], color: 0x38bdf8, r: 0.28 },
          { pos: [-0.7, -1.25, -0.2], color: 0x818cf8, r: 0.28 },
          { pos: [0.7, -1.25, 0.2], color: 0xa855f7, r: 0.28 },
          { pos: [2.2, -1.25, -0.3], color: 0xe879f9, r: 0.28 }
        ];

        const links = [
          [0, 1],
          [0, 2],
          [1, 3],
          [1, 4],
          [2, 5],
          [2, 6]
        ];

        links.forEach(([aIdx, bIdx]) => {
          const start = new THREE.Vector3(...coords[aIdx].pos);
          const end = new THREE.Vector3(...coords[bIdx].pos);
          const dir = new THREE.Vector3().subVectors(end, start);
          const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
          const cyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.045, dir.length(), 10),
            new THREE.MeshStandardMaterial({
              color: 0x64748b,
              emissive: 0x3b82f6,
              emissiveIntensity: 0.25,
              roughness: 0.3,
              metalness: 0.7
            })
          );
          cyl.position.copy(mid);
          cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          structureGroup.add(cyl);
        });

        coords.forEach((item) => {
          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(item.r, 24, 24),
            new THREE.MeshStandardMaterial({
              color: item.color,
              emissive: item.color,
              emissiveIntensity: 0.42,
              roughness: 0.2,
              metalness: 0.75
            })
          );
          sphere.position.set(...item.pos);
          structureGroup.add(sphere);
        });
      }
    };

    let currentBuiltMode = modeRef.current;
    buildModeGeometry(currentBuiltMode);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w && h) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (modeRef.current !== currentBuiltMode) {
        currentBuiltMode = modeRef.current;
        buildModeGeometry(currentBuiltMode);
      }

      structureGroup.rotation.y = Math.sin(t * 0.55) * 0.45;
      structureGroup.position.y = Math.sin(t * 1.4) * 0.08;

      if (controls) controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (controls) controls.dispose();
      renderer.dispose();
    };
  }, [heroReady]);

  const modes = [
    { id: 'tree', label: 'Binary Tree' },
    { id: 'stack', label: 'LIFO Stack' },
    { id: 'ring', label: 'Circular Ring' }
  ];

  return (
    <div className="rounded-2xl bg-[#060A18]/90 border border-indigo-500/30 p-4 flex flex-col justify-between shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          {modes.map((m) => (
            <button
              key={m.id}
              onClick={() => onSelectMode(m.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition border ${
                activeMode === m.id
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <button
          onClick={onLaunchDemo}
          className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition"
        >
          Launch Lab <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div
        ref={heroMountRef}
        className="w-full h-[250px] sm:h-[280px] rounded-xl bg-slate-950/60 border border-slate-800/80 cursor-grab active:cursor-grabbing"
      />

      <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Drag to orbit • Scroll to zoom</span>
        <span className="text-purple-300">THREE.JS LIVE RENDER</span>
      </div>
    </div>
  );
};

// ============================================================================
// REAL 3D AVL TREE SIMULATOR (Module 10: Self-Balancing Tree + LL/RR/LR/RL)
// ============================================================================
const AvlTree3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const nextIdRef = useRef(1);

  const cloneAvl = (node) => {
    if (!node) return null;
    return {
      id: node.id,
      value: node.value,
      height: node.height ?? 1,
      left: cloneAvl(node.left),
      right: cloneAvl(node.right)
    };
  };

  const getNodeHeight = (node) => (node ? node.height || 1 : 0);

  const updateHeight = (node) => {
    if (!node) return;
    node.height = 1 + Math.max(getNodeHeight(node.left), getNodeHeight(node.right));
  };

  const getBalanceFactor = (node) => {
    if (!node) return 0;
    return getNodeHeight(node.left) - getNodeHeight(node.right);
  };

  // Right Rotation (LL Case)
  const rotateRight = (y) => {
    const x = y.left;
    const t2 = x.right;
    x.right = y;
    y.left = t2;
    updateHeight(y);
    updateHeight(x);
    return x;
  };

  // Left Rotation (RR Case)
  const rotateLeft = (x) => {
    const y = x.right;
    const t2 = y.left;
    y.left = x;
    x.right = t2;
    updateHeight(x);
    updateHeight(y);
    return y;
  };

  const insertAvlWithTrace = (node, val, steps, rotCounterRef) => {
    if (!node) {
      const created = { id: nextIdRef.current++, value: val, height: 1, left: null, right: null };
      steps.push({
        type: 'insert',
        highlightId: created.id,
        selectId: created.id,
        rotationLabel: null,
        message: `Inserted ${val} (height = 1, BF = 0). Checking ancestor balance factors...`
      });
      return { tree: created, inserted: true, duplicate: false };
    }

    if (val === node.value) {
      steps.push({
        type: 'duplicate',
        highlightId: node.id,
        selectId: node.id,
        rotationLabel: null,
        message: `Key ${val} already exists in AVL tree -> duplicate ignored.`
      });
      return { tree: node, inserted: false, duplicate: true };
    }

    if (val < node.value) {
      const res = insertAvlWithTrace(node.left, val, steps, rotCounterRef);
      node.left = res.tree;
      if (!res.inserted) return { tree: node, inserted: false, duplicate: res.duplicate };
    } else {
      const res = insertAvlWithTrace(node.right, val, steps, rotCounterRef);
      node.right = res.tree;
      if (!res.inserted) return { tree: node, inserted: false, duplicate: res.duplicate };
    }

    updateHeight(node);
    const bf = getBalanceFactor(node);

    // LL Case
    if (bf > 1 && val < node.left.value) {
      rotCounterRef.current += 1;
      const rotated = rotateRight(node);
      steps.push({
        type: 'rotation',
        highlightId: rotated.id,
        selectId: rotated.id,
        rotationLabel: 'LL Rotation (Right Rotation)',
        message: `Imbalance at ${node.value} (BF = +${bf}, LL case) -> Right Rotation around ${node.value}. New root: ${rotated.value}.`
      });
      return { tree: rotated, inserted: true, duplicate: false };
    }

    // RR Case
    if (bf < -1 && val > node.right.value) {
      rotCounterRef.current += 1;
      const rotated = rotateLeft(node);
      steps.push({
        type: 'rotation',
        highlightId: rotated.id,
        selectId: rotated.id,
        rotationLabel: 'RR Rotation (Left Rotation)',
        message: `Imbalance at ${node.value} (BF = ${bf}, RR case) -> Left Rotation around ${node.value}. New root: ${rotated.value}.`
      });
      return { tree: rotated, inserted: true, duplicate: false };
    }

    // LR Case
    if (bf > 1 && val > node.left.value) {
      rotCounterRef.current += 1;
      node.left = rotateLeft(node.left);
      const rotated = rotateRight(node);
      steps.push({
        type: 'rotation',
        highlightId: rotated.id,
        selectId: rotated.id,
        rotationLabel: 'LR Rotation (Left-Right Rotation)',
        message: `Imbalance at ${node.value} (BF = +${bf}, LR case) -> Left rotation on left child + Right rotation on ${node.value}.`
      });
      return { tree: rotated, inserted: true, duplicate: false };
    }

    // RL Case
    if (bf < -1 && val < node.right.value) {
      rotCounterRef.current += 1;
      node.right = rotateRight(node.right);
      const rotated = rotateLeft(node);
      steps.push({
        type: 'rotation',
        highlightId: rotated.id,
        selectId: rotated.id,
        rotationLabel: 'RL Rotation (Right-Left Rotation)',
        message: `Imbalance at ${node.value} (BF = ${bf}, RL case) -> Right rotation on right child + Left rotation on ${node.value}.`
      });
      return { tree: rotated, inserted: true, duplicate: false };
    }

    steps.push({
      type: 'check',
      highlightId: node.id,
      rotationLabel: null,
      message: `Node ${node.value}: height = ${node.height}, BF = ${bf >= 0 ? `+${bf}` : bf} (balanced in [-1, 0, +1]).`
    });
    return { tree: node, inserted: true, duplicate: false };
  };

  const buildAvlFromValues = (values) => {
    nextIdRef.current = 1;
    let current = null;
    const dummyCounter = { current: 0 };
    values.forEach((v) => {
      current = insertAvlWithTrace(current, v, [], dummyCounter).tree;
    });
    return current;
  };

  // Core AVL State
  const [root, setRoot] = useState(() => buildAvlFromValues([30, 20, 40, 10, 25, 50]));
  const [selectedNodeId, setSelectedNodeId] = useState(1);
  const [highlightedNodeId, setHighlightedNodeId] = useState(null);
  const [rotationCount, setRotationCount] = useState(0);
  const [lastRotation, setLastRotation] = useState('None');

  // Operation Inputs
  const [insertInput, setInsertInput] = useState('5');
  const [deleteInput, setDeleteInput] = useState('10');
  const [searchInput, setSearchInput] = useState('25');

  // Animation Controls
  const [simSpeed, setSimSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackFrames, setPlaybackFrames] = useState([]);
  const [frameIndex, setFrameIndex] = useState(-1);

  // Panel Tabs & Logs
  const [activeTab, setActiveTab] = useState('sandbox');
  const [opStatus, setOpStatus] = useState({
    type: 'info',
    message: 'AVL Tree initialized (6 nodes, height 3). All balance factors within [-1, +1].'
  });
  const [executionLog, setExecutionLog] = useState([
    '[INIT] Constructed balanced AVL Tree from [30, 20, 40, 10, 25, 50].'
  ]);

  const pushLog = (msg) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setExecutionLog((prev) => [...prev.slice(-8), `[${time}] ${msg}`]);
  };

  // Compute AVL Layout, Heights, Balance Factors, Min/Max & Tree Balance Status
  const avlAnalytics = useMemo(() => {
    const layoutNodes = [];
    const edges = [];
    const nodeMap = new Map();

    if (!root) {
      return {
        layoutNodes: [],
        edges: [],
        nodeMap,
        nodeCount: 0,
        height: 0,
        minVal: null,
        maxVal: null,
        isBalanced: true
      };
    }

    const height = getNodeHeight(root);
    const baseSpread = Math.min(7.6, Math.max(2.6, Math.pow(2, height - 1) * 0.85));
    let allBalanced = true;

    const traverse = (node, depth, x, spread, parentNode, side) => {
      if (!node) return;
      const bf = getBalanceFactor(node);
      if (Math.abs(bf) > 1) allBalanced = false;

      const y = (height - 1) * 1.2 - depth * 2.25;
      const nextSpread = Math.max(0.9, spread * 0.52);

      if (node.left) {
        edges.push({
          fromId: node.id,
          toId: node.left.id,
          x1: x,
          y1: y,
          x2: x - spread,
          y2: y - 2.25,
          side: 'L'
        });
        traverse(node.left, depth + 1, x - spread, nextSpread, node, 'LEFT');
      }

      if (node.right) {
        edges.push({
          fromId: node.id,
          toId: node.right.id,
          x1: x,
          y1: y,
          x2: x + spread,
          y2: y - 2.25,
          side: 'R'
        });
        traverse(node.right, depth + 1, x + spread, nextSpread, node, 'RIGHT');
      }

      const meta = {
        id: node.id,
        value: node.value,
        height: node.height || 1,
        bf,
        x,
        y,
        level: depth,
        side,
        parentVal: parentNode ? parentNode.value : null,
        leftVal: node.left ? node.left.value : null,
        rightVal: node.right ? node.right.value : null
      };

      layoutNodes.push(meta);
      nodeMap.set(node.id, meta);
    };

    traverse(root, 0, 0, baseSpread, null, 'ROOT');

    let minCursor = root;
    while (minCursor.left) minCursor = minCursor.left;
    let maxCursor = root;
    while (maxCursor.right) maxCursor = maxCursor.right;

    return {
      layoutNodes,
      edges,
      nodeMap,
      nodeCount: layoutNodes.length,
      height,
      minVal: minCursor.value,
      maxVal: maxCursor.value,
      isBalanced: allBalanced
    };
  }, [root]);

  const selectedMeta = useMemo(() => {
    if (!avlAnalytics.nodeMap.size) return null;
    return avlAnalytics.nodeMap.get(selectedNodeId) || avlAnalytics.layoutNodes[0] || null;
  }, [avlAnalytics, selectedNodeId]);

  // Playback Frame Runner
  const applyAvlFrame = (frame) => {
    if (!frame) return;
    if (frame.treeSnapshot !== undefined) {
      setRoot(cloneAvl(frame.treeSnapshot));
    }
    setHighlightedNodeId(frame.highlightId ?? null);
    if (frame.selectId) {
      setSelectedNodeId(frame.selectId);
    }
    if (frame.rotationLabel) {
      setLastRotation(frame.rotationLabel);
    }
    if (typeof frame.rotCount === 'number') {
      setRotationCount(frame.rotCount);
    }
    if (frame.status) {
      setOpStatus(frame.status);
    }
    if (frame.log) {
      pushLog(frame.log);
    }
  };

  useEffect(() => {
    if (!isPlaying || playbackFrames.length === 0) return;
    const delay = Math.max(260, 720 / simSpeed);
    const timer = setTimeout(() => {
      if (frameIndex + 1 < playbackFrames.length) {
        const nextIdx = frameIndex + 1;
        setFrameIndex(nextIdx);
        applyAvlFrame(playbackFrames[nextIdx]);
      } else {
        setIsPlaying(false);
        setHighlightedNodeId(null);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, frameIndex, playbackFrames, simSpeed]);

  const startAvlPlayback = (frames, autoPlay = true) => {
    if (!frames || frames.length === 0) return;
    setPlaybackFrames(frames);
    setFrameIndex(0);
    applyAvlFrame(frames[0]);
    setIsPlaying(autoPlay && frames.length > 1);
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    if (playbackFrames.length > 0 && frameIndex + 1 < playbackFrames.length) {
      const nextIdx = frameIndex + 1;
      setFrameIndex(nextIdx);
      applyAvlFrame(playbackFrames[nextIdx]);
    }
  };

  const handleStepPrev = () => {
    setIsPlaying(false);
    if (playbackFrames.length > 0 && frameIndex > 0) {
      const prevIdx = frameIndex - 1;
      setFrameIndex(prevIdx);
      applyAvlFrame(playbackFrames[prevIdx]);
    }
  };

  // ==========================================================================
  // 1. AVL INSERT NODE WITH AUTOMATIC REBALANCING
  // ==========================================================================
  const handleInsertAvl = () => {
    setIsPlaying(false);
    const trimmed = String(insertInput).trim();
    const val = Number(trimmed);
    if (trimmed === '' || !Number.isFinite(val)) {
      setOpStatus({ type: 'error', message: 'Invalid Input: Enter a numeric key to insert.' });
      return;
    }

    if (avlAnalytics.nodeCount >= 24) {
      setOpStatus({ type: 'warning', message: 'Max 24 nodes supported in 3D AVL canvas.' });
      return;
    }

    const rotCounterRef = { current: 0 };
    const rawSteps = [];
    const workingRoot = cloneAvl(root);
    const { tree: finalTree, duplicate } = insertAvlWithTrace(
      workingRoot,
      val,
      rawSteps,
      rotCounterRef
    );

    if (duplicate) {
      const dup = rawSteps[rawSteps.length - 1];
      startAvlPlayback(
        [
          {
            highlightId: dup.highlightId,
            selectId: dup.selectId,
            status: { type: 'warning', message: dup.message },
            log: `INSERT(${val}): Duplicate skipped.`
          }
        ],
        false
      );
      return;
    }

    const totalRotsAfter = rotationCount + rotCounterRef.current;
    const frames = rawSteps.map((st, idx) => {
      const isLast = idx === rawSteps.length - 1;
      return {
        treeSnapshot: isLast ? cloneAvl(finalTree) : undefined,
        highlightId: st.highlightId,
        selectId: st.selectId,
        rotationLabel: st.rotationLabel || undefined,
        rotCount: isLast ? totalRotsAfter : undefined,
        status: {
          type: st.rotationLabel ? 'success' : isLast ? 'success' : 'info',
          message: st.message
        },
        log: isLast
          ? `INSERT(${val}) complete | Rotations applied: ${rotCounterRef.current}`
          : undefined
      };
    });

    startAvlPlayback(frames, true);
    setInsertInput(String(Math.floor(Math.random() * 89) + 10));
  };

  // ==========================================================================
  // 2. AVL DELETE NODE WITH REBALANCING
  // ==========================================================================
  const handleDeleteAvl = () => {
    setIsPlaying(false);
    const trimmed = String(deleteInput).trim();
    const target = Number(trimmed);
    if (trimmed === '' || !Number.isFinite(target)) {
      setOpStatus({ type: 'error', message: 'Invalid Input: Enter a numeric key to delete.' });
      return;
    }

    if (!root) {
      setOpStatus({ type: 'warning', message: 'AVL tree is empty.' });
      return;
    }

    let found = false;
    let rotApplied = 0;
    let rotTypeName = null;

    const minValueNode = (n) => {
      let c = n;
      while (c.left) c = c.left;
      return c;
    };

    const rebalanceAfterDelete = (node) => {
      if (!node) return null;
      updateHeight(node);
      const bf = getBalanceFactor(node);

      // Left heavy
      if (bf > 1) {
        if (getBalanceFactor(node.left) >= 0) {
          rotApplied += 1;
          rotTypeName = 'LL Rotation (Right Rotation)';
          return rotateRight(node);
        } else {
          rotApplied += 1;
          rotTypeName = 'LR Rotation (Left-Right Rotation)';
          node.left = rotateLeft(node.left);
          return rotateRight(node);
        }
      }

      // Right heavy
      if (bf < -1) {
        if (getBalanceFactor(node.right) <= 0) {
          rotApplied += 1;
          rotTypeName = 'RR Rotation (Left Rotation)';
          return rotateLeft(node);
        } else {
          rotApplied += 1;
          rotTypeName = 'RL Rotation (Right-Left Rotation)';
          node.right = rotateRight(node.right);
          return rotateLeft(node);
        }
      }

      return node;
    };

    const deleteRec = (node, key) => {
      if (!node) return null;
      if (key < node.value) {
        node.left = deleteRec(node.left, key);
      } else if (key > node.value) {
        node.right = deleteRec(node.right, key);
      } else {
        found = true;
        if (!node.left || !node.right) {
          return node.left || node.right;
        }
        const succ = minValueNode(node.right);
        node.value = succ.value;
        node.right = deleteRec(node.right, succ.value);
      }
      return rebalanceAfterDelete(node);
    };

    const working = cloneAvl(root);
    const afterTree = deleteRec(working, target);

    if (!found) {
      setOpStatus({ type: 'error', message: `Key ${target} not found in AVL tree.` });
      pushLog(`DELETE(${target}): Key not found.`);
      return;
    }

    const nextRotCount = rotationCount + rotApplied;
    startAvlPlayback(
      [
        {
          treeSnapshot: afterTree,
          highlightId: afterTree ? afterTree.id : null,
          selectId: afterTree ? afterTree.id : null,
          rotationLabel: rotTypeName || undefined,
          rotCount: nextRotCount,
          status: {
            type: 'success',
            message: rotTypeName
              ? `Deleted ${target} and rebalanced via ${rotTypeName}.`
              : `Deleted ${target}. Tree already satisfied AVL balance invariant.`
          },
          log: `DELETE(${target}): Removed & checked balance (${rotTypeName || 'no rotation needed'}).`
        }
      ],
      false
    );
  };

  // ==========================================================================
  // 3. SEARCH, FIND MINIMUM & FIND MAXIMUM
  // ==========================================================================
  const handleSearchAvl = () => {
    setIsPlaying(false);
    const trimmed = String(searchInput).trim();
    const target = Number(trimmed);
    if (trimmed === '' || !Number.isFinite(target)) {
      setOpStatus({ type: 'error', message: 'Invalid Input: Enter a numeric key to search.' });
      return;
    }
    if (!root) {
      setOpStatus({ type: 'warning', message: 'AVL tree is empty.' });
      return;
    }

    const frames = [];
    let curr = root;
    let steps = 0;
    while (curr) {
      steps += 1;
      if (target === curr.value) {
        frames.push({
          highlightId: curr.id,
          selectId: curr.id,
          status: {
            type: 'success',
            message: `Found ${target} in ${steps} step(s) (O(log n) guaranteed height).`
          },
          log: `SEARCH(${target}): FOUND in ${steps} step(s).`
        });
        startAvlPlayback(frames, true);
        return;
      }
      frames.push({
        highlightId: curr.id,
        status: {
          type: 'info',
          message: `Step ${steps}: ${target} ${target < curr.value ? '<' : '>'} ${curr.value} -> go ${
            target < curr.value ? 'LEFT' : 'RIGHT'
          }.`
        }
      });
      curr = target < curr.value ? curr.left : curr.right;
    }

    frames.push({
      highlightId: null,
      status: { type: 'error', message: `Key ${target} NOT FOUND after ${steps} comparison(s).` },
      log: `SEARCH(${target}): NOT FOUND (${steps} steps).`
    });
    startAvlPlayback(frames, true);
  };

  const handleFindMinAvl = () => {
    setIsPlaying(false);
    if (!root) return;
    let curr = root;
    const frames = [];
    while (curr.left) {
      frames.push({
        highlightId: curr.id,
        status: { type: 'info', message: `Descending left from ${curr.value} toward minimum...` }
      });
      curr = curr.left;
    }
    frames.push({
      highlightId: curr.id,
      selectId: curr.id,
      status: { type: 'success', message: `Minimum key in AVL tree is ${curr.value}.` },
      log: `FIND_MIN() -> ${curr.value}.`
    });
    startAvlPlayback(frames, true);
  };

  const handleFindMaxAvl = () => {
    setIsPlaying(false);
    if (!root) return;
    let curr = root;
    const frames = [];
    while (curr.right) {
      frames.push({
        highlightId: curr.id,
        status: { type: 'info', message: `Descending right from ${curr.value} toward maximum...` }
      });
      curr = curr.right;
    }
    frames.push({
      highlightId: curr.id,
      selectId: curr.id,
      status: { type: 'success', message: `Maximum key in AVL tree is ${curr.value}.` },
      log: `FIND_MAX() -> ${curr.value}.`
    });
    startAvlPlayback(frames, true);
  };

  // ==========================================================================
  // 4. DEDICATED FOUR ROTATION DEMOS: LL, RR, LR, RL
  // ==========================================================================
  const triggerRotationDemo = (type) => {
    setIsPlaying(false);
    nextIdRef.current = 1;

    if (type === 'LL') {
      // LL Rotation: Insert 30, 20, then 10 -> Right rotation around 30
      const n30 = { id: 1, value: 30, height: 2, left: null, right: null };
      const n20 = { id: 2, value: 20, height: 1, left: null, right: null };
      n30.left = n20;
      const unbalanced = cloneAvl(n30);
      const n10 = { id: 3, value: 10, height: 1, left: null, right: null };
      unbalanced.left.left = n10;
      unbalanced.left.height = 2;
      unbalanced.height = 3;

      const balanced = rotateRight(cloneAvl(unbalanced));
      const nextCount = rotationCount + 1;

      startAvlPlayback(
        [
          {
            treeSnapshot: unbalanced,
            highlightId: n30.id,
            status: {
              type: 'warning',
              message: 'LL Case Demo: Inserted 30 -> 20 -> 10. Node 30 has BF = +2 (Left-Left heavy).'
            }
          },
          {
            treeSnapshot: balanced,
            highlightId: balanced.id,
            selectId: balanced.id,
            rotationLabel: 'LL Rotation (Right Rotation)',
            rotCount: nextCount,
            status: {
              type: 'success',
              message: 'LL Rotation Complete: Right rotation promoted 20 to root with 10 (left) and 30 (right).'
            },
            log: 'DEMO LL ROTATION: Right rotation around 30 -> root 20 (balanced).'
          }
        ],
        true
      );
    } else if (type === 'RR') {
      // RR Rotation: Insert 10, 20, then 30 -> Left rotation around 10
      const unbalanced = {
        id: 1,
        value: 10,
        height: 3,
        left: null,
        right: {
          id: 2,
          value: 20,
          height: 2,
          left: null,
          right: { id: 3, value: 30, height: 1, left: null, right: null }
        }
      };
      const balanced = rotateLeft(cloneAvl(unbalanced));
      const nextCount = rotationCount + 1;

      startAvlPlayback(
        [
          {
            treeSnapshot: unbalanced,
            highlightId: 1,
            status: {
              type: 'warning',
              message: 'RR Case Demo: Inserted 10 -> 20 -> 30. Node 10 has BF = -2 (Right-Right heavy).'
            }
          },
          {
            treeSnapshot: balanced,
            highlightId: balanced.id,
            selectId: balanced.id,
            rotationLabel: 'RR Rotation (Left Rotation)',
            rotCount: nextCount,
            status: {
              type: 'success',
              message: 'RR Rotation Complete: Left rotation promoted 20 to root with 10 (left) and 30 (right).'
            },
            log: 'DEMO RR ROTATION: Left rotation around 10 -> root 20 (balanced).'
          }
        ],
        true
      );
    } else if (type === 'LR') {
      // LR Rotation: Insert 30, 10, then 20 -> Left rotation on 10, then Right rotation on 30
      const unbalanced = {
        id: 1,
        value: 30,
        height: 3,
        left: {
          id: 2,
          value: 10,
          height: 2,
          left: null,
          right: { id: 3, value: 20, height: 1, left: null, right: null }
        },
        right: null
      };
      const stepMid = cloneAvl(unbalanced);
      stepMid.left = rotateLeft(stepMid.left);
      const balanced = rotateRight(cloneAvl(stepMid));
      const nextCount = rotationCount + 1;

      startAvlPlayback(
        [
          {
            treeSnapshot: unbalanced,
            highlightId: 1,
            status: {
              type: 'warning',
              message: 'LR Case Demo: Inserted 30 -> 10 -> 20. Node 30 has BF = +2 with right-leaning left child 10.'
            }
          },
          {
            treeSnapshot: stepMid,
            highlightId: 3,
            status: {
              type: 'info',
              message: 'LR Step 1: Left rotation on left subtree (10, 20) -> 20 becomes left child of 30.'
            }
          },
          {
            treeSnapshot: balanced,
            highlightId: balanced.id,
            selectId: balanced.id,
            rotationLabel: 'LR Rotation (Left-Right Rotation)',
            rotCount: nextCount,
            status: {
              type: 'success',
              message: 'LR Rotation Complete: Right rotation around 30 makes 20 the balanced root.'
            },
            log: 'DEMO LR ROTATION: Left(10) + Right(30) -> root 20 (balanced).'
          }
        ],
        true
      );
    } else if (type === 'RL') {
      // RL Rotation: Insert 10, 30, then 20 -> Right rotation on 30, then Left rotation on 10
      const unbalanced = {
        id: 1,
        value: 10,
        height: 3,
        left: null,
        right: {
          id: 2,
          value: 30,
          height: 2,
          left: { id: 3, value: 20, height: 1, left: null, right: null },
          right: null
        }
      };
      const stepMid = cloneAvl(unbalanced);
      stepMid.right = rotateRight(stepMid.right);
      const balanced = rotateLeft(cloneAvl(stepMid));
      const nextCount = rotationCount + 1;

      startAvlPlayback(
        [
          {
            treeSnapshot: unbalanced,
            highlightId: 1,
            status: {
              type: 'warning',
              message: 'RL Case Demo: Inserted 10 -> 30 -> 20. Node 10 has BF = -2 with left-leaning right child 30.'
            }
          },
          {
            treeSnapshot: stepMid,
            highlightId: 3,
            status: {
              type: 'info',
              message: 'RL Step 1: Right rotation on right subtree (30, 20) -> 20 becomes right child of 10.'
            }
          },
          {
            treeSnapshot: balanced,
            highlightId: balanced.id,
            selectId: balanced.id,
            rotationLabel: 'RL Rotation (Right-Left Rotation)',
            rotCount: nextCount,
            status: {
              type: 'success',
              message: 'RL Rotation Complete: Left rotation around 10 makes 20 the balanced root.'
            },
            log: 'DEMO RL ROTATION: Right(30) + Left(10) -> root 20 (balanced).'
          }
        ],
        true
      );
    }
  };

  // ==========================================================================
  // 5. RANDOM AVL TREE & RESET
  // ==========================================================================
  const handleGenerateRandomAvl = () => {
    setIsPlaying(false);
    const count = Math.floor(Math.random() * 5) + 6;
    const setVals = new Set();
    while (setVals.size < count) {
      setVals.add(Math.floor(Math.random() * 89) + 10);
    }
    const vals = Array.from(setVals);
    const rotRef = { current: 0 };
    nextIdRef.current = 1;
    let built = null;
    vals.forEach((v) => {
      built = insertAvlWithTrace(built, v, [], rotRef).tree;
    });

    setRoot(built);
    setSelectedNodeId(built ? built.id : null);
    setHighlightedNodeId(built ? built.id : null);
    setRotationCount((prev) => prev + rotRef.current);
    if (rotRef.current > 0) setLastRotation('Auto-Rebalanced');
    setPlaybackFrames([]);
    setFrameIndex(-1);
    setTimeout(() => setHighlightedNodeId(null), 650);

    setOpStatus({
      type: 'success',
      message: `Generated balanced AVL tree (${vals.length} keys) with ${rotRef.current} auto-rotation(s).`
    });
    pushLog(`RANDOM AVL: Inserted [${vals.join(', ')}] (${rotRef.current} rotation(s)).`);
  };

  const handleResetAvl = () => {
    setIsPlaying(false);
    const fresh = buildAvlFromValues([30, 20, 40, 10, 25, 50]);
    setRoot(fresh);
    setSelectedNodeId(1);
    setHighlightedNodeId(null);
    setRotationCount(0);
    setLastRotation('None');
    setPlaybackFrames([]);
    setFrameIndex(-1);
    setOpStatus({
      type: 'info',
      message: 'Reset AVL Tree to [30, 20, 40, 10, 25, 50]. Rotation counter reset to 0.'
    });
    setExecutionLog(['[RESET] Restored balanced AVL Tree [30, 20, 40, 10, 25, 50].']);
  };

  // ==========================================================================
  // THREE.JS 3D AVL VISUALIZATION (Shows Value, Height h & Balance Factor BF)
  // ==========================================================================
  const mountRef = useRef(null);
  const [threeReady, setThreeReady] = useState(false);
  const avlSceneRef = useRef({
    layoutNodes: avlAnalytics.layoutNodes,
    edges: avlAnalytics.edges,
    selectedNodeId,
    highlightedNodeId,
    cameraNeedsAdjust: true
  });

  useEffect(() => {
    const prevCount = avlSceneRef.current.layoutNodes.length;
    avlSceneRef.current.layoutNodes = avlAnalytics.layoutNodes;
    avlSceneRef.current.edges = avlAnalytics.edges;
    avlSceneRef.current.selectedNodeId = selectedNodeId;
    avlSceneRef.current.highlightedNodeId = highlightedNodeId;
    if (prevCount !== avlAnalytics.layoutNodes.length) {
      avlSceneRef.current.cameraNeedsAdjust = true;
    }
  }, [avlAnalytics, selectedNodeId, highlightedNodeId]);

  useEffect(() => {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
          if (existing.dataset.loaded === 'true') return resolve();
          existing.addEventListener('load', () => resolve());
          return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => {
          s.dataset.loaded = 'true';
          resolve();
        };
        s.onerror = reject;
        document.head.appendChild(s);
      });

    (async () => {
      try {
        if (!window.THREE) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        if (window.THREE && !window.THREE.OrbitControls) {
          await loadScript(
            'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js'
          );
        }
        setThreeReady(true);
      } catch (err) {
        console.error('Three.js load failed:', err);
      }
    })();
  }, []);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;

    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 430;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 220);
    camera.position.set(0, 0.4, 14.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.minDistance = 5.0;
      controls.maxDistance = 42;
      controls.target.set(0, 0, 0);
      controls.update();
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dirLight.position.set(6, 12, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const purpleLight = new THREE.PointLight(0xd946ef, 1.9, 32);
    purpleLight.position.set(-7, -4, 6);
    scene.add(purpleLight);

    const avlGroup = new THREE.Group();
    scene.add(avlGroup);

    // Badge showing Value, Height (h), and Balance Factor (BF)
    const createAvlNodeTexture = (val, h, bf, isSelected, isHighlighted) => {
      const canvas = document.createElement('canvas');
      canvas.width = 300;
      canvas.height = 156;
      const ctx = canvas.getContext('2d');

      const bfStr = bf > 0 ? `+${bf}` : String(bf);
      const isSkewed = Math.abs(bf) > 1;

      ctx.fillStyle = 'rgba(6, 11, 25, 0.94)';
      ctx.beginPath();
      ctx.roundRect(12, 12, 276, 132, 22);
      ctx.fill();

      ctx.strokeStyle = isHighlighted
        ? '#f0abfc'
        : isSelected
        ? '#fbbf24'
        : isSkewed
        ? '#fb7185'
        : '#38bdf8';
      ctx.lineWidth = 7;
      ctx.stroke();

      ctx.fillStyle = '#a5b4fc';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`h=${h}  |  BF=${bfStr}`, 150, 42);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 54px sans-serif';
      ctx.fillText(String(val), 150, 106);

      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const clickableMeshes = [];

    const onCanvasClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && hits[0].object.userData?.nodeId) {
        setSelectedNodeId(hits[0].object.userData.nodeId);
      }
    };
    renderer.domElement.addEventListener('click', onCanvasClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w && h) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    let animId;
    const clock = new THREE.Clock();
    let lastSig = '';

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const state = avlSceneRef.current;

      if (state.cameraNeedsAdjust) {
        const count = state.layoutNodes.length;
        const desiredZ = count > 13 ? 19.0 : count > 6 ? 15.8 : 13.8;
        camera.position.lerp(new THREE.Vector3(0, 0.3, desiredZ), 0.14);
        if (controls) controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.14);
        if (Math.abs(camera.position.z - desiredZ) < 0.08) {
          state.cameraNeedsAdjust = false;
        }
      }

      const sig = JSON.stringify({
        n: state.layoutNodes,
        e: state.edges,
        s: state.selectedNodeId,
        h: state.highlightedNodeId
      });

      if (sig !== lastSig) {
        lastSig = sig;
        clickableMeshes.length = 0;
        while (avlGroup.children.length > 0) {
          avlGroup.remove(avlGroup.children[0]);
        }

        // Branches
        state.edges.forEach((edge) => {
          const start = new THREE.Vector3(edge.x1, edge.y1, 0);
          const end = new THREE.Vector3(edge.x2, edge.y2, 0);
          const dir = new THREE.Vector3().subVectors(end, start);
          const len = dir.length();
          const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

          const branch = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.06, len, 12),
            new THREE.MeshStandardMaterial({
              color: edge.side === 'L' ? 0x38bdf8 : 0xc084fc,
              emissive: edge.side === 'L' ? 0x0284c7 : 0x7e22ce,
              emissiveIntensity: 0.35,
              roughness: 0.25,
              metalness: 0.7
            })
          );
          branch.position.copy(mid);
          branch.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            dir.clone().normalize()
          );
          avlGroup.add(branch);
        });

        // 3D AVL Nodes
        state.layoutNodes.forEach((node) => {
          const isSelected = node.id === state.selectedNodeId;
          const isHighlighted = node.id === state.highlightedNodeId;
          const isSkewed = Math.abs(node.bf) > 1;

          const colorHex = isHighlighted
            ? 0xe879f9
            : isSelected
            ? 0xfbbf24
            : isSkewed
            ? 0xf43f5e
            : node.level === 0
            ? 0x06b6d4
            : 0x6366f1;

          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.54, 28, 28),
            new THREE.MeshStandardMaterial({
              color: colorHex,
              emissive: colorHex,
              emissiveIntensity: isHighlighted || isSelected ? 0.62 : 0.28,
              roughness: 0.22,
              metalness: 0.75
            })
          );
          sphere.position.set(node.x, node.y, 0);
          sphere.castShadow = true;
          sphere.userData = { nodeId: node.id, baseY: node.y, isAvlNode: true };
          avlGroup.add(sphere);
          clickableMeshes.push(sphere);

          if (isHighlighted || isSelected) {
            const halo = new THREE.Mesh(
              new THREE.TorusGeometry(0.72, 0.035, 12, 36),
              new THREE.MeshBasicMaterial({
                color: isHighlighted ? 0xf0abfc : 0xfbbf24
              })
            );
            halo.position.set(node.x, node.y, 0);
            halo.rotation.x = Math.PI / 3;
            avlGroup.add(halo);
          }

          const tex = createAvlNodeTexture(
            node.value,
            node.height,
            node.bf,
            isSelected,
            isHighlighted
          );
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: tex, transparent: true })
          );
          sprite.scale.set(1.75, 0.92, 1);
          sprite.position.set(node.x, node.y + 0.96, 0.15);
          avlGroup.add(sprite);
        });
      }

      avlGroup.children.forEach((obj, idx) => {
        if (obj.userData?.isAvlNode) {
          obj.position.y = obj.userData.baseY + Math.sin(elapsed * 2.3 + idx * 0.5) * 0.04;
        }
      });

      if (controls) controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', onCanvasClick);
      if (controls) controls.dispose();
      renderer.dispose();
    };
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cAvlCode = `#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode {
    int key;
    int height;
    struct AVLNode *left, *right;
} AVLNode;

int height(AVLNode *n) { return n ? n->height : 0; }
int maxInt(int a, int b) { return (a > b) ? a : b; }
int getBalance(AVLNode *n) { return n ? height(n->left) - height(n->right) : 0; }

AVLNode* newNode(int key) {
    AVLNode* node = (AVLNode*)malloc(sizeof(AVLNode));
    node->key = key;
    node->left = node->right = NULL;
    node->height = 1;
    return node;
}

// Right Rotation (LL)
AVLNode* rightRotate(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* T2 = x->right;
    x->right = y;
    y->left = T2;
    y->height = maxInt(height(y->left), height(y->right)) + 1;
    x->height = maxInt(height(x->left), height(x->right)) + 1;
    return x;
}

// Left Rotation (RR)
AVLNode* leftRotate(AVLNode* x) {
    AVLNode* y = x->right;
    AVLNode* T2 = y->left;
    y->left = x;
    x->right = T2;
    x->height = maxInt(height(x->left), height(x->right)) + 1;
    y->height = maxInt(height(y->left), height(y->right)) + 1;
    return y;
}

AVLNode* insertAVL(AVLNode* node, int key) {
    if (!node) return newNode(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node;

    node->height = 1 + maxInt(height(node->left), height(node->right));
    int bf = getBalance(node);

    if (bf > 1 && key < node->left->key) return rightRotate(node);       // LL
    if (bf < -1 && key > node->right->key) return leftRotate(node);      // RR
    if (bf > 1 && key > node->left->key) {                                // LR
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }
    if (bf < -1 && key < node->right->key) {                              // RL
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }
    return node;
}

int main() {
    AVLNode* root = NULL;
    int keys[] = {30, 20, 40, 10, 25, 50};
    for (int i = 0; i < 6; i++) root = insertAVL(root, keys[i]);
    printf("AVL Root: %d (Height: %d)\\n", root->key, root->height);
    return 0;
}`;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Breadcrumb & Mastery Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/50 border border-slate-800/80 backdrop-blur-xl p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 text-sm font-medium border border-slate-700/60 transition"
          >
            <ChevronLeft className="w-4 h-4 text-cyan-400" />
            Dashboard
          </button>
          <div className="h-5 w-[1px] bg-slate-700/70" />
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Module 10</span>
              <span>/</span>
              <span className="text-fuchsia-400">{topic.category} • Self-Balancing</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
              {topic.title} — Advanced 3D Interactive Lab
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${topic.badgeColor}`}>
                {topic.difficulty}
              </span>
            </h1>
          </div>
        </div>

        <button
          onClick={() => onToggleComplete(topic.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
            progress === 100
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-500/10'
              : 'bg-slate-800/90 border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-white'
          }`}
        >
          {progress === 100 ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Mastered (100%)
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 text-slate-400" />
              Mark Complete ({progress}%)
            </>
          )}
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: 3D AVL Stage, Rotation Demos & Controls */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden flex flex-col justify-between shadow-2xl">
            {/* Top Telemetry Strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-4">
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-300">
                  BF ∈ {'{-1, 0, +1}'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                  h = 1 + max(hL, hR)
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800">
                <span className="text-slate-400">
                  Height: <strong className="text-cyan-400">{avlAnalytics.height}</strong>
                </span>
                <span className="text-slate-700">|</span>
                <span className="text-slate-400">
                  Rotations: <strong className="text-fuchsia-400">{rotationCount}</strong>
                </span>
                <span className="text-slate-700">|</span>
                <span
                  className={
                    avlAnalytics.isBalanced ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'
                  }
                >
                  {avlAnalytics.isBalanced ? 'BALANCED' : 'SKEWED'}
                </span>
              </div>
            </div>

            {/* 3D Canvas */}
            <div
              ref={mountRef}
              className="w-full h-[360px] sm:h-[420px] cursor-grab active:cursor-grabbing"
            />

            {/* Status Banner */}
            <div className="px-4 pb-3">
              <div
                className={`px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center justify-between gap-2 ${
                  opStatus.type === 'error'
                    ? 'bg-rose-500/10 border-rose-500/35 text-rose-300'
                    : opStatus.type === 'warning'
                    ? 'bg-amber-500/10 border-amber-500/35 text-amber-300'
                    : opStatus.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                    : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {opStatus.message}
                </span>
                <span className="font-mono text-[11px] text-fuchsia-300 shrink-0">
                  {lastRotation}
                </span>
              </div>
            </div>

            {/* Interactive Controls & Four Rotations Bar */}
            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-3 text-xs">
              {/* Row 1: Insert, Delete, Search, Min/Max */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    value={insertInput}
                    onChange={(e) => setInsertInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleInsertAvl()}
                    placeholder="Key"
                    className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-cyan-400 font-mono text-white outline-none"
                  />
                  <button
                    onClick={handleInsertAvl}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold flex items-center gap-1 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Insert Node
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    value={deleteInput}
                    onChange={(e) => setDeleteInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleDeleteAvl()}
                    placeholder="Del"
                    className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-rose-400 font-mono text-white outline-none"
                  />
                  <button
                    onClick={handleDeleteAvl}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-semibold flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Node
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearchAvl()}
                    placeholder="Find"
                    className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-400 font-mono text-white outline-none"
                  />
                  <button
                    onClick={handleSearchAvl}
                    className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-1 transition"
                  >
                    <Search className="w-3.5 h-3.5" />
                    Search
                  </button>
                </div>

                <button
                  onClick={handleFindMinAvl}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-semibold transition"
                >
                  Find Min
                </button>
                <button
                  onClick={handleFindMaxAvl}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 border border-slate-700 font-semibold transition"
                >
                  Find Max
                </button>
              </div>

              {/* Row 2: Four Dedicated Rotation Demonstrators (LL, RR, LR, RL) + Random / Reset */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400 font-medium mr-1">Rotations:</span>
                  {[
                    { code: 'LL', label: 'LL (Right)' },
                    { code: 'RR', label: 'RR (Left)' },
                    { code: 'LR', label: 'LR (Left-Right)' },
                    { code: 'RL', label: 'RL (Right-Left)' }
                  ].map((rot) => (
                    <button
                      key={rot.code}
                      onClick={() => triggerRotationDemo(rot.code)}
                      className="px-2.5 py-1 rounded-lg bg-fuchsia-500/15 hover:bg-fuchsia-500/25 border border-fuchsia-500/35 text-fuchsia-200 font-mono font-semibold transition"
                    >
                      {rot.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleGenerateRandomAvl}
                    className="px-3 py-1 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold flex items-center gap-1 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate Random AVL
                  </button>
                  <button
                    onClick={handleResetAvl}
                    className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-rose-950/60 text-slate-300 hover:text-rose-300 border border-slate-800 font-semibold flex items-center gap-1 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Tree
                  </button>
                </div>
              </div>

              {/* Row 3: Playback Controls (Play, Pause, Prev Step, Next Step, Speed) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => playbackFrames.length > 0 && setIsPlaying(true)}
                    disabled={playbackFrames.length === 0}
                    className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 font-medium transition ${
                      isPlaying
                        ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                        : 'bg-slate-900 border-slate-800 text-slate-300 disabled:opacity-40 hover:text-white'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Play
                  </button>
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center gap-1 font-medium transition"
                  >
                    <Pause className="w-3 h-3" />
                    Pause
                  </button>
                  <button
                    onClick={handleStepPrev}
                    disabled={frameIndex <= 0}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 flex items-center gap-1 font-medium transition"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous Step
                  </button>
                  <button
                    onClick={handleStepNext}
                    disabled={frameIndex + 1 >= playbackFrames.length}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 flex items-center gap-1 font-medium transition"
                  >
                    Next Step
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500">Speed:</span>
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSimSpeed(spd)}
                      className={`px-2 py-0.5 rounded font-mono transition ${
                        simSpeed === spd
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Execution Log */}
          <div className="rounded-2xl bg-slate-950/90 border border-slate-800/90 p-4 font-mono text-xs">
            <div className="text-fuchsia-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              AVL BALANCE & ROTATION LOG
            </div>
            <div className="space-y-1 text-slate-300 max-h-28 overflow-y-auto">
              {executionLog.map((entry, idx) => (
                <div key={idx} className="truncate">
                  <span className="text-fuchsia-400 mr-2">&gt;</span>
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Telemetry, Learning Panel & C Implementation */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'AVL Guide', icon: BookOpen },
                { id: 'code', label: 'C / Pseudo', icon: Code2 }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'sandbox' && (
              <div className="space-y-4 flex-1 flex flex-col overflow-y-auto max-h-[550px] pr-1">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Live AVL Telemetry
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Total Nodes</div>
                      <div className="text-base font-mono font-bold text-cyan-400">
                        {avlAnalytics.nodeCount}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Tree Height</div>
                      <div className="text-base font-mono font-bold text-purple-400">
                        {avlAnalytics.height}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Rotations Applied</div>
                      <div className="text-base font-mono font-bold text-fuchsia-400">
                        {rotationCount}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Balance Status</div>
                      <div
                        className={`text-sm font-mono font-bold ${
                          avlAnalytics.isBalanced ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {avlAnalytics.isBalanced ? 'BALANCED' : 'IMBALANCED'}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Time Complexity</div>
                      <div className="font-mono font-semibold text-emerald-400">
                        {topic.timeComplexity}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Space Complexity</div>
                      <div className="font-mono font-semibold text-indigo-400">
                        {topic.spaceComplexity}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Last Rotation & Selected Node */}
                <div className="p-3 rounded-xl bg-slate-950/90 border border-fuchsia-500/25 text-xs space-y-1.5">
                  <div className="text-[11px] font-mono text-fuchsia-300">
                    LAST ROTATION: <span className="text-white font-bold">{lastRotation}</span>
                  </div>
                  {selectedMeta && (
                    <div className="text-slate-300 font-mono">
                      Selected: <strong className="text-amber-300">{selectedMeta.value}</strong> | h=
                      {selectedMeta.height} | BF=
                      <span className="text-cyan-300">
                        {selectedMeta.bf > 0 ? `+${selectedMeta.bf}` : selectedMeta.bf}
                      </span>
                    </div>
                  )}
                </div>

                {/* Node-by-Node Height & Balance Factor Table */}
                <div>
                  <div className="text-[11px] font-mono text-slate-400 mb-1.5">
                    NODE HEIGHTS & BALANCE FACTORS (BF = hL - hR):
                  </div>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    {avlAnalytics.layoutNodes.map((n) => {
                      const bfFormatted = n.bf > 0 ? `+${n.bf}` : String(n.bf);
                      return (
                        <div
                          key={n.id}
                          onClick={() => setSelectedNodeId(n.id)}
                          className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs flex items-center justify-between cursor-pointer transition ${
                            n.id === selectedNodeId
                              ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                              : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-cyan-500/30'
                          }`}
                        >
                          <span>Node {n.value}</span>
                          <span className="text-slate-400">h={n.height}</span>
                          <span
                            className={
                              Math.abs(n.bf) > 1
                                ? 'text-rose-400 font-bold'
                                : 'text-cyan-400 font-bold'
                            }
                          >
                            BF={bfFormatted}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[520px] pr-1">
                <div className="p-3 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/25">
                  <h4 className="font-semibold text-fuchsia-300 mb-1">
                    1. AVL Tree & Balance Factor Formula
                  </h4>
                  <p>
                    An <strong>AVL Tree</strong> is a height-balanced BST where every node&apos;s{' '}
                    <strong>Balance Factor</strong> satisfies{' '}
                    <code>BF = height(left) - height(right) ∈ {'{-1, 0, +1}'}</code>. This caps height at{' '}
                    <code>1.44 log₂(n)</code>.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <h4 className="font-semibold text-cyan-300">2. Four Rotations</h4>
                  <ul className="list-disc pl-4 text-slate-400 space-y-1">
                    <li>
                      <strong className="text-white">LL (Right Rotation):</strong> Left-heavy node with left-left insertion.
                    </li>
                    <li>
                      <strong className="text-white">RR (Left Rotation):</strong> Right-heavy node with right-right insertion.
                    </li>
                    <li>
                      <strong className="text-white">LR (Left-Right):</strong> Left rotate left child, then right rotate node.
                    </li>
                    <li>
                      <strong className="text-white">RL (Right-Left):</strong> Right rotate right child, then left rotate node.
                    </li>
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <h4 className="font-semibold text-emerald-300">
                    3. Complexity & Applications
                  </h4>
                  <p className="text-slate-400">
                    Search, insert, and delete run in worst-case <strong>O(log n)</strong> with{' '}
                    <strong>O(n)</strong> space. Ideal for in-memory ordered dictionaries, databases, and real-time lookup indexes.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-3 flex-1 flex flex-col overflow-y-auto max-h-[520px] pr-1">
                <div>
                  <div className="text-[11px] font-mono text-fuchsia-300 mb-1">
                    REBALANCE PSEUDOCODE
                  </div>
                  <pre className="p-2.5 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-fuchsia-200 leading-relaxed overflow-x-auto">
{`bf = height(n.left) - height(n.right)
if bf > 1 and key < n.left.key:  return rightRotate(n)
if bf < -1 and key > n.right.key: return leftRotate(n)
if bf > 1 and key > n.left.key:  n.left = leftRotate(n.left); return rightRotate(n)
if bf < -1 and key < n.right.key: n.right = rightRotate(n.right); return leftRotate(n)`}
                  </pre>
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="text-xs text-slate-400 mb-1 flex items-center justify-between">
                    <span>Complete C AVL Implementation</span>
                    <span className="font-mono text-cyan-400">avl_tree.c</span>
                  </div>
                  <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                    {cAvlCode}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Next / Previous Module Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-indigo-500/40 transition flex items-center justify-between text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 group-hover:bg-indigo-500/20 text-slate-300 group-hover:text-cyan-400 transition">
              <ChevronLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Previous Module</div>
              <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-cyan-500/40 transition flex items-center justify-between text-right group"
        >
          <div className="ml-auto flex items-center gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Next Module</div>
              <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800 group-hover:bg-cyan-500/20 text-slate-300 group-hover:text-cyan-400 transition">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// REAL 3D TREE TRAVERSALS SIMULATOR (Module 11: Inorder, Preorder, Postorder, BFS)
// ============================================================================
const TreeTraversals3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const nextIdRef = useRef(1);

  const buildSampleTree = (values) => {
    nextIdRef.current = 1;
    if (!values || values.length === 0) return null;
    const nodes = values.map((v) => ({
      id: nextIdRef.current++,
      value: v,
      left: null,
      right: null
    }));
    for (let i = 0; i < nodes.length; i++) {
      const leftIdx = 2 * i + 1;
      const rightIdx = 2 * i + 2;
      if (leftIdx < nodes.length) nodes[i].left = nodes[leftIdx];
      if (rightIdx < nodes.length) nodes[i].right = nodes[rightIdx];
    }
    return nodes[0];
  };

  // Tree & Traversal Algorithm State
  const [root, setRoot] = useState(() => buildSampleTree([50, 30, 70, 20, 40, 60, 80]));
  const [algorithm, setAlgorithm] = useState('INORDER'); // 'INORDER' | 'PREORDER' | 'POSTORDER' | 'LEVEL_ORDER'
  const [selectedNodeId, setSelectedNodeId] = useState(1);

  // Playback & Step State
  const [simSpeed, setSimSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [steps, setSteps] = useState([]); // Array of { nodeId, value, phase, orderSoFar, visitedIds }
  const [stepIndex, setStepIndex] = useState(-1); // -1 = Idle/Not started, 0..steps.length-1 = active step

  // Learning Panel & Execution Log
  const [activeTab, setActiveTab] = useState('sandbox');
  const [executionStatus, setExecutionStatus] = useState('IDLE'); // 'IDLE' | 'RUNNING' | 'PAUSED' | 'COMPLETED'
  const [opBanner, setOpBanner] = useState({
    type: 'info',
    message: 'Select Inorder, Preorder, Postorder, or Level Order and click Start Traversal.'
  });
  const [executionLog, setExecutionLog] = useState([
    '[INIT] Built 7-node 3D binary tree [50, 30, 70, 20, 40, 60, 80].'
  ]);

  const pushLog = (msg) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setExecutionLog((prev) => [...prev.slice(-8), `[${time}] ${msg}`]);
  };

  // Compute 3D Layout + Tree Height + Node Relationships
  const treeAnalytics = useMemo(() => {
    const layoutNodes = [];
    const edges = [];
    const nodeMap = new Map();

    if (!root) {
      return { layoutNodes: [], edges: [], nodeMap, nodeCount: 0, height: 0 };
    }

    const computeHeight = (n) => {
      if (!n) return 0;
      return 1 + Math.max(computeHeight(n.left), computeHeight(n.right));
    };

    const height = computeHeight(root);
    const baseSpread = Math.min(7.4, Math.max(2.6, Math.pow(2, height - 1) * 0.85));

    const traverseLayout = (node, depth, x, spread, parentNode, role) => {
      if (!node) return;
      const y = (height - 1) * 1.15 - depth * 2.25;
      const nextSpread = Math.max(0.95, spread * 0.52);

      if (node.left) {
        edges.push({
          fromId: node.id,
          toId: node.left.id,
          x1: x,
          y1: y,
          x2: x - spread,
          y2: y - 2.25
        });
        traverseLayout(node.left, depth + 1, x - spread, nextSpread, node, 'LEFT');
      }

      if (node.right) {
        edges.push({
          fromId: node.id,
          toId: node.right.id,
          x1: x,
          y1: y,
          x2: x + spread,
          y2: y - 2.25
        });
        traverseLayout(node.right, depth + 1, x + spread, nextSpread, node, 'RIGHT');
      }

      const isLeaf = !node.left && !node.right;
      const item = {
        id: node.id,
        value: node.value,
        x,
        y,
        level: depth,
        role: depth === 0 ? 'ROOT' : isLeaf ? 'LEAF' : 'INTERNAL',
        parentVal: parentNode ? parentNode.value : null,
        leftVal: node.left ? node.left.value : null,
        rightVal: node.right ? node.right.value : null
      };

      layoutNodes.push(item);
      nodeMap.set(node.id, item);
    };

    traverseLayout(root, 0, 0, baseSpread, null, 'ROOT');

    return {
      layoutNodes,
      edges,
      nodeMap,
      nodeCount: layoutNodes.length,
      height
    };
  }, [root]);

  // Real Traversal Sequence Generator for Any Algorithm
  const computeTraversalSteps = (treeRoot, algoKey) => {
    if (!treeRoot) return [];
    const visitedOrder = [];

    if (algoKey === 'INORDER') {
      const dfs = (n) => {
        if (!n) return;
        dfs(n.left);
        visitedOrder.push({ id: n.id, value: n.value, phase: 'Visit Root (L → N → R)' });
        dfs(n.right);
      };
      dfs(treeRoot);
    } else if (algoKey === 'PREORDER') {
      const dfs = (n) => {
        if (!n) return;
        visitedOrder.push({ id: n.id, value: n.value, phase: 'Visit Root (N → L → R)' });
        dfs(n.left);
        dfs(n.right);
      };
      dfs(treeRoot);
    } else if (algoKey === 'POSTORDER') {
      const dfs = (n) => {
        if (!n) return;
        dfs(n.left);
        dfs(n.right);
        visitedOrder.push({ id: n.id, value: n.value, phase: 'Visit Root (L → R → N)' });
      };
      dfs(treeRoot);
    } else if (algoKey === 'LEVEL_ORDER') {
      const queue = [treeRoot];
      let levelNum = 0;
      while (queue.length > 0) {
        const levelSize = queue.length;
        for (let i = 0; i < levelSize; i++) {
          const curr = queue.shift();
          visitedOrder.push({
            id: curr.id,
            value: curr.value,
            phase: `BFS Queue Pop (Level ${levelNum})`
          });
          if (curr.left) queue.push(curr.left);
          if (curr.right) queue.push(curr.right);
        }
        levelNum += 1;
      }
    }

    const accumIds = [];
    const accumVals = [];
    return visitedOrder.map((entry, idx) => {
      accumIds.push(entry.id);
      accumVals.push(entry.value);
      return {
        stepNumber: idx + 1,
        totalSteps: visitedOrder.length,
        nodeId: entry.id,
        value: entry.value,
        phase: entry.phase,
        visitedIds: [...accumIds],
        sequence: [...accumVals]
      };
    });
  };

  // All Four Traversal Sequences for the Same Current Tree (Comparison Feature)
  const allFourSequences = useMemo(() => {
    const extractSeq = (algo) => computeTraversalSteps(root, algo).map((s) => s.value);
    return {
      INORDER: extractSeq('INORDER'),
      PREORDER: extractSeq('PREORDER'),
      POSTORDER: extractSeq('POSTORDER'),
      LEVEL_ORDER: extractSeq('LEVEL_ORDER')
    };
  }, [root]);

  const activeStepObj = stepIndex >= 0 && stepIndex < steps.length ? steps[stepIndex] : null;
  const currentNodeId = activeStepObj ? activeStepObj.nodeId : null;
  const visitedNodeIds = useMemo(
    () => new Set(activeStepObj ? activeStepObj.visitedIds : []),
    [activeStepObj]
  );
  const currentSequence = activeStepObj ? activeStepObj.sequence : [];
  const visitedCount = currentSequence.length;
  const remainingCount = Math.max(0, treeAnalytics.nodeCount - visitedCount);
  const currentNodeMeta = currentNodeId ? treeAnalytics.nodeMap.get(currentNodeId) : null;

  // Start Traversal from Beginning
  const handleStartTraversal = (overrideAlgo = null) => {
    const chosenAlgo = overrideAlgo || algorithm;
    if (!root) {
      setOpBanner({ type: 'warning', message: 'Tree is empty. Generate a tree first.' });
      return;
    }
    const generated = computeTraversalSteps(root, chosenAlgo);
    setSteps(generated);
    setStepIndex(0);
    setSelectedNodeId(generated[0].nodeId);
    setIsPlaying(true);
    setExecutionStatus('RUNNING');
    setOpBanner({
      type: 'info',
      message: `${chosenAlgo.replace('_', ' ')} Step 1/${generated.length}: Visiting node ${
        generated[0].value
      } (${generated[0].phase}).`
    });
    pushLog(`START ${chosenAlgo}: Visiting node ${generated[0].value} (1/${generated.length}).`);
  };

  // Timer for Auto-Playback
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;
    const delay = Math.max(300, 780 / simSpeed);
    const timer = setTimeout(() => {
      if (stepIndex + 1 < steps.length) {
        const nextIdx = stepIndex + 1;
        const st = steps[nextIdx];
        setStepIndex(nextIdx);
        setSelectedNodeId(st.nodeId);
        setOpBanner({
          type: 'info',
          message: `${algorithm.replace('_', ' ')} Step ${st.stepNumber}/${
            st.totalSteps
          }: Visited ${st.value} (${st.phase}).`
        });
      } else {
        setIsPlaying(false);
        setExecutionStatus('COMPLETED');
        const finalSeq = steps[steps.length - 1]?.sequence || [];
        setOpBanner({
          type: 'success',
          message: `${algorithm.replace('_', ' ')} Complete: [${finalSeq.join(' → ')}].`
        });
        pushLog(`COMPLETED ${algorithm}: [${finalSeq.join(' -> ')}].`);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, steps, simSpeed, algorithm]);

  const handlePlayPause = () => {
    if (!root) return;
    if (steps.length === 0 || stepIndex < 0) {
      handleStartTraversal();
      return;
    }
    if (isPlaying) {
      setIsPlaying(false);
      setExecutionStatus('PAUSED');
      pushLog(`PAUSED ${algorithm} at step ${stepIndex + 1}/${steps.length}.`);
    } else {
      if (stepIndex + 1 >= steps.length) {
        // Restart if already finished
        handleStartTraversal();
      } else {
        setIsPlaying(true);
        setExecutionStatus('RUNNING');
        pushLog(`RESUMED ${algorithm} from step ${stepIndex + 1}/${steps.length}.`);
      }
    }
  };

  const handleNextStep = () => {
    setIsPlaying(false);
    const activeSteps = steps.length > 0 ? steps : computeTraversalSteps(root, algorithm);
    if (activeSteps.length === 0) return;

    if (steps.length === 0 || stepIndex < 0) {
      setSteps(activeSteps);
      setStepIndex(0);
      setSelectedNodeId(activeSteps[0].nodeId);
      setExecutionStatus(activeSteps.length === 1 ? 'COMPLETED' : 'PAUSED');
      setOpBanner({
        type: 'info',
        message: `Step 1/${activeSteps.length}: Visited ${activeSteps[0].value} (${activeSteps[0].phase}).`
      });
      return;
    }

    if (stepIndex + 1 < activeSteps.length) {
      const nextIdx = stepIndex + 1;
      const st = activeSteps[nextIdx];
      setStepIndex(nextIdx);
      setSelectedNodeId(st.nodeId);
      const finished = nextIdx + 1 === activeSteps.length;
      setExecutionStatus(finished ? 'COMPLETED' : 'PAUSED');
      setOpBanner({
        type: finished ? 'success' : 'info',
        message: `Step ${st.stepNumber}/${st.totalSteps}: Visited ${st.value} (${st.phase}).`
      });
    }
  };

  const handlePrevStep = () => {
    setIsPlaying(false);
    if (steps.length === 0 || stepIndex <= 0) return;
    const prevIdx = stepIndex - 1;
    const st = steps[prevIdx];
    setStepIndex(prevIdx);
    setSelectedNodeId(st.nodeId);
    setExecutionStatus('PAUSED');
    setOpBanner({
      type: 'info',
      message: `Stepped back to ${st.stepNumber}/${st.totalSteps}: Node ${st.value} (${st.phase}).`
    });
  };

  const handleResetTraversal = () => {
    setIsPlaying(false);
    setSteps([]);
    setStepIndex(-1);
    setExecutionStatus('IDLE');
    setOpBanner({
      type: 'info',
      message: 'Traversal state reset. All nodes marked unvisited.'
    });
    pushLog(`RESET TRAVERSAL (${algorithm}).`);
  };

  const handleGenerateRandomTree = () => {
    setIsPlaying(false);
    setSteps([]);
    setStepIndex(-1);
    setExecutionStatus('IDLE');

    const count = Math.floor(Math.random() * 5) + 5; // 5 to 9 nodes
    const pool = new Set();
    while (pool.size < count) {
      pool.add(Math.floor(Math.random() * 89) + 10);
    }
    const vals = Array.from(pool);
    const built = buildSampleTree(vals);
    setRoot(built);
    setSelectedNodeId(built ? built.id : null);
    setOpBanner({
      type: 'success',
      message: `Generated random ${vals.length}-node tree [${vals.join(', ')}]. Ready to traverse.`
    });
    pushLog(`RANDOM TREE: Generated [${vals.join(', ')}].`);
  };

  const handleSelectAlgorithm = (newAlgo) => {
    setIsPlaying(false);
    setAlgorithm(newAlgo);
    setSteps([]);
    setStepIndex(-1);
    setExecutionStatus('IDLE');
    setOpBanner({
      type: 'info',
      message: `Switched algorithm to ${newAlgo.replace('_', ' ')}. Click Start Traversal to animate.`
    });
    pushLog(`ALGORITHM SELECTED: ${newAlgo.replace('_', ' ')}.`);
  };

  // ==========================================================================
  // THREE.JS 3D BINARY TREE VISUALIZATION WITH LIVE TRAVERSAL HIGHLIGHTING
  // ==========================================================================
  const mountRef = useRef(null);
  const [threeReady, setThreeReady] = useState(false);
  const sceneDataRef = useRef({
    layoutNodes: treeAnalytics.layoutNodes,
    edges: treeAnalytics.edges,
    currentNodeId,
    visitedNodeIds,
    selectedNodeId,
    cameraNeedsAdjust: true
  });

  useEffect(() => {
    const prevLen = sceneDataRef.current.layoutNodes.length;
    sceneDataRef.current.layoutNodes = treeAnalytics.layoutNodes;
    sceneDataRef.current.edges = treeAnalytics.edges;
    sceneDataRef.current.currentNodeId = currentNodeId;
    sceneDataRef.current.visitedNodeIds = visitedNodeIds;
    sceneDataRef.current.selectedNodeId = selectedNodeId;
    if (prevLen !== treeAnalytics.layoutNodes.length) {
      sceneDataRef.current.cameraNeedsAdjust = true;
    }
  }, [treeAnalytics, currentNodeId, visitedNodeIds, selectedNodeId]);

  useEffect(() => {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
          if (existing.dataset.loaded === 'true') return resolve();
          existing.addEventListener('load', () => resolve());
          return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => {
          s.dataset.loaded = 'true';
          resolve();
        };
        s.onerror = reject;
        document.head.appendChild(s);
      });

    (async () => {
      try {
        if (!window.THREE) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        if (window.THREE && !window.THREE.OrbitControls) {
          await loadScript(
            'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js'
          );
        }
        setThreeReady(true);
      } catch (err) {
        console.error('Three.js load error:', err);
      }
    })();
  }, []);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;

    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 220);
    camera.position.set(0, 0.4, 14.0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.minDistance = 5.0;
      controls.maxDistance = 40;
      controls.target.set(0, 0, 0);
      controls.update();
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dirLight.position.set(6, 12, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 1.8, 30);
    purpleLight.position.set(-6, -4, 6);
    scene.add(purpleLight);

    const treeGroup = new THREE.Group();
    scene.add(treeGroup);

    const createLabelTexture = (val, statusTag, borderHex) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 136;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = 'rgba(6, 11, 25, 0.94)';
      ctx.beginPath();
      ctx.roundRect(14, 14, 228, 108, 20);
      ctx.fill();

      ctx.strokeStyle = borderHex;
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.fillStyle = borderHex;
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(statusTag, 128, 42);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText(String(val), 128, 96);

      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const clickableMeshes = [];

    const onCanvasClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && hits[0].object.userData?.nodeId) {
        setSelectedNodeId(hits[0].object.userData.nodeId);
      }
    };
    renderer.domElement.addEventListener('click', onCanvasClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w && h) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    let animId;
    const clock = new THREE.Clock();
    let lastSignature = '';

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const state = sceneDataRef.current;

      if (state.cameraNeedsAdjust) {
        const cnt = state.layoutNodes.length;
        const targetZ = cnt > 7 ? 16.5 : 13.8;
        camera.position.lerp(new THREE.Vector3(0, 0.3, targetZ), 0.14);
        if (controls) controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.14);
        if (Math.abs(camera.position.z - targetZ) < 0.08) {
          state.cameraNeedsAdjust = false;
        }
      }

      const visitedArr = Array.from(state.visitedNodeIds || []);
      const sig = JSON.stringify({
        n: state.layoutNodes,
        e: state.edges,
        curr: state.currentNodeId,
        vis: visitedArr,
        sel: state.selectedNodeId
      });

      if (sig !== lastSignature) {
        lastSignature = sig;
        clickableMeshes.length = 0;
        while (treeGroup.children.length > 0) {
          treeGroup.remove(treeGroup.children[0]);
        }

        // Branches
        state.edges.forEach((edge) => {
          const start = new THREE.Vector3(edge.x1, edge.y1, 0);
          const end = new THREE.Vector3(edge.x2, edge.y2, 0);
          const dir = new THREE.Vector3().subVectors(end, start);
          const len = dir.length();
          const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

          const bothVisited =
            state.visitedNodeIds.has(edge.fromId) && state.visitedNodeIds.has(edge.toId);
          const branchColor = bothVisited ? 0x22d3ee : 0x475569;

          const cyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.055, len, 12),
            new THREE.MeshStandardMaterial({
              color: branchColor,
              emissive: bothVisited ? 0x06b6d4 : 0x1e293b,
              emissiveIntensity: bothVisited ? 0.45 : 0.15,
              roughness: 0.3,
              metalness: 0.7
            })
          );
          cyl.position.copy(mid);
          cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          treeGroup.add(cyl);
        });

        // Nodes: Current = Neon Cyan/Magenta Pulse, Visited = Emerald/Purple, Unvisited = Slate/Indigo
        state.layoutNodes.forEach((node) => {
          const isCurrent = node.id === state.currentNodeId;
          const isVisited = state.visitedNodeIds.has(node.id);
          const isSelected = node.id === state.selectedNodeId;

          let sphereHex = 0x4f46e5; // Unvisited default
          let borderHex = '#818cf8';
          let statusTag = node.role;

          if (isCurrent) {
            sphereHex = 0xf43f5e;
            borderHex = '#fb7185';
            statusTag = 'VISITING';
          } else if (isVisited) {
            sphereHex = 0x10b981;
            borderHex = '#34d399';
            statusTag = 'VISITED';
          } else if (isSelected) {
            borderHex = '#fbbf24';
          }

          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.52, 28, 28),
            new THREE.MeshStandardMaterial({
              color: sphereHex,
              emissive: sphereHex,
              emissiveIntensity: isCurrent ? 0.72 : isVisited ? 0.42 : 0.22,
              roughness: 0.22,
              metalness: 0.75
            })
          );
          sphere.position.set(node.x, node.y, 0);
          sphere.castShadow = true;
          sphere.userData = { nodeId: node.id, baseY: node.y, isCurrent, isTreeNode: true };
          treeGroup.add(sphere);
          clickableMeshes.push(sphere);

          if (isCurrent || isSelected) {
            const ring = new THREE.Mesh(
              new THREE.TorusGeometry(0.72, 0.035, 12, 36),
              new THREE.MeshBasicMaterial({ color: isCurrent ? 0xfb7185 : 0xfbbf24 })
            );
            ring.position.set(node.x, node.y, 0);
            ring.rotation.x = Math.PI / 3;
            treeGroup.add(ring);
          }

          const tex = createLabelTexture(node.value, statusTag, borderHex);
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: tex, transparent: true })
          );
          sprite.scale.set(1.55, 0.82, 1);
          sprite.position.set(node.x, node.y + 0.9, 0.15);
          treeGroup.add(sprite);
        });
      }

      treeGroup.children.forEach((obj, idx) => {
        if (obj.userData?.isTreeNode) {
          const bounce = obj.userData.isCurrent ? 0.11 : 0.04;
          obj.position.y = obj.userData.baseY + Math.sin(elapsed * 3.0 + idx * 0.6) * bounce;
        }
      });

      if (controls) controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', onCanvasClick);
      if (controls) controls.dispose();
      renderer.dispose();
    };
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cTraversalCode = `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *left, *right;
} Node;

Node* createNode(int val) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = val;
    n->left = n->right = NULL;
    return n;
}

// 1. Inorder: Left -> Root -> Right
void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

// 2. Preorder: Root -> Left -> Right
void preorder(Node* root) {
    if (!root) return;
    printf("%d ", root->data);
    preorder(root->left);
    preorder(root->right);
}

// 3. Postorder: Left -> Right -> Root
void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->data);
}

// 4. Level Order (BFS using Queue)
void levelOrder(Node* root) {
    if (!root) return;
    Node* queue[100];
    int front = 0, rear = 0;
    queue[rear++] = root;
    while (front < rear) {
        Node* curr = queue[front++];
        printf("%d ", curr->data);
        if (curr->left) queue[rear++] = curr->left;
        if (curr->right) queue[rear++] = curr->right;
    }
}

int main() {
    Node* root = createNode(50);
    root->left = createNode(30);
    root->right = createNode(70);
    root->left->left = createNode(20);
    root->left->right = createNode(40);
    root->right->left = createNode(60);
    root->right->right = createNode(80);

    printf("Inorder: "); inorder(root); printf("\\n");
    printf("Preorder: "); preorder(root); printf("\\n");
    printf("Postorder: "); postorder(root); printf("\\n");
    printf("Level Order: "); levelOrder(root); printf("\\n");
    return 0;
}`;

  const algoButtons = [
    { id: 'INORDER', label: 'Inorder (L→N→R)' },
    { id: 'PREORDER', label: 'Preorder (N→L→R)' },
    { id: 'POSTORDER', label: 'Postorder (L→R→N)' },
    { id: 'LEVEL_ORDER', label: 'Level Order (BFS)' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Breadcrumb & Mastery Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/50 border border-slate-800/80 backdrop-blur-xl p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 text-sm font-medium border border-slate-700/60 transition"
          >
            <ChevronLeft className="w-4 h-4 text-cyan-400" />
            Dashboard
          </button>
          <div className="h-5 w-[1px] bg-slate-700/70" />
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Module 11 (Final Module)</span>
              <span>/</span>
              <span className="text-teal-400">{topic.category} • DFS & BFS</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
              {topic.title} — 3D Interactive Lab
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${topic.badgeColor}`}>
                {topic.difficulty}
              </span>
            </h1>
          </div>
        </div>

        <button
          onClick={() => onToggleComplete(topic.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
            progress === 100
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-500/10'
              : 'bg-slate-800/90 border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-white'
          }`}
        >
          {progress === 100 ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Mastered (100%)
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 text-slate-400" />
              Mark Complete ({progress}%)
            </>
          )}
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: 3D Stage, Controls, Live Sequence & Comparison */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden flex flex-col justify-between shadow-2xl">
            {/* Top Status Strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {algoButtons.map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => handleSelectAlgorithm(btn.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                      algorithm === btn.id
                        ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-300'
                        : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs font-mono bg-slate-900/90 px-3 py-1 rounded-xl border border-slate-800">
                <span className="text-slate-400">
                  Visited: <strong className="text-emerald-400">{visitedCount}</strong>/
                  {treeAnalytics.nodeCount}
                </span>
                <span className="text-slate-700">|</span>
                <span className="text-cyan-300 font-bold">{executionStatus}</span>
              </div>
            </div>

            {/* 3D Tree Canvas */}
            <div
              ref={mountRef}
              className="w-full h-[350px] sm:h-[400px] cursor-grab active:cursor-grabbing"
            />

            {/* Live Traversal Sequence Bar */}
            <div className="px-4 pb-3 space-y-2">
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center gap-1.5 text-xs font-mono">
                <span className="text-cyan-400 font-bold mr-1">
                  {algorithm.replace('_', ' ')} ORDER:
                </span>
                {currentSequence.length === 0 ? (
                  <span className="text-slate-500">[] (No nodes visited yet)</span>
                ) : (
                  currentSequence.map((val, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-md border ${
                          idx === currentSequence.length - 1
                            ? 'bg-rose-500/20 border-rose-400/50 text-rose-200 font-bold'
                            : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                        }`}
                      >
                        {val}
                      </span>
                      {idx < currentSequence.length - 1 && (
                        <span className="text-slate-500">→</span>
                      )}
                    </span>
                  ))
                )}
              </div>

              {/* Operation Status Message */}
              <div
                className={`px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center justify-between gap-2 ${
                  opBanner.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                    : opBanner.type === 'warning'
                    ? 'bg-amber-500/10 border-amber-500/35 text-amber-300'
                    : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {opBanner.message}
                </span>
                <span className="font-mono text-[11px] text-slate-400 shrink-0">
                  Step {stepIndex >= 0 ? stepIndex + 1 : 0}/{steps.length || treeAnalytics.nodeCount}
                </span>
              </div>
            </div>

            {/* Interactive Controls Bar */}
            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => handleStartTraversal()}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold flex items-center gap-1 transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Start Traversal
                  </button>
                  <button
                    onClick={handlePlayPause}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-semibold flex items-center gap-1 transition"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-amber-300" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-emerald-300" />
                        Play
                      </>
                    )}
                  </button>
                  <button
                    onClick={handlePrevStep}
                    disabled={stepIndex <= 0}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1 transition"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous Step
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold flex items-center gap-1 transition"
                  >
                    Next Step
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleResetTraversal}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-950/60 text-slate-300 hover:text-rose-300 border border-slate-800 font-semibold flex items-center gap-1 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Traversal
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleGenerateRandomTree}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold flex items-center gap-1 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate Random Tree
                  </button>
                  <div className="flex items-center gap-1">
                    <span className="text-slate-500">Speed:</span>
                    {[0.5, 1, 2].map((spd) => (
                      <button
                        key={spd}
                        onClick={() => setSimSpeed(spd)}
                        className={`px-2 py-0.5 rounded font-mono transition ${
                          simSpeed === spd
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All-Four Traversal Comparison Matrix for Current Tree */}
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-cyan-300 uppercase tracking-wider">
                All Four Traversal Sequences (Live Comparison)
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                {treeAnalytics.nodeCount} nodes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
              {[
                { key: 'INORDER', title: 'Inorder (L→N→R)', color: 'text-cyan-300' },
                { key: 'PREORDER', title: 'Preorder (N→L→R)', color: 'text-indigo-300' },
                { key: 'POSTORDER', title: 'Postorder (L→R→N)', color: 'text-purple-300' },
                { key: 'LEVEL_ORDER', title: 'Level Order (BFS)', color: 'text-emerald-300' }
              ].map((item) => (
                <div
                  key={item.key}
                  onClick={() => handleSelectAlgorithm(item.key)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition ${
                    algorithm === item.key
                      ? 'bg-cyan-500/10 border-cyan-400/40'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className={`font-bold mb-1 ${item.color}`}>{item.title}</div>
                  <div className="text-slate-200 break-words">
                    [{allFourSequences[item.key].join(' → ')}]
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Execution Log */}
          <div className="rounded-2xl bg-slate-950/90 border border-slate-800/90 p-4 font-mono text-xs">
            <div className="text-teal-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              TRAVERSAL EXECUTION LOG
            </div>
            <div className="space-y-1 text-slate-300 max-h-28 overflow-y-auto">
              {executionLog.map((entry, idx) => (
                <div key={idx} className="truncate">
                  <span className="text-teal-400 mr-2">&gt;</span>
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Live Telemetry, Learning Panel & C Implementation */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Guide', icon: BookOpen },
                { id: 'code', label: 'C / Pseudo', icon: Code2 }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'sandbox' && (
              <div className="space-y-4 flex-1 flex flex-col overflow-y-auto max-h-[550px] pr-1">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Live Traversal Telemetry
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Total Nodes</div>
                      <div className="text-base font-mono font-bold text-cyan-400">
                        {treeAnalytics.nodeCount}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Tree Height</div>
                      <div className="text-base font-mono font-bold text-purple-400">
                        {treeAnalytics.height}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Visited Nodes</div>
                      <div className="text-base font-mono font-bold text-emerald-400">
                        {visitedCount}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Remaining Nodes</div>
                      <div className="text-base font-mono font-bold text-amber-400">
                        {remainingCount}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Current Node</div>
                      <div className="text-base font-mono font-bold text-rose-400">
                        {currentNodeMeta ? currentNodeMeta.value : 'None'}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Algorithm</div>
                      <div className="text-xs font-mono font-bold text-cyan-300 mt-1">
                        {algorithm.replace('_', ' ')}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Time Complexity</div>
                      <div className="font-mono font-semibold text-emerald-400">
                        {topic.timeComplexity}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                      <div className="text-slate-500">Space Complexity</div>
                      <div className="font-mono font-semibold text-indigo-400">
                        {topic.spaceComplexity}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Current Sequence Readout */}
                <div className="p-3 rounded-xl bg-slate-950/90 border border-cyan-500/25 text-xs space-y-1.5">
                  <div className="text-[11px] font-mono text-cyan-300">
                    STATUS: <span className="text-white font-bold">{executionStatus}</span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-300 break-words">
                    SEQUENCE: [{currentSequence.join(', ')}]
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[520px] pr-1">
                <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/25">
                  <h4 className="font-semibold text-teal-300 mb-1">
                    1. Why Tree Traversal Matters
                  </h4>
                  <p>
                    Unlike linear arrays, non-linear trees require structured rules to visit every node once—for expression evaluation, serialization, syntax checking, and shortest-level search.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <h4 className="font-semibold text-cyan-300">2. DFS vs BFS Orders</h4>
                  <ul className="list-disc pl-4 text-slate-400 space-y-1">
                    <li>
                      <strong className="text-white">Inorder (L→N→R):</strong> Yields sorted keys on a Binary Search Tree.
                    </li>
                    <li>
                      <strong className="text-white">Preorder (N→L→R):</strong> Useful for cloning/serializing tree structure.
                    </li>
                    <li>
                      <strong className="text-white">Postorder (L→R→N):</strong> Visits children before parent (safe deletion & postfix evaluation).
                    </li>
                    <li>
                      <strong className="text-white">Level Order (BFS):</strong> Uses a queue to visit depth-by-depth.
                    </li>
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <h4 className="font-semibold text-purple-300">3. Complexity</h4>
                  <p className="text-slate-400">
                    Every node is visited once in <strong>O(n)</strong> time. Auxiliary space is{' '}
                    <strong>O(h)</strong> recursion/stack space for DFS or <strong>O(w)</strong> queue width for BFS.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-3 flex-1 flex flex-col overflow-y-auto max-h-[520px] pr-1">
                <div>
                  <div className="text-[11px] font-mono text-teal-300 mb-1">
                    TRAVERSAL PSEUDOCODE
                  </div>
                  <pre className="p-2.5 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-teal-200 leading-relaxed overflow-x-auto">
{`Inorder(n):   if n: Inorder(n.left); visit(n); Inorder(n.right)
Preorder(n):  if n: visit(n); Preorder(n.left); Preorder(n.right)
Postorder(n): if n: Postorder(n.left); Postorder(n.right); visit(n)
LevelOrder(r): queue=[r]; while queue: pop n; visit(n); push children`}
                  </pre>
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="text-xs text-slate-400 mb-1 flex items-center justify-between">
                    <span>Complete C Traversals Program</span>
                    <span className="font-mono text-cyan-400">tree_traversals.c</span>
                  </div>
                  <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                    {cTraversalCode}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Next / Previous Module Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-indigo-500/40 transition flex items-center justify-between text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 group-hover:bg-indigo-500/20 text-slate-300 group-hover:text-cyan-400 transition">
              <ChevronLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Previous Module</div>
              <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-cyan-500/40 transition flex items-center justify-between text-right group"
        >
          <div className="ml-auto flex items-center gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Next Module</div>
              <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800 group-hover:bg-cyan-500/20 text-slate-300 group-hover:text-cyan-400 transition">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// TOPIC WORKSPACE VIEW (Separate Page for Remaining DSA Topics)
// ============================================================================
const TopicWorkspace = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  // Delegate Stack module to the full 3D Stack Simulator
  if (topic.id === 'stack') {
    return (
      <Stack3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Queue module to the full 3D Linear Queue Simulator
  if (topic.id === 'queue') {
    return (
      <Queue3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Singly Linked List module to the full 3D Singly Linked List Simulator
  if (topic.id === 'singly-linked-list') {
    return (
      <SinglyLinkedList3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Circular Linked List module to the full 3D Circular Linked List Simulator
  if (topic.id === 'circular-linked-list') {
    return (
      <CircularLinkedList3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Tower of Hanoi module to the full 3D Tower of Hanoi Simulator
  if (topic.id === 'tower-of-hanoi') {
    return (
      <TowerOfHanoi3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Sparse Matrix module to the full 3D Sparse Matrix Simulator
  if (topic.id === 'sparse-matrix') {
    return (
      <SparseMatrix3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Binary Tree module to the full 3D Binary Tree Simulator
  if (topic.id === 'binary-tree') {
    return (
      <BinaryTree3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Binary Search Tree module to the full 3D BST Simulator
  if (topic.id === 'binary-search-tree') {
    return (
      <BinarySearchTree3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate AVL Tree module to the full 3D AVL Simulator
  if (topic.id === 'avl-tree') {
    return (
      <AvlTree3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  // Delegate Tree Traversals module to the full 3D Tree Traversals Simulator
  if (topic.id === 'tree-traversals') {
    return (
      <TreeTraversals3DSimulator
        topic={topic}
        progress={progress}
        onToggleComplete={onToggleComplete}
        onBack={onBack}
        onSelectTopic={onSelectTopic}
      />
    );
  }

  const [activeTab, setActiveTab] = useState('sandbox');
  const [simSpeed, setSimSpeed] = useState(1);
  const [isSimPlaying, setIsSimPlaying] = useState(false);
  const [demoLog, setDemoLog] = useState([
    `[SYSTEM] Initialized ${topic.title} 3D memory sandbox.`,
    `[READY] Module architecture loaded. Interactive algorithm engine staged for next build phase.`
  ]);

  // Reset logs when topic switches
  useEffect(() => {
    setIsSimPlaying(false);
    setDemoLog([
      `[SYSTEM] Initialized ${topic.title} 3D memory sandbox.`,
      `[READY] Complexity target: Time ${topic.timeComplexity} | Space ${topic.spaceComplexity}.`
    ]);
  }, [topic]);

  const triggerPreviewPulse = () => {
    setIsSimPlaying((prev) => !prev);
    setDemoLog((prev) => [
      ...prev.slice(-4),
      `[${new Date().toLocaleTimeString([], { hour12: false })}] ${
        !isSimPlaying ? 'Started' : 'Paused'
      } ${topic.title} structural preview at ${simSpeed}x speed.`
    ]);
  };

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Breadcrumb & Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/50 border border-slate-800/80 backdrop-blur-xl p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 text-sm font-medium border border-slate-700/60 transition"
          >
            <ChevronLeft className="w-4 h-4 text-cyan-400" />
            Dashboard
          </button>
          <div className="h-5 w-[1px] bg-slate-700/70" />
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Modules</span>
              <span>/</span>
              <span className="text-cyan-400">{topic.category}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
              {topic.title}
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${topic.badgeColor}`}>
                {topic.difficulty}
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onToggleComplete(topic.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
              progress === 100
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-500/10'
                : 'bg-slate-800/90 border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-white'
            }`}
          >
            {progress === 100 ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Module Mastered (100%)
              </>
            ) : (
              <>
                <Circle className="w-4 h-4 text-slate-400" />
                Mark Complete ({progress}%)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split Workspace: 3D Stage + Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: 3D Visualization Stage */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative rounded-2xl bg-[#070B19]/90 border border-indigo-500/25 overflow-hidden min-h-[400px] sm:min-h-[460px] flex flex-col justify-between p-5 shadow-2xl">
            {/* Grid Background */}
            <div
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.25), transparent 70%), linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 32px 32px, 32px 32px'
              }}
            />

            {/* Stage Header */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                  3D STAGE // {topic.id.toUpperCase()}
                </span>
                <span className="px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
                  ENGINE: READY
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
                <span>Time: <strong className="text-cyan-400">{topic.timeComplexity}</strong></span>
                <span className="text-slate-600">|</span>
                <span>Space: <strong className="text-purple-400">{topic.spaceComplexity}</strong></span>
              </div>
            </div>

            {/* Center 3D Preview Blueprint */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center py-8 px-4">
              <div
                className={`w-28 h-28 rounded-3xl bg-gradient-to-br ${topic.accent} p-[1px] shadow-2xl mb-5 transition-transform duration-500 ${
                  isSimPlaying ? 'scale-110 rotate-3' : 'hover:scale-105'
                }`}
              >
                <div className="w-full h-full rounded-3xl bg-[#070B19]/90 backdrop-blur-xl flex items-center justify-center">
                  <div className="scale-125">
                    <TopicMiniGraphic type={topic.iconType} />
                  </div>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {topic.title} — Interactive 3D Canvas
              </h2>
              <p className="text-sm text-slate-400 max-w-lg leading-relaxed mb-5">
                {topic.shortDesc} Full step-by-step algorithm execution, pointer animations, and custom node injection will be plugged into this viewport in the next implementation stage.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={triggerPreviewPulse}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {isSimPlaying ? 'Pause Stage Preview' : 'Simulate 3D Preview'}
                </button>
                <button
                  onClick={() =>
                    setDemoLog([`[RESET] ${topic.title} memory pointers restored to initial state.`])
                  }
                  className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/80 text-slate-200 border border-slate-700/70 text-sm font-medium flex items-center gap-2 transition"
                >
                  <RotateCcw className="w-4 h-4 text-slate-400" />
                  Reset Stage
                </button>
              </div>
            </div>

            {/* Bottom Playback & Console Strip */}
            <div className="relative z-10 bg-slate-950/90 border border-slate-800/90 rounded-xl p-3 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 mb-2.5 border-b border-slate-800/80">
                <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  EXECUTION TELEMETRY
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Speed:</span>
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSimSpeed(spd)}
                      className={`px-2 py-0.5 rounded text-xs font-mono transition ${
                        simSpeed === spd
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1 font-mono text-xs text-slate-300 max-h-20 overflow-y-auto">
                {demoLog.map((line, i) => (
                  <div key={i} className="truncate">
                    <span className="text-indigo-400 mr-2">&gt;</span>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Theory, Complexity & Operations Blueprint */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            {/* Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Operations', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'Pseudocode', icon: Code2 }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            {activeTab === 'sandbox' && (
              <div className="space-y-4 flex-1">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">Staged Algorithm Controls</h3>
                  <p className="text-xs text-slate-400">
                    Interactive node operations queued for module implementation:
                  </p>
                </div>

                <div className="space-y-2.5">
                  {topic.concepts.map((concept, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-mono flex items-center justify-center">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-medium text-slate-200">{concept}</span>
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                        Staged
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-slate-800/80">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
                      <div className="text-[11px] text-slate-400">Time Complexity</div>
                      <div className="text-base font-mono font-bold text-cyan-400">
                        {topic.timeComplexity}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/20">
                      <div className="text-[11px] text-slate-400">Space Complexity</div>
                      <div className="text-base font-mono font-bold text-purple-400">
                        {topic.spaceComplexity}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
                <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25">
                  <h4 className="font-semibold text-indigo-300 mb-1">Engineering Intuition</h4>
                  <p>{topic.shortDesc}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Core Curriculum Pillars</h4>
                  <ul className="space-y-2">
                    {topic.concepts.map((c, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{c} — Visualized with real-time pointer & memory address mapping.</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="flex-1 flex flex-col">
                <div className="text-xs text-slate-400 mb-2 flex items-center justify-between">
                  <span>Reference Blueprint</span>
                  <span className="font-mono text-cyan-400">C++ / TypeScript</span>
                </div>
                <pre className="flex-1 p-3.5 rounded-xl bg-[#040711] border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto leading-relaxed">
{`// ${topic.title} Node Architecture
struct Node3D {
  int value;
  Vector3 worldPos;
  Node3D* next;
  Node3D* prev; // if applicable
};

// Module status: Frontend Stage Ready
// Algorithm visualizer hooks pending`}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Next / Previous Module Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-indigo-500/40 transition flex items-center justify-between text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 group-hover:bg-indigo-500/20 text-slate-300 group-hover:text-cyan-400 transition">
              <ChevronLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Previous Module</div>
              <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-cyan-500/40 transition flex items-center justify-between text-right group"
        >
          <div className="ml-auto flex items-center gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Next Module</div>
              <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800 group-hover:bg-cyan-500/20 text-slate-300 group-hover:text-cyan-400 transition">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION SHELL: DSA 3D LAB
// ============================================================================
export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard' or topic.id
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [heroMode, setHeroMode] = useState('tree');

  // Authentic Session Progress State (starts at 0% until user interacts or completes modules)
  const [progressMap, setProgressMap] = useState(() => {
    const initial = {};
    DSA_TOPICS.forEach((t) => {
      initial[t.id] = 0;
    });
    return initial;
  });

  // Derived Progress Metrics
  const overallProgress = useMemo(() => {
    const values = Object.values(progressMap);
    const sum = values.reduce((acc, v) => acc + v, 0);
    return Math.round(sum / values.length);
  }, [progressMap]);

  const completedCount = useMemo(
    () => Object.values(progressMap).filter((v) => v === 100).length,
    [progressMap]
  );

  const toggleTopicComplete = (topicId) => {
    setProgressMap((prev) => ({
      ...prev,
      [topicId]: prev[topicId] === 100 ? 0 : 100
    }));
  };

  // Categories for Filter Pills
  const categories = ['All', 'Foundations', 'Linear', 'Linked Structures', 'Recursion', 'Matrices', 'Trees', 'Advanced Trees', 'Algorithms'];

  // Filtered Topics based on Search + Category
  const filteredTopics = useMemo(() => {
    return DSA_TOPICS.filter((topic) => {
      const matchesCategory = selectedCategory === 'All' || topic.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.shortDesc.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q) ||
        topic.concepts.some((c) => c.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const activeTopicObj = useMemo(
    () => DSA_TOPICS.find((t) => t.id === activeView) || null,
    [activeView]
  );

  const handleNavigate = (viewId) => {
    // Record initial exploration progress (25%) when opening an unstarted module
    if (viewId !== 'dashboard') {
      setProgressMap((prev) => {
        if ((prev[viewId] || 0) === 0) {
          return { ...prev, [viewId]: 25 };
        }
        return prev;
      });
    }
    setActiveView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 flex overflow-x-hidden">
      {/* Ambient Futuristic Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px]" />
      </div>

      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* ====================================================================
          1. COLLAPSIBLE LEFT SIDEBAR
      ==================================================================== */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#070B19]/95 border-r border-slate-800/80 backdrop-blur-2xl flex flex-col transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? 'lg:w-20' : 'lg:w-72'
        } ${mobileMenuOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80 shrink-0">
          <button
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-3 overflow-hidden text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-purple-600 p-[1px] shrink-0 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full rounded-xl bg-[#060A17] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            {!sidebarCollapsed && (
              <div className="truncate">
                <div className="font-extrabold tracking-tight text-base bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
                  DSA 3D LAB
                </div>
                <div className="text-[10px] font-mono text-cyan-400/80 tracking-widest uppercase">
                  Spatial Algorithms
                </div>
              </div>
            )}
          </button>

          {/* Collapse Button (Desktop) & Close Button (Mobile) */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            className="hidden lg:flex p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin">
          {/* Primary Overview */}
          <div>
            {!sidebarCollapsed && (
              <div className="px-3 mb-2 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                Platform
              </div>
            )}
            <button
              onClick={() => handleNavigate('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeView === 'dashboard'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-600/20 text-white border border-cyan-500/35 shadow-lg shadow-cyan-500/10'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70'
              }`}
            >
              <LayoutDashboard
                className={`w-4 h-4 shrink-0 ${
                  activeView === 'dashboard' ? 'text-cyan-400' : 'text-slate-400'
                }`}
              />
              {!sidebarCollapsed && <span>Lab Dashboard</span>}
            </button>
          </div>

          {/* 11 DSA Curriculum Modules */}
          <div>
            {!sidebarCollapsed && (
              <div className="px-3 mb-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-slate-500">
                <span>11 Core Modules</span>
                <span className="text-cyan-400">{completedCount}/11</span>
              </div>
            )}
            <div className="space-y-1">
              {DSA_TOPICS.map((topic, idx) => {
                const isActive = activeView === topic.id;
                const prog = progressMap[topic.id] || 0;
                return (
                  <button
                    key={topic.id}
                    onClick={() => handleNavigate(topic.id)}
                    title={topic.title}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/20 text-white border border-indigo-400/40 shadow-md'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-md font-mono text-[10px] flex items-center justify-center shrink-0 border transition ${
                          isActive
                            ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300'
                            : prog === 100
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                            : 'bg-slate-900 border-slate-800 text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {prog === 100 ? '✓' : String(idx + 1).padStart(2, '0')}
                      </span>
                      {!sidebarCollapsed && <span className="truncate">{topic.title}</span>}
                    </div>
                    {!sidebarCollapsed && prog > 0 && prog < 100 && (
                      <span className="text-[10px] font-mono text-indigo-400">{prog}%</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar Bottom Mastery Card */}
        {!sidebarCollapsed && (
          <div className="p-3.5 border-t border-slate-800/80 shrink-0">
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950/50 border border-indigo-500/20">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-cyan-400" />
                  Course Mastery
                </span>
                <span className="font-mono font-bold text-cyan-400">{overallProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {completedCount} of {DSA_TOPICS.length} structures mastered
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* ====================================================================
          RIGHT CONTENT SHELL: TOP NAVBAR + DASHBOARD / WORKSPACE VIEW
      ==================================================================== */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* 2. MODERN TOP NAVIGATION BAR */}
        <header className="sticky top-0 z-30 h-16 bg-[#050814]/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* 7. Global Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeView !== 'dashboard') setActiveView('dashboard');
                }}
                placeholder="Search 11 data structures, AVL rotations, Big-O..."
                className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/15 rounded-xl pl-10 pr-8 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Status & Quick Actions */}
          <div className="flex items-center gap-3">
            {/* Progress Pill */}
            <div className="hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs text-slate-400">Progress:</span>
              <span className="text-xs font-mono font-bold text-white">{overallProgress}%</span>
            </div>

            {/* Quick Start Demo Button */}
            <button
              onClick={() => handleNavigate('binary-search-tree')}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500/15 to-purple-500/15 hover:from-cyan-500/25 hover:to-purple-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">3D Sandbox</span>
            </button>

            {/* Engineering Student Avatar Badge */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-[1px] shrink-0">
              <div className="w-full h-full rounded-xl bg-[#070B19] flex items-center justify-center text-xs font-bold text-cyan-300">
                CS
              </div>
            </div>
          </div>
        </header>

        {/* MAIN PAGE CONTAINER */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto">
          {activeTopicObj ? (
            /* SEPARATE TOPIC WORKSPACE PAGE */
            <TopicWorkspace
              topic={activeTopicObj}
              progress={progressMap[activeTopicObj.id] || 0}
              onToggleComplete={toggleTopicComplete}
              onBack={() => handleNavigate('dashboard')}
              onSelectTopic={handleNavigate}
            />
          ) : (
            /* 3. VISUALLY IMPRESSIVE DASHBOARD */
            <div className="space-y-8">
              {/* 5. 3D ANIMATED HERO SECTION */}
              <section className="relative rounded-3xl bg-gradient-to-br from-[#090F24] via-[#0B112B] to-[#120C29] border border-indigo-500/25 p-6 sm:p-8 lg:p-10 overflow-hidden shadow-2xl">
                {/* Decorative Top Gradient Line */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Hero Copy & CTAs */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      Next-Gen Engineering Curriculum • v2.4
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                      Master Data Structures in{' '}
                      <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Interactive 3D Space
                      </span>
                    </h1>

                    <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">
                      Visualize pointers, recursion stacks, self-balancing AVL rotations, and memory layouts in real time. Built specifically for computer science & engineering students.
                    </p>

                    {/* 8. START LEARNING AND START DEMO BUTTONS */}
                    <div className="flex flex-wrap items-center gap-3.5 pt-1">
                      <button
                        onClick={() => handleNavigate('intro-dsa')}
                        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/25 flex items-center gap-2 transition transform hover:-translate-y-0.5"
                      >
                        Start Learning
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleNavigate('avl-tree')}
                        className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 text-white font-semibold text-sm border border-indigo-400/35 hover:border-cyan-400/60 backdrop-blur-md flex items-center gap-2 transition transform hover:-translate-y-0.5"
                      >
                        <Play className="w-4 h-4 text-cyan-400 fill-current" />
                        Start Demo
                      </button>
                    </div>

                    {/* Quick Engineering Telemetry Strip */}
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80">
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-white font-mono">11</div>
                        <div className="text-xs text-slate-400">3D DSA Modules</div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-cyan-400 font-mono">
                          {overallProgress}%
                        </div>
                        <div className="text-xs text-slate-400">Lab Completion</div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-bold text-purple-400 font-mono">
                          O(log n)
                        </div>
                        <div className="text-xs text-slate-400">Visual Analysis</div>
                      </div>
                    </div>
                  </div>

                  {/* Right 3D Animated Data Structure Viewport */}
                  <div className="lg:col-span-6">
                    <Hero3DViewport
                      activeMode={heroMode}
                      onSelectMode={setHeroMode}
                      onLaunchDemo={() =>
                        handleNavigate(
                          heroMode === 'stack'
                            ? 'stack'
                            : heroMode === 'ring'
                            ? 'circular-linked-list'
                            : 'binary-tree'
                        )
                      }
                    />
                  </div>
                </div>
              </section>

              {/* 6. PROGRESS TRACKING & TELEMETRY OVERVIEW */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/90 backdrop-blur-xl flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Curriculum Progress</div>
                    <div className="text-2xl font-bold text-white font-mono">
                      {completedCount} <span className="text-sm text-slate-500">/ 11 Modules</span>
                    </div>
                    <div className="text-xs text-cyan-400 mt-1">
                      {11 - completedCount} modules remaining
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center">
                    <Layers className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/90 backdrop-blur-xl flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Recommended Next</div>
                    <div className="text-lg font-bold text-white truncate">
                      {DSA_TOPICS.find((t) => (progressMap[t.id] || 0) < 100)?.title || 'All Mastered!'}
                    </div>
                    <button
                      onClick={() => {
                        const next =
                          DSA_TOPICS.find((t) => (progressMap[t.id] || 0) < 100) || DSA_TOPICS[0];
                        handleNavigate(next.id);
                      }}
                      className="text-xs text-purple-400 hover:text-purple-300 mt-1 inline-flex items-center gap-1 font-medium"
                    >
                      Resume Module <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-purple-400" />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/90 backdrop-blur-xl flex flex-col justify-center">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-400">Overall Mastery Index</span>
                    <span className="font-mono font-bold text-cyan-300">{overallProgress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-500"
                      style={{ width: `${overallProgress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                    <span>Linear & Lists</span>
                    <span>Recursion & Trees</span>
                  </div>
                </div>
              </section>

              {/* 4. INTERACTIVE CARDS FOR ALL 11 DSA TOPICS */}
              <section className="space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Interactive 3D DSA Modules
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Select any data structure to launch its dedicated 3D visualization workspace.
                    </p>
                  </div>

                  {/* Category Filter Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition border ${
                          selectedCategory === cat
                            ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300 shadow-sm'
                            : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Topic Cards Grid */}
                {filteredTopics.length === 0 ? (
                  <div className="p-12 rounded-2xl bg-slate-900/40 border border-slate-800 text-center">
                    <p className="text-slate-400 text-sm mb-3">
                      No DSA modules matched "{searchQuery}".
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                      className="px-4 py-2 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredTopics.map((topic) => {
                      const curriculumIdx = DSA_TOPICS.findIndex((t) => t.id === topic.id);
                      const prog = progressMap[topic.id] || 0;
                      return (
                        <div
                          key={topic.id}
                          onClick={() => handleNavigate(topic.id)}
                          className={`group relative rounded-2xl bg-[#090E21]/80 hover:bg-[#0D142E]/95 border border-slate-800/90 hover:border-cyan-400/50 backdrop-blur-xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${topic.glow} flex flex-col justify-between overflow-hidden`}
                        >
                          {/* Subtle Top Accent Bar */}
                          <div
                            className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${topic.accent} opacity-40 group-hover:opacity-100 transition-opacity`}
                          />

                          <div>
                            {/* Card Header: Index, Category & Mini 3D Graphic */}
                            <div className="flex items-start justify-between gap-3 mb-4">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] font-mono text-slate-500">
                                    #{String(curriculumIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span
                                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${topic.badgeColor}`}
                                  >
                                    {topic.difficulty}
                                  </span>
                                </div>
                                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                                  {topic.title}
                                </h3>
                              </div>

                              {/* Custom SVG Visualization */}
                              <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-800/90 group-hover:border-indigo-500/40 transition">
                                <TopicMiniGraphic type={topic.iconType} />
                              </div>
                            </div>

                            {/* Description */}
                            <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">
                              {topic.shortDesc}
                            </p>

                            {/* Complexity Chips */}
                            <div className="flex items-center gap-2 mb-4">
                              <span className="px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-[11px] font-mono text-cyan-400">
                                Time: {topic.timeComplexity}
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-[11px] font-mono text-purple-400">
                                Space: {topic.spaceComplexity}
                              </span>
                            </div>
                          </div>

                          {/* Card Footer: Progress Bar + Launch Action */}
                          <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-400">Module Progress</span>
                              <span
                                className={`font-mono font-semibold ${
                                  prog === 100 ? 'text-emerald-400' : 'text-slate-300'
                                }`}
                              >
                                {prog}%
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-800/90 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full bg-gradient-to-r ${topic.accent} transition-all duration-500`}
                                style={{ width: `${prog}%` }}
                              />
                            </div>

                            <div className="pt-1 flex items-center justify-between">
                              <span className="text-[11px] text-slate-500">{topic.category}</span>
                              <span className="text-xs font-semibold text-cyan-400 group-hover:text-white flex items-center gap-1 transition">
                                Open 3D Lab
                                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}