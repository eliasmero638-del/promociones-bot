// Ridmer · Terror T4 Vallecas, estilo animado (22-dic)
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 277.83, "segs": [{"spk": "N", "t0": 0.3, "dur": 6.56, "words": [[0.08, 0.4], [0.48, 1.12], [1.24, 1.6], [1.64, 1.68], [1.76, 1.84], [1.92, 2.16], [2.2, 2.24], [2.32, 3.0], [3.28, 3.36], [3.44, 4.0], [4.08, 4.16], [4.32, 4.56], [4.613, 5.04], [5.16, 5.6], [5.68, 5.76], [5.84, 5.92], [5.96, 6.64]]}, {"spk": "N", "t0": 7.46, "dur": 32.4, "words": [[0.32, 0.64], [0.72, 0.76], [0.8, 1.76], [1.84, 2.88], [2.96, 3.44], [3.52, 3.6], [3.68, 4.4], [4.48, 4.56], [4.64, 5.12], [5.2, 5.28], [5.44, 5.6], [5.68, 6.4], [6.48, 6.88], [6.92, 6.96], [7.04, 7.92], [8.0, 8.08], [8.12, 8.16], [8.24, 8.48], [8.64, 8.88], [8.96, 9.44], [9.48, 9.76], [9.84, 10.56], [10.64, 10.8], [10.88, 11.28], [11.36, 11.84], [11.92, 12.32], [12.4, 12.48], [12.52, 12.56], [12.64, 13.28], [13.36, 13.52], [13.6, 13.68], [13.76, 14.96], [15.04, 15.12], [15.16, 15.2], [15.28, 15.52], [15.6, 16.08], [16.16, 16.24], [16.32, 16.4], [16.48, 16.8], [16.88, 17.92], [18.0, 18.08], [18.24, 18.56], [18.64, 18.88], [18.96, 19.067], [19.173, 19.36], [19.4, 19.44], [19.52, 19.68], [19.8, 20.0], [20.08, 21.28], [21.32, 21.56], [21.6, 21.68], [21.76, 22.8], [22.84, 22.88], [22.96, 23.28], [23.32, 23.36], [23.44, 23.92], [24.0, 24.32], [24.48, 24.8], [24.96, 25.28], [25.36, 25.92], [26.04, 26.16], [26.24, 26.4], [26.48, 26.88], [26.96, 27.84], [27.92, 28.0], [28.08, 28.56], [28.64, 28.88], [28.96, 29.28], [29.36, 29.44], [29.56, 30.24], [30.32, 30.4], [30.56, 30.72], [30.8, 31.2], [31.28, 31.36], [31.48, 32.4]]}, {"spk": "I", "t0": 40.21, "dur": 1.28, "words": [[0.071, 0.24], [0.32, 0.56], [0.72, 1.12]]}, {"spk": "N", "t0": 41.84, "dur": 1.76, "words": [[0.16, 0.64], [0.72, 0.8], [0.88, 1.76]]}, {"spk": "M", "t0": 43.95, "dur": 6.32, "words": [[0.08, 0.24], [0.32, 0.56], [0.68, 0.88], [0.96, 1.0], [1.04, 1.12], [1.2, 1.84], [2.16, 2.32], [2.4, 2.88], [2.96, 3.04], [3.12, 3.84], [4.16, 4.24], [4.28, 4.48], [4.56, 4.8], [4.92, 5.04], [5.12, 5.36], [5.4, 5.44], [5.52, 5.6], [5.72, 6.4]]}, {"spk": "N", "t0": 50.62, "dur": 53.84, "words": [[0.08, 0.24], [0.36, 0.8], [0.92, 1.12], [1.12, 1.6], [2.0, 2.16], [2.24, 2.32], [2.36, 2.72], [2.88, 3.72], [4.16, 4.32], [4.4, 4.48], [4.56, 5.28], [5.36, 6.08], [6.32, 6.96], [7.0, 7.6], [7.68, 8.36], [8.56, 8.72], [8.8, 9.44], [9.48, 9.52], [9.6, 9.84], [9.88, 10.4], [10.64, 10.92], [10.96, 11.0], [11.04, 11.12], [11.2, 11.6], [11.68, 11.92], [12.0, 12.08], [12.16, 12.56], [12.64, 12.72], [12.8, 12.88], [12.96, 13.88], [14.32, 14.4], [14.48, 14.56], [14.64, 14.96], [15.04, 15.2], [15.24, 16.04], [16.08, 16.24], [16.32, 16.56], [16.64, 17.413], [17.467, 17.52], [17.6, 17.76], [17.84, 18.16], [18.24, 18.4], [18.48, 18.56], [18.64, 19.707], [19.733, 20.08], [20.32, 20.64], [20.68, 20.72], [20.8, 20.88], [20.92, 21.2], [21.24, 21.28], [21.36, 21.6], [21.68, 22.0], [22.04, 22.08], [22.12, 22.16], [22.24, 22.8], [22.88, 22.96], [23.0, 24.16], [24.28, 24.56], [24.68, 24.96], [25.04, 25.12], [25.2, 26.053], [26.107, 26.16], [26.24, 26.64], [26.72, 26.88], [27.0, 27.68], [27.76, 27.84], [27.92, 28.32], [28.4, 28.48], [28.56, 29.627], [29.653, 29.68], [29.72, 30.16], [30.2, 30.24], [30.32, 30.36], [30.4, 30.56], [30.88, 31.2], [31.28, 31.56], [31.6, 31.76], [31.84, 32.0], [32.16, 32.56], [32.6, 32.64], [32.72, 33.36], [33.44, 33.96], [34.0, 34.16], [34.2, 34.24], [34.32, 35.76], [35.92, 36.08], [36.16, 36.4], [36.52, 36.88], [36.96, 37.12], [37.2, 37.36], [37.467, 38.4], [38.56, 38.96], [39.08, 39.36], [39.44, 39.52], [39.6, 39.68], [39.76, 40.96], [41.04, 41.6], [41.68, 41.92], [42.04, 43.12], [43.2, 43.52], [43.6, 44.32], [44.4, 44.64], [44.72, 45.52], [45.6, 45.76], [45.84, 46.24], [46.28, 47.52], [47.6, 47.68], [47.76, 48.32], [48.4, 48.48], [48.56, 49.2], [49.28, 49.44], [49.52, 49.76], [49.84, 50.88], [50.96, 51.04], [51.12, 51.44], [51.48, 51.52], [51.6, 52.24], [52.32, 52.72], [52.76, 52.8], [52.88, 53.12], [53.2, 53.92]]}, {"spk": "M", "t0": 104.81, "dur": 2.24, "words": [[0.16, 0.32], [0.4, 0.64], [0.72, 0.8], [0.84, 1.12], [1.32, 2.08]]}, {"spk": "N", "t0": 107.4, "dur": 66.64, "words": [[0.147, 0.16], [0.24, 0.56], [0.64, 0.72], [0.88, 1.04], [1.12, 1.76], [1.84, 2.16], [2.24, 2.32], [2.4, 2.56], [3.04, 3.12], [3.2, 3.52], [3.56, 3.6], [3.72, 4.16], [4.2, 4.24], [4.32, 4.72], [4.8, 5.2], [5.28, 6.24], [6.72, 7.04], [7.16, 7.28], [7.36, 7.6], [7.68, 8.08], [8.72, 8.8], [9.0, 9.24], [9.28, 9.84], [9.92, 10.08], [10.16, 10.24], [10.32, 10.4], [10.48, 10.88], [11.04, 11.52], [11.56, 11.6], [11.68, 12.56], [13.2, 13.36], [13.48, 13.84], [13.92, 14.0], [14.08, 14.96], [15.4, 15.44], [15.52, 15.76], [15.84, 15.92], [16.0, 17.04], [17.16, 17.44], [17.52, 17.6], [17.68, 17.76], [17.92, 18.64], [18.72, 18.8], [18.96, 19.28], [19.4, 20.0], [20.64, 21.04], [21.12, 21.2], [21.28, 21.36], [21.44, 21.76], [21.84, 22.4], [22.72, 23.2], [23.24, 23.28], [23.32, 23.36], [23.44, 24.08], [24.4, 25.2], [25.28, 26.08], [26.64, 26.72], [26.8, 26.96], [27.04, 27.44], [27.52, 28.0], [28.04, 28.08], [28.16, 28.24], [28.32, 29.36], [29.44, 30.52], [30.72, 30.8], [30.88, 31.52], [31.64, 31.76], [31.84, 32.72], [32.76, 33.2], [33.24, 33.28], [33.32, 33.36], [33.44, 34.08], [34.48, 34.64], [34.72, 35.28], [35.4, 35.68], [35.76, 35.84], [35.92, 36.08], [36.2, 37.12], [37.36, 37.84], [38.08, 38.32], [38.4, 38.48], [38.56, 39.6], [39.72, 40.64], [40.72, 40.8], [40.96, 41.2], [41.28, 41.48], [41.52, 41.6], [41.68, 42.68], [43.04, 43.44], [43.48, 43.52], [43.68, 44.32], [44.4, 44.48], [44.56, 45.36], [45.4, 45.44], [45.52, 46.08], [46.72, 47.4], [47.68, 48.0], [48.12, 48.48], [48.6, 49.36], [49.44, 49.76], [49.84, 50.32], [50.4, 50.96], [51.013, 51.52], [51.6, 51.84], [51.92, 52.0], [52.08, 53.04], [53.11, 53.12], [53.28, 54.32], [54.4, 54.48], [54.56, 54.72], [54.76, 55.68], [55.76, 55.84], [55.92, 56.24], [56.28, 56.32], [56.4, 56.48], [56.6, 56.96], [57.0, 57.04], [57.12, 57.6], [57.92, 58.64], [58.72, 59.2], [59.6, 59.76], [59.84, 60.0], [60.08, 60.16], [60.2, 61.04], [61.08, 61.76], [62.08, 62.16], [62.28, 62.4], [62.56, 62.72], [62.8, 63.28], [63.36, 63.44], [63.52, 64.32], [64.44, 65.36], [65.44, 65.68], [65.76, 65.84], [65.92, 66.72]]}, {"spk": "A", "t0": 174.39, "dur": 1.76, "words": [[0.08, 0.24], [0.28, 0.32], [0.4, 0.76], [0.8, 1.76]]}, {"spk": "I", "t0": 176.5, "dur": 1.92, "words": [[0.64, 0.8], [0.88, 0.96], [1.04, 1.92]]}, {"spk": "N", "t0": 178.77, "dur": 16.24, "words": [[0.08, 0.48], [0.56, 1.2], [1.32, 1.44], [1.48, 1.84], [1.96, 2.64], [2.68, 2.72], [2.8, 2.88], [2.96, 3.56], [3.84, 4.32], [4.36, 4.72], [4.8, 5.2], [5.28, 5.36], [5.4, 5.44], [5.52, 6.32], [6.64, 6.72], [6.8, 7.04], [7.12, 7.28], [7.4, 7.68], [8.08, 8.56], [8.68, 8.8], [8.92, 9.2], [9.24, 10.08], [10.2, 10.32], [10.4, 10.48], [10.52, 11.36], [11.44, 11.52], [11.68, 12.08], [12.16, 12.48], [12.6, 13.2], [14.0, 14.16], [14.24, 14.72], [14.8, 14.88], [14.96, 15.2], [15.28, 15.36], [15.44, 16.32]]}, {"spk": "A", "t0": 195.36, "dur": 3.2, "words": [[0.08, 1.16], [1.44, 1.52], [1.68, 2.08], [2.16, 2.24], [2.28, 2.32], [2.4, 3.2]]}, {"spk": "I", "t0": 198.91, "dur": 3.36, "words": [[0.24, 0.32], [0.4, 1.36], [1.68, 1.84], [1.92, 2.08], [2.16, 2.48], [2.56, 3.36]]}, {"spk": "N", "t0": 202.62, "dur": 73.36, "words": [[0.14, 0.16], [0.24, 0.72], [0.8, 1.28], [1.36, 1.68], [1.707, 1.733], [1.76, 1.84], [1.92, 2.56], [2.64, 2.72], [2.84, 3.36], [3.44, 3.52], [3.76, 4.24], [4.88, 5.12], [5.16, 5.2], [5.28, 5.44], [5.48, 6.0], [6.04, 6.08], [6.16, 6.88], [6.92, 6.96], [7.04, 7.76], [8.08, 8.16], [8.24, 8.32], [8.4, 8.72], [8.88, 10.4], [10.72, 10.8], [10.88, 11.36], [11.44, 11.92], [12.0, 12.16], [12.4, 12.56], [12.72, 12.96], [13.04, 13.36], [13.4, 13.44], [13.52, 14.16], [14.629, 14.64], [14.68, 14.72], [14.8, 15.2], [15.28, 15.68], [15.76, 15.84], [15.92, 16.0], [16.08, 16.56], [16.72, 16.88], [16.96, 17.6], [17.68, 18.08], [18.72, 18.8], [18.88, 19.2], [19.24, 19.28], [19.36, 20.24], [20.36, 20.48], [20.52, 20.56], [20.72, 21.04], [21.12, 21.2], [21.28, 22.16], [22.24, 22.88], [23.04, 23.2], [23.28, 23.52], [23.56, 23.6], [23.68, 24.24], [24.4, 24.8], [25.04, 25.36], [25.4, 25.44], [25.52, 25.6], [25.68, 26.08], [26.64, 26.72], [26.88, 27.2], [27.28, 27.52], [27.6, 28.32], [28.88, 29.2], [29.32, 30.0], [30.08, 30.48], [30.52, 30.72], [30.76, 30.8], [30.88, 31.44], [31.52, 31.6], [31.68, 31.84], [31.96, 32.96], [33.04, 33.08], [33.12, 33.2], [33.28, 33.36], [33.44, 33.52], [33.6, 33.92], [34.0, 34.32], [34.4, 34.72], [34.8, 35.12], [35.28, 35.44], [35.56, 36.48], [36.88, 36.96], [37.0, 37.04], [37.12, 37.28], [37.36, 37.44], [37.52, 38.48], [38.56, 39.28], [39.32, 39.36], [39.44, 39.8], [39.84, 39.88], [39.92, 40.96], [41.12, 41.36], [41.44, 41.52], [41.64, 41.76], [41.84, 42.08], [42.24, 42.56], [42.64, 42.72], [42.88, 43.2], [43.24, 43.28], [43.32, 43.36], [43.44, 44.08], [44.12, 44.16], [44.24, 44.56], [44.64, 44.68], [44.72, 44.8], [44.88, 45.28], [45.84, 46.0], [46.08, 46.48], [46.6, 46.72], [46.8, 46.96], [47.08, 47.2], [47.28, 47.52], [47.6, 48.16], [48.24, 48.4], [48.48, 49.52], [49.6, 49.64], [49.68, 49.84], [50.0, 50.24], [50.4, 50.48], [50.56, 51.36], [51.829, 51.92], [51.96, 52.0], [52.08, 53.04], [53.12, 53.2], [53.36, 53.76], [53.84, 53.88], [53.92, 53.96], [54.0, 54.48], [54.8, 55.2], [55.28, 55.76], [55.88, 56.64], [57.28, 57.36], [57.44, 57.76], [57.84, 58.08], [58.16, 58.64], [58.72, 58.88], [59.12, 59.44], [59.6, 59.76], [59.84, 60.56], [60.8, 60.88], [60.92, 61.12], [61.2, 61.76], [61.84, 62.08], [62.24, 62.56], [62.68, 62.8], [62.88, 63.04], [63.12, 63.76], [63.8, 63.84], [63.88, 63.92], [64.0, 64.4], [64.48, 65.4], [65.68, 65.84], [65.92, 66.32], [66.4, 66.8], [66.84, 66.88], [66.96, 67.44], [67.6, 68.4], [68.44, 68.48], [68.56, 68.72], [68.8, 68.88], [68.96, 70.24], [70.28, 70.72], [70.8, 70.96], [71.12, 71.28], [71.36, 71.92], [72.0, 72.48], [72.52, 72.56], [72.64, 73.44]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "27·11·1992", "dur": 7.46, "v": 0, "t_ini": 0, "dur_tot": 7.46}, {"t": 7.46, "n": "calle", "hora": "27·11·1992", "cab": ["VALLECAS, MADRID", "27 DE NOVIEMBRE DE 1992"], "dur": 5.317, "v": 0, "t_ini": 7.46, "dur_tot": 21.27}, {"t": 12.777, "n": "calle", "hora": "27·11·1992", "dur": 5.318, "v": 1, "t_ini": 7.46, "dur_tot": 21.27}, {"t": 18.095, "n": "calle", "hora": "27·11·1992", "dur": 5.318, "v": 2, "t_ini": 7.46, "dur_tot": 21.27}, {"t": 23.413, "n": "calle", "hora": "27·11·1992", "dur": 5.317, "v": 3, "t_ini": 7.46, "dur_tot": 21.27}, {"t": 28.73, "n": "patrulla", "hora": "27·11·1992", "dur": 5.665, "v": 0, "t_ini": 28.73, "dur_tot": 11.33}, {"t": 34.395, "n": "patrulla", "hora": "27·11·1992", "dur": 5.665, "v": 1, "t_ini": 28.73, "dur_tot": 11.33}, {"t": 40.06, "n": "negri_habla", "hora": "27·11·1992", "dur": 1.78, "v": 0, "t_ini": 40.06, "dur_tot": 1.78}, {"t": 41.84, "n": "calle", "hora": "27·11·1992", "dur": 1.96, "v": 0, "t_ini": 41.84, "dur_tot": 1.96}, {"t": 43.8, "n": "madre_habla", "hora": "27·11·1992", "dur": 6.82, "v": 0, "t_ini": 43.800000000000004, "dur_tot": 6.82}, {"t": 50.62, "n": "colegio", "hora": "1990", "dur": 4.618, "v": 0, "t_ini": 50.62, "dur_tot": 27.71}, {"t": 55.238, "n": "colegio", "hora": "1990", "dur": 4.619, "v": 1, "t_ini": 50.62, "dur_tot": 27.71}, {"t": 59.857, "n": "colegio", "hora": "1990", "dur": 4.618, "v": 2, "t_ini": 50.62, "dur_tot": 27.71}, {"t": 64.475, "n": "colegio", "hora": "1990", "dur": 4.618, "v": 3, "t_ini": 50.62, "dur_tot": 27.71}, {"t": 69.093, "n": "colegio", "hora": "1990", "dur": 4.619, "v": 4, "t_ini": 50.62, "dur_tot": 27.71}, {"t": 73.712, "n": "colegio", "hora": "1990", "dur": 4.618, "v": 5, "t_ini": 50.62, "dur_tot": 27.71}, {"t": 78.33, "n": "humo", "hora": "1990", "dur": 4.08, "v": 0, "t_ini": 78.33, "dur_tot": 8.16}, {"t": 82.41, "n": "humo", "hora": "1990", "dur": 4.08, "v": 1, "t_ini": 78.33, "dur_tot": 8.16}, {"t": 86.49, "n": "estef", "hora": "1990", "dur": 4.542, "v": 0, "t_ini": 86.49, "dur_tot": 18.17}, {"t": 91.032, "n": "estef", "hora": "1990", "dur": 4.543, "v": 1, "t_ini": 86.49, "dur_tot": 18.17}, {"t": 95.575, "n": "estef", "hora": "1990", "dur": 4.542, "v": 2, "t_ini": 86.49, "dur_tot": 18.17}, {"t": 100.117, "n": "estef", "hora": "1990", "dur": 4.543, "v": 3, "t_ini": 86.49, "dur_tot": 18.17}, {"t": 104.66, "n": "madre2", "dur": 2.74, "v": 0, "t_ini": 104.66, "dur_tot": 2.74}, {"t": 107.4, "n": "vela", "hora": "AGOSTO 1991", "dur": 5.117, "v": 0, "t_ini": 107.4, "dur_tot": 15.35}, {"t": 112.517, "n": "vela", "hora": "AGOSTO 1991", "dur": 5.116, "v": 1, "t_ini": 107.4, "dur_tot": 15.35}, {"t": 117.633, "n": "vela", "hora": "AGOSTO 1991", "dur": 5.117, "v": 2, "t_ini": 107.4, "dur_tot": 15.35}, {"t": 122.75, "n": "piso", "dur": 5.107, "v": 0, "t_ini": 122.75, "dur_tot": 15.32}, {"t": 127.857, "n": "piso", "dur": 5.106, "v": 1, "t_ini": 122.75, "dur_tot": 15.32}, {"t": 132.963, "n": "piso", "dur": 5.107, "v": 2, "t_ini": 122.75, "dur_tot": 15.32}, {"t": 138.07, "n": "linternas", "hora": "27·11·1992", "dur": 5.49, "v": 0, "t_ini": 138.07, "dur_tot": 21.96}, {"t": 143.56, "n": "linternas", "hora": "27·11·1992", "dur": 5.49, "v": 1, "t_ini": 138.07, "dur_tot": 21.96}, {"t": 149.05, "n": "linternas", "hora": "27·11·1992", "dur": 5.49, "v": 2, "t_ini": 138.07, "dur_tot": 21.96}, {"t": 154.54, "n": "linternas", "hora": "27·11·1992", "dur": 5.49, "v": 3, "t_ini": 138.07, "dur_tot": 21.96}, {"t": 160.03, "n": "armario", "hora": "27·11·1992", "dur": 4.737, "v": 0, "t_ini": 160.03, "dur_tot": 14.21}, {"t": 164.767, "n": "armario", "hora": "27·11·1992", "dur": 4.736, "v": 1, "t_ini": 160.03, "dur_tot": 14.21}, {"t": 169.503, "n": "armario", "hora": "27·11·1992", "dur": 4.737, "v": 2, "t_ini": 160.03, "dur_tot": 14.21}, {"t": 174.24, "n": "agente_habla", "hora": "27·11·1992", "dur": 2.16, "v": 0, "t_ini": 174.23999999999998, "dur_tot": 2.16}, {"t": 176.4, "n": "negri2", "hora": "27·11·1992", "dur": 2.37, "v": 0, "t_ini": 176.4, "dur_tot": 2.37}, {"t": 178.77, "n": "cristo", "hora": "27·11·1992", "dur": 6.59, "v": 0, "t_ini": 178.77, "dur_tot": 6.59}, {"t": 185.36, "n": "mancha", "hora": "27·11·1992", "dur": 4.925, "v": 0, "t_ini": 185.36, "dur_tot": 9.85}, {"t": 190.285, "n": "mancha", "hora": "27·11·1992", "dur": 4.925, "v": 1, "t_ini": 185.36, "dur_tot": 9.85}, {"t": 195.21, "n": "agente2", "hora": "27·11·1992", "dur": 3.6, "v": 0, "t_ini": 195.21, "dur_tot": 3.6}, {"t": 198.81, "n": "negri3", "hora": "27·11·1992", "dur": 3.81, "v": 0, "t_ini": 198.81, "dur_tot": 3.81}, {"t": 202.62, "n": "informe", "dur": 4.783, "v": 0, "t_ini": 202.62, "dur_tot": 14.35}, {"t": 207.403, "n": "informe", "dur": 4.784, "v": 1, "t_ini": 202.62, "dur_tot": 14.35}, {"t": 212.187, "n": "informe", "dur": 4.783, "v": 2, "t_ini": 202.62, "dur_tot": 14.35}, {"t": 216.97, "n": "vela", "quemada": 1, "hora": "1 NOV", "dur": 4.827, "v": 0, "t_ini": 216.97, "dur_tot": 14.48}, {"t": 221.797, "n": "vela", "quemada": 1, "hora": "1 NOV", "dur": 4.826, "v": 1, "t_ini": 216.97, "dur_tot": 14.48}, {"t": 226.623, "n": "vela", "quemada": 1, "hora": "1 NOV", "dur": 4.827, "v": 2, "t_ini": 216.97, "dur_tot": 14.48}, {"t": 231.45, "n": "tv", "dur": 4.24, "v": 0, "t_ini": 231.45, "dur_tot": 8.48}, {"t": 235.69, "n": "tv", "dur": 4.24, "v": 1, "t_ini": 231.45, "dur_tot": 8.48}, {"t": 239.93, "n": "piedra", "hora": "2017", "dur": 4.756, "v": 0, "t_ini": 239.93, "dur_tot": 14.269}, {"t": 244.686, "n": "piedra", "hora": "2017", "dur": 4.757, "v": 1, "t_ini": 239.93, "dur_tot": 14.269}, {"t": 249.443, "n": "piedra", "hora": "2017", "dur": 4.756, "v": 2, "t_ini": 239.93, "dur_tot": 14.269}, {"t": 254.199, "n": "armario", "dur": 4.496, "v": 0, "t_ini": 254.199, "dur_tot": 8.991}, {"t": 258.695, "n": "armario", "dur": 4.495, "v": 1, "t_ini": 254.199, "dur_tot": 8.991}, {"t": 263.19, "n": "final", "cab": ["VALLECAS, MADRID", "1992"], "dur": 4.88, "v": 0, "t_ini": 263.19, "dur_tot": 14.64}, {"t": 268.07, "n": "final", "dur": 4.88, "v": 1, "t_ini": 263.19, "dur_tot": 14.64}, {"t": 272.95, "n": "final", "dur": 4.88, "v": 2, "t_ini": 263.19, "dur_tot": 14.64}], "subs": [{"t0": 0.38, "t1": 1.94, "txt": "CUATRO POLICÍAS ENTRARON", "key": "POLICÍAS"}, {"t0": 1.94, "t1": 2.5, "txt": "A UN PISO", "key": ""}, {"t0": 2.5, "t1": 3.58, "txt": "DE MADRID,", "key": "MADRID"}, {"t0": 3.58, "t1": 4.62, "txt": "Y ESCRIBIERON QUE", "key": "ESCRIBIERON"}, {"t0": 4.62, "t1": 5.98, "txt": "NO PUDIERON EXPLICAR", "key": "PUDIERON"}, {"t0": 5.98, "t1": 7.09, "txt": "LO QUE VIERON.", "key": "VIERON"}, {"t0": 7.78, "t1": 9.3, "txt": "BARRIO DE VALLECAS,", "key": "VALLECAS"}, {"t0": 9.3, "t1": 10.42, "txt": "MADRID.", "key": "MADRID"}, {"t0": 10.42, "t1": 11.94, "txt": "MADRUGADA DEL VEINTISIETE", "key": "VEINTISIETE"}, {"t0": 11.94, "t1": 12.9, "txt": "DE NOVIEMBRE DE", "key": "NOVIEMBRE"}, {"t0": 12.9, "t1": 14.38, "txt": "MIL NOVECIENTOS NOVENTA", "key": "NOVECIENTOS"}, {"t0": 14.38, "t1": 15.46, "txt": "Y DOS.", "key": ""}, {"t0": 15.46, "t1": 16.1, "txt": "EN LA CALLE", "key": "CALLE"}, {"t0": 16.1, "t1": 16.94, "txt": "LUIS MARÍN,", "key": "MARÍN"}, {"t0": 16.94, "t1": 18.1, "txt": "NÚMERO OCHO,", "key": "NÚMERO"}, {"t0": 18.1, "t1": 19.38, "txt": "UNA FAMILIA ENTERA", "key": "FAMILIA"}, {"t0": 19.38, "t1": 20.1, "txt": "ESPERA EN LA", "key": "ESPERA"}, {"t0": 20.1, "t1": 20.82, "txt": "CALLE,", "key": "CALLE"}, {"t0": 20.82, "t1": 22.5, "txt": "BAJO LA LLUVIA.", "key": "LLUVIA"}, {"t0": 22.5, "t1": 23.06, "txt": "ES UN PISO", "key": ""}, {"t0": 23.06, "t1": 23.94, "txt": "PEQUEÑO DE UN", "key": "PEQUEÑO"}, {"t0": 23.94, "t1": 25.46, "txt": "BARRIO OBRERO.", "key": "BARRIO"}, {"t0": 25.46, "t1": 26.42, "txt": "NO QUIEREN VOLVER", "key": "QUIEREN"}, {"t0": 26.42, "t1": 26.98, "txt": "A ENTRAR A", "key": "ENTRAR"}, {"t0": 26.98, "t1": 28.78, "txt": "SU PROPIO PISO.", "key": "PROPIO"}, {"t0": 28.78, "t1": 30.3, "txt": "LLEGA LA PATRULLA.", "key": "PATRULLA"}, {"t0": 30.3, "t1": 30.9, "txt": "LA DIRIGE EL", "key": "DIRIGE"}, {"t0": 30.9, "t1": 32.42, "txt": "INSPECTOR JEFE JOSÉ", "key": "INSPECTOR"}, {"t0": 32.42, "t1": 33.5, "txt": "PEDRO NEGRI,", "key": "PEDRO"}, {"t0": 33.5, "t1": 34.42, "txt": "CON TRES AGENTES", "key": "AGENTES"}, {"t0": 34.42, "t1": 35.38, "txt": "MÁS.", "key": ""}, {"t0": 35.38, "t1": 36.42, "txt": "UN POLICÍA CON", "key": "POLICÍA"}, {"t0": 36.42, "t1": 37.78, "txt": "AÑOS DE OFICIO,", "key": "OFICIO"}, {"t0": 37.78, "t1": 38.74, "txt": "QUE NO CREÍA", "key": "CREÍA"}, {"t0": 38.74, "t1": 40.281, "txt": "EN FANTASMAS.", "key": "FANTASMAS"}, {"t0": 40.281, "t1": 41.48, "txt": "—¿QUÉ PASA AQUÍ?", "key": ""}, {"t0": 42.0, "t1": 44.03, "txt": "PREGUNTA EL INSPECTOR.", "key": "INSPECTOR"}, {"t0": 44.03, "t1": 44.91, "txt": "—HAY ALGO DENTRO", "key": "DENTRO"}, {"t0": 44.91, "t1": 46.11, "txt": "DE LA CASA.", "key": ""}, {"t0": 46.11, "t1": 47.07, "txt": "LOS CRUCIFIJOS SE", "key": "CRUCIFIJOS"}, {"t0": 47.07, "t1": 48.11, "txt": "MUEVEN…", "key": "MUEVEN"}, {"t0": 48.11, "t1": 48.87, "txt": "Y HEMOS VISTO", "key": "HEMOS"}, {"t0": 48.87, "t1": 49.47, "txt": "UNA FIGURA EN", "key": "FIGURA"}, {"t0": 49.47, "t1": 50.7, "txt": "EL PASILLO.", "key": "PASILLO"}, {"t0": 50.7, "t1": 51.74, "txt": "PARA ENTENDER ESA", "key": "ENTENDER"}, {"t0": 51.74, "t1": 52.98, "txt": "NOCHE HAY QUE", "key": "NOCHE"}, {"t0": 52.98, "t1": 54.78, "txt": "VOLVER ATRÁS.", "key": "VOLVER"}, {"t0": 54.78, "t1": 55.98, "txt": "EN MIL NOVECIENTOS", "key": "NOVECIENTOS"}, {"t0": 55.98, "t1": 56.94, "txt": "NOVENTA,", "key": "NOVENTA"}, {"t0": 56.94, "t1": 59.18, "txt": "ESTEFANÍA GUTIÉRREZ LÁZARO,", "key": "ESTEFANÍA"}, {"t0": 59.18, "t1": 60.22, "txt": "UNA ADOLESCENTE DE", "key": "ADOLESCENTE"}, {"t0": 60.22, "t1": 61.26, "txt": "ESE PISO,", "key": ""}, {"t0": 61.26, "t1": 61.82, "txt": "JUGÓ A LA", "key": ""}, {"t0": 61.82, "t1": 62.78, "txt": "OUIJA CON DOS", "key": "OUIJA"}, {"t0": 62.78, "t1": 63.58, "txt": "AMIGAS EN SU", "key": "AMIGAS"}, {"t0": 63.58, "t1": 64.94, "txt": "COLEGIO.", "key": "COLEGIO"}, {"t0": 64.94, "t1": 65.66, "txt": "EN UN RINCÓN", "key": "RINCÓN"}, {"t0": 65.66, "t1": 66.7, "txt": "DEL COLEGIO,", "key": "COLEGIO"}, {"t0": 66.7, "t1": 68.087, "txt": "LAS TRES CHICAS,", "key": "CHICAS"}, {"t0": 68.087, "t1": 68.86, "txt": "CON LOS DEDOS", "key": "DEDOS"}, {"t0": 68.86, "t1": 70.353, "txt": "SOBRE EL VASO.", "key": "SOBRE"}, {"t0": 70.353, "t1": 71.42, "txt": "QUERÍAN CONTACTAR A", "key": "CONTACTAR"}, {"t0": 71.42, "t1": 71.98, "txt": "UN CHICO QUE", "key": "CHICO"}, {"t0": 71.98, "t1": 72.74, "txt": "HABÍA MUERTO EN", "key": "MUERTO"}, {"t0": 72.74, "t1": 73.62, "txt": "UN ACCIDENTE DE", "key": "ACCIDENTE"}, {"t0": 73.62, "t1": 74.9, "txt": "MOTO.", "key": ""}, {"t0": 74.9, "t1": 75.82, "txt": "SEGÚN CONTARON SUS", "key": "CONTARON"}, {"t0": 75.82, "t1": 76.727, "txt": "AMIGAS,", "key": "AMIGAS"}, {"t0": 76.727, "t1": 77.62, "txt": "UN PROFESOR LAS", "key": "PROFESOR"}, {"t0": 77.62, "t1": 79.02, "txt": "DESCUBRIÓ Y ROMPIÓ", "key": "DESCUBRIÓ"}, {"t0": 79.02, "t1": 80.273, "txt": "EL TABLERO.", "key": "TABLERO"}, {"t0": 80.273, "t1": 80.94, "txt": "Y DIJERON QUE", "key": "DIJERON"}, {"t0": 80.94, "t1": 81.9, "txt": "DE LA TABLA", "key": "TABLA"}, {"t0": 81.9, "t1": 82.78, "txt": "SALIÓ UN HUMO", "key": "SALIÓ"}, {"t0": 82.78, "t1": 84.06, "txt": "OSCURO QUE ESTEFANÍA", "key": "ESTEFANÍA"}, {"t0": 84.06, "t1": 84.94, "txt": "RESPIRÓ POR LA", "key": "RESPIRÓ"}, {"t0": 84.94, "t1": 86.54, "txt": "NARIZ.", "key": "NARIZ"}, {"t0": 86.54, "t1": 87.58, "txt": "DESDE ESE DÍA,", "key": "DESDE"}, {"t0": 87.58, "t1": 89.18, "txt": "SEGÚN SU FAMILIA,", "key": "FAMILIA"}, {"t0": 89.18, "t1": 90.22, "txt": "NADA VOLVIÓ A", "key": "VOLVIÓ"}, {"t0": 90.22, "t1": 91.66, "txt": "SER IGUAL.", "key": "IGUAL"}, {"t0": 91.66, "t1": 93.82, "txt": "ESTEFANÍA TENÍA CONVULSIONES,", "key": "CONVULSIONES"}, {"t0": 93.82, "t1": 95.02, "txt": "VEÍA FIGURAS,", "key": "FIGURAS"}, {"t0": 95.02, "t1": 96.22, "txt": "OÍA VOCES,", "key": "VOCES"}, {"t0": 96.22, "t1": 98.22, "txt": "NO PODÍA DORMIR.", "key": "DORMIR"}, {"t0": 98.22, "t1": 99.18, "txt": "LOS MÉDICOS NO", "key": "MÉDICOS"}, {"t0": 99.18, "t1": 100.46, "txt": "ENCONTRARON UNA CAUSA", "key": "ENCONTRARON"}, {"t0": 100.46, "t1": 101.58, "txt": "CLARA.", "key": "CLARA"}, {"t0": 101.58, "t1": 102.22, "txt": "SU MADRE LO", "key": "MADRE"}, {"t0": 102.22, "t1": 103.5, "txt": "REPETÍA UNA Y", "key": "REPETÍA"}, {"t0": 103.5, "t1": 104.97, "txt": "OTRA VEZ:", "key": ""}, {"t0": 104.97, "t1": 105.65, "txt": "—MI HIJA HA", "key": ""}, {"t0": 105.65, "t1": 107.04, "txt": "SIDO POSEÍDA.", "key": "POSEÍDA"}, {"t0": 107.547, "t1": 108.28, "txt": "EN AGOSTO DE", "key": "AGOSTO"}, {"t0": 108.28, "t1": 109.64, "txt": "MIL NOVECIENTOS NOVENTA", "key": "NOVECIENTOS"}, {"t0": 109.64, "t1": 110.6, "txt": "Y UNO LA", "key": ""}, {"t0": 110.6, "t1": 111.6, "txt": "LLEVARON DE URGENCIA", "key": "LLEVARON"}, {"t0": 111.6, "t1": 112.68, "txt": "AL HOSPITAL GREGORIO", "key": "HOSPITAL"}, {"t0": 112.68, "t1": 114.12, "txt": "MARAÑÓN.", "key": "MARAÑÓN"}, {"t0": 114.12, "t1": 115.08, "txt": "MURIÓ ESA MISMA", "key": "MURIÓ"}, {"t0": 115.08, "t1": 115.63, "txt": "NOCHE.", "key": "NOCHE"}, {"t0": 116.12, "t1": 117.32, "txt": "EL INFORME FORENSE", "key": "INFORME"}, {"t0": 117.32, "t1": 117.88, "txt": "HABLÓ DE UNA", "key": "HABLÓ"}, {"t0": 117.88, "t1": 119.08, "txt": "MUERTE SÚBITA Y", "key": "MUERTE"}, {"t0": 119.08, "t1": 120.11, "txt": "SOSPECHOSA.", "key": "SOSPECHOSA"}, {"t0": 120.6, "t1": 121.48, "txt": "ERA APENAS UNA", "key": "APENAS"}, {"t0": 121.48, "t1": 122.8, "txt": "ADOLESCENTE.", "key": "ADOLESCENTE"}, {"t0": 122.8, "t1": 123.4, "txt": "PERO SEGÚN LA", "key": "SEGÚN"}, {"t0": 123.4, "t1": 124.56, "txt": "FAMILIA,", "key": "FAMILIA"}, {"t0": 124.56, "t1": 125.32, "txt": "DESPUÉS DE SU", "key": "DESPUÉS"}, {"t0": 125.32, "t1": 126.12, "txt": "PARTIDA,", "key": "PARTIDA"}, {"t0": 126.12, "t1": 127.55, "txt": "EL PISO EMPEORÓ.", "key": "EMPEORÓ"}, {"t0": 128.04, "t1": 128.84, "txt": "PUERTAS QUE SE", "key": "PUERTAS"}, {"t0": 128.84, "t1": 130.12, "txt": "ABRÍAN SOLAS.", "key": "ABRÍAN"}, {"t0": 130.12, "t1": 130.84, "txt": "GOLPES EN LA", "key": "GOLPES"}, {"t0": 130.84, "t1": 131.8, "txt": "TERRAZA.", "key": "TERRAZA"}, {"t0": 131.8, "t1": 133.63, "txt": "CRUCIFIJOS ARRANCADOS.", "key": "CRUCIFIJOS"}, {"t0": 134.04, "t1": 134.92, "txt": "Y UNA SOMBRA", "key": "SOMBRA"}, {"t0": 134.92, "t1": 135.72, "txt": "GRANDE EN EL", "key": "GRANDE"}, {"t0": 135.72, "t1": 136.84, "txt": "PASILLO,", "key": "PASILLO"}, {"t0": 136.84, "t1": 138.12, "txt": "MIRÁNDOLOS.", "key": "MIRÁNDOLOS"}, {"t0": 138.12, "t1": 139.04, "txt": "POR ESO,", "key": ""}, {"t0": 139.04, "t1": 140.16, "txt": "ESA MADRUGADA,", "key": "MADRUGADA"}, {"t0": 140.16, "t1": 140.84, "txt": "LLAMARON A LA", "key": "LLAMARON"}, {"t0": 140.84, "t1": 141.88, "txt": "POLICÍA.", "key": "POLICÍA"}, {"t0": 141.88, "t1": 143.16, "txt": "LOS AGENTES ENTRAN", "key": "AGENTES"}, {"t0": 143.16, "t1": 144.76, "txt": "CON SUS LINTERNAS.", "key": "LINTERNAS"}, {"t0": 144.76, "t1": 145.96, "txt": "AFUERA SIGUE LA", "key": "AFUERA"}, {"t0": 145.96, "t1": 147.12, "txt": "LLUVIA.", "key": "LLUVIA"}, {"t0": 147.12, "t1": 148.12, "txt": "ADENTRO,", "key": "ADENTRO"}, {"t0": 148.12, "t1": 148.92, "txt": "EL PISO ESTÁ", "key": ""}, {"t0": 148.92, "t1": 150.44, "txt": "EN SILENCIO.", "key": "SILENCIO"}, {"t0": 150.44, "t1": 151.8, "txt": "REVISAN LA SALA,", "key": "REVISAN"}, {"t0": 151.8, "t1": 152.8, "txt": "LOS CUARTOS,", "key": "CUARTOS"}, {"t0": 152.8, "t1": 153.63, "txt": "LA COCINA.", "key": "COCINA"}, {"t0": 154.12, "t1": 155.08, "txt": "NADA.", "key": ""}, {"t0": 155.08, "t1": 156.84, "txt": "SEGÚN CONTARON DESPUÉS,", "key": "CONTARON"}, {"t0": 156.84, "t1": 158.413, "txt": "ALGUNOS AGENTES PREFIRIERON", "key": "PREFIRIERON"}, {"t0": 158.413, "t1": 159.48, "txt": "QUEDARSE FUERA DEL", "key": "QUEDARSE"}, {"t0": 159.48, "t1": 160.51, "txt": "EDIFICIO.", "key": "EDIFICIO"}, {"t0": 160.51, "t1": 161.8, "txt": "Y ENTONCES,", "key": "ENTONCES"}, {"t0": 161.8, "t1": 163.16, "txt": "EN UN CUARTO,", "key": "CUARTO"}, {"t0": 163.16, "t1": 163.8, "txt": "LA PUERTA DE", "key": "PUERTA"}, {"t0": 163.8, "t1": 164.52, "txt": "UN ARMARIO QUE", "key": "ARMARIO"}, {"t0": 164.52, "t1": 167.0, "txt": "ESTABA PERFECTAMENTE CERRADA", "key": "PERFECTAMENTE"}, {"t0": 167.0, "t1": 167.6, "txt": "SE ABRE DE", "key": ""}, {"t0": 167.6, "t1": 168.48, "txt": "GOLPE.", "key": "GOLPE"}, {"t0": 168.48, "t1": 169.48, "txt": "SOLA.", "key": ""}, {"t0": 169.48, "t1": 170.2, "txt": "DE UNA FORMA", "key": "FORMA"}, {"t0": 170.2, "t1": 171.84, "txt": "BRUSCA Y TOTALMENTE", "key": "TOTALMENTE"}, {"t0": 171.84, "t1": 172.84, "txt": "ANTINATURAL,", "key": "ANTINATURAL"}, {"t0": 172.84, "t1": 174.47, "txt": "SEGÚN LOS AGENTES.", "key": "AGENTES"}, {"t0": 174.47, "t1": 175.19, "txt": "—¿LO HA VISTO,", "key": "VISTO"}, {"t0": 175.19, "t1": 176.3, "txt": "INSPECTOR?", "key": "INSPECTOR"}, {"t0": 177.14, "t1": 178.85, "txt": "—LO HE VISTO.", "key": "VISTO"}, {"t0": 178.85, "t1": 180.25, "txt": "DESPUÉS ENCUENTRAN UN", "key": "ENCUENTRAN"}, {"t0": 180.25, "t1": 181.57, "txt": "CRISTO DESPRENDIDO DE", "key": "DESPRENDIDO"}, {"t0": 181.57, "t1": 182.61, "txt": "SU CRUZ.", "key": ""}, {"t0": 182.61, "t1": 184.05, "txt": "ESCUCHAN GOLPES FUERTES", "key": "ESCUCHAN"}, {"t0": 184.05, "t1": 185.41, "txt": "EN LA TERRAZA.", "key": "TERRAZA"}, {"t0": 185.41, "t1": 186.17, "txt": "Y SOBRE UNA", "key": "SOBRE"}, {"t0": 186.17, "t1": 187.69, "txt": "MESA APARECE UNA", "key": "APARECE"}, {"t0": 187.69, "t1": 188.97, "txt": "MANCHA MARRÓN,", "key": "MANCHA"}, {"t0": 188.97, "t1": 190.21, "txt": "COMO DE BABA,", "key": ""}, {"t0": 190.21, "t1": 191.37, "txt": "QUE NADIE SUPO", "key": "NADIE"}, {"t0": 191.37, "t1": 192.12, "txt": "EXPLICAR.", "key": "EXPLICAR"}, {"t0": 192.77, "t1": 193.73, "txt": "LOS AGENTES SE", "key": "AGENTES"}, {"t0": 193.73, "t1": 195.44, "txt": "MIRAN EN SILENCIO.", "key": "SILENCIO"}, {"t0": 195.44, "t1": 196.8, "txt": "—INSPECTOR…", "key": "INSPECTOR"}, {"t0": 196.8, "t1": 197.64, "txt": "¿QUÉ PONEMOS EN", "key": "PONEMOS"}, {"t0": 197.64, "t1": 198.71, "txt": "EL INFORME?", "key": "INFORME"}, {"t0": 199.15, "t1": 200.59, "txt": "—LA VERDAD.", "key": "VERDAD"}, {"t0": 200.59, "t1": 201.47, "txt": "LO QUE HEMOS", "key": "HEMOS"}, {"t0": 201.47, "t1": 202.76, "txt": "VISTO.", "key": "VISTO"}, {"t0": 202.76, "t1": 203.98, "txt": "EL INSPECTOR NEGRI", "key": "INSPECTOR"}, {"t0": 203.98, "t1": 204.54, "txt": "VOLVIÓ A LA", "key": "VOLVIÓ"}, {"t0": 204.54, "t1": 206.06, "txt": "COMISARÍA Y ESCRIBIÓ", "key": "COMISARÍA"}, {"t0": 206.06, "t1": 207.01, "txt": "SU INFORME.", "key": "INFORME"}, {"t0": 207.5, "t1": 208.1, "txt": "HABLÓ DE UNA", "key": "HABLÓ"}, {"t0": 208.1, "t1": 209.54, "txt": "SITUACIÓN DE MISTERIO", "key": "SITUACIÓN"}, {"t0": 209.54, "t1": 210.7, "txt": "Y RAREZA,", "key": "RAREZA"}, {"t0": 210.7, "t1": 211.5, "txt": "Y DE HECHOS", "key": "HECHOS"}, {"t0": 211.5, "t1": 213.34, "txt": "INEXPLICABLES.", "key": "INEXPLICABLES"}, {"t0": 213.34, "t1": 214.62, "txt": "UN DOCUMENTO OFICIAL", "key": "DOCUMENTO"}, {"t0": 214.62, "t1": 215.66, "txt": "QUE NO TIENE", "key": "TIENE"}, {"t0": 215.66, "t1": 217.249, "txt": "IGUAL EN ESPAÑA.", "key": "ESPAÑA"}, {"t0": 217.249, "t1": 217.9, "txt": "Y LA FAMILIA", "key": "FAMILIA"}, {"t0": 217.9, "t1": 218.7, "txt": "CONTÓ QUE LAS", "key": "CONTÓ"}, {"t0": 218.7, "t1": 220.3, "txt": "COSAS NO TERMINARON", "key": "TERMINARON"}, {"t0": 220.3, "t1": 220.85, "txt": "AHÍ.", "key": ""}, {"t0": 221.34, "t1": 221.98, "txt": "UN PRIMERO DE", "key": "PRIMERO"}, {"t0": 221.98, "t1": 222.98, "txt": "NOVIEMBRE,", "key": "NOVIEMBRE"}, {"t0": 222.98, "t1": 223.74, "txt": "DÍA DE TODOS", "key": "TODOS"}, {"t0": 223.74, "t1": 224.86, "txt": "LOS SANTOS,", "key": "SANTOS"}, {"t0": 224.86, "t1": 226.18, "txt": "ENCONTRARON UNA FOTO", "key": "ENCONTRARON"}, {"t0": 226.18, "t1": 227.66, "txt": "DE ESTEFANÍA QUEMADA", "key": "ESTEFANÍA"}, {"t0": 227.66, "t1": 228.3, "txt": "SOLO EN LA", "key": ""}, {"t0": 228.3, "t1": 228.85, "txt": "CARA.", "key": ""}, {"t0": 229.26, "t1": 230.22, "txt": "EL MARCO ESTABA", "key": "ESTABA"}, {"t0": 230.22, "t1": 231.09, "txt": "INTACTO.", "key": "INTACTO"}, {"t0": 231.5, "t1": 232.7, "txt": "AÑOS DESPUÉS,", "key": "DESPUÉS"}, {"t0": 232.7, "t1": 233.5, "txt": "NEGRI DIJO EN", "key": "NEGRI"}, {"t0": 233.5, "t1": 234.58, "txt": "TELEVISIÓN QUE ERA", "key": "TELEVISIÓN"}, {"t0": 234.58, "t1": 235.66, "txt": "ESCÉPTICO,", "key": "ESCÉPTICO"}, {"t0": 235.66, "t1": 236.06, "txt": "Y QUE LO", "key": ""}, {"t0": 236.06, "t1": 237.02, "txt": "DEL ARMARIO PODÍA", "key": "ARMARIO"}, {"t0": 237.02, "t1": 238.18, "txt": "TENER VEINTE MIL", "key": "VEINTE"}, {"t0": 238.18, "t1": 239.5, "txt": "EXPLICACIONES.", "key": "EXPLICACIONES"}, {"t0": 239.5, "t1": 239.98, "txt": "Y EN DOS", "key": ""}, {"t0": 239.98, "t1": 241.18, "txt": "MIL DIECISIETE,", "key": "DIECISIETE"}, {"t0": 241.18, "t1": 241.94, "txt": "RICARDO,", "key": "RICARDO"}, {"t0": 241.94, "t1": 242.54, "txt": "UN HERMANO DE", "key": "HERMANO"}, {"t0": 242.54, "t1": 243.74, "txt": "ESTEFANÍA,", "key": "ESTEFANÍA"}, {"t0": 243.74, "t1": 244.46, "txt": "CONTÓ QUE ESA", "key": "CONTÓ"}, {"t0": 244.46, "t1": 245.5, "txt": "NOCHE TIRÓ UNA", "key": "NOCHE"}, {"t0": 245.5, "t1": 246.06, "txt": "PIEDRA A LA", "key": "PIEDRA"}, {"t0": 246.06, "t1": 246.74, "txt": "TERRAZA,", "key": "TERRAZA"}, {"t0": 246.74, "t1": 247.34, "txt": "A PEDIDO DE", "key": "PEDIDO"}, {"t0": 247.34, "t1": 248.05, "txt": "SU MADRE.", "key": "MADRE"}, {"t0": 248.46, "t1": 249.42, "txt": "SUS HERMANOS CREEN", "key": "HERMANOS"}, {"t0": 249.42, "t1": 250.22, "txt": "QUE ELLA TENÍA", "key": "TENÍA"}, {"t0": 250.22, "t1": 252.22, "txt": "EPILEPSIA SIN DIAGNOSTICAR,", "key": "DIAGNOSTICAR"}, {"t0": 252.22, "t1": 253.02, "txt": "Y QUE TODO", "key": ""}, {"t0": 253.02, "t1": 254.449, "txt": "FUE PSICOLÓGICO.", "key": "PSICOLÓGICO"}, {"t0": 254.449, "t1": 255.74, "txt": "PERO EL ARMARIO,", "key": "ARMARIO"}, {"t0": 255.74, "t1": 256.54, "txt": "EL CRISTO Y", "key": "CRISTO"}, {"t0": 256.54, "t1": 257.9, "txt": "LA MANCHA NUNCA", "key": "MANCHA"}, {"t0": 257.9, "t1": 259.41, "txt": "TUVIERON EXPLICACIÓN.", "key": "EXPLICACIÓN"}, {"t0": 259.9, "t1": 260.78, "txt": "SU HERMANA SIGUE", "key": "HERMANA"}, {"t0": 260.78, "t1": 262.22, "txt": "DICIENDO QUE TODO", "key": "DICIENDO"}, {"t0": 262.22, "t1": 263.42, "txt": "FUE REAL.", "key": ""}, {"t0": 263.42, "t1": 264.46, "txt": "Y AQUEL INFORME", "key": "INFORME"}, {"t0": 264.46, "t1": 265.5, "txt": "SIGUE SIENDO EL", "key": "SIENDO"}, {"t0": 265.5, "t1": 266.5, "txt": "MÁS EXTRAÑO DE", "key": "EXTRAÑO"}, {"t0": 266.5, "t1": 268.3, "txt": "LA POLICÍA ESPAÑOLA.", "key": "ESPAÑOLA"}, {"t0": 268.3, "t1": 269.46, "txt": "ESTA HISTORIA INSPIRÓ", "key": "HISTORIA"}, {"t0": 269.46, "t1": 271.06, "txt": "LA PELÍCULA VERÓNICA,", "key": "PELÍCULA"}, {"t0": 271.06, "t1": 271.58, "txt": "EN DOS MIL", "key": ""}, {"t0": 271.58, "t1": 272.9, "txt": "DIECISIETE.", "key": "DIECISIETE"}, {"t0": 272.9, "t1": 273.98, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 273.98, "t1": 275.26, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 275.26, "t1": 276.21, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
  const OFF = 0;
  // ---------------- PERSONAJE CARICATURA ----------------
  function personaje({ piel = '#f2c4a0', pelo = '#3a2216', ojos = '#6b4226', adulto = false, ropa = '#8fb6e0', peinado = 'coletas', gorra = false, lentes = false, bigote = false, liso = false } = {}) {
    const g = new THREE.Group(), cab = new THREE.Group(); g.add(cab);
    const R = adulto ? 0.25 : 0.3;                       // cabeza grande tipo película animada
    const texPiel = lienzo(512, 256, (c, w, h) => {
      c.fillStyle = piel; c.fillRect(0, 0, w, h);
      for (const u of [0.25 - 0.075, 0.25 + 0.075]) {      // mejillas sonrosadas (frente de la esfera = u 0.25)
        const gr = c.createRadialGradient(u * w, h * 0.56, 0, u * w, h * 0.56, w * 0.05);
        gr.addColorStop(0, 'rgba(235,110,110,0.55)'); gr.addColorStop(1, 'rgba(235,110,110,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      }
      for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(120,60,40,${rnd() * 0.04})`; c.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); }
    });
    const matPiel = fis({ map: texPiel, roughness: 0.48, sheen: 0.6, sheenColor: new THREE.Color('#ff9a8a'), sheenRoughness: 0.5,
      clearcoat: 0.08, clearcoatRoughness: 0.6 });
    const craneo = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), matPiel);
    craneo.scale.set(1, adulto ? 1.12 : 1.02, 0.96); craneo.castShadow = true; cab.add(craneo);
    const menton = new THREE.Mesh(new THREE.SphereGeometry(R * 0.62, 64, 48), matPiel);
    menton.position.set(0, -R * 0.42, R * 0.22); menton.scale.set(1.05, 0.8, 0.9); cab.add(menton);
    // orejas
    for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(R * 0.2, 32, 24), matPiel);
      o.position.set(s * R * 0.97, -R * 0.05, 0); o.scale.set(0.45, 1, 0.75); cab.add(o); }
    // nariz
    const nariz = new THREE.Mesh(new THREE.SphereGeometry(R * 0.1, 40, 30), matPiel);
    nariz.position.set(0, -R * 0.12, R * 0.97); nariz.scale.set(1.1, 0.9, 0.9); cab.add(nariz);
    // ojos grandes con iris pintado, brillo y córnea
    const texIris = lienzo(64, 256, (c, w, h) => {          // casquete: arriba = centro (pupila), abajo = borde del iris
      const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#020101'); gr.addColorStop(0.42, '#050302'); gr.addColorStop(0.47, '#24140a'); gr.addColorStop(0.6, ojos);
      gr.addColorStop(0.85, ojos); gr.addColorStop(0.95, '#120a05'); gr.addColorStop(1, '#0a0503');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,210,150,${Math.random() * 0.18})`; c.fillRect(Math.random() * w, h * (0.5 + Math.random() * 0.4), 1, 6 + Math.random() * 14); }
    });
    const ojosG = [], parpados = [], cejas = [];
    for (const s of [-1, 1]) {
      const og = new THREE.Group(); og.position.set(s * R * 0.36, R * 0.1, R * 0.74); cab.add(og);
      const bola = new THREE.Mesh(new THREE.SphereGeometry(R * 0.24, 64, 48), fis({ color: '#fbfaf7', roughness: 0.3 }));
      const giro = new THREE.Group(); giro.add(bola); og.add(giro); og.userData.giro = giro;
      const iris = new THREE.Mesh(new THREE.SphereGeometry(R * 0.243, 48, 24, 0, Math.PI * 2, 0, 0.62), new THREE.MeshPhysicalMaterial({ map: texIris, roughness: 0.25 }));
      iris.rotation.x = Math.PI / 2; giro.add(iris);
      const cornea = new THREE.Mesh(new THREE.SphereGeometry(R * 0.245, 48, 32), fis({ color: '#ffffff', transparent: true, opacity: 0.12,
        roughness: 0.02, clearcoat: 1, transmission: 0 }));
      og.add(cornea);
      const brillo = new THREE.Mesh(new THREE.SphereGeometry(R * 0.035, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
      brillo.position.set(R * 0.07, R * 0.08, R * 0.23); og.add(brillo);
      const brillo2 = brillo.clone(); brillo2.scale.setScalar(0.45); brillo2.position.set(-R * 0.06, -R * 0.06, R * 0.235); og.add(brillo2);
      // párpado superior: media esfera de piel que baja al parpadear
      const pg = new THREE.Group(); og.add(pg);
      const par = new THREE.Mesh(new THREE.SphereGeometry(R * 0.26, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), matPiel);
      pg.add(par); pg.rotation.x = -1.0; parpados.push(pg);
      // pestañas
      const pest = new THREE.Mesh(new THREE.TorusGeometry(R * 0.255, R * 0.018, 8, 40, Math.PI), fis({ color: '#140a06', roughness: 0.6 }));
      pest.rotation.z = 0; pest.position.z = 0; pg.add(pest); pest.rotation.x = Math.PI / 2; pest.rotation.z = Math.PI;
      ojosG.push(og);
      // ceja
      const ceja = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.035, R * 0.28, 8, 16), fis({ color: pelo, roughness: 0.8 }));
      ceja.rotation.z = Math.PI / 2; const cg = new THREE.Group(); cg.add(ceja); cg.position.set(s * R * 0.36, R * 0.42, R * 0.86);
      cg.userData.s = s; cab.add(cg); cejas.push(cg);
    }
    // boca: interior oscuro + dientes + lengua + labios; abrir() la abre
    const boca = new THREE.Group(); boca.position.set(0, -R * 0.42, R * 0.9); cab.add(boca);
    const interior = new THREE.Mesh(new THREE.SphereGeometry(R * 0.16, 48, 32), fis({ color: '#3a0d10', roughness: 0.7 }));
    interior.scale.set(1.2, 0.1, 0.35); boca.add(interior);
    const dientes = new THREE.Mesh(new THREE.SphereGeometry(R * 0.12, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), fis({ color: '#fbf6ee', roughness: 0.3 }));
    dientes.scale.set(1.25, 0.35, 0.3); dientes.rotation.x = Math.PI; boca.add(dientes);
    const lengua = new THREE.Mesh(new THREE.SphereGeometry(R * 0.09, 32, 16), fis({ color: '#c8565c', roughness: 0.5 }));
    lengua.scale.set(1.3, 0.45, 0.6); boca.add(lengua);
    const labio = new THREE.Mesh(new THREE.TorusGeometry(R * 0.17, R * 0.03, 16, 48), fis({ color: '#c97a72', roughness: 0.45, sheen: 0.5, sheenColor: new THREE.Color('#ffb0a0') }));
    labio.scale.set(1.15, 0.1, 0.6); boca.add(labio);
    const abrir = (a, ancho = 1) => {                     // a: 0 cerrada … 1 bien abierta (grito)
      const y = 0.08 + a * 0.95; interior.scale.set(1.15 * ancho, y, 0.35); labio.scale.set(1.12 * ancho, 0.1 + a * 0.82, 0.6);
      dientes.position.y = R * 0.16 * y * 0.95; dientes.visible = a > 0.12; lengua.position.y = -R * 0.16 * y * 0.6; lengua.visible = a > 0.2;
    };
    abrir(0);
    // pelo
    const texPelo = lienzo(256, 512, (c, w, h) => { c.fillStyle = pelo; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { const x = rnd() * w; c.strokeStyle = `rgba(${rnd() > 0.5 ? '255,220,180' : '0,0,0'},${0.05 + rnd() * 0.12})`;
        c.lineWidth = 1 + rnd() * 2; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 10, h * 0.3, x - 10, h * 0.6, x + 4, h); c.stroke(); } });
    const matPelo = fis({ map: texPelo, roughness: 0.42, sheen: 1, sheenColor: new THREE.Color('#a0704a'), sheenRoughness: 0.3, clearcoat: 0.3 });
    const casco = new THREE.Mesh(new THREE.SphereGeometry(R * 1.06, 64, 48, 0, Math.PI * 2, 0, Math.PI * 0.36), matPelo);
    casco.rotation.x = -0.22; casco.position.set(0, R * 0.04, -R * 0.04); casco.castShadow = true; cab.add(casco);
    const nuca = new THREE.Mesh(new THREE.SphereGeometry(R * 1.07, 64, 48, Math.PI, Math.PI, 0, Math.PI * 0.8), matPelo);
    nuca.position.set(0, R * 0.04, -R * 0.02); nuca.castShadow = true; cab.add(nuca);
    for (let i = 0; i < 7; i++) {                         // flequillo de mechones
      const m = new THREE.Mesh(new THREE.SphereGeometry(R * 0.2, 32, 24), matPelo); const a = (i - 3) * 0.26;
      m.position.set(Math.sin(a) * R * 0.8, R * (0.76 - Math.abs(i - 3) * 0.07), Math.cos(a) * R * 0.6);
      m.scale.set(1.0, 0.42, 0.6); m.rotation.z = -a * 0.8; cab.add(m);
    }
    if (peinado === 'coletas') for (const s of [-1, 1]) {
      const co = new THREE.Group(); co.position.set(s * R * 0.92, R * 0.15, -R * 0.25); co.rotation.z = s * 0.5; cab.add(co);
      for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(R * (0.24 - k * 0.04), 32, 24), matPelo);
        b.position.set(s * k * R * 0.12, -k * R * 0.26, 0); co.add(b); }
      const lazo = new THREE.Mesh(new THREE.TorusGeometry(R * 0.08, R * 0.035, 12, 24), fis({ color: '#e0405a', roughness: 0.4 }));
      lazo.rotation.y = Math.PI / 2; co.add(lazo);
    } else if (peinado === 'largo') {                     // melena larga suelta
      const mel = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.85, R * 1.2, 12, 32), matPelo); mel.position.set(0, -R * 0.55, -R * 0.42); mel.scale.set(1.08, 1, 0.55); cab.add(mel);
      for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.2, R * 1.1, 8, 16), matPelo); l.position.set(s * R * 0.88, -R * 0.45, R * 0.12); cab.add(l); }
    } else if (peinado === 'corto') {                     // pelo corto de hombre: solo casco y nuca
    } else {                                              // moño de adulta + mechones a los lados
      const mono = new THREE.Mesh(new THREE.SphereGeometry(R * 0.34, 40, 30), matPelo); mono.position.set(0, R * 0.75, -R * 0.55); cab.add(mono);
      for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.12, R * 0.6, 8, 16), matPelo);
        l.position.set(s * R * 0.9, -R * 0.2, R * 0.1); l.rotation.z = s * 0.12; cab.add(l); }
    }
    if (gorra) {                                          // gorra de policía británica
      const mg = fis({ color: '#141a2e', roughness: 0.5 }), cg = new THREE.Group(); cg.position.set(0, R * 0.78, -R * 0.02); cg.rotation.x = -0.12; cab.add(cg);
      const copa = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.98, R * 0.9, R * 0.42, 40), mg); copa.position.y = R * 0.2; cg.add(copa);
      const banda = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.92, R * 0.92, R * 0.16, 40), fis({ map: lienzo(256, 32, (c, w, h) => { for (let x = 0; x < w; x += 16) for (let y = 0; y < h; y += 16) { c.fillStyle = ((x + y) / 16) % 2 ? '#111' : '#eee'; c.fillRect(x, y, 16, 16); } }), roughness: 0.6 }));
      banda.position.y = 0.0; cg.add(banda);
      const visera = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.6, R * 0.6, R * 0.04, 32, 1, false, -Math.PI / 2, Math.PI), fis({ color: '#05070c', roughness: 0.2, clearcoat: 1 }));
      visera.position.set(0, -R * 0.05, R * 0.55); visera.scale.set(1.2, 1, 0.9); cg.add(visera);
      const placa = new THREE.Mesh(new THREE.CircleGeometry(R * 0.1, 6), fis({ color: '#e8c060', metalness: 1, roughness: 0.3 })); placa.position.set(0, R * 0.2, R * 0.96); cg.add(placa);
    }
    if (lentes) for (const s of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.TorusGeometry(R * 0.2, R * 0.025, 10, 32), fis({ color: '#2a2016', roughness: 0.4 }));
      l.position.set(s * R * 0.36, R * 0.1, R * 1.0); cab.add(l);
      const vidrio = new THREE.Mesh(new THREE.CircleGeometry(R * 0.19, 32), fis({ color: '#ffffff', transparent: true, opacity: 0.12, roughness: 0, clearcoat: 1 }));
      vidrio.position.copy(l.position); cab.add(vidrio);
    }
    if (bigote) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.06, R * 0.3, 8, 16), fis({ color: pelo, roughness: 0.9 })); b.rotation.z = Math.PI / 2; b.position.set(0, -R * 0.28, R * 0.95); cab.add(b); }
    // cuerpo
    const texRopa = lienzo(256, 256, (c, w, h) => { c.fillStyle = ropa; c.fillRect(0, 0, w, h);
      if (!adulto && !liso) { c.fillStyle = 'rgba(255,255,255,0.55)'; for (let y = 10; y < h; y += 40) for (let x = (y / 40 % 2) * 20; x < w; x += 40) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } }
      else if (!liso) { c.strokeStyle = 'rgba(0,0,0,0.12)'; for (let x = 0; x < w; x += 6) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } } });
    texRopa.wrapS = texRopa.wrapT = THREE.RepeatWrapping; texRopa.repeat.set(2, 2);
    const matRopa = fis({ map: texRopa, roughness: 0.85, sheen: 0.8, sheenColor: new THREE.Color('#ffffff'), sheenRoughness: 0.8 });
    const cuello = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.2, R * 0.24, R * 0.5, 24), matPiel); cuello.position.y = -R * 1.05; g.add(cuello);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.62, R * (adulto ? 1.6 : 0.95), 12, 32), matRopa);
    torso.position.y = -R * (adulto ? 2.2 : 1.85); torso.scale.set(adulto ? 1.25 : 1, adulto ? 0.8 : 1, 0.72); torso.castShadow = true; g.add(torso);
    { const lt = R * (adulto ? 1.6 : 0.95) * (adulto ? 0.8 : 1), base = -R * (adulto ? 2.2 : 1.85) - lt / 2 - R * 0.55, largo = adulto ? 0.72 : 0.36;
      const matPant = fis({ color: adulto ? '#2a2c34' : ropa, roughness: 0.85 }), matZap = fis({ color: '#1a120c', roughness: 0.4, clearcoat: 0.6 });
      for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.2, largo - R * 0.3, 8, 16), matPant); p.position.set(s * R * 0.3, base - largo / 2 + R * 0.1, 0); p.castShadow = true; g.add(p);
        const z = new THREE.Mesh(new THREE.SphereGeometry(R * 0.24, 20, 14), matZap); z.scale.set(1, 0.6, 1.6); z.position.set(s * R * 0.3, base - largo + R * 0.05, R * 0.12); g.add(z); } }
    const brazos = [];
    for (const s of [-1, 1]) {
      const hom = new THREE.Group(); hom.position.set(s * R * 0.68, -R * 1.4, 0); g.add(hom);
      const br = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.17, R * (adulto ? 1.2 : 0.85), 8, 16), matRopa);
      br.position.y = -R * 0.55; hom.add(br);
      const mano = new THREE.Mesh(new THREE.SphereGeometry(R * 0.17, 24, 16), matPiel); mano.position.y = -R * (adulto ? 1.35 : 1.1); hom.add(mano);
      hom.rotation.z = s * 0.25; brazos.push(hom);
    }
    cab.position.y = 0;
    // controles
    let mirar = new THREE.Vector2(0, 0);
    const api = {
      g, cab, abrir, brazos, R,
      mirar: (x, y) => { mirar.set(x, y); ojosG.forEach(o => { o.userData.giro.rotation.y = x * 0.45; o.userData.giro.rotation.x = -y * 0.35; }); },
      parpado: (a) => parpados.forEach(p => { p.rotation.x = -1.05 + a * 1.6; }),       // 0 abierto · 1 cerrado
      miedo: (a) => cejas.forEach(c => { c.position.y = R * (0.42 + a * 0.1); c.rotation.z = c.userData.s * a * 0.38; }),
      enojo: (a) => cejas.forEach(c => { c.rotation.z = -c.userData.s * a * 0.4; }),
    };
    api.parpado(0); api.miedo(0);
    return api;
  }

  // ---------------- CUARTO DE NOCHE ----------------
  scene.background = new THREE.Color('#05070d');
  scene.fog = new THREE.FogExp2('#0a1020', 0.035);
  const papel = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#5c6f86'; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x, 0, 28, h); }
    c.fillStyle = 'rgba(255,240,200,0.18)'; for (let y = 32; y < h; y += 64) for (let x = 46; x < w; x += 64) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } });
  papel.wrapS = papel.wrapT = THREE.RepeatWrapping; papel.repeat.set(4, 2);
  const madera = lienzo(512, 512, (c, w, h) => { for (let y = 0; y < h; y += 32) { const l = 70 + rnd() * 30;
      c.fillStyle = `rgb(${l + 40},${l + 15},${l - 10})`; c.fillRect(0, y, w, 31);
      for (let i = 0; i < 30; i++) { c.strokeStyle = `rgba(40,20,5,${rnd() * 0.25})`; c.beginPath(); const yy = y + rnd() * 30; c.moveTo(0, yy); c.bezierCurveTo(w * 0.3, yy + 3, w * 0.6, yy - 3, w, yy); c.stroke(); } } });
  madera.wrapS = madera.wrapT = THREE.RepeatWrapping; madera.repeat.set(3, 3);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ map: madera, roughness: 0.55, clearcoat: 0.3 }));
  piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; scene.add(piso);
  const matPared = fis({ map: papel, roughness: 0.9 });
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), matPared); pared.position.set(0, 2.5, -3); pared.receiveShadow = true; scene.add(pared);
  const paredI = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), matPared); paredI.position.set(-3.5, 2.5, 0); paredI.rotation.y = Math.PI / 2; paredI.receiveShadow = true; scene.add(paredI);
  const paredD = paredI.clone(); paredD.position.x = 3.5; paredD.rotation.y = -Math.PI / 2; scene.add(paredD);
  // ventana con luna
  const ventana = new THREE.Group(); ventana.position.set(1.4, 2.1, -2.98); scene.add(ventana);
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.5), new THREE.MeshBasicMaterial({ map: lienzo(256, 256, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1b2b52'); gr.addColorStop(1, '#3d5684'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#eef3ff'; c.shadowColor = '#cfe0ff'; c.shadowBlur = 30; c.beginPath(); c.arc(170, 70, 28, 0, 7); c.fill();
    c.shadowBlur = 0; c.fillStyle = '#0c1424'; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 32, h); c.lineTo(i * 32 + 16, h - 50 - rnd() * 60); c.lineTo(i * 32 + 32, h); c.fill(); } }) }));
  ventana.add(cielo);
  const matMarco = fis({ color: '#e8e2d6', roughness: 0.6 });
  for (const [w, h, x, y] of [[1.55, 0.08, 0, 0.78], [1.55, 0.08, 0, -0.78], [0.08, 1.6, 0.74, 0], [0.08, 1.6, -0.74, 0], [0.05, 1.5, 0, 0], [1.4, 0.05, 0, 0]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), matMarco); m.position.set(x, y, 0.03); ventana.add(m); }
  // cortinas onduladas
  for (const s of [-1, 1]) { const geo = new THREE.PlaneGeometry(0.6, 2.1, 30, 4); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 22) * 0.05); geo.computeVertexNormals();
    const cort = new THREE.Mesh(geo, fis({ color: '#7d2f3a', roughness: 0.8, sheen: 1, sheenColor: new THREE.Color('#ff9090'), side: THREE.DoubleSide }));
    cort.position.set(1.4 + s * 0.95, 2.05, -2.88); cort.castShadow = true; scene.add(cort); }
  const dorm = new THREE.Group(), sala = new THREE.Group(); scene.add(dorm, sala);
  // cama
  const cama = new THREE.Group(); cama.position.set(-1.6, 0, -1.2); dorm.add(cama);
  const matMadera = fis({ map: madera, roughness: 0.5, clearcoat: 0.4 });
  const cab0 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 0.1), matMadera); cab0.position.set(0, 0.65, -1.05); cab0.castShadow = true; cama.add(cab0);
  const colchon = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.35, 2.1), fis({ color: '#f0ece4', roughness: 0.9 })); colchon.position.y = 0.45; cama.add(colchon);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.3, 2.2), matMadera); base.position.y = 0.2; cama.add(base);
  const almohada = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 16), fis({ color: '#ffffff', roughness: 0.85, sheen: 0.6 })); almohada.scale.set(1.5, 0.35, 0.8); almohada.position.set(0, 0.72, -0.75); cama.add(almohada);
  const texCob = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#e8b04a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#d46a4a'; for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) if ((x + y) / 64 % 2) c.fillRect(x, y, 64, 64);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.setLineDash([6, 6]); for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); c.beginPath(); c.moveTo(0, x); c.lineTo(w, x); c.stroke(); } });
  const geoCob = new THREE.PlaneGeometry(1.75, 1.5, 60, 50); { const p = geoCob.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); let z = Math.sin(x * 9 + y * 3) * 0.02 + Math.sin(y * 13) * 0.015;
      const borde = Math.max(0, Math.abs(x) - 0.72); z -= borde * 2.4; p.setZ(i, z); } geoCob.computeVertexNormals(); }
  const cobija = new THREE.Mesh(geoCob, fis({ map: texCob, roughness: 0.9, sheen: 1, sheenColor: new THREE.Color('#fff0d0'), side: THREE.DoubleSide }));
  cobija.rotation.x = -Math.PI / 2; cobija.position.set(0, 0.68, 0.3); cobija.castShadow = true; cobija.receiveShadow = true; cama.add(cobija);
  // mesa de noche + RELOJ ROJO
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.6, 0.45), matMadera); mesa.position.set(-0.2, 0.3, -2.4); mesa.castShadow = true; dorm.add(mesa);
  let horaTxt = '';
  const cvReloj = document.createElement('canvas'); cvReloj.width = 256; cvReloj.height = 110;
  const texReloj = new THREE.CanvasTexture(cvReloj); texReloj.colorSpace = THREE.SRGBColorSpace;
  const pintarReloj = (txt) => { if (txt === horaTxt) return; horaTxt = txt; const c = cvReloj.getContext('2d');
    c.fillStyle = '#100404'; c.fillRect(0, 0, 256, 110); c.font = 'bold 84px monospace'; c.textAlign = 'center';
    c.fillStyle = 'rgba(255,30,30,0.1)'; c.fillText('88:88', 128, 86); c.shadowColor = '#ff2020'; c.shadowBlur = 18; c.fillStyle = '#ff3030'; c.fillText(txt, 128, 86);
    texReloj.needsUpdate = true; };
  pintarReloj('3:07');
  const reloj = new THREE.Group(); reloj.position.set(-0.2, 0.68, -2.3); dorm.add(reloj);
  reloj.add(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.12), fis({ color: '#151515', roughness: 0.3, clearcoat: 1 })));
  const pantalla = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.13), new THREE.MeshBasicMaterial({ map: texReloj, toneMapped: false }));
  pantalla.position.z = 0.061; reloj.add(pantalla);
  const luzReloj = new THREE.PointLight('#ff2a2a', 1.6, 2.6, 2); luzReloj.position.set(-0.2, 0.75, -2.1); dorm.add(luzReloj);
  // silla de madera (se moverá sola)
  const silla = new THREE.Group(); silla.position.set(0.4, 0, 0.3); silla.rotation.y = -0.6; sala.add(silla);
  const asiento = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.5), matMadera); asiento.position.y = 0.48; silla.add(asiento);
  for (const [x, z] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.48), matMadera); p.position.set(x, 0.24, z); p.castShadow = true; silla.add(p); }
  for (const x of [-0.22, 0.22]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55), matMadera); p.position.set(x, 0.77, -0.22); silla.add(p); }
  const resp = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.04), matMadera); resp.position.set(0, 0.95, -0.22); silla.add(resp);
  silla.traverse(o => { if (o.isMesh) o.castShadow = true; });
  // osito de peluche en la cama (detalle)
  const matOso = fis({ color: '#9a6a43', roughness: 1, sheen: 1, sheenColor: new THREE.Color('#e8c49a') });
  const oso = new THREE.Group(); oso.position.set(0.5, 0.82, -0.55); oso.rotation.y = -0.5; cama.add(oso);
  const cOso = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), matOso); cOso.scale.set(1, 1.2, 0.9); oso.add(cOso);
  const kOso = new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 16), matOso); kOso.position.y = 0.17; oso.add(kOso);
  for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), matOso); o.position.set(s * 0.065, 0.25, 0); oso.add(o); }
  // puerta con luz cálida del pasillo
  const puerta = new THREE.Group(); puerta.position.set(3.48, 0, 1.2); scene.add(puerta);
  const hueco = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 2.1), new THREE.MeshBasicMaterial({ color: '#ffb35c' })); hueco.position.set(0, 1.05, 0); hueco.rotation.y = -Math.PI / 2; puerta.add(hueco);
  const hoja = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.1, 0.9), fis({ color: '#d9d2c2', roughness: 0.7 })); hoja.position.set(-0.4, 1.05, 0.75); hoja.rotation.y = 0.9; puerta.add(hoja);
  const luzPasillo = new THREE.SpotLight('#ffb060', 30, 9, 0.6, 0.6, 1.5); luzPasillo.position.set(3.9, 2.0, 1.2); luzPasillo.target.position.set(1, 0.5, 0.8);
  luzPasillo.castShadow = true; luzPasillo.shadow.mapSize.set(1024, 1024); scene.add(luzPasillo, luzPasillo.target);
  // luces
  scene.add(new THREE.HemisphereLight('#3a4f80', '#120c08', 0.55));
  const luna = new THREE.SpotLight('#9fc0ff', 55, 14, 0.42, 0.55, 1.2); luna.position.set(2.2, 3.4, -3.6); luna.target.position.set(-1, 0.6, -0.4);
  luna.castShadow = true; luna.shadow.mapSize.set(2048, 2048); luna.shadow.bias = -0.0004; scene.add(luna, luna.target);
  const relleno = new THREE.DirectionalLight('#6f8cc8', 0.35); relleno.position.set(-2, 3, 4); scene.add(relleno);
  // haz de luz de luna (polvo en el aire)
  const haz = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.4, 4.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#9fc0ff', transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide }));
  haz.position.set(0.5, 1.8, -1.9); haz.rotation.set(0.55, 0, 0.45); scene.add(haz);

  // ---------- más muebles del dormitorio ----------
  const cama2 = cama.clone(); cama2.position.set(1.0, 0, -1.2); dorm.add(cama2);
  cama2.children.forEach(o => { if (o.geometry && o.geometry.type === 'PlaneGeometry') o.material = o.material.clone(); });
  const comoda = new THREE.Group(); comoda.position.set(-3.1, 0, 1.0); comoda.rotation.y = Math.PI / 2; dorm.add(comoda);
  { const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 0.5), matMadera); cuerpo.position.y = 0.5; cuerpo.castShadow = true; comoda.add(cuerpo);
    for (let i = 0; i < 3; i++) { const cj = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.25, 0.02), fis({ color: '#8a5a32', roughness: 0.5, clearcoat: 0.4 })); cj.position.set(0, 0.22 + i * 0.29, 0.26); comoda.add(cj);
      for (const x of [-0.25, 0.25]) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), fis({ color: '#d8b060', metalness: 1, roughness: 0.3 })); p.position.set(x, 0.22 + i * 0.29, 0.28); comoda.add(p); } }
    const lampara = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 24, 1, true), fis({ color: '#f0e0c0', side: THREE.DoubleSide })); lampara.position.set(0.3, 1.25, 0); comoda.add(lampara);
    const pie = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 0.25), matMadera); pie.position.set(0.3, 1.08, 0); comoda.add(pie); }
  // juguetes que vuelan (piezas de Lego y canicas)
  const piezas = [];
  for (let i = 0; i < 26; i++) { const col = ['#e53030', '#2f6fe0', '#f2c230', '#2fae4a', '#ffffff'][i % 5];
    const m = i % 3 ? new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.04), fis({ color: col, roughness: 0.25, clearcoat: 1 }))
      : new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), fis({ color: col, transmission: 0.6, roughness: 0.05, thickness: 0.05 }));
    m.userData = { a: rnd() * 6.28, r: 0.4 + rnd() * 1.6, h: 0.6 + rnd() * 1.6, v: 0.6 + rnd() * 1.5 }; m.visible = false; dorm.add(m); piezas.push(m); }

  // ---------- sala (misma casa, otro día) ----------
  const matSofa = fis({ color: '#6b7d4a', roughness: 0.9, sheen: 1, sheenColor: new THREE.Color('#d8e0b0') });
  const sofa = new THREE.Group(); sofa.position.set(-1.6, 0, -2.3); sala.add(sofa);
  for (const [w, h, d, x, y, z] of [[2.2, 0.45, 0.9, 0, 0.25, 0], [2.2, 0.7, 0.25, 0, 0.75, -0.35], [0.25, 0.65, 0.9, -1.05, 0.45, 0], [0.25, 0.65, 0.9, 1.05, 0.45, 0]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matSofa); m.position.set(x, y, z); m.castShadow = true; sofa.add(m); }
  const mesita = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 32), matMadera); mesita.position.set(-1.5, 0.42, -1.0); sala.add(mesita);
  const pataM = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.4), matMadera); pataM.position.set(-1.5, 0.2, -1.0); sala.add(pataM);
  const grabadora = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.22), fis({ color: '#222', roughness: 0.4, clearcoat: 0.8 })); grabadora.position.set(-1.5, 0.5, -1.0); sala.add(grabadora);
  for (const x of [-0.08, 0.08]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20), fis({ color: '#888', metalness: 0.8, roughness: 0.3 })); c.position.set(-1.5 + x, 0.56, -1.0); sala.add(c); }
  const tv = new THREE.Group(); tv.position.set(2.2, 0, -2.5); sala.add(tv);
  { const caja = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.65, 0.55), matMadera); caja.position.y = 0.75; tv.add(caja);
    const pant = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), fis({ color: '#10141a', roughness: 0.1, clearcoat: 1 })); pant.position.set(0, 0.77, 0.28); tv.add(pant);
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.6), matMadera); m.position.y = 0.21; tv.add(m); }
  // cinta para la boca (aparece al final)
  // ---------- exterior: Green Street de noche ----------
  const ext = new THREE.Group(); ext.position.set(60, 0, 0); scene.add(ext);
  { const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), fis({ color: '#22262b', roughness: 0.9 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; ext.add(suelo);
    const vereda = new THREE.Mesh(new THREE.BoxGeometry(40, 0.12, 2), fis({ color: '#6a6c70', roughness: 0.9 })); vereda.position.set(0, 0.06, 3); vereda.receiveShadow = true; ext.add(vereda);
    const ladr = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#3e2a22'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 24) for (let x = -48; x < w; x += 48) { const o = (y / 24) % 2 ? 24 : 0, l = 120 + rnd() * 50; c.fillStyle = `rgb(${l},${l * 0.55},${l * 0.42})`; c.fillRect(x + o + 2, y + 2, 44, 20); } });
    ladr.wrapS = ladr.wrapT = THREE.RepeatWrapping; ladr.repeat.set(3, 3);
    const casa = new THREE.Group(); ext.add(casa);
    for (const dx of [-3.1, 3.1]) {                         // casa adosada (dos mitades)
      const f = new THREE.Mesh(new THREE.BoxGeometry(6.2, 5.2, 6), fis({ map: ladr, roughness: 0.85 })); f.position.set(dx, 2.6, -3); f.castShadow = true; f.receiveShadow = true; casa.add(f);
      const techo = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 4.3, 2.2, 4, 1), fis({ color: '#2a2e36', roughness: 0.7 })); techo.rotation.y = Math.PI / 4; techo.scale.set(1, 1, 0.75); techo.position.set(dx, 6.3, -3); casa.add(techo); }
    const luzV = (x, y, enc) => { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.2), new THREE.MeshBasicMaterial({ color: enc ? '#ffc070' : '#1a2233' })); v.position.set(x, y, 0.02); casa.add(v);
      for (const [w, h, xx, yy] of [[1.25, 0.08, 0, 0.62], [1.25, 0.08, 0, -0.62], [0.08, 1.3, 0.6, 0], [0.08, 1.3, -0.6, 0], [0.05, 1.2, 0, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), matMarco); m.position.set(x + xx, y + yy, 0.04); casa.add(m); } };
    luzV(-1.6, 3.8, true); luzV(-4.4, 3.8, false); luzV(-4.4, 1.5, true); luzV(1.6, 3.8, false); luzV(4.4, 3.8, false); luzV(4.4, 1.5, false);
    const pta = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.1, 0.08), fis({ color: '#5a1a1a', roughness: 0.5, clearcoat: 0.5 })); pta.position.set(-1.6, 1.05, 0.04); casa.add(pta);
    const num = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.2), new THREE.MeshBasicMaterial({ map: lienzo(128, 48, (c) => { c.fillStyle = '#d8c89a'; c.fillRect(0, 0, 128, 48); c.fillStyle = '#222'; c.font = 'bold 36px serif'; c.textAlign = 'center'; c.fillText('284', 64, 38); }) }));
    num.position.set(-1.6, 2.3, 0.1); casa.add(num);
    for (let x = -6; x <= 6; x += 0.5) { if (Math.abs(x + 1.6) < 0.7) continue; const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.8, 0.08), fis({ color: '#cfc8b8', roughness: 0.7 })); p.position.set(x, 0.4, 1.6); casa.add(p); }
    const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.5), fis({ color: '#1e2226', metalness: 0.6, roughness: 0.5 })); poste.position.set(3.5, 2.25, 3.4); ext.add(poste);
    const foco = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); foco.position.set(3.5, 4.5, 3.4); ext.add(foco);
    const farola = new THREE.SpotLight('#ffb870', 60, 14, 0.75, 0.6, 1.4); farola.position.set(63.5, 4.4, 3.4); farola.target.position.set(60, 0, 1); farola.castShadow = true; scene.add(farola, farola.target);
    const lunaExt = new THREE.DirectionalLight('#7f9ee0', 0.6); lunaExt.position.set(50, 12, 10); lunaExt.target.position.set(60, 0, -3); scene.add(lunaExt, lunaExt.target);
    const ventanaLuz = new THREE.PointLight('#ffb060', 3, 6, 2); ventanaLuz.position.set(58.4, 3.8, 1.2); scene.add(ventanaLuz);
    const cieloExt = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshBasicMaterial({ map: lienzo(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#060a18'); gr.addColorStop(1, '#1c2a4a'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff'; for (let i = 0; i < 80; i++) c.fillRect(rnd() * w, rnd() * h * 0.6, 1, 1); c.fillStyle = '#e8eeff'; c.beginPath(); c.arc(200, 30, 10, 0, 7); c.fill(); }), fog: false }));
    cieloExt.position.set(0, 10, -14); ext.add(cieloExt);
    const auto = new THREE.Group(); auto.position.set(4.6, 0, 5.4); ext.add(auto); auto.visible = false; ext.userData.auto = auto;
    { const c1 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.7, 1.6), fis({ color: '#e8e8ea', roughness: 0.4, clearcoat: 1 })); c1.position.y = 0.6; auto.add(c1);
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.6, 1.5), fis({ color: '#1b2d6a', roughness: 0.3, clearcoat: 1 })); c2.position.set(-0.2, 1.2, 0); auto.add(c2);
      const sir = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.3), new THREE.MeshBasicMaterial({ color: '#3a7bff' })); sir.position.set(-0.2, 1.58, 0); auto.add(sir); ext.userData.sirena = sir;
      for (const [x, z] of [[-1.2, 0.8], [1.2, 0.8], [-1.2, -0.8], [1.2, -0.8]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 20), fis({ color: '#111' })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.3, z); auto.add(r); } }
    const luzSirena = new THREE.PointLight('#3a7bff', 0, 10, 2); luzSirena.position.set(64.4, 2, 5.4); scene.add(luzSirena); ext.userData.luzSirena = luzSirena;
  }

  // ---------- T4: piso de Vallecas, colegio, comisaría ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const azul = new THREE.PointLight('#3a7bff', 0, 10, 2); scene.add(azul);
  const madre = personaje({ adulto: true, piel: '#e9bc98', pelo: '#2a1a12', ojos: '#3a2a1a', ropa: '#6a3a4a', peinado: 'mono' });
  const padre = personaje({ adulto: true, piel: '#e0b088', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#4a4a52', peinado: 'corto', bigote: true });
  const negri = personaje({ adulto: true, piel: '#e6b48c', pelo: '#3a3632', ojos: '#2a1a10', ropa: '#3a3226', peinado: 'corto', bigote: true });
  const agente = personaje({ adulto: true, piel: '#efc29e', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#16213a', peinado: 'corto', gorra: true, liso: true });
  const agente2 = personaje({ adulto: true, piel: '#e2b48e', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#16213a', peinado: 'corto', gorra: true, liso: true });
  const estef = personaje({ piel: '#f2c8a6', pelo: '#2a1810', ojos: '#4a2a14', ropa: '#9a8ac8', peinado: 'largo', liso: true });
  const amiga1 = personaje({ piel: '#e8b890', pelo: '#6a3a1a', ojos: '#3a2a1a', ropa: '#c8a050', peinado: 'coletas', liso: true });
  const amiga2 = personaje({ piel: '#f0c4a0', pelo: '#b07a3a', ojos: '#2a4a3a', ropa: '#5a9a7a', peinado: 'largo', liso: true });
  const todos = [madre, padre, negri, agente, agente2, estef, amiga1, amiga2];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  const linterna = new THREE.SpotLight('#fff4d8', 0, 9, 0.3, 0.5, 1.5); linterna.castShadow = true; scene.add(linterna, linterna.target);
  const linterna2 = new THREE.SpotLight('#fff4d8', 0, 9, 0.3, 0.5, 1.5); scene.add(linterna2, linterna2.target);
  // armario en el cuarto (puerta que se abre de golpe)
  const armario = new THREE.Group(); armario.position.set(-3.15, 0, 1.6); armario.rotation.y = Math.PI / 2; dorm.add(armario);
  { const c = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.0, 0.6), matMadera); c.position.y = 1.0; c.castShadow = true; armario.add(c);
    const hueco = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.9), new THREE.MeshBasicMaterial({ color: '#050505' })); hueco.position.set(0, 1.0, 0.301); armario.add(hueco); }
  const bis = new THREE.Group(); bis.position.set(-0.58, 1.0, 0.31); armario.add(bis);
  const hojaA = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.9, 0.04), fis({ color: '#8a5a32', roughness: 0.5, clearcoat: 0.4 })); hojaA.position.x = 0.28; hojaA.castShadow = true; bis.add(hojaA);
  const hojaB = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.9, 0.04), fis({ color: '#8a5a32', roughness: 0.5, clearcoat: 0.4 })); hojaB.position.set(0.86, 1.0, 0.33); armario.add(hojaB);
  // crucifijos en la pared de la sala y el Cristo caído
  const cruces = [];
  for (const [x, y] of [[-0.6, 2.2], [0.5, 2.4], [1.5, 2.1]]) { const g = new THREE.Group(); g.position.set(x, y, -2.96); sala.add(g); cruces.push(g);
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.4, 0.03), matMadera); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.03), matMadera); b.position.y = 0.08; g.add(b); }
  const cristo = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.14, 6, 10), fis({ color: '#d8c8a0', roughness: 0.5 })); cristo.rotation.z = 1.4; cristo.position.set(0.5, 0.03, -2.6); sala.add(cristo);
  const mancha = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), fis({ color: '#7a4c1a', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85 }));
  mancha.rotation.x = -Math.PI / 2; mancha.position.set(-1.5, 0.452, -1.0); mancha.scale.set(1.3, 0.8, 1); sala.add(mancha);
  // sombra del pasillo
  const sombra = new THREE.Group(); sombra.position.set(3.2, 0, 1.2); sala.add(sombra);
  { const cu = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.5, 8, 16), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.88 })); cu.position.y = 1.15; sombra.add(cu);
    for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff3030' })); o.position.set(s * 0.09, 1.95, -0.3); sombra.add(o); } }
  sombra.visible = false;
  // ouija en el colegio
  const colegio = new THREE.Group(); colegio.position.set(0, 0, 40); scene.add(colegio);
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#4a4440', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; colegio.add(p);
    const pared2 = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#5a6a5a', roughness: 0.9 })); pared2.position.set(0, 2.5, -2.5); colegio.add(pared2);
    const pizarra = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.3), fis({ color: '#1a2a20', roughness: 0.8 })); pizarra.position.set(0, 1.8, -2.48); colegio.add(pizarra);
    const mesaC = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, 0.8), matMadera); mesaC.position.set(0, 0.7, 0); colegio.add(mesaC);
    for (const [x, z] of [[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]]) { const pt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7), matMadera); pt.position.set(x, 0.35, z); colegio.add(pt); }
    const tabla = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.5), fis({ roughness: 0.6, map: lienzo(512, 360, (c, w, h) => { c.fillStyle = '#c8a870'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a1a0a'; c.font = 'bold 34px serif'; c.textAlign = 'center';
      c.fillText('A B C D E F G H I J K L M', w / 2, 150); c.fillText('N O P Q R S T U V W X Y Z', w / 2, 200); c.fillText('1 2 3 4 5 6 7 8 9 0', w / 2, 260); c.font = 'bold 40px serif'; c.fillText('SÍ          NO', w / 2, 70); c.fillText('ADIÓS', w / 2, 330); }) }));
    tabla.rotation.x = -Math.PI / 2; tabla.position.set(0, 0.726, 0); colegio.add(tabla);
    const vaso = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.08, 20, 1, true), fis({ color: '#ffffff', transmission: 0.9, roughness: 0.05, thickness: 0.02, side: THREE.DoubleSide })); vaso.position.set(0.05, 0.77, 0.02); colegio.add(vaso); colegio.userData.vaso = vaso;
    const vela = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.15, 16), fis({ color: '#f0e8d0' })); vela.position.set(-0.35, 0.8, 0.25); colegio.add(vela);
    const llama = new THREE.PointLight('#ffa040', 3, 4, 2); llama.position.set(-0.35, 0.95, 0.25); colegio.add(llama); colegio.userData.llama = llama;
    const humo = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05 + rnd() * 0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#0a0a0a', transparent: true, opacity: 0.55 })); m.userData = { f: rnd(), a: rnd() * 6.28 }; m.visible = false; colegio.add(m); humo.push(m); }
    colegio.userData.humo = humo; }
  // comisaría
  const comisaria = new THREE.Group(); comisaria.position.set(0, 0, -40); scene.add(comisaria);
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#3a3a3e', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; comisaria.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#8a8a78', roughness: 0.9 })); pa.position.set(0, 2.5, -2); comisaria.add(pa);
    const esc = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.8), matMadera); esc.position.set(0, 0.75, 0); comisaria.add(esc);
    const maq = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.3), fis({ color: '#2a2a2a', roughness: 0.3, clearcoat: 1 })); maq.position.set(0, 0.85, 0.05); comisaria.add(maq);
    const hoja = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.26), fis({ color: '#f4f1e8' })); hoja.position.set(0, 0.98, -0.08); hoja.rotation.x = -0.3; comisaria.add(hoja);
    const lamp = new THREE.PointLight('#ffd8a0', 4, 5, 2); lamp.position.set(0.5, 1.6, 0.4); comisaria.add(lamp); }
  // lluvia en el exterior
  const nLl = 900, gLl = new THREE.BufferGeometry(), pLl = new Float32Array(nLl * 6);
  for (let i = 0; i < nLl; i++) { const x = 52 + rnd() * 16, y = rnd() * 9, z = -2 + rnd() * 12; pLl.set([x, y, z, x - 0.02, y - 0.35, z], i * 6); }
  gLl.setAttribute('position', new THREE.BufferAttribute(pLl, 3));
  const lluvia = new THREE.LineSegments(gLl, new THREE.LineBasicMaterial({ color: '#9ab0d0', transparent: true, opacity: 0.45 })); scene.add(lluvia);
  // foto quemada
  const texFoto = lienzo(256, 320, (c, w, h) => { c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a6a5a'; c.fillRect(18, 18, w - 36, h - 36);
    c.fillStyle = '#3a2a1a'; c.beginPath(); c.ellipse(w / 2, 300, 90, 110, 0, 0, 7); c.fill(); c.fillStyle = '#2a1810'; c.beginPath(); c.ellipse(w / 2, 140, 62, 75, 0, 0, 7); c.fill();
    const gr = c.createRadialGradient(w / 2, 135, 5, w / 2, 135, 70); gr.addColorStop(0, '#000'); gr.addColorStop(0.6, '#1a0a04'); gr.addColorStop(0.85, 'rgba(120,60,10,0.9)'); gr.addColorStop(1, 'rgba(120,60,10,0)');
    c.fillStyle = gr; c.beginPath(); c.arc(w / 2, 135, 70, 0, 7); c.fill(); });
  const texFoto0 = lienzo(256, 320, (c, w, h) => { c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a9ab0'; c.fillRect(18, 18, w - 36, h - 36);
    c.fillStyle = '#3a2a1a'; c.beginPath(); c.ellipse(w / 2, 300, 90, 110, 0, 0, 7); c.fill(); c.fillStyle = '#2a1810'; c.beginPath(); c.ellipse(w / 2, 150, 70, 90, 0, 0, 7); c.fill();
    c.fillStyle = '#f0c8a6'; c.beginPath(); c.ellipse(w / 2, 140, 52, 64, 0, 0, 7); c.fill(); c.fillStyle = '#2a1810'; c.fillRect(w / 2 - 22, 128, 10, 8); c.fillRect(w / 2 + 12, 128, 10, 8);
    c.strokeStyle = '#a04040'; c.lineWidth = 4; c.beginPath(); c.arc(w / 2, 160, 14, 0.2, 2.9); c.stroke(); });
  const velaM = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 16), fis({ color: '#f0e8d0' })); velaM.position.set(-1.25, 0.52, -0.9); sala.add(velaM); velaM.visible = false;
  const llamaV = new THREE.PointLight('#ffa040', 0, 3, 2); llamaV.position.set(-1.25, 0.66, -0.9); sala.add(llamaV);
  grabadora.visible = false; sala.children.forEach(o => { if (o.geometry && o.geometry.parameters && o.geometry.parameters.radiusTop === 0.045) o.visible = false; });
  const marco = new THREE.Group(); marco.position.set(-1.5, 0.62, -1.0); marco.rotation.x = -0.25; sala.add(marco); marco.visible = false;
  { const f = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.02), fis({ color: '#b08a3a', metalness: 0.7, roughness: 0.3 })); marco.add(f);
    const fo = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.28), new THREE.MeshBasicMaterial({ map: texFoto })); fo.position.z = 0.012; marco.add(fo); }

  // ---------- línea de tiempo ----------
  const D = DATOS;
  const habla = (spk, t) => { for (const sg of D.segs) { if (sg.spk !== spk || t < sg.t0 || t > sg.t0 + sg.dur) continue;
      for (const [a, b] of sg.words) if (t >= sg.t0 + a && t <= sg.t0 + b) { const k = (t - sg.t0 - a) / Math.max(0.08, b - a) * Math.max(1, Math.round((b - a) / 0.16));
        return 0.18 + 0.62 * Math.abs(Math.sin(k * Math.PI)); } } return 0; };
  const parp = (t, fase) => { const x = (t + fase) % 3.3; return x < 0.13 ? Math.sin(x / 0.13 * Math.PI) : 0; };
  const k3 = Math.min(W, H) / 720;
  const subHTML = (txt, key) => `<div style="position:absolute;left:5%;right:5%;top:${vert ? 66 : 74}%;text-align:center;font-family:Osw;font-weight:700;` +
    `font-size:${k3 * 64}px;line-height:1.06;color:#fff;text-transform:uppercase;-webkit-text-stroke:${k3 * 3}px #000;paint-order:stroke fill;` +
    `text-shadow:0 6px 18px rgba(0,0,0,.9)">${key ? txt.replace(key, `<span style="color:#ffd21a">${key}</span>`) : txt}</div>`;
  const horaHTML = (h) => h ? `<div style="position:absolute;top:${vert ? 8.5 : 6}%;left:0;right:0;text-align:center;font-family:monospace;font-weight:700;` +
    `font-size:${k3 * 60}px;color:#ff2b2b;text-shadow:0 0 18px #ff0000,0 0 4px #ff6060;letter-spacing:4px">${h}</div>` : '';
  const cabHTML = (a, b) => `<div style="position:absolute;top:${vert ? 15.5 : 13}%;left:0;right:0;text-align:center;font-family:Osw;text-transform:uppercase;text-shadow:0 3px 12px #000">` +
    `<div style="color:#fff;font-size:${k3 * 24}px;letter-spacing:2px">${b}</div><div style="color:#f28c28;font-weight:700;font-size:${k3 * 50}px;line-height:1.05">${a}</div></div>`;
  const notaHTML = (txt) => `<div style="position:absolute;left:12%;right:12%;top:30%;background:#f4f1e8;padding:${k3 * 26}px;transform:rotate(-2deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:Maq;font-size:${k3 * 28}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">INFORME POLICIAL · MADRID · 27-11-1992</div>${txt}<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 32}px;color:#1a2a6a">Insp. J. P. Negri</div></div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const salaModo = (s) => { dorm.visible = s === 'dorm'; sala.visible = s === 'sala'; };
  const E = ext.position;

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; azul.intensity = 0; linterna.intensity = 0; linterna2.intensity = 0;
    sombra.visible = false; marco.visible = false; ext.userData.auto.visible = false; ext.userData.luzSirena.intensity = 0; colegio.userData.humo.forEach(m => m.visible = false);
    bis.rotation.y = 0; velaM.visible = false; llamaV.intensity = 0; cristo.visible = false; mancha.visible = false; cruces.forEach((c, i) => c.rotation.z = 0); lluvia.visible = false; luzPasillo.intensity = 3;
    const lluv = () => { lluvia.visible = true; lluvia.position.y = -((t * 9) % 3); };
    const linternas = (a, b, tx, ty, tz) => { linterna.intensity = 22; linterna.position.copy(a.g.position).add(new THREE.Vector3(0, -0.4, 0.2)); linterna.target.position.set(tx + Math.sin(t) * 0.4, ty, tz);
      if (b) { linterna2.intensity = 18; linterna2.position.copy(b.g.position).add(new THREE.Vector3(0, -0.4, 0.2)); linterna2.target.position.set(tx - Math.sin(t * 0.8) * 0.5, ty, tz + 0.4); } };
    switch (sh.n) {
      case 'gancho': case 'linternas': case 'armario': { salaModo('dorm'); mostrar(negri, agente, agente2);
        pon(negri, -0.5, 1.62, 2.5, -1.9); pon(agente, 0.2, 1.62, 1.7, -1.8); pon(agente2, 0.5, 1.62, 3.0, -2.0);
        [negri, agente, agente2].forEach((p, i) => { expre(p, t, 0, { miedo: sh.n === 'linternas' ? 0.3 : 1, mirar: [-0.3, 0], fase: i }); p.brazos[1].rotation.set(-1.2, 0, -0.2); if (sh.n !== 'linternas') p.abrir(0.45); });
        linternas(agente, agente2, -3.0, 1.0, 1.6);
        const ab = sh.n === 'linternas' ? 0 : Math.min(1, Math.max(0, (ti - 0.4) * 6)); bis.rotation.y = -ab * 1.9 + Math.sin(t * 40) * 0.02 * (ab > 0.9);
        if (sh.n === 'armario') { cam.fov = vert ? 48 : 38; cam.position.set(1.6 - k * 0.3, 1.55, 3.9); cam.lookAt(-2.3, 1.1, 1.6); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(-2.3 + k * 0.3, 1.45, 2.4); cam.lookAt(0.1, 1.3, 2.4); llave.intensity = 1.8; llave.position.set(-1.2, 2.0, 2.4); }
        break; }
      case 'calle': case 'final': case 'piedra': { salaModo('x'); lluv();
        if (sh.n === 'calle') { mostrar(madre, padre, estef); pon(madre, E.x - 0.6, 1.6, 3.0, 0.2); pon(padre, E.x + 0.3, 1.62, 3.1, -0.1); pon(estef, E.x - 1.4, 1.22, 3.2, 0.3); estef.g.visible = false;
          [madre, padre].forEach((p, i) => expre(p, t, 0, { miedo: 1, mirar: [0.2, 0.2], fase: i }));
          cam.fov = vert ? 46 : 36; cam.position.set(E.x - 0.2 + k * 0.4, 1.8, 7.8 - k * 0.8); cam.lookAt(E.x - 0.3, 1.6, 2.0); }
        else { mostrar(); cam.fov = vert ? 52 : 40; cam.position.set(E.x + 3.0 - k * 1.5, 1.6 + k * 0.6, 11 - k * 2.5); cam.lookAt(E.x - 0.8, 3.0, -1); }
        break; }
      case 'patrulla': { salaModo('x'); lluv(); mostrar(negri, agente); ext.userData.auto.visible = true; ext.userData.luzSirena.intensity = 6 + Math.sin(t * 14) * 6;
        ext.userData.sirena.material.color.set(Math.sin(t * 14) > 0 ? '#3a7bff' : '#0a1a40');
        pon(negri, E.x + 2.6 - k * 2.0, 1.62, 4.2 - k * 1.0, -2.5); pon(agente, E.x + 3.4 - k * 2.0, 1.62, 4.4 - k * 1.0, -2.5);
        [negri, agente].forEach((p, i) => { expre(p, t, 0, { miedo: 0.2, mirar: [0, 0.1], fase: i }); p.g.position.y += Math.abs(Math.sin(t * 7 + i)) * 0.03; });
        cam.fov = vert ? 50 : 40; cam.position.set(E.x - 1.0, 2.6, 8.4); cam.lookAt(E.x + 1.2, 1.2, 2.6); break; }
      case 'negri_habla': case 'negri2': case 'negri3': case 'tv': { const fuera = sh.n === 'negri_habla'; mostrar(negri);
        if (fuera) { salaModo('x'); lluv(); pon(negri, E.x + 0.6, 1.62, 3.4, -0.4); } else if (sh.n === 'tv') { salaModo('x'); pon(negri, 0, 1.62, -40.6, 0); } else { salaModo('dorm'); pon(negri, 1.2, 1.62, 1.6, -1.2); linternas(negri, null, -3, 1, 1.6); }
        expre(negri, t, 0, { miedo: sh.n === 'negri2' ? 0.8 : 0.2, mirar: [0.3, 0], spk: sh.n === 'tv' ? null : 'I' }); if (sh.n !== 'negri2') negri.enojo(0.3);
        caraCam(negri, 1.85, 0.35, 30); if (sh.n === 'tv') extra = horaHTML('AÑOS DESPUÉS').replace('top:8.5%', 'top:8.5%'); break; }
      case 'madre_habla': case 'madre2': { const fuera = sh.n === 'madre_habla'; mostrar(madre);
        if (fuera) { salaModo('x'); lluv(); pon(madre, E.x - 0.6, 1.6, 3.0, 0.4); } else { salaModo('sala'); pon(madre, -1.0, 1.6, -0.4, 0.5); rojo.intensity = 0.8; rojo.position.set(-0.5, 1.4, 0.4); }
        expre(madre, t, 0, { miedo: 1, mirar: [0.4, 0.1], spk: 'M' }); caraCam(madre, 1.85, 0.35, 30); break; }
      case 'colegio': case 'humo': { salaModo('x'); mostrar(estef, amiga1, amiga2); const C = colegio.position;
        pon(estef, C.x, 1.0, C.z + 0.75, Math.PI); pon(amiga1, C.x - 0.7, 1.0, C.z, Math.PI / 2); pon(amiga2, C.x + 0.7, 1.0, C.z, -Math.PI / 2);
        [estef, amiga1, amiga2].forEach((p, i) => { expre(p, t, 0, { miedo: sh.n === 'humo' ? 1 : 0.5, mirar: [0, -0.5], fase: i }); p.brazos.forEach(b => b.rotation.x = -1.0); });
        estef.g.rotation.y = 0; estef.g.position.z = C.z + 0.75; estef.g.rotation.y = Math.PI;
        colegio.userData.vaso.position.x = 0.05 + Math.sin(t * 1.3) * 0.12; colegio.userData.vaso.position.z = 0.02 + Math.cos(t * 1.1) * 0.08; colegio.userData.llama.intensity = 2.6 + Math.sin(t * 23) * 0.6;
        if (sh.n === 'humo') { colegio.userData.humo.forEach((m, i) => { m.visible = true; const f = (m.userData.f + ti * 0.25) % 1; m.position.set(Math.sin(m.userData.a + t) * 0.15 * (1 - f), 0.78 + f * 0.6, f * 0.7 + Math.cos(m.userData.a) * 0.06); m.scale.setScalar(0.6 + f * 1.5); });
          estef.abrir(0.5); cam.fov = vert ? 40 : 32; cam.position.set(C.x + 0.5, 1.45, C.z - 1.5 + k * 0.3); cam.lookAt(C.x, 0.95, C.z + 0.45); llave.intensity = 1.5; llave.position.set(C.x, 1.6, C.z - 0.6); }
        else { cam.fov = vert ? 44 : 34; cam.position.set(C.x + 1.3, 1.7, C.z - 1.6 + k * 0.3); cam.lookAt(C.x, 0.8, C.z); }
        break; }
      case 'estef': { salaModo('dorm'); mostrar(estef); pon(estef, -1.6, 1.22, -1.55, 0.4); expre(estef, t, 0, { miedo: 1, mirar: [Math.sin(t * 1.5) * 0.7, 0.1] });
        estef.brazos.forEach((b, j) => { b.rotation.x = -1.1; b.rotation.z = (j ? 1 : -1) * 0.35; }); rojo.intensity = 1.2; rojo.position.set(-0.6, 1.2, -0.6);
        cam.fov = vert ? 44 : 34; cam.position.set(0.2 + k * 0.2, 1.8, 2.2 - k * 0.4); cam.lookAt(-1.4, 1.0, -1.3); break; }
      case 'vela': { salaModo('sala'); mostrar(); marco.visible = true; marco.children[1].material.map = sh.quemada === 1 ? texFoto : texFoto0; velaM.visible = true; llamaV.intensity = 2 + Math.sin(t * 23) * 0.4;
        cam.fov = vert ? 34 : 26; cam.position.set(-1.0, 1.1, -0.2); cam.lookAt(-1.5, 0.55, -1.0); llave.intensity = 1.4; llave.position.set(-1.0, 1.4, -0.4); rojo.intensity = 0.8; rojo.position.set(-1.8, 0.8, -0.8); break; }
      case 'piso': { salaModo('sala'); mostrar(); sombra.visible = true; cruces.forEach((c, i) => c.rotation.z = Math.sin(t * 3 + i) * 0.25 * Math.min(1, k * 2));
        cam.fov = vert ? 44 : 34; cam.position.set(-1.6 + k * 0.4, 1.5, 2.6); cam.lookAt(3.0, 1.3, 1.1); luzPasillo.intensity = 6 + Math.sin(t * 17) * 3; break; }
      case 'agente_habla': case 'agente2': { salaModo(sh.n === 'agente_habla' ? 'dorm' : 'sala'); mostrar(agente); pon(agente, 1.8, 1.62, 0.9, -1.2);
        expre(agente, t, 0, { miedo: 1, mirar: [-0.4, 0], spk: 'A' }); caraCam(agente, 1.85, 0.35, 30); break; }
      case 'cristo': { salaModo('sala'); mostrar(); cristo.visible = true; cruces.forEach((c, i) => c.rotation.z = i === 1 ? 0.5 : 0);
        if (ti % 1.6 < 0.2) extra = golpe('¡PUM!'); cam.fov = vert ? 36 : 28; cam.position.set(0.9 + Math.sin(t * 50) * 0.01 * (ti % 1.6 < 0.15), 1.2, -1.0); cam.lookAt(0.5, 1.0, -2.9); llave.intensity = 1.5; llave.position.set(0.6, 1.6, -1.6); break; }
      case 'mancha': { salaModo('sala'); mostrar(negri, agente); mancha.visible = true; pon(negri, -0.6, 1.62, -0.2, -2.3); pon(agente, -2.3, 1.62, -0.1, 2.4);
        [negri, agente].forEach((p, i) => expre(p, t, 0, { miedo: 0.9, mirar: [0, -0.6], fase: i })); linternas(negri, agente, -1.5, 0.45, -1.0);
        cam.fov = vert ? 42 : 34; cam.position.set(-1.4, 1.6, 1.4 - k * 0.3); cam.lookAt(-1.5, 0.5, -1.0); break; }
      case 'informe': { salaModo('x'); mostrar(negri); const P = comisaria.position; pon(negri, P.x, 1.35, P.z + 0.6, Math.PI); expre(negri, t, 0, { miedo: 0.4, mirar: [0, -0.4] });
        negri.brazos.forEach(b => b.rotation.x = -1.0); if (k > 0.35) extra = notaHTML('...una situación de misterio y rareza... hechos inexplicables.');
        cam.fov = vert ? 44 : 34; cam.position.set(P.x + 1.4, 1.6, P.z + 1.8 - k * 0.3); cam.lookAt(P.x, 1.0, P.z + 0.2); break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
