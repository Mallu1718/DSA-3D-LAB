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
// SHARED THREE.JS LOADER HOOK FOR ALL 3D LAB SIMULATORS
// ============================================================================
const useThreeEngine = () => {
  const [ready, setReady] = useState(false);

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
        setReady(true);
      } catch (err) {
        console.error('Three.js load error:', err);
      }
    })();
  }, []);

  return ready;
};

// ============================================================================
// MODULE 02: REAL 3D STACK SIMULATOR (LIFO + Custom Capacity 1..50 + C Code)
// ============================================================================
const Stack3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const [capacity, setCapacity] = useState(8);
  const [showCustomCap, setShowCustomCap] = useState(false);
  const [customCapInput, setCustomCapInput] = useState('12');
  const [stack, setStack] = useState([15, 32, 47]);
  const [inputValue, setInputValue] = useState('64');
  const [highlightIdx, setHighlightIdx] = useState(null);
  const [lastOperation, setLastOperation] = useState('INIT [15, 32, 47]');
  const [statusMsg, setStatusMsg] = useState({
    type: 'info',
    text: 'Stack initialized with 3 elements. TOP pointer at index 2.'
  });
  const [algoSteps, setAlgoSteps] = useState([
    '1. Allocate array stack[MAX] and initialize TOP = -1.',
    '2. Initialized sample elements: [15, 32, 47] -> TOP = 2.'
  ]);
  const [executionLog, setExecutionLog] = useState([
    '[INIT] Stack created (capacity = 8, size = 3, TOP = 2).'
  ]);
  const [simSpeed, setSimSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [displayQueue, setDisplayQueue] = useState([]);
  const [activeTab, setActiveTab] = useState('sandbox');

  const topIndex = stack.length - 1;
  const remainingSlots = Math.max(0, capacity - stack.length);
  const utilization = capacity > 0 ? Math.round((stack.length / capacity) * 100) : 0;

  const pushLog = (msg) => {
    const t = new Date().toLocaleTimeString([], { hour12: false });
    setExecutionLog((prev) => [...prev.slice(-8), `[${t}] ${msg}`]);
  };

  // Sequential DISPLAY playback
  useEffect(() => {
    if (!isPlaying || displayQueue.length === 0) return;
    const delay = Math.max(250, 650 / simSpeed);
    const timer = setTimeout(() => {
      const [nextIdx, ...rest] = displayQueue;
      setHighlightIdx(nextIdx);
      setStatusMsg({
        type: 'info',
        text: `DISPLAY: Inspecting stack[${nextIdx}] = ${stack[nextIdx]} (${
          nextIdx === topIndex ? 'TOP' : nextIdx === 0 ? 'BOTTOM' : 'MIDDLE'
        }).`
      });
      if (rest.length === 0) {
        setTimeout(() => {
          setHighlightIdx(null);
          setIsPlaying(false);
          setStatusMsg({
            type: 'success',
            text: `DISPLAY Complete (TOP → BOTTOM): [${[...stack].reverse().join(', ')}].`
          });
        }, delay);
      }
      setDisplayQueue(rest);
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, displayQueue, simSpeed, stack, topIndex]);

  const handleApplyCapacity = (newCap) => {
    const parsed = Number(newCap);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 50) {
      setStatusMsg({
        type: 'error',
        text: 'Invalid Capacity: Enter an integer between 1 and 50.'
      });
      return;
    }
    if (parsed < stack.length) {
      setStatusMsg({
        type: 'warning',
        text: `Cannot set capacity to ${parsed}: Stack currently holds ${stack.length} elements. Pop elements first.`
      });
      return;
    }
    setCapacity(parsed);
    setLastOperation(`SET_CAPACITY(${parsed})`);
    setStatusMsg({
      type: 'success',
      text: `Maximum stack capacity updated to ${parsed} slots (${parsed - stack.length} available).`
    });
    pushLog(`CAPACITY: Updated max capacity to ${parsed}.`);
  };

  const handlePush = () => {
    setIsPlaying(false);
    const trimmed = String(inputValue).trim();
    const num = Number(trimmed);
    if (trimmed === '' || !Number.isFinite(num)) {
      setStatusMsg({ type: 'error', text: 'Invalid Input: Enter a valid numeric value to PUSH.' });
      return;
    }
    if (stack.length >= capacity) {
      setLastOperation('PUSH -> OVERFLOW');
      setAlgoSteps([
        `1. Check overflow: TOP (${topIndex}) == capacity - 1 (${capacity - 1}) -> TRUE.`,
        '2. Abort insertion and raise STACK OVERFLOW exception.'
      ]);
      setStatusMsg({
        type: 'error',
        text: `STACK OVERFLOW! Cannot push ${num}; stack reached maximum capacity (${capacity}).`
      });
      pushLog(`OVERFLOW: Rejected PUSH(${num}) at capacity ${capacity}.`);
      return;
    }

    const nextStack = [...stack, num];
    const nextTop = nextStack.length - 1;
    setStack(nextStack);
    setHighlightIdx(nextTop);
    setLastOperation(`PUSH(${num})`);
    setAlgoSteps([
      `1. Check overflow: size (${stack.length}) < capacity (${capacity}) -> OK.`,
      `2. Increment TOP: ${topIndex} -> ${nextTop}.`,
      `3. Store stack[${nextTop}] = ${num}.`
    ]);
    setStatusMsg({
      type: 'success',
      text: `Pushed ${num} onto stack at index ${nextTop}. New size: ${nextStack.length}/${capacity}.`
    });
    pushLog(`PUSH(${num}): TOP = ${nextTop}, Size = ${nextStack.length}/${capacity}.`);
    setInputValue(String(Math.floor(Math.random() * 90) + 10));
    setTimeout(() => setHighlightIdx(null), Math.max(450, 900 / simSpeed));
  };

  const handlePop = () => {
    setIsPlaying(false);
    if (stack.length === 0) {
      setLastOperation('POP -> UNDERFLOW');
      setAlgoSteps([
        '1. Check underflow: TOP == -1 -> TRUE.',
        '2. Abort removal and raise STACK UNDERFLOW exception.'
      ]);
      setStatusMsg({
        type: 'error',
        text: 'STACK UNDERFLOW! Cannot pop from an empty stack (TOP = -1).'
      });
      pushLog('UNDERFLOW: Rejected POP() on empty stack.');
      return;
    }

    const removed = stack[topIndex];
    const nextStack = stack.slice(0, -1);
    const nextTop = nextStack.length - 1;
    setStack(nextStack);
    setHighlightIdx(nextTop >= 0 ? nextTop : null);
    setLastOperation(`POP() -> ${removed}`);
    setAlgoSteps([
      `1. Check underflow: TOP (${topIndex}) >= 0 -> OK.`,
      `2. Read value stack[${topIndex}] = ${removed}.`,
      `3. Decrement TOP: ${topIndex} -> ${nextTop}.`
    ]);
    setStatusMsg({
      type: 'success',
      text: `Popped ${removed} from index ${topIndex}. New TOP: ${nextTop}.`
    });
    pushLog(`POP() -> ${removed}: TOP = ${nextTop}, Size = ${nextStack.length}/${capacity}.`);
    setTimeout(() => setHighlightIdx(null), Math.max(450, 850 / simSpeed));
  };

  const handlePeek = () => {
    setIsPlaying(false);
    if (stack.length === 0) {
      setStatusMsg({ type: 'warning', text: 'Stack is empty (TOP = -1). Nothing to PEEK.' });
      return;
    }
    const topVal = stack[topIndex];
    setHighlightIdx(topIndex);
    setLastOperation(`PEEK() -> ${topVal}`);
    setAlgoSteps([
      `1. Verify stack is non-empty: TOP = ${topIndex}.`,
      `2. Return stack[${topIndex}] = ${topVal} without modifying TOP.`
    ]);
    setStatusMsg({
      type: 'info',
      text: `PEEK: Top element is ${topVal} at index ${topIndex} (O(1) time).`
    });
    pushLog(`PEEK() -> ${topVal} at TOP index ${topIndex}.`);
    setTimeout(() => setHighlightIdx(null), Math.max(600, 1100 / simSpeed));
  };

  const handleDisplay = () => {
    if (stack.length === 0) {
      setStatusMsg({ type: 'warning', text: 'Stack is empty. Nothing to display.' });
      return;
    }
    const indicesTopToBottom = [];
    for (let i = stack.length - 1; i >= 0; i--) indicesTopToBottom.push(i);
    setLastOperation('DISPLAY (TOP → BOTTOM)');
    setAlgoSteps([
      `1. Start pointer i = TOP (${topIndex}).`,
      '2. Traverse down to i = 0 printing stack[i].'
    ]);
    setDisplayQueue(indicesTopToBottom);
    setIsPlaying(true);
    pushLog(`DISPLAY: Traversing ${stack.length} elements from TOP to BOTTOM.`);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setDisplayQueue([]);
    setStack([]);
    setHighlightIdx(null);
    setLastOperation('RESET');
    setAlgoSteps([
      '1. Clear stack array.',
      '2. Reset TOP = -1 and size = 0.'
    ]);
    setStatusMsg({ type: 'info', text: 'Stack cleared. TOP reset to -1.' });
    setExecutionLog(['[RESET] Stack cleared (TOP = -1, size = 0).']);
  };

  // Three.js 3D Vertical Stack Renderer
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const stackSceneRef = useRef({ stack, capacity, highlightIdx });

  useEffect(() => {
    stackSceneRef.current = { stack, capacity, highlightIdx };
  }, [stack, capacity, highlightIdx]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(4.5, 3.2, 9.5);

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
      controls.minDistance = 4;
      controls.maxDistance = 45;
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dirLight.position.set(6, 12, 8);
    scene.add(dirLight);

    const rimLight = new THREE.PointLight(0xa855f7, 1.7, 30);
    rimLight.position.set(-6, 4, 6);
    scene.add(rimLight);

    const stackGroup = new THREE.Group();
    scene.add(stackGroup);

    const createCubeLabel = (val, idx, isTop) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(5, 10, 24, 0.92)';
      ctx.beginPath();
      ctx.roundRect(10, 10, 236, 108, 18);
      ctx.fill();
      ctx.strokeStyle = isTop ? '#22d3ee' : '#818cf8';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = isTop ? '#22d3ee' : '#94a3b8';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isTop ? `IDX ${idx} • TOP` : `IDX ${idx}`, 128, 40);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 46px sans-serif';
      ctx.fillText(String(val), 128, 94);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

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
    let lastSig = '';
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const { stack: curStack, capacity: curCap, highlightIdx: curHi } = stackSceneRef.current;

      const stepH = curCap > 12 ? 0.55 : 0.78;
      const totalH = curCap * stepH;
      const baseY = -totalH / 2 + stepH / 2;
      const desiredZ = Math.max(9.2, curCap * 0.72 + 4.5);
      camera.position.lerp(new THREE.Vector3(4.6, 1.8, desiredZ), 0.08);
      if (controls) controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.1);

      const sig = JSON.stringify({ curStack, curCap, curHi });
      if (sig !== lastSig) {
        lastSig = sig;
        while (stackGroup.children.length > 0) {
          stackGroup.remove(stackGroup.children[0]);
        }

        // Base Pedestal
        const base = new THREE.Mesh(
          new THREE.BoxGeometry(3.2, 0.22, 2.4),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 })
        );
        base.position.set(0, baseY - stepH * 0.65, 0);
        stackGroup.add(base);

        // Empty Ghost Slots + Active Cubes
        const visibleSlots = Math.min(curCap, 50);
        for (let i = 0; i < visibleSlots; i++) {
          const y = baseY + i * stepH;
          if (i < curStack.length) {
            const isTop = i === curStack.length - 1;
            const isHighlighted = i === curHi;
            const colorHex = isHighlighted ? 0xf59e0b : isTop ? 0x06b6d4 : 0x6366f1;

            const boxGeo = new THREE.BoxGeometry(2.3, stepH * 0.82, 1.6);
            const cube = new THREE.Mesh(
              boxGeo,
              new THREE.MeshStandardMaterial({
                color: colorHex,
                emissive: colorHex,
                emissiveIntensity: isHighlighted ? 0.65 : isTop ? 0.45 : 0.24,
                roughness: 0.22,
                metalness: 0.72
              })
            );
            cube.position.set(0, y, 0);
            stackGroup.add(cube);

            const edges = new THREE.LineSegments(
              new THREE.EdgesGeometry(boxGeo),
              new THREE.LineBasicMaterial({ color: isTop ? 0x67e8f9 : 0xa5b4fc })
            );
            edges.position.set(0, y, 0);
            stackGroup.add(edges);

            const sprite = new THREE.Sprite(
              new THREE.SpriteMaterial({
                map: createCubeLabel(curStack[i], i, isTop),
                transparent: true
              })
            );
            sprite.scale.set(1.75, 0.86, 1);
            sprite.position.set(2.15, y, 0);
            stackGroup.add(sprite);

            if (isTop) {
              const arrow = new THREE.Mesh(
                new THREE.ConeGeometry(0.24, 0.55, 16),
                new THREE.MeshBasicMaterial({ color: 0x22d3ee })
              );
              arrow.rotation.z = -Math.PI / 2;
              arrow.position.set(-1.75, y, 0);
              arrow.userData = { isTopArrow: true, baseX: -1.75 };
              stackGroup.add(arrow);
            }
          } else {
            const slotGeo = new THREE.BoxGeometry(2.26, stepH * 0.78, 1.56);
            const wire = new THREE.LineSegments(
              new THREE.EdgesGeometry(slotGeo),
              new THREE.LineBasicMaterial({
                color: 0x334155,
                transparent: true,
                opacity: 0.5
              })
            );
            wire.position.set(0, y, 0);
            stackGroup.add(wire);
          }
        }
      }

      stackGroup.children.forEach((child) => {
        if (child.userData?.isTopArrow) {
          child.position.x = child.userData.baseX + Math.sin(elapsed * 4.5) * 0.14;
        }
      });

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cStackCode = `#include <stdio.h>
#define MAX ${capacity}

int stack[MAX];
int top = -1;

void push(int val) {
    if (top == MAX - 1) {
        printf("STACK OVERFLOW\\n");
        return;
    }
    stack[++top] = val;
    printf("Pushed %d (TOP = %d)\\n", val, top);
}

int pop() {
    if (top == -1) {
        printf("STACK UNDERFLOW\\n");
        return -1;
    }
    return stack[top--];
}

int peek() {
    if (top == -1) return -1;
    return stack[top];
}

void display() {
    if (top == -1) { printf("Stack is empty\\n"); return; }
    for (int i = top; i >= 0; i--) printf("%d ", stack[i]);
    printf("\\n");
}

int main() {
    push(15); push(32); push(47);
    display();
    printf("Top: %d\\n", peek());
    printf("Popped: %d\\n", pop());
    return 0;
}`;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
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
              <span>Module 02</span>
              <span>/</span>
              <span className="text-cyan-400">{topic.category} • LIFO</span>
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
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                  TOP = {topIndex}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-300">
                  SIZE = {stack.length}/{capacity}
                </span>
              </div>
              <div className="text-slate-400">
                Utilization: <strong className="text-cyan-400">{utilization}%</strong> ({remainingSlots} free)
              </div>
            </div>

            <div
              ref={mountRef}
              className="w-full h-[350px] sm:h-[400px] cursor-grab active:cursor-grabbing"
            />

            <div className="px-4 pb-3">
              <div
                className={`px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center justify-between gap-2 ${
                  statusMsg.type === 'error'
                    ? 'bg-rose-500/10 border-rose-500/35 text-rose-300'
                    : statusMsg.type === 'warning'
                    ? 'bg-amber-500/10 border-amber-500/35 text-amber-300'
                    : statusMsg.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                    : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                }`}
              >
                <span>{statusMsg.text}</span>
                <span className="font-mono text-[11px] text-slate-400 shrink-0">{lastOperation}</span>
              </div>
            </div>

            {/* Stack Operations + Capacity Selector */}
            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handlePush()}
                  placeholder="Val"
                  className="w-20 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-cyan-400 font-mono text-white outline-none"
                />
                <button
                  onClick={handlePush}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold transition"
                >
                  PUSH
                </button>
                <button
                  onClick={handlePop}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-semibold transition"
                >
                  POP
                </button>
                <button
                  onClick={handlePeek}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
                >
                  PEEK
                </button>
                <button
                  onClick={handleDisplay}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition"
                >
                  DISPLAY
                </button>
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold transition"
                >
                  RESET
                </button>
              </div>

              {/* Custom Capacity Selector (4, 6, 8, 10, 15, 20 + Custom 1..50) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400">Max Capacity:</span>
                  {[4, 6, 8, 10, 15, 20].map((capOpt) => (
                    <button
                      key={capOpt}
                      onClick={() => {
                        setShowCustomCap(false);
                        handleApplyCapacity(capOpt);
                      }}
                      className={`px-2 py-1 rounded-lg font-mono border transition ${
                        !showCustomCap && capacity === capOpt
                          ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {capOpt}
                    </button>
                  ))}
                  <button
                    onClick={() => setShowCustomCap((p) => !p)}
                    className={`px-2.5 py-1 rounded-lg border font-medium transition ${
                      showCustomCap
                        ? 'bg-purple-500/20 border-purple-400/50 text-purple-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Custom
                  </button>
                  {showCustomCap && (
                    <div className="flex items-center gap-1 ml-1">
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={customCapInput}
                        onChange={(e) => setCustomCapInput(e.target.value)}
                        className="w-16 px-2 py-1 rounded-lg bg-slate-900 border border-purple-500/40 font-mono text-white outline-none"
                      />
                      <button
                        onClick={() => handleApplyCapacity(customCapInput)}
                        className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    disabled={displayQueue.length === 0}
                    className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 disabled:opacity-40"
                  >
                    {isPlaying ? 'Pause' : 'Resume'}
                  </button>
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSimSpeed(spd)}
                      className={`px-2 py-0.5 rounded font-mono ${
                        simSpeed === spd ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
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
            <div className="text-cyan-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              STACK EXECUTION TELEMETRY LOG
            </div>
            <div className="space-y-1 text-slate-300 max-h-28 overflow-y-auto">
              {executionLog.map((entry, idx) => (
                <div key={idx} className="truncate">
                  <span className="text-cyan-400 mr-2">&gt;</span>
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">TOP Index</div>
                    <div className="text-base font-mono font-bold text-cyan-400">{topIndex}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Current Size</div>
                    <div className="text-base font-mono font-bold text-purple-400">
                      {stack.length} / {capacity}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Remaining Slots</div>
                    <div className="text-base font-mono font-bold text-emerald-400">
                      {remainingSlots}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Utilization</div>
                    <div className="text-base font-mono font-bold text-amber-400">
                      {utilization}%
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

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                  <div className="text-[11px] font-mono text-cyan-400">ALGORITHM EXECUTION STEPS</div>
                  {algoSteps.map((s, idx) => (
                    <div key={idx} className="text-slate-300 font-mono text-[11px]">
                      {s}
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-[11px] font-mono text-slate-400 mb-1">
                    STACK ARRAY (BOTTOM → TOP):
                  </div>
                  <div className="font-mono text-cyan-300">
                    [{stack.length === 0 ? 'EMPTY' : stack.join(', ')}]
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25">
                  <h4 className="font-semibold text-cyan-300 mb-1">LIFO Principle</h4>
                  <p>
                    A <strong>Stack</strong> is a linear abstract data type following{' '}
                    <strong>Last-In, First-Out (LIFO)</strong> order. All insertions (PUSH) and deletions (POP) happen strictly at the <code>TOP</code> pointer in <strong>O(1)</strong> time.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <h4 className="font-semibold text-purple-300 mb-1">Engineering Applications</h4>
                  <ul className="list-disc pl-4 text-slate-400 space-y-1">
                    <li>Function call stack frames & recursion unwinding</li>
                    <li>Infix-to-Postfix conversion & expression evaluation</li>
                    <li>Undo/Redo history buffers & browser navigation</li>
                    <li>Depth-First Search (DFS) & syntax bracket matching</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                {cStackCode}
              </pre>
            )}
          </div>
        </div>
      </div>

      {/* Next / Prev Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-indigo-500/40 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 hover:border-cyan-500/40 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MODULE 03: REAL 3D LINEAR QUEUE SIMULATOR (FIFO Array + Custom Capacity)
// ============================================================================
const Queue3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const [capacity, setCapacity] = useState(8);
  const [customCapInput, setCustomCapInput] = useState('12');
  const [showCustomCap, setShowCustomCap] = useState(false);
  const [slots, setSlots] = useState(() => {
    const arr = Array(8).fill(null);
    arr[0] = 10;
    arr[1] = 24;
    arr[2] = 38;
    return arr;
  });
  const [front, setFront] = useState(0);
  const [rear, setRear] = useState(2);
  const [inputVal, setInputVal] = useState('52');
  const [highlightSlot, setHighlightSlot] = useState(null);
  const [lastOp, setLastOp] = useState('INIT [10, 24, 38]');
  const [statusMsg, setStatusMsg] = useState({
    type: 'info',
    text: 'Linear Queue initialized: FRONT = 0, REAR = 2, Size = 3.'
  });
  const [executionLog, setExecutionLog] = useState([
    '[INIT] Linear Queue ready (capacity = 8, FRONT = 0, REAR = 2).'
  ]);
  const [simSpeed, setSimSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [displayQueue, setDisplayQueue] = useState([]);
  const [activeTab, setActiveTab] = useState('sandbox');

  const size = front === -1 || front > rear ? 0 : rear - front + 1;
  const remainingRearSlots = rear === -1 ? capacity : Math.max(0, capacity - 1 - rear);
  const utilization = capacity > 0 ? Math.round((size / capacity) * 100) : 0;

  const pushLog = (msg) => {
    const t = new Date().toLocaleTimeString([], { hour12: false });
    setExecutionLog((prev) => [...prev.slice(-8), `[${t}] ${msg}`]);
  };

  useEffect(() => {
    if (!isPlaying || displayQueue.length === 0) return;
    const delay = Math.max(250, 650 / simSpeed);
    const timer = setTimeout(() => {
      const [idx, ...rest] = displayQueue;
      setHighlightSlot(idx);
      setStatusMsg({
        type: 'info',
        text: `DISPLAY: queue[${idx}] = ${slots[idx]} (${
          idx === front ? 'FRONT' : idx === rear ? 'REAR' : 'ACTIVE'
        }).`
      });
      if (rest.length === 0) {
        setTimeout(() => {
          setHighlightSlot(null);
          setIsPlaying(false);
        }, delay);
      }
      setDisplayQueue(rest);
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, displayQueue, simSpeed, slots, front, rear]);

  const handleApplyCapacity = (newCap) => {
    const parsed = Number(newCap);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 50) {
      setStatusMsg({ type: 'error', text: 'Invalid Capacity: Enter an integer between 1 and 50.' });
      return;
    }
    if (rear >= parsed) {
      setStatusMsg({
        type: 'warning',
        text: `Cannot shrink capacity to ${parsed}: Active REAR index is ${rear}. Reset or choose larger capacity.`
      });
      return;
    }
    const nextSlots = Array(parsed).fill(null);
    for (let i = 0; i < Math.min(slots.length, parsed); i++) {
      nextSlots[i] = slots[i];
    }
    setSlots(nextSlots);
    setCapacity(parsed);
    setStatusMsg({ type: 'success', text: `Queue capacity updated to ${parsed}.` });
    pushLog(`CAPACITY: Set linear queue capacity to ${parsed}.`);
  };

  const handleEnqueue = () => {
    setIsPlaying(false);
    const trimmed = String(inputVal).trim();
    const num = Number(trimmed);
    if (trimmed === '' || !Number.isFinite(num)) {
      setStatusMsg({ type: 'error', text: 'Invalid Input: Enter a numeric value to ENQUEUE.' });
      return;
    }
    if (rear === capacity - 1) {
      setLastOp('ENQUEUE -> OVERFLOW');
      setStatusMsg({
        type: 'error',
        text:
          front > 0
            ? `LINEAR QUEUE EXHAUSTED! REAR reached ${capacity - 1} (${front} freed front slots cannot be reused in a linear array).`
            : `QUEUE OVERFLOW! REAR reached capacity limit (${capacity - 1}).`
      });
      pushLog(`OVERFLOW: Rejected ENQUEUE(${num}) at REAR = ${rear}.`);
      return;
    }

    const nextFront = front === -1 ? 0 : front;
    const nextRear = rear + 1;
    const nextSlots = [...slots];
    nextSlots[nextRear] = num;
    setSlots(nextSlots);
    setFront(nextFront);
    setRear(nextRear);
    setHighlightSlot(nextRear);
    setLastOp(`ENQUEUE(${num})`);
    setStatusMsg({
      type: 'success',
      text: `Enqueued ${num} at REAR = ${nextRear}. FRONT = ${nextFront}, Size = ${nextRear - nextFront + 1}.`
    });
    pushLog(`ENQUEUE(${num}): FRONT = ${nextFront}, REAR = ${nextRear}.`);
    setInputVal(String(Math.floor(Math.random() * 90) + 10));
    setTimeout(() => setHighlightSlot(null), 650);
  };

  const handleDequeue = () => {
    setIsPlaying(false);
    if (front === -1 || front > rear) {
      setLastOp('DEQUEUE -> UNDERFLOW');
      setStatusMsg({ type: 'error', text: 'QUEUE UNDERFLOW! Queue is empty.' });
      pushLog('UNDERFLOW: Rejected DEQUEUE() on empty queue.');
      return;
    }

    const removed = slots[front];
    const nextSlots = [...slots];
    nextSlots[front] = null;
    const nextFront = front + 1;
    setSlots(nextSlots);
    setFront(nextFront);
    setHighlightSlot(nextFront <= rear ? nextFront : null);
    setLastOp(`DEQUEUE() -> ${removed}`);
    setStatusMsg({
      type: 'success',
      text:
        nextFront > rear
          ? `Dequeued ${removed}. Queue is now empty (FRONT = ${nextFront} > REAR = ${rear}).`
          : `Dequeued ${removed} from FRONT. New FRONT = ${nextFront}, REAR = ${rear}.`
    });
    pushLog(`DEQUEUE() -> ${removed}: FRONT = ${nextFront}, REAR = ${rear}.`);
    setTimeout(() => setHighlightSlot(null), 650);
  };

  const handlePeek = () => {
    setIsPlaying(false);
    if (size === 0) {
      setStatusMsg({ type: 'warning', text: 'Queue is empty. Nothing at FRONT to peek.' });
      return;
    }
    setHighlightSlot(front);
    setLastOp(`PEEK() -> ${slots[front]}`);
    setStatusMsg({ type: 'info', text: `PEEK: FRONT element is ${slots[front]} at index ${front}.` });
    pushLog(`PEEK() -> ${slots[front]} at FRONT = ${front}.`);
    setTimeout(() => setHighlightSlot(null), 850);
  };

  const handleDisplay = () => {
    if (size === 0) {
      setStatusMsg({ type: 'warning', text: 'Queue is empty.' });
      return;
    }
    const order = [];
    for (let i = front; i <= rear; i++) order.push(i);
    setDisplayQueue(order);
    setIsPlaying(true);
    setLastOp('DISPLAY (FRONT → REAR)');
  };

  const handleReset = () => {
    setIsPlaying(false);
    setDisplayQueue([]);
    setSlots(Array(capacity).fill(null));
    setFront(-1);
    setRear(-1);
    setHighlightSlot(null);
    setLastOp('RESET');
    setStatusMsg({ type: 'info', text: 'Linear Queue reset: FRONT = -1, REAR = -1.' });
    setExecutionLog(['[RESET] Linear Queue cleared (FRONT = -1, REAR = -1).']);
  };

  // Three.js Horizontal 3D Queue Scene
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const queueSceneRef = useRef({ slots, capacity, front, rear, highlightSlot });

  useEffect(() => {
    queueSceneRef.current = { slots, capacity, front, rear, highlightSlot };
  }, [slots, capacity, front, rear, highlightSlot]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 3.6, 11.5);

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
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dir = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dir.position.set(5, 10, 8);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const makeBadge = (text, tag, color) => {
      const canvas = document.createElement('canvas');
      canvas.width = 220;
      canvas.height = 120;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(6, 11, 25, 0.92)';
      ctx.beginPath();
      ctx.roundRect(10, 10, 200, 100, 16);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(tag, 110, 38);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(String(text), 110, 88);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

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
    let lastSig = '';
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { slots: s, capacity: cap, front: f, rear: r, highlightSlot: hi } = queueSceneRef.current;
      const spacing = cap > 12 ? 1.1 : 1.45;
      const startX = -((cap - 1) * spacing) / 2;
      camera.position.lerp(new THREE.Vector3(0, 3.4, Math.max(11.2, cap * 1.15 + 4)), 0.08);

      const sig = JSON.stringify({ s, cap, f, r, hi });
      if (sig !== lastSig) {
        lastSig = sig;
        while (group.children.length > 0) group.remove(group.children[0]);

        const track = new THREE.Mesh(
          new THREE.BoxGeometry(cap * spacing + 0.8, 0.16, 1.9),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.3 })
        );
        track.position.set(0, -0.7, 0);
        group.add(track);

        for (let i = 0; i < cap; i++) {
          const x = startX + i * spacing;
          const active = f !== -1 && i >= f && i <= r && s[i] !== null;
          const retired = f > 0 && i < f;

          if (active) {
            const isFront = i === f;
            const isRear = i === r;
            const hex = i === hi ? 0xf59e0b : isFront ? 0x06b6d4 : isRear ? 0xa855f7 : 0x3b82f6;
            const cube = new THREE.Mesh(
              new THREE.BoxGeometry(spacing * 0.8, 1.1, 1.2),
              new THREE.MeshStandardMaterial({
                color: hex,
                emissive: hex,
                emissiveIntensity: 0.38,
                roughness: 0.25,
                metalness: 0.7
              })
            );
            cube.position.set(x, 0, 0);
            group.add(cube);

            const tag = isFront && isRear ? 'FRONT/REAR' : isFront ? 'FRONT' : isRear ? 'REAR' : `IDX ${i}`;
            const badgeColor = isFront ? '#22d3ee' : isRear ? '#c084fc' : '#60a5fa';
            const sprite = new THREE.Sprite(
              new THREE.SpriteMaterial({
                map: makeBadge(s[i], tag, badgeColor),
                transparent: true
              })
            );
            sprite.scale.set(1.3, 0.72, 1);
            sprite.position.set(x, 1.18, 0);
            group.add(sprite);
          } else {
            const wire = new THREE.LineSegments(
              new THREE.EdgesGeometry(new THREE.BoxGeometry(spacing * 0.78, 1.05, 1.15)),
              new THREE.LineBasicMaterial({
                color: retired ? 0x7f1d1d : 0x334155,
                transparent: true,
                opacity: 0.55
              })
            );
            wire.position.set(x, 0, 0);
            group.add(wire);
          }
        }
      }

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cQueueCode = `#include <stdio.h>
#define MAX ${capacity}

int queue[MAX];
int front = -1, rear = -1;

void enqueue(int val) {
    if (rear == MAX - 1) { printf("QUEUE OVERFLOW\\n"); return; }
    if (front == -1) front = 0;
    queue[++rear] = val;
}

int dequeue() {
    if (front == -1 || front > rear) { printf("QUEUE UNDERFLOW\\n"); return -1; }
    return queue[front++];
}

int main() {
    enqueue(10); enqueue(24); enqueue(38);
    printf("Dequeued: %d\\n", dequeue());
    return 0;
}`;

  return (
    <div className="space-y-6 animate-fadeIn">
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
              <span>Module 03</span>
              <span>/</span>
              <span className="text-blue-400">{topic.category} • FIFO</span>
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
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-300 hover:border-cyan-500/50'
          }`}
        >
          {progress === 100 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-400" />}
          {progress === 100 ? 'Mastered (100%)' : `Mark Complete (${progress}%)`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                  FRONT = {front}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-300">
                  REAR = {rear}
                </span>
              </div>
              <span className="text-slate-400">
                Size: <strong className="text-white">{size}</strong>/{capacity} ({utilization}%)
              </span>
            </div>

            <div ref={mountRef} className="w-full h-[350px] sm:h-[400px] cursor-grab active:cursor-grabbing" />

            <div className="px-4 pb-3">
              <div
                className={`px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center justify-between ${
                  statusMsg.type === 'error'
                    ? 'bg-rose-500/10 border-rose-500/35 text-rose-300'
                    : statusMsg.type === 'warning'
                    ? 'bg-amber-500/10 border-amber-500/35 text-amber-300'
                    : statusMsg.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                    : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                }`}
              >
                <span>{statusMsg.text}</span>
                <span className="font-mono text-[11px] text-slate-400">{lastOp}</span>
              </div>
            </div>

            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleEnqueue()}
                  className="w-20 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white outline-none"
                />
                <button
                  onClick={handleEnqueue}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold"
                >
                  ENQUEUE
                </button>
                <button
                  onClick={handleDequeue}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold"
                >
                  DEQUEUE
                </button>
                <button
                  onClick={handlePeek}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white font-semibold"
                >
                  PEEK
                </button>
                <button
                  onClick={handleDisplay}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-semibold"
                >
                  DISPLAY
                </button>
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 font-semibold"
                >
                  RESET
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400">Capacity:</span>
                  {[4, 6, 8, 10, 15, 20].map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setShowCustomCap(false);
                        handleApplyCapacity(c);
                      }}
                      className={`px-2 py-1 rounded-lg font-mono border ${
                        !showCustomCap && capacity === c
                          ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                  <button
                    onClick={() => setShowCustomCap((p) => !p)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                  >
                    Custom
                  </button>
                  {showCustomCap && (
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={customCapInput}
                        onChange={(e) => setCustomCapInput(e.target.value)}
                        className="w-16 px-2 py-1 rounded-lg bg-slate-900 border border-purple-500/40 font-mono text-white"
                      />
                      <button
                        onClick={() => handleApplyCapacity(customCapInput)}
                        className="px-2.5 py-1 rounded-lg bg-purple-600 text-white font-semibold"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-slate-500">Speed:</span>
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSimSpeed(spd)}
                      className={`px-2 py-0.5 rounded font-mono ${
                        simSpeed === spd ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/90 border border-slate-800/90 p-4 font-mono text-xs">
            <div className="text-blue-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              QUEUE EXECUTION LOG
            </div>
            <div className="space-y-1 text-slate-300 max-h-28 overflow-y-auto">
              {executionLog.map((entry, idx) => (
                <div key={idx} className="truncate">
                  <span className="text-blue-400 mr-2">&gt;</span>
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">FRONT Index</div>
                    <div className="text-base font-mono font-bold text-cyan-400">{front}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">REAR Index</div>
                    <div className="text-base font-mono font-bold text-purple-400">{rear}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Current Size</div>
                    <div className="text-base font-mono font-bold text-white">
                      {size} / {capacity}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Rear Free Slots</div>
                    <div className="text-base font-mono font-bold text-emerald-400">
                      {remainingRearSlots}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Time Complexity</div>
                    <div className="font-mono font-semibold text-emerald-400">{topic.timeComplexity}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Space Complexity</div>
                    <div className="font-mono font-semibold text-indigo-400">{topic.spaceComplexity}</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/25">
                  <h4 className="font-semibold text-blue-300 mb-1">FIFO Ordering</h4>
                  <p>
                    Elements enter at <strong>REAR</strong> (Enqueue) and exit from <strong>FRONT</strong> (Dequeue) in strict First-In, First-Out order.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <h4 className="font-semibold text-cyan-300 mb-1">Linear Array Exhaustion</h4>
                  <p className="text-slate-400">
                    In a non-circular linear array, incrementing <code>FRONT</code> leaves retired slots at the start until <code>REAR == MAX - 1</code>.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                {cQueueCode}
              </pre>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MODULE 04: REAL 3D SINGLY LINKED LIST SIMULATOR (True Node References)
// ============================================================================
const SinglyLinkedList3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const nextNodeId = useRef(1);
  const buildInitialList = () => {
    nextNodeId.current = 1;
    const n1 = { id: nextNodeId.current++, data: 12, next: null };
    const n2 = { id: nextNodeId.current++, data: 27, next: null };
    const n3 = { id: nextNodeId.current++, data: 41, next: null };
    const n4 = { id: nextNodeId.current++, data: 58, next: null };
    n1.next = n2;
    n2.next = n3;
    n3.next = n4;
    return n1;
  };

  const [head, setHead] = useState(() => buildInitialList());
  const [valInput, setValInput] = useState('73');
  const [posInput, setPosInput] = useState('2');
  const [searchInput, setSearchInput] = useState('41');
  const [highlightId, setHighlightId] = useState(null);
  const [selectedId, setSelectedId] = useState(1);
  const [statusMsg, setStatusMsg] = useState({
    type: 'info',
    text: 'Singly Linked List initialized with 4 heap nodes: 12 → 27 → 41 → 58 → NULL.'
  });
  const [executionLog, setExecutionLog] = useState([
    '[INIT] Linked 4 nodes via next pointers (HEAD = 12, TAIL = 58).'
  ]);
  const [simSpeed, setSimSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepFrames, setStepFrames] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [activeTab, setActiveTab] = useState('sandbox');

  // Convert linked node chain into flat snapshot for rendering & telemetry
  const nodesArray = useMemo(() => {
    const out = [];
    let curr = head;
    const seen = new Set();
    while (curr && !seen.has(curr.id)) {
      seen.add(curr.id);
      out.push({
        id: curr.id,
        data: curr.data,
        nextId: curr.next ? curr.next.id : null,
        nextData: curr.next ? curr.next.data : null
      });
      curr = curr.next;
    }
    return out;
  }, [head]);

  const cloneList = (h) => {
    if (!h) return null;
    const newHead = { id: h.id, data: h.data, next: null };
    let src = h.next;
    let dst = newHead;
    while (src) {
      dst.next = { id: src.id, data: src.data, next: null };
      dst = dst.next;
      src = src.next;
    }
    return newHead;
  };

  const pushLog = (msg) => {
    const t = new Date().toLocaleTimeString([], { hour12: false });
    setExecutionLog((prev) => [...prev.slice(-8), `[${t}] ${msg}`]);
  };

  useEffect(() => {
    if (!isPlaying || stepFrames.length === 0) return;
    const delay = Math.max(260, 680 / simSpeed);
    const timer = setTimeout(() => {
      if (stepIdx + 1 < stepFrames.length) {
        const next = stepIdx + 1;
        setStepIdx(next);
        setHighlightId(stepFrames[next].id);
        setStatusMsg({ type: stepFrames[next].type || 'info', text: stepFrames[next].text });
      } else {
        setIsPlaying(false);
        setHighlightId(null);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIdx, stepFrames, simSpeed]);

  const startFrames = (frames) => {
    setStepFrames(frames);
    setStepIdx(0);
    setHighlightId(frames[0]?.id ?? null);
    setStatusMsg({ type: frames[0]?.type || 'info', text: frames[0]?.text || '' });
    setIsPlaying(frames.length > 1);
  };

  const handleInsertBeginning = () => {
    const val = Number(String(valInput).trim());
    if (!Number.isFinite(val)) {
      setStatusMsg({ type: 'error', text: 'Enter a valid numeric value.' });
      return;
    }
    const newNode = { id: nextNodeId.current++, data: val, next: cloneList(head) };
    setHead(newNode);
    setSelectedId(newNode.id);
    setHighlightId(newNode.id);
    setStatusMsg({ type: 'success', text: `Inserted ${val} at HEAD (O(1) pointer update).` });
    pushLog(`INSERT_BEG(${val}): New HEAD = ${val}.`);
    setValInput(String(Math.floor(Math.random() * 90) + 10));
    setTimeout(() => setHighlightId(null), 650);
  };

  const handleInsertEnd = () => {
    const val = Number(String(valInput).trim());
    if (!Number.isFinite(val)) {
      setStatusMsg({ type: 'error', text: 'Enter a valid numeric value.' });
      return;
    }
    const newNode = { id: nextNodeId.current++, data: val, next: null };
    if (!head) {
      setHead(newNode);
      setSelectedId(newNode.id);
      setStatusMsg({ type: 'success', text: `Inserted ${val} as HEAD & TAIL.` });
      pushLog(`INSERT_END(${val}): List was empty -> HEAD = ${val}.`);
      return;
    }
    const copy = cloneList(head);
    let curr = copy;
    while (curr.next) curr = curr.next;
    curr.next = newNode;
    setHead(copy);
    setSelectedId(newNode.id);
    setHighlightId(newNode.id);
    setStatusMsg({ type: 'success', text: `Appended ${val} at TAIL -> NULL.` });
    pushLog(`INSERT_END(${val}): Linked after ${curr.data}.`);
    setValInput(String(Math.floor(Math.random() * 90) + 10));
    setTimeout(() => setHighlightId(null), 650);
  };

  const handleInsertPosition = () => {
    const val = Number(String(valInput).trim());
    const pos = Number(String(posInput).trim());
    if (!Number.isFinite(val) || !Number.isInteger(pos) || pos < 1 || pos > nodesArray.length + 1) {
      setStatusMsg({
        type: 'error',
        text: `Invalid position. Enter 1 to ${nodesArray.length + 1}.`
      });
      return;
    }
    if (pos === 1) {
      handleInsertBeginning();
      return;
    }
    const copy = cloneList(head);
    let curr = copy;
    for (let i = 1; i < pos - 1 && curr; i++) curr = curr.next;
    const newNode = { id: nextNodeId.current++, data: val, next: curr.next };
    curr.next = newNode;
    setHead(copy);
    setSelectedId(newNode.id);
    setHighlightId(newNode.id);
    setStatusMsg({ type: 'success', text: `Inserted ${val} at 1-based position ${pos}.` });
    pushLog(`INSERT_POS(${val}, pos=${pos}).`);
    setTimeout(() => setHighlightId(null), 650);
  };

  const handleDeleteBeginning = () => {
    if (!head) {
      setStatusMsg({ type: 'error', text: 'List is empty. Nothing to delete.' });
      return;
    }
    const removedVal = head.data;
    const nextH = cloneList(head.next);
    setHead(nextH);
    setStatusMsg({ type: 'success', text: `Deleted HEAD node (${removedVal}).` });
    pushLog(`DELETE_BEG() -> removed ${removedVal}.`);
  };

  const handleDeleteEnd = () => {
    if (!head) {
      setStatusMsg({ type: 'error', text: 'List is empty.' });
      return;
    }
    if (!head.next) {
      const removed = head.data;
      setHead(null);
      setStatusMsg({ type: 'success', text: `Deleted sole node (${removed}). List is now NULL.` });
      pushLog(`DELETE_END() -> removed ${removed}.`);
      return;
    }
    const copy = cloneList(head);
    let curr = copy;
    while (curr.next && curr.next.next) curr = curr.next;
    const removed = curr.next.data;
    curr.next = null;
    setHead(copy);
    setStatusMsg({ type: 'success', text: `Deleted TAIL node (${removed}).` });
    pushLog(`DELETE_END() -> removed ${removed}.`);
  };

  const handleDeletePosition = () => {
    const pos = Number(String(posInput).trim());
    if (!head || !Number.isInteger(pos) || pos < 1 || pos > nodesArray.length) {
      setStatusMsg({
        type: 'error',
        text: `Invalid delete position. Valid range: 1 to ${nodesArray.length}.`
      });
      return;
    }
    if (pos === 1) {
      handleDeleteBeginning();
      return;
    }
    const copy = cloneList(head);
    let curr = copy;
    for (let i = 1; i < pos - 1 && curr; i++) curr = curr.next;
    const removed = curr.next.data;
    curr.next = curr.next.next;
    setHead(copy);
    setStatusMsg({ type: 'success', text: `Deleted node (${removed}) at position ${pos}.` });
    pushLog(`DELETE_POS(pos=${pos}) -> removed ${removed}.`);
  };

  const handleSearch = () => {
    const target = Number(String(searchInput).trim());
    if (!Number.isFinite(target)) {
      setStatusMsg({ type: 'error', text: 'Enter a numeric search value.' });
      return;
    }
    if (!head) {
      setStatusMsg({ type: 'warning', text: 'List is empty.' });
      return;
    }
    const frames = [];
    let curr = head;
    let pos = 1;
    while (curr) {
      if (curr.data === target) {
        frames.push({
          id: curr.id,
          type: 'success',
          text: `FOUND ${target} at position ${pos}!`
        });
        startFrames(frames);
        pushLog(`SEARCH(${target}): Found at position ${pos}.`);
        return;
      }
      frames.push({
        id: curr.id,
        type: 'info',
        text: `Visiting pos ${pos}: ${curr.data} != ${target} -> follow next pointer.`
      });
      curr = curr.next;
      pos += 1;
    }
    frames.push({ id: null, type: 'error', text: `Value ${target} NOT FOUND in linked list.` });
    startFrames(frames);
    pushLog(`SEARCH(${target}): NOT FOUND.`);
  };

  const handleTraverse = () => {
    if (!head) {
      setStatusMsg({ type: 'warning', text: 'List is empty.' });
      return;
    }
    const frames = nodesArray.map((n, i) => ({
      id: n.id,
      type: i === nodesArray.length - 1 ? 'success' : 'info',
      text: `Traversing node #${i + 1}: data = ${n.data} -> next = ${n.nextData ?? 'NULL'}`
    }));
    startFrames(frames);
    pushLog(`TRAVERSE: ${nodesArray.map((n) => n.data).join(' -> ')} -> NULL.`);
  };

  const handleReverse = () => {
    if (!head || !head.next) {
      setStatusMsg({ type: 'info', text: 'List has 0 or 1 node; reversal leaves structure unchanged.' });
      return;
    }
    let prev = null;
    let curr = cloneList(head);
    while (curr) {
      const nxt = curr.next;
      curr.next = prev;
      prev = curr;
      curr = nxt;
    }
    setHead(prev);
    setHighlightId(prev.id);
    setStatusMsg({
      type: 'success',
      text: `Reversed all next pointers iteratively. New HEAD = ${prev.data}.`
    });
    pushLog(`REVERSE(): Reversed pointers -> new HEAD = ${prev.data}.`);
    setTimeout(() => setHighlightId(null), 650);
  };

  const handleReset = () => {
    setIsPlaying(false);
    const fresh = buildInitialList();
    setHead(fresh);
    setHighlightId(null);
    setStatusMsg({ type: 'info', text: 'Reset Singly Linked List to 12 → 27 → 41 → 58 → NULL.' });
    setExecutionLog(['[RESET] Restored initial 4-node linked list.']);
  };

  // Three.js Horizontal Node Chain
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const sllRef = useRef({ nodesArray, highlightId, selectedId });

  useEffect(() => {
    sllRef.current = { nodesArray, highlightId, selectedId };
  }, [nodesArray, highlightId, selectedId]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 390;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 2.2, 11.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dir = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dir.position.set(5, 10, 8);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const makeNodeTexture = (data, isHead, isTail) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(6, 11, 25, 0.94)';
      ctx.beginPath();
      ctx.roundRect(10, 10, 236, 108, 18);
      ctx.fill();
      ctx.strokeStyle = isHead ? '#22d3ee' : isTail ? '#c084fc' : '#818cf8';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isHead ? 'HEAD NODE' : isTail ? 'TAIL -> NULL' : 'DATA | NEXT', 128, 38);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 46px sans-serif';
      ctx.fillText(String(data), 128, 92);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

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
    let lastSig = '';
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { nodesArray: list, highlightId: hi, selectedId: sel } = sllRef.current;
      const spacing = 2.65;
      const startX = -((Math.max(1, list.length) - 1) * spacing) / 2;
      camera.position.lerp(new THREE.Vector3(0, 2.0, Math.max(10.5, list.length * 2.1 + 4)), 0.08);

      const sig = JSON.stringify({ list, hi, sel });
      if (sig !== lastSig) {
        lastSig = sig;
        while (group.children.length > 0) group.remove(group.children[0]);

        list.forEach((node, idx) => {
          const x = startX + idx * spacing;
          const isHead = idx === 0;
          const isTail = idx === list.length - 1;
          const hex = node.id === hi ? 0xf59e0b : isHead ? 0x06b6d4 : 0x6366f1;

          const block = new THREE.Mesh(
            new THREE.BoxGeometry(1.65, 1.0, 1.0),
            new THREE.MeshStandardMaterial({
              color: hex,
              emissive: hex,
              emissiveIntensity: 0.36,
              roughness: 0.25,
              metalness: 0.72
            })
          );
          block.position.set(x, 0, 0);
          group.add(block);

          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: makeNodeTexture(node.data, isHead, isTail),
              transparent: true
            })
          );
          sprite.scale.set(1.75, 0.88, 1);
          sprite.position.set(x, 1.15, 0);
          group.add(sprite);

          if (!isTail) {
            const shaft = new THREE.Mesh(
              new THREE.CylinderGeometry(0.05, 0.05, 0.85, 10),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
            );
            shaft.rotation.z = Math.PI / 2;
            shaft.position.set(x + 1.28, 0, 0);
            group.add(shaft);

            const tip = new THREE.Mesh(
              new THREE.ConeGeometry(0.16, 0.32, 12),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
            );
            tip.rotation.z = -Math.PI / 2;
            tip.position.set(x + 1.72, 0, 0);
            group.add(tip);
          }
        });
      }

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cSllCode = `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* createNode(int val) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = val;
    n->next = NULL;
    return n;
}

Node* reverse(Node* head) {
    Node *prev = NULL, *curr = head, *next = NULL;
    while (curr != NULL) {
        next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}

int main() {
    Node* head = createNode(12);
    head->next = createNode(27);
    head->next->next = createNode(41);
    head = reverse(head);
    printf("New HEAD: %d\\n", head->data);
    return 0;
}`;

  return (
    <div className="space-y-6 animate-fadeIn">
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
              <span>Module 04</span>
              <span>/</span>
              <span className="text-indigo-400">{topic.category}</span>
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
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-300'
          }`}
        >
          {progress === 100 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-400" />}
          {progress === 100 ? 'Mastered (100%)' : `Mark Complete (${progress}%)`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <span className="text-cyan-300">
                HEAD: <strong>{nodesArray[0]?.data ?? 'NULL'}</strong> → TAIL:{' '}
                <strong>{nodesArray[nodesArray.length - 1]?.data ?? 'NULL'}</strong>
              </span>
              <span className="text-slate-400">Nodes: {nodesArray.length}</span>
            </div>

            <div ref={mountRef} className="w-full h-[340px] sm:h-[390px] cursor-grab active:cursor-grabbing" />

            <div className="px-4 pb-3">
              <div className="px-3.5 py-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-200 text-xs">
                {statusMsg.text}
              </div>
            </div>

            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  value={valInput}
                  onChange={(e) => setValInput(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleInsertBeginning} className="px-2.5 py-1.5 rounded-xl bg-cyan-600 text-white font-semibold">
                  Insert Beg
                </button>
                <button onClick={handleInsertEnd} className="px-2.5 py-1.5 rounded-xl bg-blue-600 text-white font-semibold">
                  Insert End
                </button>
                <input
                  type="number"
                  min={1}
                  value={posInput}
                  onChange={(e) => setPosInput(e.target.value)}
                  className="w-14 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                  title="1-based Position"
                />
                <button onClick={handleInsertPosition} className="px-2.5 py-1.5 rounded-xl bg-indigo-600 text-white font-semibold">
                  Insert Pos
                </button>
                <button onClick={handleDeleteBeginning} className="px-2.5 py-1.5 rounded-xl bg-rose-600 text-white font-semibold">
                  Del Beg
                </button>
                <button onClick={handleDeleteEnd} className="px-2.5 py-1.5 rounded-xl bg-pink-600 text-white font-semibold">
                  Del End
                </button>
                <button onClick={handleDeletePosition} className="px-2.5 py-1.5 rounded-xl bg-rose-800 text-white font-semibold">
                  Del Pos
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-16 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-white"
                  />
                  <button onClick={handleSearch} className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold">
                    Search
                  </button>
                  <button onClick={handleTraverse} className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold">
                    Traverse
                  </button>
                  <button onClick={handleReverse} className="px-2.5 py-1 rounded-lg bg-purple-600 text-white font-semibold">
                    Reverse
                  </button>
                  <button onClick={handleReset} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-semibold">
                    Reset
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSimSpeed(spd)}
                      className={`px-2 py-0.5 rounded font-mono ${
                        simSpeed === spd ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/90 border border-slate-800/90 p-4 font-mono text-xs">
            <div className="text-indigo-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              LINKED LIST POINTER LOG
            </div>
            <div className="space-y-1 text-slate-300 max-h-24 overflow-y-auto">
              {executionLog.map((e, i) => (
                <div key={i} className="truncate">&gt; {e}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">HEAD Node</div>
                    <div className="text-base font-mono font-bold text-cyan-400">
                      {nodesArray[0]?.data ?? 'NULL'}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">TAIL Node</div>
                    <div className="text-base font-mono font-bold text-purple-400">
                      {nodesArray[nodesArray.length - 1]?.data ?? 'NULL'}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Node Count</div>
                    <div className="text-base font-mono font-bold text-white">{nodesArray.length}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Time / Space</div>
                    <div className="font-mono font-semibold text-emerald-400">
                      {topic.timeComplexity} / {topic.spaceComplexity}
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-cyan-300 break-words">
                  {nodesArray.length === 0
                    ? 'HEAD -> NULL'
                    : `HEAD -> ${nodesArray.map((n) => `[${n.data}]`).join(' -> ')} -> NULL`}
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/25">
                  <h4 className="font-semibold text-indigo-300 mb-1">Dynamic Heap Nodes</h4>
                  <p>
                    Each node stores a data payload and a <code>next</code> memory pointer. Unlike contiguous arrays, insertion at <code>HEAD</code> runs in <strong>O(1)</strong> without shifting elements.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                {cSllCode}
              </pre>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MODULE 05: REAL 3D CIRCULAR LINKED LIST SIMULATOR (TAIL.next === HEAD)
// ============================================================================
const CircularLinkedList3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const nextId = useRef(1);
  const createCircularSample = () => {
    nextId.current = 1;
    const n1 = { id: nextId.current++, data: 10, next: null };
    const n2 = { id: nextId.current++, data: 20, next: null };
    const n3 = { id: nextId.current++, data: 30, next: null };
    const n4 = { id: nextId.current++, data: 40, next: null };
    n1.next = n2;
    n2.next = n3;
    n3.next = n4;
    n4.next = n1; // TAIL.next -> HEAD invariant
    return { head: n1, tail: n4 };
  };

  const [ring, setRing] = useState(() => createCircularSample());
  const [valInput, setValInput] = useState('50');
  const [posInput, setPosInput] = useState('2');
  const [searchInput, setSearchInput] = useState('30');
  const [highlightId, setHighlightId] = useState(null);
  const [statusMsg, setStatusMsg] = useState({
    type: 'info',
    text: 'Circular Linked List active: TAIL (40).next points directly back to HEAD (10).'
  });
  const [executionLog, setExecutionLog] = useState([
    '[INIT] Closed ring formed: 10 -> 20 -> 30 -> 40 -> (back to HEAD 10).'
  ]);
  const [activeTab, setActiveTab] = useState('sandbox');
  const [simSpeed, setSimSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frames, setFrames] = useState([]);
  const [frameIdx, setFrameIdx] = useState(-1);

  const ringNodes = useMemo(() => {
    if (!ring.head) return [];
    const arr = [];
    let curr = ring.head;
    const visited = new Set();
    while (curr && !visited.has(curr.id)) {
      visited.add(curr.id);
      arr.push({ id: curr.id, data: curr.data, nextData: curr.next ? curr.next.data : null });
      curr = curr.next;
    }
    return arr;
  }, [ring]);

  const rebuildFromArray = (items) => {
    if (!items || items.length === 0) return { head: null, tail: null };
    const nodes = items.map((item) => ({ id: item.id, data: item.data, next: null }));
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].next = nodes[(i + 1) % nodes.length];
    }
    return { head: nodes[0], tail: nodes[nodes.length - 1] };
  };

  const pushLog = (msg) => {
    const t = new Date().toLocaleTimeString([], { hour12: false });
    setExecutionLog((prev) => [...prev.slice(-8), `[${t}] ${msg}`]);
  };

  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;
    const delay = Math.max(260, 680 / simSpeed);
    const timer = setTimeout(() => {
      if (frameIdx + 1 < frames.length) {
        const next = frameIdx + 1;
        setFrameIdx(next);
        setHighlightId(frames[next].id);
        setStatusMsg({ type: frames[next].type || 'info', text: frames[next].text });
      } else {
        setIsPlaying(false);
        setHighlightId(null);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, frameIdx, frames, simSpeed]);

  const handleInsertBeg = () => {
    const val = Number(String(valInput).trim());
    if (!Number.isFinite(val)) return;
    const nextList = [{ id: nextId.current++, data: val }, ...ringNodes];
    const nextRing = rebuildFromArray(nextList);
    setRing(nextRing);
    setHighlightId(nextRing.head.id);
    setStatusMsg({ type: 'success', text: `Inserted ${val} at HEAD; TAIL.next updated to ${val}.` });
    pushLog(`INSERT_BEG(${val}): TAIL.next -> ${val}.`);
    setValInput(String(Math.floor(Math.random() * 90) + 10));
    setTimeout(() => setHighlightId(null), 650);
  };

  const handleInsertEnd = () => {
    const val = Number(String(valInput).trim());
    if (!Number.isFinite(val)) return;
    const nextList = [...ringNodes, { id: nextId.current++, data: val }];
    const nextRing = rebuildFromArray(nextList);
    setRing(nextRing);
    setHighlightId(nextRing.tail.id);
    setStatusMsg({ type: 'success', text: `Inserted ${val} as new TAIL -> HEAD (${nextRing.head.data}).` });
    pushLog(`INSERT_END(${val}): New TAIL = ${val}.`);
    setValInput(String(Math.floor(Math.random() * 90) + 10));
    setTimeout(() => setHighlightId(null), 650);
  };

  const handleInsertPos = () => {
    const val = Number(String(valInput).trim());
    const pos = Number(String(posInput).trim());
    if (!Number.isFinite(val) || !Number.isInteger(pos) || pos < 1 || pos > ringNodes.length + 1) {
      setStatusMsg({ type: 'error', text: `Position must be between 1 and ${ringNodes.length + 1}.` });
      return;
    }
    const copy = [...ringNodes];
    copy.splice(pos - 1, 0, { id: nextId.current++, data: val });
    setRing(rebuildFromArray(copy));
    setStatusMsg({ type: 'success', text: `Inserted ${val} at position ${pos} in ring.` });
    pushLog(`INSERT_POS(${val}, pos=${pos}).`);
  };

  const handleDeleteBeg = () => {
    if (ringNodes.length === 0) {
      setStatusMsg({ type: 'error', text: 'Circular list is empty.' });
      return;
    }
    const removed = ringNodes[0].data;
    setRing(rebuildFromArray(ringNodes.slice(1)));
    setStatusMsg({ type: 'success', text: `Deleted HEAD (${removed}); ring invariant preserved.` });
    pushLog(`DELETE_BEG() -> removed ${removed}.`);
  };

  const handleDeleteEnd = () => {
    if (ringNodes.length === 0) {
      setStatusMsg({ type: 'error', text: 'Circular list is empty.' });
      return;
    }
    const removed = ringNodes[ringNodes.length - 1].data;
    setRing(rebuildFromArray(ringNodes.slice(0, -1)));
    setStatusMsg({ type: 'success', text: `Deleted TAIL (${removed}); new TAIL points to HEAD.` });
    pushLog(`DELETE_END() -> removed ${removed}.`);
  };

  const handleDeletePos = () => {
    const pos = Number(String(posInput).trim());
    if (ringNodes.length === 0 || !Number.isInteger(pos) || pos < 1 || pos > ringNodes.length) {
      setStatusMsg({ type: 'error', text: `Valid position: 1 to ${ringNodes.length}.` });
      return;
    }
    const removed = ringNodes[pos - 1].data;
    const copy = [...ringNodes];
    copy.splice(pos - 1, 1);
    setRing(rebuildFromArray(copy));
    setStatusMsg({ type: 'success', text: `Deleted ${removed} at position ${pos}.` });
    pushLog(`DELETE_POS(pos=${pos}) -> removed ${removed}.`);
  };

  const handleSearch = () => {
    const target = Number(String(searchInput).trim());
    if (!Number.isFinite(target) || ringNodes.length === 0) return;
    const seq = [];
    for (let i = 0; i < ringNodes.length; i++) {
      if (ringNodes[i].data === target) {
        seq.push({ id: ringNodes[i].id, type: 'success', text: `Found ${target} at position ${i + 1}!` });
        setFrames(seq);
        setFrameIdx(0);
        setHighlightId(seq[0].id);
        setStatusMsg({ type: seq[0].type, text: seq[0].text });
        setIsPlaying(seq.length > 1);
        return;
      }
      seq.push({ id: ringNodes[i].id, type: 'info', text: `Checking ${ringNodes[i].data} != ${target}...` });
    }
    seq.push({ id: null, type: 'error', text: `${target} NOT FOUND after full cycle back to HEAD.` });
    setFrames(seq);
    setFrameIdx(0);
    setHighlightId(seq[0].id);
    setStatusMsg({ type: seq[0].type, text: seq[0].text });
    setIsPlaying(true);
  };

  const handleTraverse = () => {
    if (ringNodes.length === 0) return;
    const seq = ringNodes.map((n, i) => ({
      id: n.id,
      type: i === ringNodes.length - 1 ? 'success' : 'info',
      text: `Ring step ${i + 1}: ${n.data} -> next: ${n.nextData}${i === ringNodes.length - 1 ? ' (Back to HEAD)' : ''}`
    }));
    setFrames(seq);
    setFrameIdx(0);
    setHighlightId(seq[0].id);
    setStatusMsg({ type: seq[0].type, text: seq[0].text });
    setIsPlaying(seq.length > 1);
  };

  const handleReverse = () => {
    if (ringNodes.length <= 1) return;
    const reversed = [...ringNodes].reverse();
    const nextRing = rebuildFromArray(reversed);
    setRing(nextRing);
    setStatusMsg({ type: 'success', text: `Reversed circular ring. New HEAD = ${nextRing.head.data}.` });
    pushLog(`REVERSE(): Ring reversed -> HEAD = ${nextRing.head.data}.`);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setRing(createCircularSample());
    setHighlightId(null);
    setStatusMsg({ type: 'info', text: 'Reset Circular Linked List to [10 → 20 → 30 → 40 → HEAD].' });
  };

  // Three.js 3D Circular Ring Scene
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const cllRef = useRef({ ringNodes, highlightId });

  useEffect(() => {
    cllRef.current = { ringNodes, highlightId };
  }, [ringNodes, highlightId]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 390;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 6.2, 8.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dir = new THREE.DirectionalLight(0xc084fc, 1.5);
    dir.position.set(5, 10, 8);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const makeRingLabel = (val, tag, color) => {
      const canvas = document.createElement('canvas');
      canvas.width = 220;
      canvas.height = 120;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(6, 11, 25, 0.94)';
      ctx.beginPath();
      ctx.roundRect(10, 10, 200, 100, 16);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(tag, 110, 38);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(String(val), 110, 90);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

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
    let lastSig = '';
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { ringNodes: list, highlightId: hi } = cllRef.current;

      const sig = JSON.stringify({ list, hi });
      if (sig !== lastSig) {
        lastSig = sig;
        while (group.children.length > 0) group.remove(group.children[0]);

        const radius = Math.max(2.4, list.length * 0.48);
        const guideTorus = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.04, 16, 72),
          new THREE.MeshBasicMaterial({ color: 0xa855f7 })
        );
        guideTorus.rotation.x = Math.PI / 2;
        group.add(guideTorus);

        list.forEach((node, idx) => {
          const angle = (idx / list.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const isHead = idx === 0;
          const isTail = idx === list.length - 1;
          const hex = node.id === hi ? 0xf59e0b : isHead ? 0x06b6d4 : isTail ? 0xd946ef : 0x6366f1;

          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.52, 24, 24),
            new THREE.MeshStandardMaterial({
              color: hex,
              emissive: hex,
              emissiveIntensity: 0.42,
              roughness: 0.22,
              metalness: 0.72
            })
          );
          sphere.position.set(x, 0, z);
          group.add(sphere);

          const tag = isHead && isTail ? 'HEAD/TAIL' : isHead ? 'HEAD' : isTail ? 'TAIL->HEAD' : `NODE ${idx + 1}`;
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: makeRingLabel(node.data, tag, isHead ? '#22d3ee' : isTail ? '#f0abfc' : '#818cf8'),
              transparent: true
            })
          );
          sprite.scale.set(1.5, 0.8, 1);
          sprite.position.set(x, 1.05, z);
          group.add(sprite);
        });
      }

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cCircularCode = `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

void displayCircular(Node* head) {
    if (!head) return;
    Node* temp = head;
    do {
        printf("%d -> ", temp->data);
        temp = temp->next;
    } while (temp != head);
    printf("(HEAD %d)\\n", head->data);
}`;

  return (
    <div className="space-y-6 animate-fadeIn">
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
              <span>Module 05</span>
              <span>/</span>
              <span className="text-purple-400">{topic.category} • Closed Ring</span>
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
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-300'
          }`}
        >
          {progress === 100 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-400" />}
          {progress === 100 ? 'Mastered (100%)' : `Mark Complete (${progress}%)`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <span className="text-purple-300">
                INVARIANT: <strong>TAIL.next === HEAD</strong> ({ringNodes.length > 0 ? 'VERIFIED' : 'EMPTY'})
              </span>
              <span className="text-slate-400">Ring Size: {ringNodes.length}</span>
            </div>

            <div ref={mountRef} className="w-full h-[350px] sm:h-[390px] cursor-grab active:cursor-grabbing" />

            <div className="px-4 pb-3">
              <div className="px-3.5 py-2 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-200 text-xs">
                {statusMsg.text}
              </div>
            </div>

            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  value={valInput}
                  onChange={(e) => setValInput(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleInsertBeg} className="px-2.5 py-1.5 rounded-xl bg-cyan-600 text-white font-semibold">
                  Insert Beg
                </button>
                <button onClick={handleInsertEnd} className="px-2.5 py-1.5 rounded-xl bg-purple-600 text-white font-semibold">
                  Insert End
                </button>
                <input
                  type="number"
                  min={1}
                  value={posInput}
                  onChange={(e) => setPosInput(e.target.value)}
                  className="w-14 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleInsertPos} className="px-2.5 py-1.5 rounded-xl bg-indigo-600 text-white font-semibold">
                  Insert Pos
                </button>
                <button onClick={handleDeleteBeg} className="px-2.5 py-1.5 rounded-xl bg-rose-600 text-white font-semibold">
                  Del Beg
                </button>
                <button onClick={handleDeleteEnd} className="px-2.5 py-1.5 rounded-xl bg-pink-600 text-white font-semibold">
                  Del End
                </button>
                <button onClick={handleDeletePos} className="px-2.5 py-1.5 rounded-xl bg-rose-800 text-white font-semibold">
                  Del Pos
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-16 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-white"
                  />
                  <button onClick={handleSearch} className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold">
                    Search
                  </button>
                  <button onClick={handleTraverse} className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold">
                    Traverse Ring
                  </button>
                  <button onClick={handleReverse} className="px-2.5 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold">
                    Reverse
                  </button>
                  <button onClick={handleReset} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-semibold">
                    Reset
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSimSpeed(spd)}
                      className={`px-2 py-0.5 rounded font-mono ${
                        simSpeed === spd ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/90 border border-slate-800/90 p-4 font-mono text-xs">
            <div className="text-purple-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              CIRCULAR RING TELEMETRY LOG
            </div>
            <div className="space-y-1 text-slate-300 max-h-24 overflow-y-auto">
              {executionLog.map((e, i) => (
                <div key={i} className="truncate">&gt; {e}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">HEAD</div>
                    <div className="text-base font-mono font-bold text-cyan-400">{ringNodes[0]?.data ?? 'NULL'}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">TAIL</div>
                    <div className="text-base font-mono font-bold text-fuchsia-400">
                      {ringNodes[ringNodes.length - 1]?.data ?? 'NULL'}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Time Complexity</div>
                    <div className="font-mono font-semibold text-emerald-400">{topic.timeComplexity}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Space Complexity</div>
                    <div className="font-mono font-semibold text-indigo-400">{topic.spaceComplexity}</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/25">
                  <h4 className="font-semibold text-purple-300 mb-1">Closed-Loop Topology</h4>
                  <p>
                    No node contains a <code>NULL</code> next pointer in a non-empty Circular Linked List; <code>TAIL-&gt;next</code> always wraps back to <code>HEAD</code>, ideal for round-robin CPU schedulers.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                {cCircularCode}
              </pre>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MODULE 06: REAL 3D TOWER OF HANOI SIMULATOR (Recursive Solver + Manual Mode)
// ============================================================================
const TowerOfHanoi3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const [diskCount, setDiskCount] = useState(4);
  const [customDisks, setCustomDisks] = useState('5');
  const [rods, setRods] = useState({ A: [4, 3, 2, 1], B: [], C: [] });
  const [moveList, setMoveList] = useState([]);
  const [moveIndex, setMoveIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [simSpeed, setSimSpeed] = useState(1);
  const [manualSource, setManualSource] = useState(null);
  const [manualMoves, setManualMoves] = useState(0);
  const [statusMsg, setStatusMsg] = useState({
    type: 'info',
    text: '4 disks stacked on Rod A. Minimum optimal moves: 2⁴ - 1 = 15.'
  });
  const [executionLog, setExecutionLog] = useState([
    '[INIT] Tower of Hanoi initialized with 4 disks on Source Rod A.'
  ]);
  const [activeTab, setActiveTab] = useState('sandbox');

  const minOptimalMoves = Math.pow(2, diskCount) - 1;

  const generateHanoiMoves = (n, src, aux, dst, depth = 1, acc = []) => {
    if (n === 0) return acc;
    generateHanoiMoves(n - 1, src, dst, aux, depth + 1, acc);
    acc.push({ disk: n, from: src, to: dst, depth });
    generateHanoiMoves(n - 1, aux, src, dst, depth + 1, acc);
    return acc;
  };

  const resetPuzzleWithDisks = (n) => {
    setIsPlaying(false);
    const initialA = [];
    for (let d = n; d >= 1; d--) initialA.push(d);
    setDiskCount(n);
    setRods({ A: initialA, B: [], C: [] });
    setMoveList(generateHanoiMoves(n, 'A', 'B', 'C'));
    setMoveIndex(-1);
    setManualSource(null);
    setManualMoves(0);
    setStatusMsg({
      type: 'info',
      text: `Puzzle reset with ${n} disks on Rod A. Optimal moves required: ${Math.pow(2, n) - 1}.`
    });
    setExecutionLog([`[RESET] Initialized ${n} disks on Rod A (2^${n} - 1 = ${Math.pow(2, n) - 1} moves).`]);
  };

  useEffect(() => {
    setMoveList(generateHanoiMoves(diskCount, 'A', 'B', 'C'));
  }, []);

  const applyMoveStep = (targetIdx) => {
    const initialA = [];
    for (let d = diskCount; d >= 1; d--) initialA.push(d);
    const state = { A: initialA, B: [], C: [] };
    for (let i = 0; i <= targetIdx; i++) {
      const m = moveList[i];
      if (!m) break;
      const disk = state[m.from].pop();
      state[m.to].push(disk);
    }
    setRods(state);
    setMoveIndex(targetIdx);
    if (targetIdx >= 0 && moveList[targetIdx]) {
      const cur = moveList[targetIdx];
      setStatusMsg({
        type: targetIdx === moveList.length - 1 ? 'success' : 'info',
        text: `Move ${targetIdx + 1}/${moveList.length}: Moved Disk ${cur.disk} from Rod ${cur.from} → Rod ${cur.to} (Recursion depth ${cur.depth}).`
      });
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    const delay = Math.max(220, 620 / simSpeed);
    const timer = setTimeout(() => {
      if (moveIndex + 1 < moveList.length) {
        applyMoveStep(moveIndex + 1);
      } else {
        setIsPlaying(false);
        setStatusMsg({
          type: 'success',
          text: `Solved Tower of Hanoi (${diskCount} disks) in ${moveList.length} optimal moves!`
        });
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, moveIndex, moveList, simSpeed, diskCount]);

  const handleManualRodClick = (rodKey) => {
    setIsPlaying(false);
    if (!manualSource) {
      if (rods[rodKey].length === 0) {
        setStatusMsg({ type: 'warning', text: `Rod ${rodKey} is empty. Select a non-empty source rod.` });
        return;
      }
      setManualSource(rodKey);
      setStatusMsg({ type: 'info', text: `Selected source Rod ${rodKey} (top disk ${rods[rodKey][rods[rodKey].length - 1]}). Click destination rod.` });
    } else {
      if (manualSource === rodKey) {
        setManualSource(null);
        return;
      }
      const srcArr = [...rods[manualSource]];
      const dstArr = [...rods[rodKey]];
      const movingDisk = srcArr[srcArr.length - 1];
      const topDst = dstArr[dstArr.length - 1];
      if (topDst !== undefined && movingDisk > topDst) {
        setStatusMsg({
          type: 'error',
          text: `INVALID MOVE! Cannot place larger Disk ${movingDisk} onto smaller Disk ${topDst}.`
        });
        setManualSource(null);
        return;
      }
      srcArr.pop();
      dstArr.push(movingDisk);
      setRods({ ...rods, [manualSource]: srcArr, [rodKey]: dstArr });
      setManualMoves((m) => m + 1);
      setStatusMsg({
        type: 'success',
        text: `Manual Move #${manualMoves + 1}: Moved Disk ${movingDisk} (${manualSource} → ${rodKey}).`
      });
      setExecutionLog((prev) => [
        ...prev.slice(-8),
        `[MANUAL] Move #${manualMoves + 1}: Disk ${movingDisk} (${manualSource} -> ${rodKey}).`
      ]);
      setManualSource(null);
    }
  };

  // Three.js 3D Tower of Hanoi Scene
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const hanoiRef = useRef({ rods, diskCount });

  useEffect(() => {
    hanoiRef.current = { rods, diskCount };
  }, [rods, diskCount]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 390;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 4.5, 11.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dir = new THREE.DirectionalLight(0xfbbf24, 1.4);
    dir.position.set(5, 12, 8);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const diskColors = [0x22d3ee, 0x3b82f6, 0x8b5cf6, 0xd946ef, 0xf59e0b, 0x10b981, 0xf43f5e, 0x6366f1, 0x14b8a6, 0xeab308];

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
    let lastSig = '';
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { rods: curRods, diskCount: totalD } = hanoiRef.current;
      const sig = JSON.stringify({ curRods, totalD });
      if (sig !== lastSig) {
        lastSig = sig;
        while (group.children.length > 0) group.remove(group.children[0]);

        const base = new THREE.Mesh(
          new THREE.BoxGeometry(10.5, 0.28, 3.2),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.3 })
        );
        base.position.set(0, -1.6, 0);
        group.add(base);

        const rodX = { A: -3.3, B: 0, C: 3.3 };
        const rodHeight = Math.max(3.2, totalD * 0.38 + 0.8);

        ['A', 'B', 'C'].forEach((key) => {
          const peg = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.11, rodHeight, 16),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.2 })
          );
          peg.position.set(rodX[key], -1.46 + rodHeight / 2, 0);
          group.add(peg);

          curRods[key].forEach((diskNum, stackIdx) => {
            const radius = 0.42 + (diskNum / totalD) * 0.95;
            const diskMesh = new THREE.Mesh(
              new THREE.CylinderGeometry(radius, radius, 0.3, 28),
              new THREE.MeshStandardMaterial({
                color: diskColors[(diskNum - 1) % diskColors.length],
                emissive: diskColors[(diskNum - 1) % diskColors.length],
                emissiveIntensity: 0.32,
                roughness: 0.22,
                metalness: 0.7
              })
            );
            diskMesh.position.set(rodX[key], -1.3 + stackIdx * 0.33, 0);
            group.add(diskMesh);
          });
        });
      }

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cHanoiCode = `#include <stdio.h>

void hanoi(int n, char src, char aux, char dst) {
    if (n == 0) return;
    hanoi(n - 1, src, dst, aux);
    printf("Move disk %d from %c -> %c\\n", n, src, dst);
    hanoi(n - 1, aux, src, dst);
}

int main() {
    int disks = ${diskCount};
    hanoi(disks, 'A', 'B', 'C');
    return 0;
}`;

  return (
    <div className="space-y-6 animate-fadeIn">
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
              <span>Module 06</span>
              <span>/</span>
              <span className="text-amber-400">{topic.category} • Divide & Conquer</span>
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
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-300'
          }`}
        >
          {progress === 100 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-400" />}
          {progress === 100 ? 'Mastered (100%)' : `Mark Complete (${progress}%)`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <span className="text-amber-300">
                Disks: <strong>{diskCount}</strong> | Min Moves (2ⁿ-1): <strong>{minOptimalMoves}</strong>
              </span>
              <span className="text-cyan-300">
                Move: <strong>{moveIndex + 1}</strong> / {moveList.length}
              </span>
            </div>

            <div ref={mountRef} className="w-full h-[340px] sm:h-[390px] cursor-grab active:cursor-grabbing" />

            <div className="px-4 pb-3">
              <div className="px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 text-xs">
                {statusMsg.text}
              </div>
            </div>

            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold"
                  >
                    {isPlaying ? 'Pause' : 'Play Auto Solve'}
                  </button>
                  <button
                    onClick={() => moveIndex > -1 && applyMoveStep(moveIndex - 1)}
                    disabled={moveIndex < 0}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 disabled:opacity-40"
                  >
                    Prev Move
                  </button>
                  <button
                    onClick={() => moveIndex + 1 < moveList.length && applyMoveStep(moveIndex + 1)}
                    disabled={moveIndex + 1 >= moveList.length}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 disabled:opacity-40"
                  >
                    Next Move
                  </button>
                  <button
                    onClick={() => resetPuzzleWithDisks(diskCount)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    Reset
                  </button>
                </div>

                {/* Manual Rod Move Buttons */}
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-400">Manual Move:</span>
                  {['A', 'B', 'C'].map((rKey) => (
                    <button
                      key={rKey}
                      onClick={() => handleManualRodClick(rKey)}
                      className={`px-2.5 py-1 rounded-lg font-mono font-bold border ${
                        manualSource === rKey
                          ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      Rod {rKey}
                    </button>
                  ))}
                </div>
              </div>

              {/* Disk Selector 3..10 */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-slate-400 mr-1">Disks (3–10):</span>
                  {[3, 4, 5, 6, 7, 8, 9, 10].map((d) => (
                    <button
                      key={d}
                      onClick={() => resetPuzzleWithDisks(d)}
                      className={`px-2 py-0.5 rounded font-mono ${
                        diskCount === d ? 'bg-amber-600 text-white font-bold' : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-slate-500">Speed:</span>
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSimSpeed(spd)}
                      className={`px-2 py-0.5 rounded font-mono ${
                        simSpeed === spd ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/90 border border-slate-800/90 p-4 font-mono text-xs">
            <div className="text-amber-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              RECURSIVE EXECUTION LOG
            </div>
            <div className="space-y-1 text-slate-300 max-h-24 overflow-y-auto">
              {executionLog.map((e, i) => (
                <div key={i} className="truncate">&gt; {e}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Disks (n)</div>
                    <div className="text-base font-mono font-bold text-amber-400">{diskCount}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Min Moves (2ⁿ-1)</div>
                    <div className="text-base font-mono font-bold text-cyan-400">{minOptimalMoves}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Time Complexity</div>
                    <div className="font-mono font-semibold text-rose-400">{topic.timeComplexity}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Auxiliary Stack</div>
                    <div className="font-mono font-semibold text-indigo-400">{topic.spaceComplexity}</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono space-y-1">
                  <div>Rod A: [{rods.A.join(', ')}]</div>
                  <div>Rod B: [{rods.B.join(', ')}]</div>
                  <div>Rod C: [{rods.C.join(', ')}]</div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                  <h4 className="font-semibold text-amber-300 mb-1">Recursive Recurrence</h4>
                  <p>
                    <code>T(n) = 2T(n - 1) + 1 = 2ⁿ - 1</code>. Moving <code>n</code> disks requires moving <code>n - 1</code> disks to the auxiliary rod, moving disk <code>n</code> to destination, and moving <code>n - 1</code> onto disk <code>n</code>.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                {cHanoiCode}
              </pre>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MODULE 07: REAL 3D SPARSE MATRIX SIMULATOR (2D Grid + Triplet COO + CSR)
// ============================================================================
const SparseMatrix3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const createSampleGrid = (r, c) => {
    const g = Array.from({ length: r }, () => Array(c).fill(0));
    if (r > 0 && c > 1) g[0][1] = 14;
    if (r > 1 && c > 3) g[1][3] = 29;
    if (r > 2 && c > 0) g[2][0] = 42;
    if (r > 3 && c > 2) g[3][2] = 65;
    return g;
  };

  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(5);
  const [grid, setGrid] = useState(() => createSampleGrid(4, 5));
  const [selectedCell, setSelectedCell] = useState({ r: 0, c: 1 });
  const [cellInput, setCellInput] = useState('14');
  const [viewMode, setViewMode] = useState('2D'); // '2D' | 'TRIPLET' | 'CSR'
  const [activeTab, setActiveTab] = useState('sandbox');
  const [statusMsg, setStatusMsg] = useState(
    'Sparse Matrix active (4×5). Click any cell to edit values and inspect Triplet/CSR compression.'
  );

  const metrics = useMemo(() => {
    const triplets = [];
    const csrValues = [];
    const csrColIdx = [];
    const csrRowPtr = [0];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = grid[r]?.[c] ?? 0;
        if (v !== 0) {
          triplets.push({ row: r, col: c, val: v });
          csrValues.push(v);
          csrColIdx.push(c);
        }
      }
      csrRowPtr.push(csrValues.length);
    }

    const total = rows * cols;
    const nnz = triplets.length;
    const zeros = total - nnz;
    const sparsity = total > 0 ? Math.round((zeros / total) * 100) : 0;
    return { triplets, csrValues, csrColIdx, csrRowPtr, total, nnz, zeros, sparsity };
  }, [grid, rows, cols]);

  const handleResizeMatrix = (newR, newC) => {
    setRows(newR);
    setCols(newC);
    setGrid(createSampleGrid(newR, newC));
    setSelectedCell({ r: 0, c: 0 });
    setCellInput('0');
    setStatusMsg(`Resized Sparse Matrix to ${newR}×${newC}.`);
  };

  const handleSelectCell = (r, c) => {
    setSelectedCell({ r, c });
    setCellInput(String(grid[r][c]));
  };

  const handleUpdateCell = () => {
    const num = Number(String(cellInput).trim());
    if (!Number.isFinite(num)) return;
    const copy = grid.map((rowArr) => [...rowArr]);
    copy[selectedCell.r][selectedCell.c] = num;
    setGrid(copy);
    setStatusMsg(`Updated cell (${selectedCell.r}, ${selectedCell.c}) = ${num}.`);
  };

  const handleGenerateRandom = () => {
    const g = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => (Math.random() < 0.25 ? Math.floor(Math.random() * 89) + 10 : 0))
    );
    setGrid(g);
    setStatusMsg(`Generated random sparse ${rows}×${cols} matrix.`);
  };

  const handleClearMatrix = () => {
    setGrid(Array.from({ length: rows }, () => Array(cols).fill(0)));
    setStatusMsg('Cleared all matrix elements to 0 (100% sparsity).');
  };

  // Three.js 3D Sparse Matrix Pillars
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const sparseRef = useRef({ grid, rows, cols, selectedCell });

  useEffect(() => {
    sparseRef.current = { grid, rows, cols, selectedCell };
  }, [grid, rows, cols, selectedCell]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 7.5, 8.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dir = new THREE.DirectionalLight(0x34d399, 1.5);
    dir.position.set(5, 12, 8);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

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
    let lastSig = '';
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { grid: g, rows: R, cols: C, selectedCell: sel } = sparseRef.current;
      const sig = JSON.stringify({ g, R, C, sel });
      if (sig !== lastSig) {
        lastSig = sig;
        while (group.children.length > 0) group.remove(group.children[0]);

        const spacing = 1.15;
        const startX = -((C - 1) * spacing) / 2;
        const startZ = -((R - 1) * spacing) / 2;

        for (let r = 0; r < R; r++) {
          for (let c = 0; c < C; c++) {
            const val = g[r]?.[c] ?? 0;
            const isSel = sel.r === r && sel.c === c;
            const isNonZero = val !== 0;
            const h = isNonZero ? Math.min(2.6, 0.55 + Math.abs(val) * 0.022) : 0.16;
            const colorHex = isSel ? 0xfbbf24 : isNonZero ? 0x10b981 : 0x1e293b;

            const box = new THREE.Mesh(
              new THREE.BoxGeometry(0.92, h, 0.92),
              new THREE.MeshStandardMaterial({
                color: colorHex,
                emissive: colorHex,
                emissiveIntensity: isSel ? 0.55 : isNonZero ? 0.35 : 0.08,
                roughness: 0.25,
                metalness: 0.7
              })
            );
            box.position.set(startX + c * spacing, h / 2, startZ + r * spacing);
            group.add(box);
          }
        }
      }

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const cSparseCode = `#include <stdio.h>

typedef struct { int row, col, val; } Triplet;

int main() {
    int mat[4][5] = {
        {0, 14, 0, 0, 0},
        {0, 0, 0, 29, 0},
        {42, 0, 0, 0, 0},
        {0, 0, 65, 0, 0}
    };
    Triplet compact[20];
    int k = 0;
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 5; j++)
            if (mat[i][j] != 0)
                compact[k++] = (Triplet){i, j, mat[i][j]};
    printf("Non-zero entries stored: %d\\n", k);
    return 0;
}`;

  return (
    <div className="space-y-6 animate-fadeIn">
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
              <span>Module 07</span>
              <span>/</span>
              <span className="text-emerald-400">{topic.category} • COO & CSR</span>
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
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-300'
          }`}
        >
          {progress === 100 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-400" />}
          {progress === 100 ? 'Mastered (100%)' : `Mark Complete (${progress}%)`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                {['2D', 'TRIPLET', 'CSR'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setViewMode(m)}
                    className={`px-2.5 py-1 rounded-lg border font-semibold ${
                      viewMode === m
                        ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    {m} View
                  </button>
                ))}
              </div>
              <span className="text-emerald-300">
                NNZ: <strong>{metrics.nnz}</strong>/{metrics.total} | Sparsity: <strong>{metrics.sparsity}%</strong>
              </span>
            </div>

            <div ref={mountRef} className="w-full h-[320px] sm:h-[360px] cursor-grab active:cursor-grabbing" />

            {/* Interactive 2D Cell Editor Grid */}
            <div className="px-4 pb-3 overflow-x-auto">
              <div className="inline-grid gap-1.5 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                {grid.map((rowArr, r) => (
                  <div key={r} className="flex gap-1.5">
                    {rowArr.map((val, c) => {
                      const isSel = selectedCell.r === r && selectedCell.c === c;
                      return (
                        <button
                          key={c}
                          onClick={() => handleSelectCell(r, c)}
                          className={`w-11 h-8 rounded-lg font-mono text-xs border transition ${
                            isSel
                              ? 'bg-amber-500/25 border-amber-400 text-amber-200 font-bold'
                              : val !== 0
                              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-bold'
                              : 'bg-slate-950 border-slate-800 text-slate-500'
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-mono">
                    Cell ({selectedCell.r},{selectedCell.c}):
                  </span>
                  <input
                    type="number"
                    value={cellInput}
                    onChange={(e) => setCellInput(e.target.value)}
                    className="w-20 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-white"
                  />
                  <button
                    onClick={handleUpdateCell}
                    className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-semibold"
                  >
                    Set Value
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    [3, 4],
                    [4, 5],
                    [5, 6]
                  ].map(([r, c]) => (
                    <button
                      key={`${r}x${c}`}
                      onClick={() => handleResizeMatrix(r, c)}
                      className={`px-2 py-1 rounded-lg font-mono border ${
                        rows === r && cols === c
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {r}×{c}
                    </button>
                  ))}
                  <button onClick={handleGenerateRandom} className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold">
                    Random
                  </button>
                  <button onClick={handleClearMatrix} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                    Clear
                  </button>
                </div>
              </div>
              <div className="text-slate-400">{statusMsg}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'COO / CSR', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-3 text-xs overflow-y-auto max-h-[520px]">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Non-Zero (NNZ)</div>
                    <div className="text-base font-mono font-bold text-emerald-400">{metrics.nnz}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Sparsity</div>
                    <div className="text-base font-mono font-bold text-cyan-400">{metrics.sparsity}%</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono space-y-1">
                  <div className="text-emerald-300 font-bold">TRIPLET (ROW, COL, VAL):</div>
                  {metrics.triplets.length === 0 ? (
                    <div className="text-slate-500">No non-zero entries</div>
                  ) : (
                    metrics.triplets.map((t, idx) => (
                      <div key={idx} className="text-slate-300">
                        [{idx}] → ({t.row}, {t.col}, {t.val})
                      </div>
                    ))
                  )}
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono space-y-1">
                  <div className="text-cyan-300 font-bold">CSR ARRAYS:</div>
                  <div>values: [{metrics.csrValues.join(', ')}]</div>
                  <div>col_idx: [{metrics.csrColIdx.join(', ')}]</div>
                  <div>row_ptr: [{metrics.csrRowPtr.join(', ')}]</div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                  <h4 className="font-semibold text-emerald-300 mb-1">Memory Compression</h4>
                  <p>
                    Matrices where most entries are <code>0</code> waste <strong>O(R × C)</strong> memory. Storing only non-zero entries via <strong>3-Tuple (COO)</strong> or <strong>Compressed Sparse Row (CSR)</strong> reduces memory to <strong>O(nnz)</strong>.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
                {cSparseCode}
              </pre>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MODULE 08: REAL 3D BINARY TREE SIMULATOR (Level-Order Insert & Deepest Delete)
// ============================================================================
const BinaryTree3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const [nodes, setNodes] = useState([10, 20, 30, 40, 50, 60, 70]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [highlightIdx, setHighlightIdx] = useState(null);
  const [insertInput, setInsertInput] = useState('80');
  const [searchInput, setSearchInput] = useState('50');
  const [statusMsg, setStatusMsg] = useState('Binary Tree active with 7 level-order nodes.');
  const [activeTab, setActiveTab] = useState('sandbox');

  const height = nodes.length === 0 ? 0 : Math.floor(Math.log2(nodes.length)) + 1;
  const leafCount = nodes.length === 0 ? 0 : Math.ceil(nodes.length / 2);

  const handleInsert = () => {
    const val = Number(String(insertInput).trim());
    if (!Number.isFinite(val)) return;
    if (nodes.length >= 15) {
      setStatusMsg('Max 15 nodes supported in 3D Binary Tree viewport.');
      return;
    }
    const next = [...nodes, val];
    setNodes(next);
    setSelectedIdx(next.length - 1);
    setHighlightIdx(next.length - 1);
    setStatusMsg(`Inserted ${val} at next available level-order slot (index ${next.length - 1}).`);
    setInsertInput(String(Math.floor(Math.random() * 90) + 10));
    setTimeout(() => setHighlightIdx(null), 650);
  };

  const handleDeleteSelected = () => {
    if (nodes.length === 0) return;
    const targetIdx = Math.min(selectedIdx, nodes.length - 1);
    const removedVal = nodes[targetIdx];
    const copy = [...nodes];
    copy[targetIdx] = copy[copy.length - 1];
    copy.pop();
    setNodes(copy);
    setSelectedIdx(0);
    setStatusMsg(`Deleted node ${removedVal} by replacing with deepest-rightmost node.`);
  };

  const handleSearch = () => {
    const target = Number(String(searchInput).trim());
    if (!Number.isFinite(target)) return;
    const foundIdx = nodes.indexOf(target);
    if (foundIdx === -1) {
      setStatusMsg(`Node ${target} NOT FOUND in Binary Tree.`);
      return;
    }
    setSelectedIdx(foundIdx);
    setHighlightIdx(foundIdx);
    setStatusMsg(`Found ${target} at level ${Math.floor(Math.log2(foundIdx + 1))} (index ${foundIdx}).`);
    setTimeout(() => setHighlightIdx(null), 850);
  };

  const handleRandomTree = () => {
    const len = Math.floor(Math.random() * 5) + 5;
    const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 89) + 10);
    setNodes(arr);
    setSelectedIdx(0);
    setStatusMsg(`Generated random ${len}-node Binary Tree.`);
  };

  const handleReset = () => {
    setNodes([10, 20, 30, 40, 50, 60, 70]);
    setSelectedIdx(0);
    setHighlightIdx(null);
    setStatusMsg('Reset Binary Tree to [10, 20, 30, 40, 50, 60, 70].');
  };

  // Three.js Binary Tree Renderer
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const btRef = useRef({ nodes, selectedIdx, highlightIdx });

  useEffect(() => {
    btRef.current = { nodes, selectedIdx, highlightIdx };
  }, [nodes, selectedIdx, highlightIdx]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 390;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 0.5, 13.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dir = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dir.position.set(6, 12, 10);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const makeLabel = (val, idx) => {
      const canvas = document.createElement('canvas');
      canvas.width = 220;
      canvas.height = 110;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(6, 11, 25, 0.92)';
      ctx.beginPath();
      ctx.roundRect(10, 10, 200, 90, 16);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`IDX ${idx}`, 110, 34);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 40px sans-serif';
      ctx.fillText(String(val), 110, 82);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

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
    let lastSig = '';
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { nodes: arr, selectedIdx: sel, highlightIdx: hi } = btRef.current;
      const sig = JSON.stringify({ arr, sel, hi });
      if (sig !== lastSig) {
        lastSig = sig;
        while (group.children.length > 0) group.remove(group.children[0]);

        const coords = arr.map((_, i) => {
          const lvl = Math.floor(Math.log2(i + 1));
          const posInLvl = i - (Math.pow(2, lvl) - 1);
          const countInLvl = Math.pow(2, lvl);
          const span = 8.4 / countInLvl;
          const x = -4.2 + span * (posInLvl + 0.5);
          const y = 2.4 - lvl * 1.95;
          return new THREE.Vector3(x, y, 0);
        });

        arr.forEach((_, i) => {
          const left = 2 * i + 1;
          const right = 2 * i + 2;
          [left, right].forEach((childIdx) => {
            if (childIdx < arr.length) {
              const dirVec = new THREE.Vector3().subVectors(coords[childIdx], coords[i]);
              const mid = new THREE.Vector3().addVectors(coords[i], coords[childIdx]).multiplyScalar(0.5);
              const cyl = new THREE.Mesh(
                new THREE.CylinderGeometry(0.05, 0.05, dirVec.length(), 10),
                new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.3 })
              );
              cyl.position.copy(mid);
              cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec.clone().normalize());
              group.add(cyl);
            }
          });
        });

        arr.forEach((val, i) => {
          const hex = i === hi ? 0xf43f5e : i === sel ? 0xfbbf24 : i === 0 ? 0x06b6d4 : 0x6366f1;
          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.48, 24, 24),
            new THREE.MeshStandardMaterial({
              color: hex,
              emissive: hex,
              emissiveIntensity: 0.38,
              roughness: 0.22,
              metalness: 0.72
            })
          );
          sphere.position.copy(coords[i]);
          group.add(sphere);

          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: makeLabel(val, i), transparent: true })
          );
          sprite.scale.set(1.35, 0.68, 1);
          sprite.position.set(coords[i].x, coords[i].y + 0.85, 0.1);
          group.add(sprite);
        });
      }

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  const parentIdx = selectedIdx > 0 ? Math.floor((selectedIdx - 1) / 2) : null;
  const leftChildIdx = 2 * selectedIdx + 1 < nodes.length ? 2 * selectedIdx + 1 : null;
  const rightChildIdx = 2 * selectedIdx + 2 < nodes.length ? 2 * selectedIdx + 2 : null;

  return (
    <div className="space-y-6 animate-fadeIn">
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
              <span>Module 08</span>
              <span>/</span>
              <span className="text-sky-400">{topic.category}</span>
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
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-300'
          }`}
        >
          {progress === 100 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-400" />}
          {progress === 100 ? 'Mastered (100%)' : `Mark Complete (${progress}%)`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <span className="text-sky-300">
                Nodes: <strong>{nodes.length}</strong> | Height: <strong>{height}</strong> | Leaves: <strong>{leafCount}</strong>
              </span>
              <span className="text-amber-300">Selected: {nodes[selectedIdx] ?? 'None'}</span>
            </div>

            <div ref={mountRef} className="w-full h-[350px] sm:h-[390px] cursor-grab active:cursor-grabbing" />

            <div className="px-4 pb-3">
              <div className="px-3.5 py-2 rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-200 text-xs">
                {statusMsg}
              </div>
            </div>

            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  value={insertInput}
                  onChange={(e) => setInsertInput(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleInsert} className="px-3 py-1.5 rounded-xl bg-cyan-600 text-white font-semibold">
                  Insert Node
                </button>
                <button onClick={handleDeleteSelected} className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-semibold">
                  Delete Selected
                </button>
                <input
                  type="number"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleSearch} className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-semibold">
                  Search Node
                </button>
                <button onClick={handleRandomTree} className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-semibold">
                  Random Tree
                </button>
                <button onClick={handleReset} className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700">
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono space-y-1">
                  <div>Selected: <strong className="text-amber-300">{nodes[selectedIdx] ?? 'NULL'}</strong></div>
                  <div>Parent: {parentIdx !== null ? nodes[parentIdx] : 'NULL'}</div>
                  <div>Left Child: {leftChildIdx !== null ? nodes[leftChildIdx] : 'NULL'}</div>
                  <div>Right Child: {rightChildIdx !== null ? nodes[rightChildIdx] : 'NULL'}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-cyan-300">
                  Array Repr: [{nodes.join(', ')}]
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/25">
                  <h4 className="font-semibold text-sky-300 mb-1">Binary Tree Properties</h4>
                  <p>
                    Each parent has at most 2 children (<code>left</code> and <code>right</code>). Level <code>k</code> holds up to <code>2ᵏ</code> nodes, and a complete binary tree maps cleanly to a 0-indexed array (<code>2i+1</code>, <code>2i+2</code>).
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
{`typedef struct Node {
    int data;
    struct Node *left, *right;
} Node;`}
              </pre>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MODULE 09: REAL 3D BINARY SEARCH TREE (BST) SIMULATOR
// ============================================================================
const BinarySearchTree3DSimulator = ({ topic, progress, onToggleComplete, onBack, onSelectTopic }) => {
  const nextId = useRef(1);
  const insertBst = (node, val) => {
    if (!node) return { id: nextId.current++, value: val, left: null, right: null };
    if (val < node.value) node.left = insertBst(node.left, val);
    else if (val > node.value) node.right = insertBst(node.right, val);
    return node;
  };

  const buildInitialBst = (vals) => {
    nextId.current = 1;
    let r = null;
    vals.forEach((v) => {
      r = insertBst(r, v);
    });
    return r;
  };

  const cloneBst = (n) =>
    n ? { id: n.id, value: n.value, left: cloneBst(n.left), right: cloneBst(n.right) } : null;

  const [root, setRoot] = useState(() => buildInitialBst([50, 30, 70, 20, 40, 60, 80]));
  const [insertInput, setInsertInput] = useState('35');
  const [deleteInput, setDeleteInput] = useState('30');
  const [searchInput, setSearchInput] = useState('60');
  const [highlightId, setHighlightId] = useState(null);
  const [statusMsg, setStatusMsg] = useState('BST invariant active: Left < Root < Right.');
  const [activeTab, setActiveTab] = useState('sandbox');

  const bstLayout = useMemo(() => {
    const layoutNodes = [];
    const edges = [];
    if (!root) return { layoutNodes, edges, count: 0, height: 0, min: null, max: null };

    const getH = (n) => (n ? 1 + Math.max(getH(n.left), getH(n.right)) : 0);
    const height = getH(root);

    const walk = (n, depth, x, spread) => {
      if (!n) return;
      const y = (height - 1) * 1.15 - depth * 2.2;
      if (n.left) {
        edges.push({ x1: x, y1: y, x2: x - spread, y2: y - 2.2 });
        walk(n.left, depth + 1, x - spread, Math.max(0.9, spread * 0.52));
      }
      if (n.right) {
        edges.push({ x1: x, y1: y, x2: x + spread, y2: y - 2.2 });
        walk(n.right, depth + 1, x + spread, Math.max(0.9, spread * 0.52));
      }
      layoutNodes.push({ id: n.id, value: n.value, x, y, level: depth });
    };

    walk(root, 0, 0, Math.min(7.2, Math.pow(2, height - 1) * 0.85));
    let mn = root;
    while (mn.left) mn = mn.left;
    let mx = root;
    while (mx.right) mx = mx.right;

    return { layoutNodes, edges, count: layoutNodes.length, height, min: mn.value, max: mx.value };
  }, [root]);

  const handleInsert = () => {
    const val = Number(String(insertInput).trim());
    if (!Number.isFinite(val)) return;
    const copy = cloneBst(root);
    const updated = insertBst(copy, val);
    setRoot(updated);
    setStatusMsg(`Inserted ${val} preserving BST ordering (Left < Parent < Right).`);
    setInsertInput(String(Math.floor(Math.random() * 89) + 10));
  };

  const handleDelete = () => {
    const key = Number(String(deleteInput).trim());
    if (!Number.isFinite(key) || !root) return;
    const delRec = (n, k) => {
      if (!n) return null;
      if (k < n.value) n.left = delRec(n.left, k);
      else if (k > n.value) n.right = delRec(n.right, k);
      else {
        if (!n.left) return n.right;
        if (!n.right) return n.left;
        let succ = n.right;
        while (succ.left) succ = succ.left;
        n.value = succ.value;
        n.right = delRec(n.right, succ.value);
      }
      return n;
    };
    setRoot(delRec(cloneBst(root), key));
    setStatusMsg(`Deleted ${key} from BST.`);
  };

  const handleSearch = () => {
    const target = Number(String(searchInput).trim());
    if (!Number.isFinite(target) || !root) return;
    let curr = root;
    let steps = 0;
    while (curr) {
      steps += 1;
      if (curr.value === target) {
        setHighlightId(curr.id);
        setStatusMsg(`Found ${target} in ${steps} BST comparison(s)!`);
        setTimeout(() => setHighlightId(null), 900);
        return;
      }
      curr = target < curr.value ? curr.left : curr.right;
    }
    setStatusMsg(`${target} NOT FOUND after ${steps} comparison(s).`);
  };

  const handleRandomBst = () => {
    const vals = Array.from(
      new Set(Array.from({ length: 8 }, () => Math.floor(Math.random() * 89) + 10))
    );
    setRoot(buildInitialBst(vals));
    setStatusMsg(`Generated random BST from [${vals.join(', ')}].`);
  };

  const handleReset = () => {
    setRoot(buildInitialBst([50, 30, 70, 20, 40, 60, 80]));
    setHighlightId(null);
    setStatusMsg('Reset BST to [50, 30, 70, 20, 40, 60, 80].');
  };

  // Three.js BST Scene
  const threeReady = useThreeEngine();
  const mountRef = useRef(null);
  const bstRef = useRef({ bstLayout, highlightId });

  useEffect(() => {
    bstRef.current = { bstLayout, highlightId };
  }, [bstLayout, highlightId]);

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 390;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 0.4, 13.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
    }

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
    const dir = new THREE.DirectionalLight(0x818cf8, 1.5);
    dir.position.set(6, 12, 10);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const makeBstTex = (val) => {
      const canvas = document.createElement('canvas');
      canvas.width = 200;
      canvas.height = 100;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(6, 11, 25, 0.92)';
      ctx.beginPath();
      ctx.roundRect(10, 10, 180, 80, 16);
      ctx.fill();
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(val), 100, 66);
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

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
    let lastSig = '';
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const { bstLayout: lay, highlightId: hi } = bstRef.current;
      const sig = JSON.stringify({ lay, hi });
      if (sig !== lastSig) {
        lastSig = sig;
        while (group.children.length > 0) group.remove(group.children[0]);

        lay.edges.forEach((e) => {
          const s = new THREE.Vector3(e.x1, e.y1, 0);
          const d = new THREE.Vector3(e.x2, e.y2, 0);
          const dirVec = new THREE.Vector3().subVectors(d, s);
          const mid = new THREE.Vector3().addVectors(s, d).multiplyScalar(0.5);
          const cyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.05, 0.05, dirVec.length(), 10),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.3 })
          );
          cyl.position.copy(mid);
          cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec.clone().normalize());
          group.add(cyl);
        });

        lay.layoutNodes.forEach((n) => {
          const hex = n.id === hi ? 0xf43f5e : n.level === 0 ? 0x06b6d4 : 0x6366f1;
          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.48, 24, 24),
            new THREE.MeshStandardMaterial({
              color: hex,
              emissive: hex,
              emissiveIntensity: 0.38,
              roughness: 0.22,
              metalness: 0.72
            })
          );
          sphere.position.set(n.x, n.y, 0);
          group.add(sphere);

          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: makeBstTex(n.value), transparent: true })
          );
          sprite.scale.set(1.3, 0.65, 1);
          sprite.position.set(n.x, n.y + 0.85, 0.1);
          group.add(sprite);
        });
      }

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
  }, [threeReady]);

  const currentIndex = DSA_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = DSA_TOPICS[(currentIndex - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
  const nextTopic = DSA_TOPICS[(currentIndex + 1) % DSA_TOPICS.length];

  return (
    <div className="space-y-6 animate-fadeIn">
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
              <span>Module 09</span>
              <span>/</span>
              <span className="text-blue-400">{topic.category}</span>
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
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-300'
          }`}
        >
          {progress === 100 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-400" />}
          {progress === 100 ? 'Mastered (100%)' : `Mark Complete (${progress}%)`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-2xl bg-[#070B19]/95 border border-indigo-500/25 overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs font-mono">
              <span className="text-blue-300">
                Min: <strong>{bstLayout.min ?? 'NULL'}</strong> | Max: <strong>{bstLayout.max ?? 'NULL'}</strong>
              </span>
              <span className="text-slate-400">
                Nodes: {bstLayout.count} | Height: {bstLayout.height}
              </span>
            </div>

            <div ref={mountRef} className="w-full h-[350px] sm:h-[390px] cursor-grab active:cursor-grabbing" />

            <div className="px-4 pb-3">
              <div className="px-3.5 py-2 rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-200 text-xs">
                {statusMsg}
              </div>
            </div>

            <div className="bg-slate-950/90 border-t border-slate-800/90 p-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  value={insertInput}
                  onChange={(e) => setInsertInput(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleInsert} className="px-3 py-1.5 rounded-xl bg-cyan-600 text-white font-semibold">
                  Insert
                </button>
                <input
                  type="number"
                  value={deleteInput}
                  onChange={(e) => setDeleteInput(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleDelete} className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-semibold">
                  Delete
                </button>
                <input
                  type="number"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-white"
                />
                <button onClick={handleSearch} className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-semibold">
                  Search
                </button>
                <button onClick={handleRandomBst} className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-semibold">
                  Random BST
                </button>
                <button onClick={handleReset} className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700">
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-xl p-5 flex-1 flex flex-col">
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 mb-5">
              {[
                { id: 'sandbox', label: 'Telemetry', icon: Sliders },
                { id: 'theory', label: 'Concepts', icon: BookOpen },
                { id: 'code', label: 'C Code', icon: Code2 }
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
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Minimum Key</div>
                    <div className="text-base font-mono font-bold text-cyan-400">{bstLayout.min ?? 'NULL'}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Maximum Key</div>
                    <div className="text-base font-mono font-bold text-purple-400">{bstLayout.max ?? 'NULL'}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Avg Complexity</div>
                    <div className="font-mono font-semibold text-emerald-400">{topic.timeComplexity}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500">Space Complexity</div>
                    <div className="font-mono font-semibold text-indigo-400">{topic.spaceComplexity}</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'theory' && (
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/25">
                  <h4 className="font-semibold text-blue-300 mb-1">BST Ordering Invariant</h4>
                  <p>
                    Every node key is strictly greater than all keys in its left subtree and smaller than all keys in its right subtree. An Inorder traversal yields keys in ascending sorted order.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <pre className="flex-1 p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed">
{`Node* searchBST(Node* root, int key) {
    if (!root || root->data == key) return root;
    return (key < root->data) ? searchBST(root->left, key) : searchBST(root->right, key);
}`}
              </pre>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTopic(prevTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center gap-3 text-left"
        >
          <ChevronLeft className="w-5 h-5 text-cyan-400" />
          <div>
            <div className="text-[11px] uppercase text-slate-500">Previous Module</div>
            <div className="text-sm font-semibold text-white">{prevTopic.title}</div>
          </div>
        </button>
        <button
          onClick={() => onSelectTopic(nextTopic.id)}
          className="p-4 rounded-2xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800 transition flex items-center justify-end gap-3 text-right"
        >
          <div>
            <div className="text-[11px] uppercase text-slate-500">Next Module</div>
            <div className="text-sm font-semibold text-white">{nextTopic.title}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </button>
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