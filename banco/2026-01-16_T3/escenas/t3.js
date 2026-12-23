// Ridmer · Terror T3 Enfield, estilo animado (22-dic)
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 273.86, "segs": [{"spk": "N", "t0": 0.3, "dur": 5.2, "words": [[0.293, 0.32], [0.36, 0.96], [1.08, 1.28], [1.4, 1.52], [1.68, 2.16], [2.24, 2.72], [2.8, 2.88], [2.96, 3.2], [3.36, 3.52], [3.56, 3.92], [4.053, 4.56], [4.667, 5.2]]}, {"spk": "N", "t0": 6.1, "dur": 34.64, "words": [[0.081, 1.041], [1.121, 1.281], [1.361, 1.681], [1.721, 1.761], [1.841, 2.721], [3.041, 3.361], [3.441, 3.481], [3.521, 3.601], [3.681, 3.761], [3.841, 4.161], [4.241, 4.321], [4.481, 4.641], [4.721, 5.441], [5.521, 5.761], [5.841, 5.921], [5.961, 6.961], [7.041, 7.201], [7.281, 7.441], [7.601, 7.841], [7.921, 8.001], [8.081, 8.321], [8.401, 8.481], [8.521, 8.561], [8.641, 8.961], [9.121, 9.201], [9.281, 9.361], [9.401, 9.681], [9.761, 10.401], [10.481, 10.721], [10.801, 10.881], [10.961, 11.201], [11.361, 11.441], [11.521, 11.761], [11.921, 12.961], [13.041, 13.201], [13.281, 13.521], [13.601, 14.641], [14.681, 14.721], [14.801, 14.961], [15.041, 15.281], [15.441, 16.721], [16.841, 17.041], [17.121, 17.361], [17.601, 17.921], [18.001, 19.041], [19.121, 19.281], [19.361, 19.681], [19.761, 20.321], [20.401, 20.481], [20.561, 20.801], [20.841, 21.121], [21.201, 22.401], [22.481, 22.561], [22.641, 22.721], [22.761, 23.041], [23.081, 23.121], [23.201, 23.841], [23.921, 24.481], [24.521, 24.561], [24.641, 24.881], [25.041, 25.681], [25.721, 25.761], [25.841, 25.921], [26.001, 26.321], [26.401, 26.881], [26.961, 27.041], [27.161, 27.361], [27.441, 28.721], [28.881, 29.601], [29.721, 30.161], [30.361, 30.961], [31.041, 31.121], [31.201, 32.321], [32.401, 32.481], [32.641, 32.721], [32.801, 33.201], [33.281, 33.601], [33.681, 33.841], [33.921, 34.721]]}, {"spk": "J", "t0": 41.09, "dur": 3.2, "words": [[0.08, 0.84], [1.12, 1.28], [1.36, 1.76], [1.8, 1.84], [1.92, 2.12], [2.16, 3.2]]}, {"spk": "N", "t0": 44.64, "dur": 21.84, "words": [[0.074, 0.32], [0.36, 1.0], [1.12, 1.2], [1.28, 1.8], [2.0, 2.24], [2.28, 3.08], [3.36, 3.52], [3.6, 3.68], [3.76, 3.84], [3.92, 4.0], [4.08, 4.32], [4.4, 4.48], [4.56, 4.64], [4.72, 5.32], [5.52, 5.84], [5.88, 5.92], [6.0, 6.52], [6.8, 6.88], [6.92, 6.96], [7.04, 7.08], [7.12, 8.04], [8.08, 8.24], [8.32, 8.64], [8.72, 8.8], [8.907, 9.12], [9.2, 9.6], [9.76, 10.08], [10.12, 10.48], [10.56, 10.8], [10.88, 11.6], [11.92, 12.16], [12.2, 12.24], [12.32, 12.72], [12.8, 12.88], [12.92, 13.2], [13.32, 13.44], [13.52, 13.6], [14.0, 14.427], [14.453, 14.48], [14.56, 14.64], [14.72, 15.12], [15.2, 15.52], [15.56, 15.6], [15.64, 16.453], [16.507, 16.56], [16.64, 16.8], [16.88, 17.12], [17.16, 17.2], [17.32, 17.76], [17.84, 18.08], [18.12, 18.16], [18.24, 18.48], [18.52, 19.6], [19.68, 19.92], [20.0, 20.64], [20.72, 20.8], [20.92, 21.12], [21.2, 21.84]]}, {"spk": "P", "t0": 66.83, "dur": 3.04, "words": [[0.24, 1.36], [1.68, 1.84], [1.92, 2.24], [2.32, 3.12]]}, {"spk": "N", "t0": 70.22, "dur": 67.2, "words": [[0.16, 0.96], [1.36, 2.08], [2.16, 2.24], [2.32, 3.2], [3.587, 4.0], [4.64, 5.04], [5.68, 6.08], [6.64, 7.04], [7.12, 7.2], [7.28, 7.32], [7.36, 7.92], [8.56, 9.28], [9.76, 10.08], [10.16, 10.56], [10.64, 10.72], [10.8, 11.6], [11.72, 11.84], [11.92, 12.08], [12.2, 12.48], [12.56, 13.04], [13.16, 13.36], [13.4, 14.24], [14.56, 14.88], [15.04, 15.28], [15.36, 15.4], [15.44, 15.6], [15.68, 16.0], [16.08, 16.16], [16.24, 16.48], [16.56, 17.36], [17.48, 17.6], [17.68, 17.92], [18.0, 18.72], [18.76, 18.8], [18.88, 19.12], [19.2, 19.28], [19.36, 19.68], [19.72, 19.76], [19.84, 19.92], [20.0, 20.64], [21.2, 21.44], [21.56, 22.24], [22.28, 22.32], [22.4, 23.2], [23.32, 23.6], [23.64, 23.68], [23.72, 23.76], [23.84, 24.52], [24.8, 25.2], [25.36, 25.6], [25.76, 26.4], [26.48, 26.56], [26.64, 27.44], [27.52, 27.6], [27.76, 28.4], [29.04, 29.2], [29.28, 29.44], [29.6, 30.16], [30.56, 30.72], [30.8, 30.96], [31.04, 31.44], [31.56, 32.32], [32.4, 32.8], [32.96, 33.04], [33.12, 33.2], [33.28, 33.52], [33.6, 33.68], [33.72, 33.76], [33.84, 34.6], [34.88, 35.12], [35.2, 35.28], [35.36, 35.84], [35.92, 36.32], [36.56, 36.64], [36.72, 36.96], [37.04, 37.08], [37.12, 37.16], [37.2, 37.84], [38.32, 38.48], [38.56, 38.64], [38.8, 38.96], [39.04, 39.12], [39.16, 39.2], [39.28, 40.16], [40.4, 40.8], [40.88, 41.04], [41.12, 42.08], [42.16, 42.2], [42.24, 42.72], [42.88, 43.28], [43.36, 43.76], [43.84, 43.88], [43.92, 44.0], [44.08, 44.72], [45.12, 45.6], [45.68, 45.76], [45.84, 46.6], [46.8, 47.2], [47.28, 48.0], [48.08, 48.72], [48.88, 48.92], [48.96, 49.44], [50.0, 50.16], [50.24, 50.96], [51.04, 51.52], [51.909, 51.92], [52.0, 53.04], [53.12, 53.2], [53.24, 53.28], [53.44, 54.32], [54.4, 54.56], [54.72, 55.04], [55.16, 55.52], [55.56, 55.6], [55.68, 56.24], [56.72, 56.8], [56.88, 57.28], [57.36, 57.76], [57.84, 57.92], [58.0, 58.24], [58.4, 59.2], [59.68, 59.84], [59.92, 60.16], [60.24, 60.32], [60.4, 60.96], [61.12, 61.44], [61.52, 61.6], [61.64, 61.68], [61.84, 62.48], [62.56, 62.72], [62.8, 62.88], [62.92, 62.96], [63.04, 63.76], [63.8, 64.08], [64.12, 64.16], [64.24, 64.48], [64.56, 64.64], [64.68, 64.72], [64.8, 65.64], [66.0, 66.4], [66.44, 66.48], [66.64, 67.28]]}, {"spk": "C", "t0": 137.77, "dur": 1.6, "words": [[0.08, 0.56], [0.64, 0.88], [1.12, 1.6]]}, {"spk": "H", "t0": 139.72, "dur": 1.44, "words": [[0.4, 0.56], [0.64, 1.44]]}, {"spk": "N", "t0": 141.51, "dur": 3.92, "words": [[0.07, 0.08], [0.12, 0.16], [0.32, 0.56], [0.64, 0.72], [0.8, 1.6], [1.76, 1.92], [2.0, 2.16], [2.32, 2.88], [2.96, 3.92]]}, {"spk": "H", "t0": 145.78, "dur": 3.6, "words": [[0.16, 0.24], [0.32, 0.4], [0.48, 0.72], [0.84, 1.44], [1.52, 1.6], [1.68, 1.76], [1.84, 2.08], [2.16, 2.32], [2.4, 2.48], [2.6, 2.72], [2.76, 2.8], [2.88, 2.96], [3.08, 3.68]]}, {"spk": "N", "t0": 149.73, "dur": 60.24, "words": [[0.08, 0.4], [0.56, 0.96], [1.0, 1.04], [1.12, 1.92], [2.16, 2.24], [2.32, 2.8], [2.96, 3.68], [4.0, 4.24], [4.28, 4.56], [4.64, 4.88], [4.92, 4.96], [5.04, 5.88], [6.16, 6.32], [6.48, 6.96], [7.0, 7.44], [7.52, 7.92], [7.96, 8.0], [8.08, 8.8], [8.84, 8.88], [8.92, 8.96], [9.04, 9.12], [9.2, 9.36], [9.44, 10.24], [10.36, 10.8], [10.88, 10.96], [11.04, 11.44], [11.52, 11.6], [11.64, 11.92], [12.0, 12.56], [12.64, 12.72], [12.8, 12.88], [12.96, 14.08], [14.12, 14.16], [14.24, 14.56], [14.64, 15.2], [15.24, 15.76], [15.84, 15.92], [16.04, 16.4], [16.56, 16.8], [16.96, 17.6], [17.68, 17.84], [17.92, 18.24], [18.28, 18.32], [18.4, 18.64], [18.72, 18.8], [18.84, 19.28], [19.32, 19.36], [19.44, 19.48], [19.52, 20.4], [20.48, 20.56], [20.64, 21.12], [21.2, 21.28], [21.36, 21.68], [21.8, 22.16], [22.2, 23.44], [23.493, 23.92], [24.0, 24.08], [24.16, 25.36], [25.44, 25.76], [25.84, 26.24], [26.32, 26.4], [26.48, 26.72], [26.8, 27.12], [27.2, 28.32], [28.4, 28.8], [28.88, 29.28], [29.36, 29.44], [29.52, 29.76], [29.84, 30.24], [30.32, 30.72], [30.76, 30.8], [30.96, 31.52], [31.64, 31.84], [31.88, 31.92], [32.0, 32.08], [32.16, 32.48], [32.8, 32.88], [33.0, 33.36], [33.44, 34.64], [34.72, 35.2], [35.24, 35.44], [35.52, 35.6], [35.64, 35.68], [35.76, 36.0], [36.08, 36.56], [36.64, 37.2], [37.28, 37.68], [37.88, 38.96], [39.04, 39.12], [39.2, 39.68], [39.76, 39.84], [39.88, 39.92], [40.0, 40.32], [40.4, 40.88], [40.96, 41.04], [41.12, 41.2], [41.32, 41.76], [42.08, 42.16], [42.24, 42.64], [42.72, 43.48], [43.92, 44.24], [44.32, 44.48], [44.56, 44.72], [44.88, 45.04], [45.28, 45.52], [45.68, 45.92], [46.0, 46.32], [46.44, 46.96], [47.429, 47.44], [47.52, 47.6], [47.68, 48.16], [48.24, 48.32], [48.48, 48.56], [48.64, 49.28], [49.36, 49.68], [49.76, 49.84], [49.88, 50.16], [50.72, 51.04], [51.12, 51.2], [51.36, 51.6], [51.76, 52.64], [53.52, 53.6], [53.64, 53.68], [53.76, 54.24], [54.28, 54.32], [54.48, 55.2], [55.28, 55.36], [55.44, 55.68], [55.76, 55.84], [56.0, 56.16], [56.24, 57.12], [57.24, 57.64], [57.68, 57.72], [57.76, 58.08], [58.16, 58.24], [58.32, 58.48], [58.64, 59.12], [59.16, 59.2], [59.28, 59.52], [59.6, 60.32]]}, {"spk": "G", "t0": 210.32, "dur": 1.36, "words": [[0.24, 0.56], [0.64, 1.44]]}, {"spk": "N", "t0": 212.03, "dur": 7.44, "words": [[0.08, 0.24], [0.36, 1.04], [1.6, 1.68], [1.76, 2.0], [2.08, 2.32], [2.36, 2.88], [3.12, 3.84], [4.16, 4.4], [4.48, 4.56], [4.64, 4.88], [4.92, 5.36], [5.4, 5.44], [5.52, 5.68], [5.76, 6.24], [6.64, 6.72], [6.8, 7.52]]}, {"spk": "B", "t0": 219.82, "dur": 8.88, "words": [[0.16, 0.24], [0.32, 0.64], [0.72, 1.6], [1.92, 2.16], [2.2, 2.24], [2.32, 3.44], [3.76, 3.84], [3.92, 4.72], [5.04, 5.12], [5.2, 5.44], [5.52, 5.6], [5.68, 5.84], [5.92, 6.64], [6.96, 7.04], [7.08, 7.12], [7.2, 7.96], [8.24, 8.96]]}, {"spk": "N", "t0": 229.05, "dur": 42.96, "words": [[0.16, 0.48], [0.56, 0.64], [0.76, 0.92], [0.96, 1.04], [1.08, 1.28], [1.36, 1.44], [1.52, 1.92], [2.04, 2.16], [2.24, 2.56], [2.64, 3.48], [3.76, 3.84], [3.88, 3.92], [4.0, 4.4], [4.52, 4.8], [4.88, 5.6], [5.84, 6.32], [6.4, 6.64], [6.72, 6.8], [6.84, 7.36], [7.52, 7.84], [7.92, 8.0], [8.04, 8.32], [8.4, 9.32], [9.68, 10.0], [10.08, 10.16], [10.28, 10.88], [11.36, 11.76], [11.84, 12.16], [12.24, 12.32], [12.4, 13.04], [13.28, 13.36], [13.44, 13.76], [13.84, 14.16], [14.24, 14.4], [14.44, 14.48], [14.56, 15.04], [15.12, 15.36], [15.4, 15.68], [15.76, 16.16], [16.24, 16.32], [16.4, 17.04], [17.28, 17.44], [17.52, 18.08], [18.16, 18.4], [18.48, 18.56], [18.64, 18.8], [18.88, 19.2], [19.24, 19.6], [19.68, 20.36], [20.64, 21.2], [21.28, 21.36], [21.44, 22.16], [22.28, 22.72], [22.8, 22.88], [22.92, 22.96], [23.0, 23.28], [23.36, 23.44], [23.52, 24.24], [24.32, 24.48], [24.56, 24.72], [24.88, 25.04], [25.12, 25.28], [25.32, 25.52], [25.6, 25.76], [25.84, 26.4], [26.56, 26.72], [26.8, 27.28], [27.36, 27.44], [27.52, 27.6], [27.72, 28.08], [28.32, 28.48], [28.56, 29.12], [29.52, 29.68], [29.76, 30.08], [30.16, 30.24], [30.36, 30.72], [30.8, 30.96], [31.04, 31.12], [31.2, 31.84], [31.92, 32.24], [32.28, 32.32], [32.4, 33.04], [33.093, 33.2], [33.28, 33.32], [33.36, 34.0], [34.04, 34.08], [34.16, 34.2], [34.24, 34.64], [34.72, 35.12], [35.28, 35.52], [35.6, 36.24], [36.4, 37.28], [37.32, 37.36], [37.6, 37.92], [38.0, 38.08], [38.16, 38.48], [38.6, 39.28], [39.76, 40.24], [40.32, 40.48], [40.64, 40.8], [40.88, 41.44], [41.52, 42.0], [42.04, 42.08], [42.16, 43.04]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "1:00 AM", "dur": 6.1, "v": 0, "t_ini": 0, "dur_tot": 6.1}, {"t": 6.1, "n": "casa", "hora": "9:30 PM", "cab": ["ENFIELD, LONDRES", "31 DE AGOSTO DE 1977"], "dur": 5.597, "v": 0, "t_ini": 6.1, "dur_tot": 16.791}, {"t": 11.697, "n": "casa", "hora": "9:30 PM", "dur": 5.597, "v": 1, "t_ini": 6.1, "dur_tot": 16.791}, {"t": 17.294, "n": "casa", "hora": "9:30 PM", "dur": 5.597, "v": 2, "t_ini": 6.1, "dur_tot": 16.791}, {"t": 22.891, "n": "casa", "hora": "9:30 PM", "dur": 5.92, "v": 0, "t_ini": 22.891, "dur_tot": 5.92}, {"t": 28.811, "n": "cuarto", "hora": "9:30 PM", "dur": 6.039, "v": 0, "t_ini": 28.811, "dur_tot": 12.079}, {"t": 34.85, "n": "cuarto", "hora": "9:30 PM", "dur": 6.04, "v": 1, "t_ini": 28.811, "dur_tot": 12.079}, {"t": 40.89, "n": "janet_habla", "hora": "9:30 PM", "dur": 3.75, "v": 0, "t_ini": 40.89, "dur_tot": 3.75}, {"t": 44.64, "n": "mama_entra", "hora": "9:30 PM", "dur": 5.47, "v": 0, "t_ini": 44.64, "dur_tot": 5.47}, {"t": 50.11, "n": "comoda", "hora": "9:30 PM", "dur": 6.8, "v": 0, "t_ini": 50.11, "dur_tot": 6.8}, {"t": 56.91, "n": "empuja", "hora": "9:30 PM", "dur": 4.86, "v": 0, "t_ini": 56.91, "dur_tot": 9.72}, {"t": 61.77, "n": "empuja", "hora": "9:30 PM", "dur": 4.86, "v": 1, "t_ini": 56.91, "dur_tot": 9.72}, {"t": 66.63, "n": "peggy_habla", "hora": "9:30 PM", "dur": 3.59, "v": 0, "t_ini": 66.63, "dur_tot": 3.59}, {"t": 70.22, "n": "pared", "hora": "9:30 PM", "dur": 4.997, "v": 0, "t_ini": 70.22, "dur_tot": 14.99}, {"t": 75.217, "n": "pared", "hora": "9:30 PM", "dur": 4.996, "v": 1, "t_ini": 70.22, "dur_tot": 14.99}, {"t": 80.213, "n": "pared", "hora": "9:30 PM", "dur": 4.997, "v": 2, "t_ini": 70.22, "dur_tot": 14.99}, {"t": 85.21, "n": "huyen", "hora": "9:30 PM", "dur": 6.16, "v": 0, "t_ini": 85.21, "dur_tot": 6.16}, {"t": 91.37, "n": "vic", "dur": 4.4, "v": 0, "t_ini": 91.37, "dur_tot": 17.6}, {"t": 95.77, "n": "vic", "dur": 4.4, "v": 1, "t_ini": 91.37, "dur_tot": 17.6}, {"t": 100.17, "n": "vic", "dur": 4.4, "v": 2, "t_ini": 91.37, "dur_tot": 17.6}, {"t": 104.57, "n": "vic", "dur": 4.4, "v": 3, "t_ini": 91.37, "dur_tot": 17.6}, {"t": 108.97, "n": "llegan", "hora": "1:00 AM", "dur": 6.32, "v": 0, "t_ini": 108.97, "dur_tot": 6.32}, {"t": 115.29, "n": "sala", "hora": "1:00 AM", "dur": 7.32, "v": 0, "t_ini": 115.29, "dur_tot": 7.32}, {"t": 122.61, "n": "sala", "hora": "1:00 AM", "mueve": 1, "dur": 5.003, "v": 0, "t_ini": 122.61, "dur_tot": 15.01}, {"t": 127.613, "n": "sala", "hora": "1:00 AM", "mueve": 1, "dur": 5.004, "v": 1, "t_ini": 122.61, "dur_tot": 15.01}, {"t": 132.617, "n": "sala", "hora": "1:00 AM", "mueve": 1, "dur": 5.003, "v": 2, "t_ini": 122.61, "dur_tot": 15.01}, {"t": 137.62, "n": "comp_habla", "hora": "1:00 AM", "dur": 2.0, "v": 0, "t_ini": 137.62, "dur_tot": 2.0}, {"t": 139.62, "n": "heeps_habla", "hora": "1:00 AM", "dur": 1.89, "v": 0, "t_ini": 139.62, "dur_tot": 1.89}, {"t": 141.51, "n": "declaracion", "dur": 6.085, "v": 0, "t_ini": 141.51, "dur_tot": 12.17}, {"t": 147.595, "n": "declaracion", "dur": 6.085, "v": 1, "t_ini": 141.51, "dur_tot": 12.17}, {"t": 153.68, "n": "lego", "dur": 4.815, "v": 0, "t_ini": 153.68, "dur_tot": 19.26}, {"t": 158.495, "n": "lego", "dur": 4.815, "v": 1, "t_ini": 153.68, "dur_tot": 19.26}, {"t": 163.31, "n": "lego", "dur": 4.815, "v": 2, "t_ini": 153.68, "dur_tot": 19.26}, {"t": 168.125, "n": "lego", "dur": 4.815, "v": 3, "t_ini": 153.68, "dur_tot": 19.26}, {"t": 172.94, "n": "investigadores", "dur": 4.884, "v": 0, "t_ini": 172.94, "dur_tot": 24.42}, {"t": 177.824, "n": "investigadores", "dur": 4.884, "v": 1, "t_ini": 172.94, "dur_tot": 24.42}, {"t": 182.708, "n": "investigadores", "dur": 4.884, "v": 2, "t_ini": 172.94, "dur_tot": 24.42}, {"t": 187.592, "n": "investigadores", "dur": 4.884, "v": 3, "t_ini": 172.94, "dur_tot": 24.42}, {"t": 192.476, "n": "investigadores", "dur": 4.884, "v": 4, "t_ini": 172.94, "dur_tot": 24.42}, {"t": 197.36, "n": "diciembre", "hora": "DIC 1977", "dur": 4.27, "v": 0, "t_ini": 197.36, "dur_tot": 12.81}, {"t": 201.63, "n": "diciembre", "hora": "DIC 1977", "dur": 4.27, "v": 1, "t_ini": 197.36, "dur_tot": 12.81}, {"t": 205.9, "n": "diciembre", "hora": "DIC 1977", "dur": 4.27, "v": 2, "t_ini": 197.36, "dur_tot": 12.81}, {"t": 210.17, "n": "grosse_habla", "hora": "DIC 1977", "dur": 1.86, "v": 0, "t_ini": 210.17, "dur_tot": 1.86}, {"t": 212.03, "n": "diciembre", "hora": "DIC 1977", "dur": 3.795, "v": 0, "t_ini": 212.03, "dur_tot": 7.59}, {"t": 215.825, "n": "diciembre", "hora": "DIC 1977", "dur": 3.795, "v": 1, "t_ini": 212.03, "dur_tot": 7.59}, {"t": 219.62, "n": "bill", "hora": "DIC 1977", "dur": 4.715, "v": 0, "t_ini": 219.62, "dur_tot": 9.43}, {"t": 224.335, "n": "bill", "hora": "DIC 1977", "dur": 4.715, "v": 1, "t_ini": 219.62, "dur_tot": 9.43}, {"t": 229.05, "n": "cinta", "dur": 5.655, "v": 0, "t_ini": 229.05, "dur_tot": 11.31}, {"t": 234.705, "n": "cinta", "dur": 5.655, "v": 1, "t_ini": 229.05, "dur_tot": 11.31}, {"t": 240.36, "n": "rincon", "dur": 6.16, "v": 0, "t_ini": 240.36, "dur_tot": 6.16}, {"t": 246.52, "n": "cuarto", "dur": 6.12, "v": 0, "t_ini": 246.52, "dur_tot": 12.24}, {"t": 252.64, "n": "cuarto", "dur": 6.12, "v": 1, "t_ini": 246.52, "dur_tot": 12.24}, {"t": 258.76, "n": "final", "cab": ["ENFIELD, LONDRES", "1977 – 1978"], "dur": 5.033, "v": 0, "t_ini": 258.76, "dur_tot": 15.1}, {"t": 263.793, "n": "final", "dur": 5.034, "v": 1, "t_ini": 258.76, "dur_tot": 15.1}, {"t": 268.827, "n": "final", "dur": 5.033, "v": 2, "t_ini": 258.76, "dur_tot": 15.1}], "subs": [{"t0": 0.593, "t1": 1.7, "txt": "UNA POLICÍA FIRMÓ", "key": "POLICÍA"}, {"t0": 1.7, "t1": 3.1, "txt": "UNA DECLARACIÓN DICIENDO", "key": "DECLARACIÓN"}, {"t0": 3.1, "t1": 3.86, "txt": "QUE VIO UNA", "key": ""}, {"t0": 3.86, "t1": 5.65, "txt": "SILLA MOVERSE SOLA.", "key": "MOVERSE"}, {"t0": 6.181, "t1": 7.221, "txt": "ENFIELD,", "key": "ENFIELD"}, {"t0": 7.221, "t1": 7.941, "txt": "AL NORTE DE", "key": "NORTE"}, {"t0": 7.941, "t1": 9.141, "txt": "LONDRES.", "key": "LONDRES"}, {"t0": 9.141, "t1": 9.781, "txt": "TREINTA Y UNO", "key": "TREINTA"}, {"t0": 9.781, "t1": 10.581, "txt": "DE AGOSTO DE", "key": "AGOSTO"}, {"t0": 10.581, "t1": 11.941, "txt": "MIL NOVECIENTOS SETENTA", "key": "NOVECIENTOS"}, {"t0": 11.941, "t1": 13.141, "txt": "Y SIETE.", "key": "SIETE"}, {"t0": 13.141, "t1": 14.021, "txt": "SON LAS NUEVE", "key": "NUEVE"}, {"t0": 14.021, "t1": 14.621, "txt": "Y MEDIA DE", "key": "MEDIA"}, {"t0": 14.621, "t1": 15.381, "txt": "LA NOCHE EN", "key": "NOCHE"}, {"t0": 15.381, "t1": 16.581, "txt": "EL NÚMERO DOSCIENTOS", "key": "DOSCIENTOS"}, {"t0": 16.581, "t1": 17.461, "txt": "OCHENTA Y CUATRO", "key": "OCHENTA"}, {"t0": 17.461, "t1": 19.141, "txt": "DE GREEN STREET.", "key": "STREET"}, {"t0": 19.141, "t1": 20.781, "txt": "UNA CASA SENCILLA,", "key": "SENCILLA"}, {"t0": 20.781, "t1": 21.541, "txt": "DE UNA CALLE", "key": "CALLE"}, {"t0": 21.541, "t1": 22.941, "txt": "TRANQUILA.", "key": "TRANQUILA"}, {"t0": 22.941, "t1": 24.101, "txt": "ALLÍ VIVE PEGGY", "key": "PEGGY"}, {"t0": 24.101, "t1": 25.221, "txt": "HODGSON,", "key": "HODGSON"}, {"t0": 25.221, "t1": 26.501, "txt": "UNA MADRE SOLA,", "key": "MADRE"}, {"t0": 26.501, "t1": 27.301, "txt": "CON SUS CUATRO", "key": "CUATRO"}, {"t0": 27.301, "t1": 28.581, "txt": "HIJOS.", "key": "HIJOS"}, {"t0": 28.581, "t1": 29.181, "txt": "EN EL CUARTO", "key": "CUARTO"}, {"t0": 29.181, "t1": 30.021, "txt": "DE ARRIBA,", "key": "ARRIBA"}, {"t0": 30.021, "t1": 30.621, "txt": "JANET,", "key": "JANET"}, {"t0": 30.621, "t1": 31.821, "txt": "DE ONCE AÑOS,", "key": ""}, {"t0": 31.821, "t1": 32.501, "txt": "Y SU HERMANO", "key": "HERMANO"}, {"t0": 32.501, "t1": 33.541, "txt": "JOHNNY YA ESTÁN", "key": "JOHNNY"}, {"t0": 33.541, "t1": 34.981, "txt": "ACOSTADOS.", "key": "ACOSTADOS"}, {"t0": 34.981, "t1": 37.141, "txt": "ENTONCES ESCUCHAN ALGO.", "key": "ENTONCES"}, {"t0": 37.141, "t1": 38.501, "txt": "UN ARRASTRE.", "key": "ARRASTRE"}, {"t0": 38.501, "t1": 39.381, "txt": "COMO SI ALGUIEN", "key": "ALGUIEN"}, {"t0": 39.381, "t1": 41.17, "txt": "MOVIERA LOS MUEBLES.", "key": "MOVIERA"}, {"t0": 41.17, "t1": 42.21, "txt": "—¡MAMÁ!", "key": ""}, {"t0": 42.21, "t1": 43.01, "txt": "LA CÓMODA SE", "key": "CÓMODA"}, {"t0": 43.01, "t1": 44.714, "txt": "ESTÁ MOVIENDO…", "key": "MOVIENDO"}, {"t0": 44.714, "t1": 45.76, "txt": "PEGGY HODGSON,", "key": "HODGSON"}, {"t0": 45.76, "t1": 46.64, "txt": "LA MADRE,", "key": "MADRE"}, {"t0": 46.64, "t1": 48.0, "txt": "SUBE MOLESTA.", "key": "MOLESTA"}, {"t0": 48.0, "t1": 48.56, "txt": "CREE QUE ES", "key": ""}, {"t0": 48.56, "t1": 49.2, "txt": "UN JUEGO DE", "key": "JUEGO"}, {"t0": 49.2, "t1": 50.16, "txt": "LOS NIÑOS.", "key": "NIÑOS"}, {"t0": 50.16, "t1": 51.44, "txt": "APAGA LA LUZ.", "key": "APAGA"}, {"t0": 51.44, "t1": 51.76, "txt": "Y EN LA", "key": ""}, {"t0": 51.76, "t1": 52.72, "txt": "OSCURIDAD,", "key": "OSCURIDAD"}, {"t0": 52.72, "t1": 53.547, "txt": "LA CÓMODA DE", "key": "CÓMODA"}, {"t0": 53.547, "t1": 54.76, "txt": "MADERA AVANZA SOLA", "key": "MADERA"}, {"t0": 54.76, "t1": 56.56, "txt": "CASI MEDIO METRO.", "key": "MEDIO"}, {"t0": 56.56, "t1": 57.44, "txt": "PEGGY LA EMPUJA", "key": "EMPUJA"}, {"t0": 57.44, "t1": 58.16, "txt": "DE VUELTA CONTRA", "key": "VUELTA"}, {"t0": 58.16, "t1": 59.093, "txt": "LA PARED.", "key": "PARED"}, {"t0": 59.093, "t1": 59.84, "txt": "Y LA CÓMODA", "key": "CÓMODA"}, {"t0": 59.84, "t1": 61.147, "txt": "VUELVE A AVANZAR,", "key": "AVANZAR"}, {"t0": 61.147, "t1": 61.8, "txt": "COMO SI ALGUIEN", "key": "ALGUIEN"}, {"t0": 61.8, "t1": 62.76, "txt": "LA EMPUJARA DESDE", "key": "EMPUJARA"}, {"t0": 62.76, "t1": 64.32, "txt": "EL OTRO LADO.", "key": ""}, {"t0": 64.32, "t1": 65.56, "txt": "AÑOS DESPUÉS LO", "key": "DESPUÉS"}, {"t0": 65.56, "t1": 66.63, "txt": "CONTÓ ASÍ:", "key": "CONTÓ"}, {"t0": 67.07, "t1": 68.51, "txt": "—SIMPLEMENTE…", "key": "SIMPLEMENTE"}, {"t0": 68.51, "t1": 70.38, "txt": "NO PODÍA CREERLO.", "key": "CREERLO"}, {"t0": 70.38, "t1": 72.54, "txt": "ENTONCES EMPIEZAN LOS", "key": "ENTONCES"}, {"t0": 72.54, "t1": 73.807, "txt": "GOLPES.", "key": "GOLPES"}, {"t0": 73.807, "t1": 74.37, "txt": "TOC.", "key": ""}, {"t0": 74.86, "t1": 75.41, "txt": "TOC.", "key": ""}, {"t0": 75.9, "t1": 76.45, "txt": "TOC.", "key": ""}, {"t0": 76.86, "t1": 77.58, "txt": "DENTRO DE LA", "key": "DENTRO"}, {"t0": 77.58, "t1": 78.29, "txt": "PARED.", "key": "PARED"}, {"t0": 78.78, "t1": 79.98, "txt": "LENTOS,", "key": "LENTOS"}, {"t0": 79.98, "t1": 81.02, "txt": "UNO DETRÁS DE", "key": "DETRÁS"}, {"t0": 81.02, "t1": 81.94, "txt": "OTRO,", "key": ""}, {"t0": 81.94, "t1": 82.78, "txt": "COMO SI ALGUIEN", "key": "ALGUIEN"}, {"t0": 82.78, "t1": 84.78, "txt": "LLAMARA DESDE ADENTRO.", "key": "LLAMARA"}, {"t0": 84.78, "t1": 85.66, "txt": "PEGGY AGARRA A", "key": "AGARRA"}, {"t0": 85.66, "t1": 86.46, "txt": "SUS HIJOS Y", "key": "HIJOS"}, {"t0": 86.46, "t1": 87.7, "txt": "SALE CORRIENDO,", "key": "CORRIENDO"}, {"t0": 87.7, "t1": 88.98, "txt": "EN PLENA NOCHE,", "key": "PLENA"}, {"t0": 88.98, "t1": 89.58, "txt": "A TOCAR LA", "key": "TOCAR"}, {"t0": 89.58, "t1": 90.22, "txt": "PUERTA DE LOS", "key": "PUERTA"}, {"t0": 90.22, "t1": 91.01, "txt": "VECINOS.", "key": "VECINOS"}, {"t0": 91.42, "t1": 92.5, "txt": "VIC NOTTINGHAM,", "key": "NOTTINGHAM"}, {"t0": 92.5, "t1": 93.54, "txt": "EL VECINO,", "key": "VECINO"}, {"t0": 93.54, "t1": 94.06, "txt": "ENTRA A LA", "key": "ENTRA"}, {"t0": 94.06, "t1": 95.02, "txt": "CASA.", "key": ""}, {"t0": 95.02, "t1": 96.7, "txt": "REVISA CADA CUARTO,", "key": "REVISA"}, {"t0": 96.7, "t1": 97.74, "txt": "EL JARDÍN,", "key": "JARDÍN"}, {"t0": 97.74, "t1": 98.77, "txt": "LAS ESCALERAS.", "key": "ESCALERAS"}, {"t0": 99.26, "t1": 100.78, "txt": "NO HAY NADIE.", "key": "NADIE"}, {"t0": 100.78, "t1": 101.78, "txt": "PERO LOS GOLPES", "key": "GOLPES"}, {"t0": 101.78, "t1": 102.62, "txt": "SIGUEN,", "key": "SIGUEN"}, {"t0": 102.62, "t1": 103.5, "txt": "AHORA EN LA", "key": "AHORA"}, {"t0": 103.5, "t1": 104.06, "txt": "PARED DE LA", "key": "PARED"}, {"t0": 104.06, "t1": 105.1, "txt": "COCINA.", "key": "COCINA"}, {"t0": 105.1, "t1": 106.14, "txt": "VIC NO ENTIENDE", "key": "ENTIENDE"}, {"t0": 106.14, "t1": 107.26, "txt": "NADA Y LLAMA", "key": "LLAMA"}, {"t0": 107.26, "t1": 108.54, "txt": "A LA POLICÍA.", "key": "POLICÍA"}, {"t0": 108.54, "t1": 109.26, "txt": "ES LA UNA", "key": ""}, {"t0": 109.26, "t1": 110.62, "txt": "DE LA MADRUGADA.", "key": "MADRUGADA"}, {"t0": 110.62, "t1": 112.38, "txt": "LLEGAN DOS AGENTES:", "key": "AGENTES"}, {"t0": 112.38, "t1": 113.58, "txt": "LA POLICÍA CAROLYN", "key": "POLICÍA"}, {"t0": 113.58, "t1": 114.3, "txt": "HEEPS Y SU", "key": "HEEPS"}, {"t0": 114.3, "t1": 115.34, "txt": "COMPAÑERO.", "key": "COMPAÑERO"}, {"t0": 115.34, "t1": 117.02, "txt": "ESCUCHAN LOS GOLPES.", "key": "ESCUCHAN"}, {"t0": 117.02, "t1": 118.3, "txt": "REVISAN PAREDES,", "key": "REVISAN"}, {"t0": 118.3, "t1": 119.81, "txt": "TUBERÍAS Y TECHO.", "key": "TUBERÍAS"}, {"t0": 120.22, "t1": 122.129, "txt": "NO ENCUENTRAN NADA.", "key": "ENCUENTRAN"}, {"t0": 122.129, "t1": 123.34, "txt": "Y ENTONCES,", "key": "ENTONCES"}, {"t0": 123.34, "t1": 124.62, "txt": "EN LA SALA,", "key": ""}, {"t0": 124.62, "t1": 125.78, "txt": "UNA SILLA EMPIEZA", "key": "EMPIEZA"}, {"t0": 125.78, "t1": 126.94, "txt": "A TEMBLAR.", "key": "TEMBLAR"}, {"t0": 126.94, "t1": 128.06, "txt": "LA AGENTE HEEPS", "key": "AGENTE"}, {"t0": 128.06, "t1": 129.9, "txt": "LA MIRA FIJAMENTE.", "key": "FIJAMENTE"}, {"t0": 129.9, "t1": 130.62, "txt": "LA SILLA SE", "key": "SILLA"}, {"t0": 130.62, "t1": 131.86, "txt": "DESLIZA SOLA POR", "key": "DESLIZA"}, {"t0": 131.86, "t1": 132.78, "txt": "EL PISO,", "key": ""}, {"t0": 132.78, "t1": 133.26, "txt": "MÁS DE UN", "key": ""}, {"t0": 133.26, "t1": 134.02, "txt": "METRO,", "key": "METRO"}, {"t0": 134.02, "t1": 134.78, "txt": "HACIA LA PARED", "key": "HACIA"}, {"t0": 134.78, "t1": 136.22, "txt": "DE LA COCINA.", "key": "COCINA"}, {"t0": 136.22, "t1": 137.85, "txt": "NADIE LA TOCA.", "key": "NADIE"}, {"t0": 137.85, "t1": 139.52, "txt": "—¿USTED VIO ESO?", "key": "USTED"}, {"t0": 140.12, "t1": 141.58, "txt": "—LO VI.", "key": ""}, {"t0": 141.58, "t1": 142.15, "txt": "Y LO PUSO", "key": ""}, {"t0": 142.15, "t1": 143.27, "txt": "POR ESCRITO,", "key": "ESCRITO"}, {"t0": 143.27, "t1": 144.47, "txt": "EN UNA DECLARACIÓN", "key": "DECLARACIÓN"}, {"t0": 144.47, "t1": 145.94, "txt": "FIRMADA:", "key": "FIRMADA"}, {"t0": 145.94, "t1": 146.62, "txt": "—VI LA SILLA", "key": "SILLA"}, {"t0": 146.62, "t1": 147.62, "txt": "DESLIZARSE POR EL", "key": "DESLIZARSE"}, {"t0": 147.62, "t1": 148.38, "txt": "SUELO HACIA LA", "key": "SUELO"}, {"t0": 148.38, "t1": 148.86, "txt": "PARED DE LA", "key": "PARED"}, {"t0": 148.86, "t1": 149.81, "txt": "COCINA.", "key": "COCINA"}, {"t0": 149.81, "t1": 150.85, "txt": "BUSCÓ CABLES O", "key": "CABLES"}, {"t0": 150.85, "t1": 151.89, "txt": "TRUCOS.", "key": "TRUCOS"}, {"t0": 151.89, "t1": 153.73, "txt": "NO ENCONTRÓ NINGUNO.", "key": "ENCONTRÓ"}, {"t0": 153.73, "t1": 154.65, "txt": "ESO FUE SOLO", "key": ""}, {"t0": 154.65, "t1": 155.89, "txt": "EL COMIENZO.", "key": "COMIENZO"}, {"t0": 155.89, "t1": 157.25, "txt": "LOS PERIODISTAS LLEGARON", "key": "PERIODISTAS"}, {"t0": 157.25, "t1": 158.57, "txt": "BUSCANDO EL TRUCO.", "key": "BUSCANDO"}, {"t0": 158.57, "t1": 158.93, "txt": "Y EN LOS", "key": ""}, {"t0": 158.93, "t1": 160.09, "txt": "DÍAS SIGUIENTES,", "key": "SIGUIENTES"}, {"t0": 160.09, "t1": 161.25, "txt": "CANICAS Y PIEZAS", "key": "CANICAS"}, {"t0": 161.25, "t1": 162.37, "txt": "DE LEGO VOLABAN", "key": "VOLABAN"}, {"t0": 162.37, "t1": 163.85, "txt": "POR LOS CUARTOS.", "key": "CUARTOS"}, {"t0": 163.85, "t1": 164.97, "txt": "A GRAHAM MORRIS,", "key": "GRAHAM"}, {"t0": 164.97, "t1": 166.29, "txt": "FOTÓGRAFO DEL PERIÓDICO", "key": "FOTÓGRAFO"}, {"t0": 166.29, "t1": 167.41, "txt": "DAILY MIRROR,", "key": "MIRROR"}, {"t0": 167.41, "t1": 168.13, "txt": "UNA PIEZA DE", "key": "PIEZA"}, {"t0": 168.13, "t1": 169.05, "txt": "LEGO LO GOLPEÓ", "key": "GOLPEÓ"}, {"t0": 169.05, "t1": 170.21, "txt": "EN LA FRENTE.", "key": "FRENTE"}, {"t0": 170.21, "t1": 171.09, "txt": "EL MORETÓN LE", "key": "MORETÓN"}, {"t0": 171.09, "t1": 173.223, "txt": "DURÓ VARIOS DÍAS.", "key": "VARIOS"}, {"t0": 173.223, "t1": 175.17, "txt": "LLEGARON DOS INVESTIGADORES,", "key": "INVESTIGADORES"}, {"t0": 175.17, "t1": 176.21, "txt": "MAURICE GROSSE Y", "key": "MAURICE"}, {"t0": 176.21, "t1": 178.13, "txt": "GUY LYON PLAYFAIR.", "key": "PLAYFAIR"}, {"t0": 178.13, "t1": 179.25, "txt": "GROSSE ESCUCHÓ CON", "key": "ESCUCHÓ"}, {"t0": 179.25, "t1": 180.49, "txt": "SUS PROPIOS OÍDOS", "key": "PROPIOS"}, {"t0": 180.49, "t1": 181.61, "txt": "UN ESTRUENDO DENTRO", "key": "ESTRUENDO"}, {"t0": 181.61, "t1": 182.53, "txt": "DE LA CASA", "key": ""}, {"t0": 182.53, "t1": 184.45, "txt": "Y DECIDIÓ QUEDARSE.", "key": "QUEDARSE"}, {"t0": 184.45, "t1": 185.37, "txt": "PASARON MÁS DE", "key": "PASARON"}, {"t0": 185.37, "t1": 186.37, "txt": "UN AÑO ALLÍ,", "key": ""}, {"t0": 186.37, "t1": 188.77, "txt": "GRABANDO NOCHES ENTERAS.", "key": "GRABANDO"}, {"t0": 188.77, "t1": 189.61, "txt": "UNA PERIODISTA DE", "key": "PERIODISTA"}, {"t0": 189.61, "t1": 190.69, "txt": "LA RADIO BBC", "key": "RADIO"}, {"t0": 190.69, "t1": 191.81, "txt": "QUE LOS ACOMPAÑÓ", "key": "ACOMPAÑÓ"}, {"t0": 191.81, "t1": 193.65, "txt": "LO RESUMIÓ ASÍ:", "key": "RESUMIÓ"}, {"t0": 193.65, "t1": 194.61, "txt": "SOLO SÉ QUE", "key": ""}, {"t0": 194.61, "t1": 195.73, "txt": "ALGO MUY RARO", "key": ""}, {"t0": 195.73, "t1": 197.159, "txt": "ESTABA PASANDO.", "key": "PASANDO"}, {"t0": 197.159, "t1": 197.97, "txt": "Y EN DICIEMBRE", "key": "DICIEMBRE"}, {"t0": 197.97, "t1": 199.09, "txt": "DE MIL NOVECIENTOS", "key": "NOVECIENTOS"}, {"t0": 199.09, "t1": 200.04, "txt": "SETENTA Y SIETE", "key": "SETENTA"}, {"t0": 200.45, "t1": 201.49, "txt": "PASÓ LO MÁS", "key": ""}, {"t0": 201.49, "t1": 202.52, "txt": "ESCALOFRIANTE.", "key": "ESCALOFRIANTE"}, {"t0": 203.25, "t1": 204.01, "txt": "DE LA GARGANTA", "key": "GARGANTA"}, {"t0": 204.01, "t1": 205.01, "txt": "DE JANET,", "key": "JANET"}, {"t0": 205.01, "t1": 205.73, "txt": "UNA NIÑA DE", "key": ""}, {"t0": 205.73, "t1": 206.97, "txt": "ONCE AÑOS,", "key": ""}, {"t0": 206.97, "t1": 207.89, "txt": "EMPEZÓ A SALIR", "key": "EMPEZÓ"}, {"t0": 207.89, "t1": 208.89, "txt": "UNA VOZ RONCA", "key": "RONCA"}, {"t0": 208.89, "t1": 210.56, "txt": "DE HOMBRE VIEJO.", "key": "HOMBRE"}, {"t0": 210.56, "t1": 212.11, "txt": "—¿QUIÉN ERES?", "key": "QUIÉN"}, {"t0": 212.11, "t1": 213.22, "txt": "LE PREGUNTARON.", "key": "PREGUNTARON"}, {"t0": 213.63, "t1": 214.39, "txt": "LA VOZ DIJO", "key": ""}, {"t0": 214.39, "t1": 216.19, "txt": "LLAMARSE BILL.", "key": "LLAMARSE"}, {"t0": 216.19, "t1": 216.95, "txt": "DIJO QUE HABÍA", "key": "HABÍA"}, {"t0": 216.95, "t1": 217.79, "txt": "VIVIDO EN ESA", "key": "VIVIDO"}, {"t0": 217.79, "t1": 218.67, "txt": "CASA.", "key": ""}, {"t0": 218.67, "t1": 219.98, "txt": "Y DIJO:", "key": ""}, {"t0": 219.98, "t1": 221.74, "txt": "—ME QUEDÉ CIEGO…", "key": "QUEDÉ"}, {"t0": 221.74, "t1": 223.58, "txt": "TUVE UNA HEMORRAGIA…", "key": "HEMORRAGIA"}, {"t0": 223.58, "t1": 224.86, "txt": "ME DORMÍ…", "key": "DORMÍ"}, {"t0": 224.86, "t1": 225.5, "txt": "Y MORÍ EN", "key": ""}, {"t0": 225.5, "t1": 226.78, "txt": "UNA SILLA.", "key": "SILLA"}, {"t0": 226.78, "t1": 228.06, "txt": "EN LA ESQUINA.", "key": "ESQUINA"}, {"t0": 228.06, "t1": 229.21, "txt": "ABAJO.", "key": "ABAJO"}, {"t0": 229.21, "t1": 230.01, "txt": "GROSSE LE TAPÓ", "key": "GROSSE"}, {"t0": 230.01, "t1": 230.57, "txt": "LA BOCA A", "key": ""}, {"t0": 230.57, "t1": 231.69, "txt": "JANET CON CINTA", "key": "JANET"}, {"t0": 231.69, "t1": 232.81, "txt": "ADHESIVA.", "key": "ADHESIVA"}, {"t0": 232.81, "t1": 233.57, "txt": "Y LA VOZ", "key": ""}, {"t0": 233.57, "t1": 234.89, "txt": "SIGUIÓ HABLANDO.", "key": "HABLANDO"}, {"t0": 234.89, "t1": 235.89, "txt": "OFRECIÓ DINERO A", "key": "OFRECIÓ"}, {"t0": 235.89, "t1": 237.09, "txt": "CUALQUIER NIÑO QUE", "key": "CUALQUIER"}, {"t0": 237.09, "t1": 238.73, "txt": "PUDIERA IMITARLA.", "key": "IMITARLA"}, {"t0": 238.73, "t1": 240.41, "txt": "NADIE LO CONSIGUIÓ.", "key": "CONSIGUIÓ"}, {"t0": 240.41, "t1": 241.45, "txt": "ABAJO ESTABA LA", "key": "ESTABA"}, {"t0": 241.45, "t1": 242.33, "txt": "SALA.", "key": ""}, {"t0": 242.33, "t1": 243.29, "txt": "LA MISMA SALA", "key": "MISMA"}, {"t0": 243.29, "t1": 244.17, "txt": "DONDE LA POLICÍA", "key": "POLICÍA"}, {"t0": 244.17, "t1": 245.29, "txt": "HABÍA VISTO MOVERSE", "key": "MOVERSE"}, {"t0": 245.29, "t1": 246.33, "txt": "LA SILLA.", "key": "SILLA"}, {"t0": 246.33, "t1": 247.53, "txt": "LOS ESCÉPTICOS DICEN", "key": "ESCÉPTICOS"}, {"t0": 247.53, "t1": 248.29, "txt": "QUE LAS NIÑAS", "key": "NIÑAS"}, {"t0": 248.29, "t1": 249.69, "txt": "HACÍAN TRAMPA.", "key": "HACÍAN"}, {"t0": 249.69, "t1": 250.33, "txt": "JANET,", "key": "JANET"}, {"t0": 250.33, "t1": 251.33, "txt": "YA ADULTA,", "key": "ADULTA"}, {"t0": 251.33, "t1": 252.05, "txt": "ADMITIÓ QUE A", "key": "ADMITIÓ"}, {"t0": 252.05, "t1": 253.37, "txt": "VECES LO HICIERON,", "key": "HICIERON"}, {"t0": 253.37, "t1": 254.17, "txt": "COMO UN DOS", "key": ""}, {"t0": 254.17, "t1": 254.89, "txt": "POR CIENTO DEL", "key": "CIENTO"}, {"t0": 254.89, "t1": 255.61, "txt": "TIEMPO.", "key": "TIEMPO"}, {"t0": 255.61, "t1": 256.57, "txt": "PERO SOSTUVO QUE", "key": "SOSTUVO"}, {"t0": 256.57, "t1": 257.61, "txt": "LO DEMÁS FUE", "key": "DEMÁS"}, {"t0": 257.61, "t1": 258.57, "txt": "REAL.", "key": ""}, {"t0": 258.57, "t1": 259.41, "txt": "LOS RUIDOS SE", "key": "RUIDOS"}, {"t0": 259.41, "t1": 260.25, "txt": "CALMARON EN MIL", "key": "CALMARON"}, {"t0": 260.25, "t1": 261.45, "txt": "NOVECIENTOS SETENTA Y", "key": "NOVECIENTOS"}, {"t0": 261.45, "t1": 262.143, "txt": "OCHO.", "key": ""}, {"t0": 262.143, "t1": 263.09, "txt": "PERO LA DECLARACIÓN", "key": "DECLARACIÓN"}, {"t0": 263.09, "t1": 263.77, "txt": "DE LA AGENTE", "key": "AGENTE"}, {"t0": 263.77, "t1": 265.45, "txt": "HEEPS SIGUE AHÍ,", "key": "HEEPS"}, {"t0": 265.45, "t1": 266.37, "txt": "FIRMADA,", "key": "FIRMADA"}, {"t0": 266.37, "t1": 267.21, "txt": "Y NADIE HA", "key": "NADIE"}, {"t0": 267.21, "t1": 268.81, "txt": "PODIDO EXPLICARLA.", "key": "EXPLICARLA"}, {"t0": 268.81, "t1": 269.93, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 269.93, "t1": 271.21, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 271.21, "t1": 272.24, "txt": "TERROR.", "key": "TERROR"}], "nota": "Vi la silla deslizarse por el suelo hacia la pared de la cocina."};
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

  // ---------- personajes ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const janet = personaje({ ropa: '#d8a0c8', peinado: 'coletas' });
  const johnny = personaje({ ropa: '#8fb6e0', peinado: 'corto', pelo: '#5a3a1e', liso: true });
  const peggy = personaje({ adulto: true, piel: '#efc4a0', pelo: '#3a2414', ojos: '#3d5a2a', ropa: '#8a4a5e', peinado: 'mono' });
  const vic = personaje({ adulto: true, piel: '#e8b890', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#5a6a48', peinado: 'corto', bigote: true });
  const heeps = personaje({ adulto: true, piel: '#f0c8a8', pelo: '#6a4422', ojos: '#2a4a6a', ropa: '#121a30', peinado: 'mono', gorra: true, liso: true });
  const comp = personaje({ adulto: true, piel: '#e8bc98', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#121a30', peinado: 'corto', gorra: true, liso: true });
  const grosse = personaje({ adulto: true, piel: '#e6b892', pelo: '#b8b8b8', ojos: '#3a2a1a', ropa: '#4a4038', peinado: 'corto', lentes: true });
  const todos = [janet, johnny, peggy, vic, heeps, comp, grosse];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  const cinta = new THREE.Mesh(new THREE.BoxGeometry(0.3 * 0.55, 0.3 * 0.18, 0.02), fis({ color: '#d8d0b8', roughness: 0.6 }));
  cinta.position.set(0, -0.3 * 0.42, 0.3 * 0.97); cinta.visible = false; janet.cab.add(cinta);
  const linterna = new THREE.SpotLight('#fff4d8', 0, 8, 0.32, 0.5, 1.5); linterna.castShadow = true; scene.add(linterna, linterna.target);
  const flash = new THREE.PointLight('#ffffff', 0, 8, 2); scene.add(flash);

  // ---------- línea de tiempo (la arma el script con los tiempos reales de la voz) ----------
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
    `font-size:${k3 * 64}px;color:#ff2b2b;text-shadow:0 0 18px #ff0000,0 0 4px #ff6060;letter-spacing:4px">${h}</div>` : '';
  const cabHTML = (a, b) => `<div style="position:absolute;top:${vert ? 15.5 : 13}%;left:0;right:0;text-align:center;font-family:Osw;text-transform:uppercase;text-shadow:0 3px 12px #000">` +
    `<div style="color:#fff;font-size:${k3 * 24}px;letter-spacing:2px">${b}</div><div style="color:#f28c28;font-weight:700;font-size:${k3 * 50}px;line-height:1.05">${a}</div></div>`;
  const notaHTML = (txt) => `<div style="position:absolute;left:12%;right:12%;top:30%;background:#f4f1e8;padding:${k3 * 26}px;transform:rotate(-2.5deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:Maq;font-size:${k3 * 30}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">DECLARACIÓN — AGENTE C. HEEPS · 1977</div>${txt}<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 34}px;color:#1a2a6a">C. Heeps</div></div>`;
  const toc = (n) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 110}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${'TOC '.repeat(n).trim()}</div>`;

  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.04, ly = -0.12) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const salaModo = (s) => { dorm.visible = s === 'dorm'; sala.visible = s === 'sala'; };
  let ultHora = '';

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; linterna.intensity = 0; flash.intensity = 0; cinta.visible = false;
    piezas.forEach(p => p.visible = false); ext.userData.auto.visible = false; ext.userData.luzSirena.intensity = 0;
    const hora = sh.hora || '';
    if (hora && hora.includes(':')) pintarReloj(hora.split(' ')[0]);
    todos.forEach(p => p.g.position.y = p.g.position.y);
    switch (sh.n) {
      case 'gancho': { salaModo('sala'); mostrar(heeps); pon(heeps, 1.2, 1.62, 1.5, -2.6); expre(heeps, t, 0, { miedo: 0.9, mirar: [-0.5, -0.2] });
        silla.position.set(0.4 + Math.min(1, k * 1.2) * 0.6, Math.abs(Math.sin(t * 40)) * 0.01, 0.3);
        cam.fov = vert ? 46 : 36; cam.position.set(0.2 + k * 0.2, 1.45, 3.6 - k * 0.3); cam.lookAt(0.9, 1.05, 0.9); llave.position.set(0.8, 2.2, 2.4); llave.intensity = 2.4; break; }
      case 'casa': case 'final': case 'huyen': case 'llegan': { salaModo('x'); const E = ext.position;
        if (sh.n === 'huyen') { mostrar(peggy, janet, johnny); pon(peggy, E.x - 1.6 + k * 2.2, 1.6, 1.0 + k * 1.2, 0.8); pon(janet, E.x - 2.2 + k * 2.3, 1.22, 1.4 + k * 1.1, 0.8); pon(johnny, E.x - 1.0 + k * 2.1, 1.22, 0.6 + k * 1.3, 0.8);
          [peggy, janet, johnny].forEach((p, i) => { expre(p, t, 0, { miedo: 1, mirar: [0.3, 0], fase: i }); p.g.position.y += Math.abs(Math.sin(t * 9 + i)) * 0.05; p.abrir(0.5); });
          cam.fov = vert ? 46 : 36; cam.position.set(E.x + 2.5, 1.5, 6.5); cam.lookAt(E.x - 0.5, 1.2, 1.0);
        } else if (sh.n === 'llegan') { mostrar(heeps, comp); ext.userData.auto.visible = true; ext.userData.luzSirena.intensity = 6 + Math.sin(t * 14) * 6;
          ext.userData.sirena.material.color.set(Math.sin(t * 14) > 0 ? '#3a7bff' : '#0a1a40');
          pon(heeps, E.x + 1.2 - k * 1.8, 1.62, 3.2 - k * 1.0, -2.4); pon(comp, E.x + 2.0 - k * 1.8, 1.62, 3.4 - k * 1.0, -2.4);
          [heeps, comp].forEach((p, i) => { expre(p, t, 0, { miedo: 0.3, mirar: [0, 0.1], fase: i }); p.g.position.y += Math.abs(Math.sin(t * 7 + i)) * 0.03; });
          cam.fov = vert ? 50 : 40; cam.position.set(E.x - 1.0, 2.6, 8.0); cam.lookAt(E.x + 0.8, 1.2, 2.0);
        } else { mostrar(); cam.fov = vert ? 52 : 40; const a = sh.n === 'final' ? k : 0;
          cam.position.set(E.x + 3.0 - k * 1.5, 1.6 + k * 0.6, 11 - k * 2.5 + a * 1.0); cam.lookAt(E.x - 0.8, 3.0, -1); }
        break; }
      case 'cuarto': { salaModo('dorm'); mostrar(janet, johnny); pon(janet, -1.6, 1.22, -1.55, 0.4); pon(johnny, 1.0, 1.05, -1.6, -0.3);
        expre(janet, t, 0, { miedo: 0.5 + k * 0.4, mirar: [-0.6, -0.1] }); expre(johnny, t, 0, { miedo: 0.6, mirar: [-0.5, -0.1], fase: 1.3 });
        [janet, johnny].forEach((p, i) => p.brazos.forEach((b, j) => { b.rotation.x = -1.1; b.rotation.z = (j ? 1 : -1) * 0.35; }));
        cam.fov = vert ? 50 : 40; cam.position.set(0.2 + k * 0.4, 2.0, 3.0 - k * 0.6); cam.lookAt(-0.6, 0.9, -1.2); break; }
      case 'janet_habla': case 'bill': case 'cinta': case 'diciembre': { const silla2 = sh.n !== 'janet_habla';
        salaModo(silla2 ? 'sala' : 'dorm'); mostrar(janet);
        if (silla2) { pon(janet, -1.6, 1.05, -2.0, 0.1); } else pon(janet, -1.6, 1.22, -1.55, 0.4);
        const spk = sh.n === 'janet_habla' ? 'J' : (sh.n === 'bill' ? 'B' : null);
        expre(janet, t, 0, { miedo: sh.n === 'janet_habla' ? 0.9 : 0.2, mirar: sh.n === 'bill' || sh.n === 'cinta' ? [0, 0.35] : [0.5, 0], spk });
        if (sh.n === 'bill' || sh.n === 'cinta') { janet.parpado(0.55); janet.enojo(0.5); rojo.intensity = 3 + Math.sin(t * 3) * 1; const h = janet.cab.getWorldPosition(new THREE.Vector3()); rojo.position.set(h.x - 0.4, h.y - 0.3, h.z + 0.5);
          janet.cab.rotation.z = Math.sin(t * 2) * 0.06; }
        if (sh.n === 'cinta') { cinta.visible = true; janet.abrir(0.02); }
        if (sh.n === 'diciembre') { caraCam(janet, 2.6 - k * 0.6, 0.2, 40, 0.1, -0.3); llave.intensity = 1.2; rojo.intensity = 2; rojo.position.set(-1.2, 1.2, -1.2); }
        else caraCam(janet, 2.25 - k * 0.15, sh.n === 'janet_habla' ? 0.6 : 0.15, 30, 0.08, -0.2);
        if (sh.n === 'bill') llave.intensity = 0.8;
        break; }
      case 'mama_entra': case 'comoda': case 'empuja': { salaModo('dorm'); mostrar(peggy, janet, johnny);
        pon(janet, -1.6, 1.22, -1.55, 0.6); pon(johnny, 1.0, 1.05, -1.6, -0.5); expre(janet, t, 0, { miedo: 1, mirar: [-0.6, 0] }); expre(johnny, t, 0, { miedo: 1, mirar: [-0.6, 0], fase: 1 });
        const avance = sh.n === 'mama_entra' ? 0 : (sh.n === 'comoda' ? Math.min(1, k * 1.4) * 0.5 : 0.5 - Math.min(1, k * 2) * 0.5 + Math.max(0, k - 0.6) * 1.2);
        comoda.position.x = -3.1 + avance; comoda.position.y = Math.abs(Math.sin(t * 35)) * 0.006 * (sh.n !== 'mama_entra');
        if (sh.n === 'mama_entra') { pon(peggy, 2.6 - k * 0.9, 1.6, 1.2, -1.9); expre(peggy, t, 0, { miedo: 0, mirar: [0, 0] }); peggy.enojo(0.5);
          cam.fov = vert ? 44 : 34; cam.position.set(-0.6, 1.7, 2.4); cam.lookAt(2.0, 1.2, 1.2); }
        else if (sh.n === 'comoda') { pon(peggy, 1.4, 1.6, 1.2, -1.7); expre(peggy, t, 0, { miedo: 1, mirar: [-0.3, -0.2] }); peggy.abrir(0.4);
          cam.fov = vert ? 40 : 32; cam.position.set(-1.0, 0.9, 2.6); cam.lookAt(-2.7, 0.6, 1.0); luzPasillo.intensity = 4; }
        else { pon(peggy, -2.0 + avance, 1.6, 1.0, -1.57); expre(peggy, t, 0, { miedo: 0.8, mirar: [0, -0.2] }); peggy.brazos.forEach(b => { b.rotation.x = -1.4; });
          cam.fov = vert ? 42 : 34; cam.position.set(-0.4, 1.4, 3.0); cam.lookAt(-2.3, 1.0, 1.0); luzPasillo.intensity = 4; }
        if (sh.n === 'mama_entra') luzPasillo.intensity = 30;
        break; }
      case 'peggy_habla': { salaModo('dorm'); mostrar(peggy); pon(peggy, -1.6, 1.6, 1.0, 1.2); expre(peggy, t, 0, { miedo: 0.9, mirar: [-0.4, -0.1], spk: 'P' }); caraCam(peggy, 1.85, 0.35, 30, 0.06, -0.18); break; }
      case 'pared': { salaModo('dorm'); mostrar(); const n = 1 + Math.floor(ti / 0.9) % 3; extra = toc(n);
        cam.fov = vert ? 34 : 26; cam.position.set(-1.8 + Math.sin(t * 50) * 0.01 * (ti % 0.9 < 0.15), 1.6, -0.6); cam.lookAt(-3.5, 1.5, -0.5); break; }
      case 'vic': { salaModo('sala'); mostrar(vic); pon(vic, 2.2 - k * 2.0, 1.62, 1.4 - k * 0.6, -1.9); expre(vic, t, 0, { miedo: 0.5, mirar: [Math.sin(t * 0.8) * 0.6, 0] });
        vic.brazos[1].rotation.set(-1.2, 0, -0.2); const v = vic.g.position; linterna.intensity = 25; linterna.position.set(v.x - 0.3, v.y - 0.45, v.z + 0.2);
        linterna.target.position.set(v.x - 2.5, 0.6 + Math.sin(t) * 0.3, v.z - 1.5 + Math.sin(t * 0.7)); luzPasillo.intensity = 3;
        cam.fov = vert ? 44 : 34; cam.position.set(-1.8, 1.5, 2.6); cam.lookAt(v.x, 1.1, v.z); break; }
      case 'sala': { salaModo('sala'); mostrar(heeps, comp); pon(heeps, 1.9, 1.62, 1.4, -2.3); pon(comp, 2.4, 1.62, 0.6, -2.0);
        expre(heeps, t, 0, { miedo: 0.4 + k * 0.6, mirar: [-0.5, -0.3] }); expre(comp, t, 0, { miedo: 0.4 + k * 0.6, mirar: [-0.5, -0.3], fase: 1 });
        const mueve = sh.mueve ? Math.max(0, (k - 0.25) / 0.75) : 0; silla.position.set(0.4 + mueve * 1.1, Math.abs(Math.sin(t * 40)) * 0.012 * (sh.mueve ? 1 : 0), 0.3 - mueve * 0.1);
        silla.rotation.y = -0.6 + Math.sin(t * 30) * 0.01 * (sh.mueve ? 1 : 0);
        cam.fov = vert ? 46 : 36; cam.position.set(-1.3 + k * 0.3, 1.3, 2.9); cam.lookAt(0.9, 0.7, 0.3); luzPasillo.intensity = 12; break; }
      case 'comp_habla': case 'heeps_habla': case 'declaracion': { salaModo('sala'); const yo = sh.n === 'comp_habla' ? comp : heeps; mostrar(heeps, comp);
        pon(heeps, 1.9, 1.62, 1.4, -2.3); pon(comp, 2.4, 1.62, 0.6, -2.0);
        expre(heeps, t, 0, { miedo: 0.9, mirar: sh.n === 'comp_habla' ? [0.6, 0] : [-0.2, -0.1], spk: 'H' }); expre(comp, t, 0, { miedo: 1, mirar: [-0.6, 0], spk: 'C', fase: 1 });
        if (sh.n === 'declaracion') { heeps.brazos.forEach(b => b.rotation.x = -0.9); extra = notaHTML(D.nota || ''); caraCam(heeps, 2.2, 0.6, 40, 0.2, -0.35); }
        else caraCam(yo, 1.85, 0.4, 30, 0.06, -0.18);
        luzPasillo.intensity = 12; break; }
      case 'lego': { salaModo('dorm'); mostrar(janet, johnny); pon(janet, -1.6, 1.22, -1.55, 0.6); pon(johnny, 1.0, 1.05, -1.6, -0.5);
        expre(janet, t, 0, { miedo: 1, mirar: [Math.sin(t * 2) * 0.5, 0.3] }); expre(johnny, t, 0, { miedo: 1, mirar: [Math.cos(t * 2) * 0.5, 0.3], fase: 1 }); janet.abrir(0.55); johnny.abrir(0.5);
        piezas.forEach((p, i) => { const u = p.userData; p.visible = true; const a = u.a + t * u.v; p.position.set(-0.3 + Math.cos(a) * u.r, u.h + Math.sin(t * 2 + i) * 0.3, -0.2 + Math.sin(a) * u.r * 0.6); p.rotation.set(t * 3 + i, t * 2, i); });
        if (ti % 2.2 < 0.12) flash.intensity = 40; flash.position.set(1.5, 1.8, 2.0);
        cam.fov = vert ? 50 : 40; cam.position.set(0.8, 1.7, 2.9 - k * 0.4); cam.lookAt(-0.4, 1.1, -0.8); break; }
      case 'investigadores': { salaModo('sala'); mostrar(grosse); pon(grosse, -0.6, 1.62, -0.4, 0.6); expre(grosse, t, 0, { miedo: 0.3, mirar: [0.4, -0.2] });
        grosse.brazos[0].rotation.x = -0.8; cam.fov = vert ? 42 : 34; cam.position.set(1.2, 1.5, 2.2 - k * 0.3); cam.lookAt(-0.8, 1.1, -0.6); llave.intensity = 1.6; llave.position.set(0.6, 2.2, 1.4); luzPasillo.intensity = 12; break; }
      case 'grosse_habla': { salaModo('sala'); mostrar(grosse); pon(grosse, -0.6, 1.62, -0.4, 0.3); expre(grosse, t, 0, { miedo: 0.7, mirar: [-0.3, -0.1], spk: 'G' }); caraCam(grosse, 1.85, 0.35, 30, 0.06, -0.18); rojo.intensity = 1; rojo.position.set(-1.2, 1.2, -1.0); break; }
      case 'rincon': { salaModo('sala'); mostrar(); silla.position.set(-2.8, 0, -0.6); silla.rotation.y = 0.7;
        cam.fov = vert ? 40 : 30; cam.position.set(0.2 - k * 0.6, 1.4 - k * 0.2, 1.8 - k * 0.6); cam.lookAt(-2.8, 0.6, -0.6); rojo.intensity = 1.5; rojo.position.set(-2.4, 1.0, 0); break; }
    }
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    if (sh.n !== 'gancho' && sh.n !== 'sala' && sh.n !== 'rincon') { silla.position.set(0.4, 0, 0.3); silla.rotation.y = -0.6; if (sh.n === 'comp_habla' || sh.n === 'heeps_habla' || sh.n === 'declaracion') silla.position.x = 1.5; }
    if (sh.n !== 'comoda' && sh.n !== 'empuja' && sh.n !== 'mama_entra') comoda.position.x = -3.1;
    if (!['mama_entra', 'comoda', 'empuja', 'vic', 'sala', 'comp_habla', 'heeps_habla', 'declaracion', 'investigadores'].includes(sh.n)) luzPasillo.intensity = 2;
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
