import React, { useMemo, useState } from "react";
import { Scatter } from "react-chartjs-2";
import { Chart, Tooltip, Legend, LinearScale, PointElement } from "chart.js";
import * as THREE from "three";
import { useRef, useEffect } from "react";

Chart.register(Tooltip, Legend, LinearScale, PointElement);

// helper to convert uploads data into numeric axes
const sampleData = [
  { name: "sales_q1.xlsx", date: "2025-09-01", charts: 3, a: 10, b: 20, c: 30 },
  { name: "employees.csv", date: "2025-08-15", charts: 1, a: 5, b: 15, c: 7 },
  { name: "marketing.xlsx", date: "2025-07-10", charts: 2, a: 12, b: 9, c: 22 },
];

export default function ChartsView({ data = sampleData }) {
  const numericKeys = useMemo(() => {
    if (!data || data.length === 0) return ["a", "b", "c"];
    return Object.keys(data[0]).filter((k) => typeof data[0][k] === "number");
  }, [data]);

  const [xKey, setXKey] = useState(numericKeys[0]);
  const [yKey, setYKey] = useState(numericKeys[1] || numericKeys[0]);
  const [zKey, setZKey] = useState(numericKeys[2] || numericKeys[0]);

  const chartData = useMemo(
    () => ({
      datasets: [
        {
          label: `${yKey} vs ${xKey}`,
          data: data.map((d) => ({ x: d[xKey], y: d[yKey] })),
          backgroundColor: "rgba(54,162,235,0.6)",
        },
      ],
    }),
    [data, xKey, yKey]
  );

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">2D Chart (Chart.js)</h2>
        <div className="flex gap-2 mb-2">
          <label className="text-sm">X</label>
          <select
            value={xKey}
            onChange={(e) => setXKey(e.target.value)}
            className="p-1 border rounded"
          >
            {numericKeys.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <label className="text-sm">Y</label>
          <select
            value={yKey}
            onChange={(e) => setYKey(e.target.value)}
            className="p-1 border rounded"
          >
            {numericKeys.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
        <Scatter data={chartData} />
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">3D Chart (Three.js)</h2>
        <div className="flex gap-2 mb-2">
          <label className="text-sm">X</label>
          <select
            value={xKey}
            onChange={(e) => setXKey(e.target.value)}
            className="p-1 border rounded"
          >
            {numericKeys.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <label className="text-sm">Y</label>
          <select
            value={yKey}
            onChange={(e) => setYKey(e.target.value)}
            className="p-1 border rounded"
          >
            {numericKeys.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <label className="text-sm">Z</label>
          <select
            value={zKey}
            onChange={(e) => setZKey(e.target.value)}
            className="p-1 border rounded"
          >
            {numericKeys.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>

        <div style={{ height: 400 }}>
          <ThreeScene data={data} xKey={xKey} yKey={yKey} zKey={zKey} />
        </div>
      </div>
    </div>
  );
}

function ThreeScene({ data, xKey, yKey, zKey }) {
  const mountRef = useRef();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 50);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(10, 10, 10);
    scene.add(new THREE.AmbientLight(0x404040));
    scene.add(light);

    const group = new THREE.Group();
    scene.add(group);

    const spheres = [];
    data.forEach((d, i) => {
      const geom = new THREE.SphereGeometry(0.8, 16, 16);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(`hsl(${(i / data.length) * 360},70%,50%)`),
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(d[xKey] || 0, d[yKey] || 0, d[zKey] || 0);
      group.add(mesh);
      spheres.push(mesh);
    });

    const animate = function () {
      requestAnimationFrame(animate);
      group.rotation.y += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [data, xKey, yKey, zKey]);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}
