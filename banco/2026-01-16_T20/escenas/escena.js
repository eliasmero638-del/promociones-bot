// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 301.27, "segs": [{"spk": "N", "t0": 0.3, "dur": 59.7, "words": [[0.0, 0.505], [0.565, 0.785], [0.845, 1.13], [1.19, 1.585], [1.645, 2.205], [2.265, 2.495], [2.555, 3.06], [3.47, 3.69], [3.75, 4.365], [4.425, 4.985], [5.045, 5.33], [5.39, 5.73], [5.79, 6.185], [6.245, 6.695], [6.755, 7.04], [7.1, 7.55], [7.96, 8.3], [8.36, 8.7], [8.76, 8.99], [9.05, 9.665], [9.725, 9.955], [10.015, 10.685], [10.745, 10.975], [11.035, 11.32], [11.38, 12.105], [12.165, 12.67], [12.73, 12.95], [13.01, 13.515], [13.725, 13.955], [14.015, 14.245], [14.305, 14.81], [14.87, 15.32], [15.53, 15.76], [15.82, 16.325], [16.385, 16.78], [16.84, 17.07], [17.13, 17.525], [17.735, 17.955], [18.015, 18.355], [18.415, 18.865], [18.925, 19.595], [19.655, 19.885], [19.945, 20.45], [20.66, 20.89], [20.95, 21.565], [21.975, 22.315], [22.375, 22.66], [22.72, 23.06], [23.12, 23.35], [23.41, 23.64], [23.7, 24.205], [24.615, 25.01], [25.07, 25.52], [25.93, 26.215], [26.275, 26.945], [27.005, 27.51], [27.57, 28.13], [28.34, 28.57], [28.63, 28.915], [28.975, 29.535], [29.945, 30.175], [30.235, 30.465], [30.525, 30.92], [30.98, 31.32], [31.38, 31.94], [32.0, 32.285], [32.345, 32.905], [33.115, 33.345], [33.405, 33.745], [33.805, 34.025], [34.085, 34.425], [34.485, 34.88], [35.29, 35.575], [35.635, 36.085], [36.145, 36.595], [36.805, 37.2], [37.26, 37.545], [37.605, 37.835], [37.895, 38.345], [38.405, 38.8], [38.86, 39.255], [39.315, 39.6], [39.66, 40.0], [40.06, 40.29], [40.35, 40.745], [40.805, 41.255], [41.315, 41.545], [41.605, 42.055], [42.465, 42.75], [42.81, 43.26], [43.32, 43.99], [44.05, 44.61], [44.67, 45.175], [45.235, 45.685], [46.095, 46.49], [46.55, 46.78], [46.84, 47.07], [47.13, 47.635], [47.695, 48.31], [48.37, 48.6], [48.66, 48.945], [49.005, 49.455], [49.865, 50.26], [50.32, 50.88], [50.94, 51.225], [51.285, 51.735], [51.945, 52.45], [52.51, 52.96], [53.02, 53.25], [53.31, 53.76], [53.82, 54.215], [54.275, 54.56], [54.62, 55.18], [55.39, 55.675], [55.735, 56.075], [56.135, 56.42], [56.48, 56.875], [56.935, 57.165], [57.225, 57.675], [57.885, 58.28], [58.34, 58.9], [58.96, 59.19], [59.25, 59.7]]}, {"spk": "A", "t0": 60.41, "dur": 1.03, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 1.03]]}, {"spk": "B", "t0": 61.85, "dur": 2.965, "words": [[0.0, 0.45], [0.51, 0.74], [0.8, 1.25], [1.66, 1.89], [1.95, 2.345], [2.405, 2.965]]}, {"spk": "N", "t0": 65.225, "dur": 14.125, "words": [[0.0, 0.45], [0.51, 1.015], [1.075, 1.36], [1.42, 1.76], [1.82, 2.16], [2.22, 2.44], [2.5, 2.95], [3.01, 3.515], [3.575, 4.245], [4.455, 4.74], [4.8, 5.36], [5.42, 6.035], [6.095, 6.38], [6.44, 6.89], [6.95, 7.18], [7.24, 7.47], [7.53, 7.815], [7.875, 8.095], [8.155, 8.66], [8.72, 9.115], [9.175, 9.405], [9.465, 9.97], [10.38, 10.6], [10.66, 11.275], [11.485, 11.88], [11.94, 12.17], [12.23, 12.735], [12.945, 13.505], [13.565, 14.125]]}, {"spk": "C", "t0": 79.76, "dur": 6.25, "words": [[0.0, 0.23], [0.29, 0.63], [0.69, 1.25], [1.31, 1.54], [1.6, 1.83], [1.89, 2.34], [2.55, 2.945], [3.005, 3.29], [3.35, 3.91], [4.32, 4.54], [4.6, 4.885], [4.945, 5.45], [5.51, 5.74], [5.8, 6.25]]}, {"spk": "N", "t0": 86.42, "dur": 29.045, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.03], [1.09, 1.87], [1.93, 2.27], [2.33, 2.78], [2.99, 3.275], [3.335, 3.62], [3.68, 4.02], [4.23, 4.515], [4.575, 5.025], [5.085, 5.645], [5.855, 6.085], [6.145, 6.375], [6.435, 6.83], [6.89, 7.175], [7.235, 7.455], [7.515, 7.965], [8.175, 8.46], [8.52, 8.75], [8.81, 9.205], [9.265, 9.66], [9.72, 9.94], [10.0, 10.67], [10.88, 11.22], [11.28, 11.675], [11.735, 11.955], [12.015, 12.52], [12.73, 12.95], [13.01, 13.35], [13.41, 13.75], [13.81, 14.37], [14.58, 15.25], [15.66, 15.945], [16.005, 16.29], [16.35, 16.91], [16.97, 17.53], [17.59, 18.26], [18.67, 19.175], [19.235, 19.85], [20.26, 20.545], [20.605, 21.11], [21.17, 21.4], [21.46, 22.02], [22.08, 22.64], [22.85, 23.41], [23.82, 24.27], [24.33, 24.89], [24.95, 25.455], [25.515, 25.8], [25.86, 26.145], [26.205, 26.545], [26.605, 26.89], [26.95, 27.29], [27.35, 27.965], [28.025, 28.245], [28.305, 28.59], [28.65, 29.045]]}, {"spk": "D", "t0": 115.875, "dur": 5.315, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.305], [1.715, 2.165], [2.225, 2.51], [2.57, 2.8], [2.86, 3.42], [3.83, 4.115], [4.175, 4.57], [4.63, 4.86], [4.92, 5.315]]}, {"spk": "N", "t0": 121.6, "dur": 17.225, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.415], [1.475, 1.695], [1.755, 2.205], [2.265, 2.485], [2.545, 2.775], [2.835, 3.34], [3.75, 3.98], [4.04, 4.435], [4.495, 5.0], [5.06, 5.455], [5.515, 5.8], [5.86, 6.09], [6.15, 6.6], [6.66, 6.945], [7.005, 7.51], [7.57, 7.8], [7.86, 8.365], [8.425, 8.655], [8.715, 9.385], [9.795, 10.245], [10.305, 10.59], [10.65, 10.935], [10.995, 11.555], [11.615, 11.845], [11.905, 12.52], [12.73, 13.015], [13.075, 13.635], [13.695, 13.98], [14.04, 14.27], [14.33, 14.89], [14.95, 15.17], [15.23, 15.46], [15.52, 15.75], [15.81, 16.26], [16.32, 16.605], [16.665, 17.225]]}, {"spk": "P", "t0": 139.235, "dur": 2.79, "words": [[0.0, 0.285], [0.345, 0.575], [0.635, 1.085], [1.495, 2.0], [2.06, 2.28], [2.34, 2.79]]}, {"spk": "N", "t0": 142.435, "dur": 32.32, "words": [[0.0, 0.34], [0.4, 0.685], [0.745, 1.14], [1.2, 1.485], [1.545, 1.94], [2.0, 2.56], [2.62, 2.84], [2.9, 3.185], [3.245, 3.64], [3.7, 4.26], [4.32, 4.55], [4.61, 5.06], [5.47, 5.69], [5.75, 5.98], [6.04, 6.325], [6.385, 7.055], [7.265, 7.55], [7.61, 8.225], [8.285, 8.515], [8.575, 8.805], [8.865, 9.37], [9.43, 9.66], [9.72, 10.225], [10.285, 10.515], [10.575, 11.025], [11.435, 11.72], [11.78, 12.23], [12.29, 12.795], [12.855, 13.25], [13.31, 13.595], [13.655, 14.05], [14.11, 14.56], [14.62, 14.85], [14.91, 15.195], [15.255, 15.705], [16.115, 16.345], [16.405, 17.075], [17.135, 17.365], [17.425, 18.095], [18.155, 18.55], [18.61, 18.895], [18.955, 19.405], [19.615, 19.845], [19.905, 20.685], [20.745, 20.975], [21.035, 21.265], [21.325, 21.61], [21.67, 21.9], [21.96, 22.575], [22.785, 23.07], [23.13, 23.415], [23.475, 23.98], [24.39, 25.06], [25.12, 25.34], [25.4, 25.685], [25.745, 26.25], [26.31, 26.53], [26.59, 26.81], [26.87, 27.155], [27.215, 27.94], [28.35, 28.635], [28.695, 28.925], [28.985, 29.27], [29.33, 29.725], [29.785, 30.015], [30.075, 30.47], [30.68, 31.185], [31.245, 31.465], [31.525, 31.755], [31.815, 32.32]]}, {"spk": "B", "t0": 174.965, "dur": 2.89, "words": [[0.0, 0.505], [0.565, 0.85], [0.91, 1.47], [1.53, 1.925], [1.985, 2.27], [2.33, 2.89]]}, {"spk": "N", "t0": 178.265, "dur": 12.835, "words": [[0.0, 0.23], [0.29, 0.575], [0.635, 1.25], [1.31, 1.705], [1.765, 2.27], [2.33, 2.725], [2.935, 3.22], [3.28, 4.115], [4.175, 4.405], [4.465, 4.86], [4.92, 5.205], [5.265, 5.825], [5.885, 6.115], [6.175, 6.68], [7.09, 7.54], [7.6, 7.82], [7.88, 8.165], [8.225, 8.62], [8.68, 8.91], [8.97, 9.42], [9.48, 10.095], [10.505, 10.725], [10.785, 11.07], [11.13, 11.525], [11.585, 11.925], [11.985, 12.27], [12.33, 12.835]]}, {"spk": "H", "t0": 191.51, "dur": 2.855, "words": [[0.0, 0.505], [0.565, 0.795], [0.855, 1.14], [1.2, 1.705], [2.115, 2.455], [2.515, 2.855]]}, {"spk": "N", "t0": 194.775, "dur": 34.205, "words": [[0.0, 0.395], [0.455, 1.015], [1.075, 1.635], [1.845, 2.13], [2.19, 2.695], [2.755, 2.985], [3.045, 3.605], [3.665, 4.335], [4.545, 4.775], [4.835, 5.23], [5.29, 5.905], [6.115, 6.455], [6.515, 7.075], [7.285, 7.505], [7.565, 7.85], [7.91, 8.36], [8.42, 8.87], [8.93, 9.215], [9.275, 9.615], [9.675, 10.235], [10.645, 10.875], [10.935, 11.605], [11.815, 12.045], [12.105, 12.445], [12.505, 12.9], [12.96, 13.19], [13.25, 13.755], [14.165, 14.505], [14.565, 14.96], [15.17, 15.73], [15.79, 16.02], [16.08, 16.805], [16.865, 17.095], [17.155, 17.385], [17.445, 18.17], [18.23, 18.46], [18.52, 19.08], [19.29, 19.685], [19.745, 20.14], [20.2, 20.43], [20.49, 20.995], [21.055, 21.395], [21.455, 21.905], [21.965, 22.25], [22.31, 22.595], [22.655, 23.105], [23.515, 23.745], [23.805, 24.145], [24.205, 24.985], [25.195, 25.7], [25.76, 26.265], [26.325, 26.61], [26.67, 26.9], [26.96, 27.41], [27.47, 27.755], [27.815, 28.21], [28.27, 28.72], [28.78, 29.01], [29.07, 29.63], [29.84, 30.125], [30.185, 30.8], [31.01, 31.405], [31.465, 31.695], [31.755, 32.095], [32.155, 32.44], [32.5, 32.73], [32.79, 33.295], [33.355, 33.585], [33.645, 34.205]]}, {"spk": "M", "t0": 229.39, "dur": 1.25, "words": [[0.0, 0.23], [0.29, 0.575], [0.635, 1.25]]}, {"spk": "A", "t0": 231.05, "dur": 1.765, "words": [[0.0, 0.45], [0.86, 1.255], [1.315, 1.765]]}, {"spk": "N", "t0": 233.225, "dur": 66.545, "words": [[0.0, 0.505], [0.565, 0.85], [0.91, 1.25], [1.31, 1.53], [1.59, 1.93], [1.99, 2.385], [2.445, 3.115], [3.525, 3.755], [3.815, 4.1], [4.16, 4.445], [4.505, 5.23], [5.44, 5.89], [5.95, 6.18], [6.24, 6.69], [6.9, 7.13], [7.19, 7.75], [7.96, 8.52], [8.58, 8.81], [8.87, 9.155], [9.215, 9.61], [9.67, 10.395], [10.805, 11.035], [11.095, 11.6], [11.66, 12.165], [12.225, 12.455], [12.515, 12.91], [12.97, 13.255], [13.315, 13.545], [13.605, 14.055], [14.265, 14.55], [14.61, 15.115], [15.175, 15.625], [15.685, 16.135], [16.195, 16.535], [16.595, 16.88], [16.94, 17.17], [17.23, 17.68], [17.74, 18.355], [18.765, 19.105], [19.165, 19.45], [19.51, 19.85], [19.91, 20.47], [20.88, 21.165], [21.225, 21.895], [21.955, 22.46], [22.52, 22.805], [22.865, 23.095], [23.155, 23.495], [23.555, 23.785], [23.845, 24.24], [24.3, 24.53], [24.59, 24.875], [24.935, 25.385], [25.445, 25.84], [25.9, 26.185], [26.245, 26.475], [26.535, 26.93], [26.99, 27.22], [27.28, 27.565], [27.625, 28.075], [28.135, 28.365], [28.425, 28.655], [28.715, 29.165], [29.225, 29.62], [29.83, 30.05], [30.11, 30.395], [30.455, 30.795], [30.855, 31.085], [31.145, 31.595], [31.655, 32.16], [32.22, 32.45], [32.51, 32.96], [33.37, 33.765], [33.825, 34.11], [34.17, 34.455], [34.515, 34.91], [34.97, 35.53], [35.59, 36.425], [36.485, 36.825], [36.885, 37.105], [37.165, 37.615], [37.825, 38.045], [38.105, 38.39], [38.45, 39.175], [39.235, 39.685], [39.745, 40.25], [40.31, 40.815], [40.875, 41.435], [41.495, 42.0], [42.06, 42.345], [42.405, 43.075], [43.485, 43.77], [43.83, 44.06], [44.12, 44.405], [44.465, 45.025], [45.085, 45.59], [45.65, 46.045], [46.105, 46.325], [46.385, 46.78], [46.84, 47.125], [47.185, 47.525], [47.585, 48.035], [48.095, 48.545], [48.605, 48.835], [48.895, 49.345], [49.405, 49.69], [49.75, 50.2], [50.26, 50.545], [50.605, 51.22], [51.63, 52.135], [52.195, 52.415], [52.475, 52.76], [52.82, 53.27], [53.68, 53.91], [53.97, 54.31], [54.37, 54.875], [55.285, 55.505], [55.565, 55.85], [55.91, 56.14], [56.2, 56.705], [56.765, 57.105], [57.165, 57.725], [57.935, 58.33], [58.39, 58.62], [58.68, 59.13], [59.19, 59.64], [59.7, 59.93], [59.99, 60.385], [60.795, 61.08], [61.14, 61.425], [61.485, 61.88], [61.94, 62.225], [62.285, 62.79], [63.2, 63.76], [63.82, 64.16], [64.22, 64.505], [64.565, 65.18], [65.24, 65.69], [65.75, 65.98], [66.04, 66.545]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "10:00 AM", "dur": 8.21, "v": 0, "t_ini": 0, "dur_tot": 8.21}, {"t": 4.105, "n": "gancho", "hora": "10:00 AM", "dur": 8.21, "v": 1, "t_ini": 0, "dur_tot": 8.21}, {"t": 8.21, "n": "escuela", "cab": ["ESCUELA ARIEL · RUWA", "ZIMBABUE · 16 SEP 1994"], "hora": "16 SEP 1994", "dur": 18.315, "v": 0, "t_ini": 8.21, "dur_tot": 18.315}, {"t": 12.789, "n": "escuela", "hora": "16 SEP 1994", "dur": 18.315, "v": 1, "t_ini": 8.21, "dur_tot": 18.315}, {"t": 17.367, "n": "escuela", "hora": "16 SEP 1994", "dur": 18.315, "v": 2, "t_ini": 8.21, "dur_tot": 18.315}, {"t": 21.946, "n": "escuela", "hora": "16 SEP 1994", "dur": 18.315, "v": 3, "t_ini": 8.21, "dur_tot": 18.315}, {"t": 26.525, "n": "reunion", "hora": "10:00 AM", "dur": 4.25, "v": 0, "t_ini": 26.525, "dur_tot": 4.25}, {"t": 30.775, "n": "patio", "hora": "10:00 AM", "dur": 5.11, "v": 0, "t_ini": 30.775, "dur_tot": 5.11}, {"t": 35.885, "n": "fuego", "hora": "14 SEP 1994", "dur": 14.23, "v": 0, "t_ini": 35.885, "dur_tot": 14.23}, {"t": 40.628, "n": "fuego", "hora": "14 SEP 1994", "dur": 14.23, "v": 1, "t_ini": 35.885, "dur_tot": 14.23}, {"t": 45.372, "n": "fuego", "hora": "14 SEP 1994", "dur": 14.23, "v": 2, "t_ini": 35.885, "dur_tot": 14.23}, {"t": 50.115, "n": "brillo", "hora": "10:05 AM", "dur": 10.095, "v": 0, "t_ini": 50.115, "dur_tot": 10.095}, {"t": 55.163, "n": "brillo", "hora": "10:05 AM", "dur": 10.095, "v": 1, "t_ini": 50.115, "dur_tot": 10.095}, {"t": 60.21, "n": "a_habla", "dur": 1.54, "v": 0, "t_ini": 60.209999999999994, "dur_tot": 1.54}, {"t": 61.75, "n": "b_habla", "dur": 3.375, "v": 0, "t_ini": 61.75, "dur_tot": 3.375}, {"t": 65.125, "n": "discos", "dur": 10.71, "v": 0, "t_ini": 65.125, "dur_tot": 10.71}, {"t": 70.48, "n": "discos", "dur": 10.71, "v": 1, "t_ini": 65.125, "dur_tot": 10.71}, {"t": 75.835, "n": "figura", "dur": 3.825, "v": 0, "t_ini": 75.835, "dur_tot": 3.825}, {"t": 79.66, "n": "c_habla", "dur": 6.66, "v": 0, "t_ini": 79.66000000000001, "dur_tot": 6.66}, {"t": 86.32, "n": "figura", "dur": 13.46, "v": 0, "t_ini": 86.32000000000001, "dur_tot": 13.46}, {"t": 90.807, "n": "figura", "dur": 13.46, "v": 1, "t_ini": 86.32000000000001, "dur_tot": 13.46}, {"t": 95.293, "n": "figura", "dur": 13.46, "v": 2, "t_ini": 86.32000000000001, "dur_tot": 13.46}, {"t": 99.78, "n": "mirada", "dur": 2.94, "v": 0, "t_ini": 99.78, "dur_tot": 2.94}, {"t": 102.72, "n": "corren", "dur": 4.255, "v": 0, "t_ini": 102.72, "dur_tot": 4.255}, {"t": 106.975, "n": "quietos", "dur": 6.745, "v": 0, "t_ini": 106.975, "dur_tot": 6.745}, {"t": 113.72, "n": "mirada", "dur": 2.055, "v": 0, "t_ini": 113.72, "dur_tot": 2.055}, {"t": 115.775, "n": "d_habla", "dur": 5.725, "v": 0, "t_ini": 115.775, "dur_tot": 5.725}, {"t": 121.5, "n": "quiosco", "dur": 9.845, "v": 0, "t_ini": 121.5, "dur_tot": 9.845}, {"t": 126.422, "n": "quiosco", "dur": 9.845, "v": 1, "t_ini": 121.5, "dur_tot": 9.845}, {"t": 131.345, "n": "reunion", "dur": 7.79, "v": 0, "t_ini": 131.345, "dur_tot": 7.79}, {"t": 135.24, "n": "reunion", "dur": 7.79, "v": 1, "t_ini": 131.345, "dur_tot": 7.79}, {"t": 139.135, "n": "p_habla", "dur": 3.2, "v": 0, "t_ini": 139.13500000000002, "dur_tot": 3.2}, {"t": 142.335, "n": "casa", "hora": "16 SEP · 7:40 PM", "dur": 7.66, "v": 0, "t_ini": 142.335, "dur_tot": 7.66}, {"t": 146.165, "n": "casa", "hora": "16 SEP · 7:40 PM", "dur": 7.66, "v": 1, "t_ini": 142.335, "dur_tot": 7.66}, {"t": 149.995, "n": "telefono", "hora": "17 SEP 1994", "dur": 8.795, "v": 0, "t_ini": 149.995, "dur_tot": 8.795}, {"t": 154.393, "n": "telefono", "hora": "17 SEP 1994", "dur": 8.795, "v": 1, "t_ini": 149.995, "dur_tot": 8.795}, {"t": 158.79, "n": "bbc", "hora": "19 SEP 1994", "cab": ["TIM LEACH", "CORRESPONSAL DE LA BBC"], "dur": 16.075, "v": 0, "t_ini": 158.79, "dur_tot": 16.075}, {"t": 164.148, "n": "bbc", "hora": "19 SEP 1994", "dur": 16.075, "v": 1, "t_ini": 158.79, "dur_tot": 16.075}, {"t": 169.507, "n": "bbc", "hora": "19 SEP 1994", "dur": 16.075, "v": 2, "t_ini": 158.79, "dur_tot": 16.075}, {"t": 174.865, "n": "b2_habla", "dur": 3.3, "v": 0, "t_ini": 174.865, "dur_tot": 3.3}, {"t": 178.165, "n": "hind", "hora": "20 SEP 1994", "cab": ["CYNTHIA HIND", "INVESTIGADORA DE OVNIS"], "dur": 13.245, "v": 0, "t_ini": 178.165, "dur_tot": 13.245}, {"t": 182.58, "n": "hind", "hora": "20 SEP 1994", "dur": 13.245, "v": 1, "t_ini": 178.165, "dur_tot": 13.245}, {"t": 186.995, "n": "hind", "hora": "20 SEP 1994", "dur": 13.245, "v": 2, "t_ini": 178.165, "dur_tot": 13.245}, {"t": 191.41, "n": "h_habla", "dur": 3.265, "v": 0, "t_ini": 191.41, "dur_tot": 3.265}, {"t": 194.675, "n": "dibujos", "dur": 10.985, "v": 0, "t_ini": 194.675, "dur_tot": 10.985}, {"t": 200.168, "n": "dibujos", "dur": 10.985, "v": 1, "t_ini": 194.675, "dur_tot": 10.985}, {"t": 205.66, "n": "mack", "hora": "NOV 1994", "cab": ["JOHN MACK", "PSIQUIATRA · HARVARD"], "dur": 18.135, "v": 0, "t_ini": 205.66, "dur_tot": 18.135}, {"t": 210.194, "n": "mack", "hora": "NOV 1994", "dur": 18.135, "v": 1, "t_ini": 205.66, "dur_tot": 18.135}, {"t": 214.727, "n": "mack", "hora": "NOV 1994", "dur": 18.135, "v": 2, "t_ini": 205.66, "dur_tot": 18.135}, {"t": 219.261, "n": "mack", "hora": "NOV 1994", "dur": 18.135, "v": 3, "t_ini": 205.66, "dur_tot": 18.135}, {"t": 223.795, "n": "mensaje", "dur": 5.495, "v": 0, "t_ini": 223.795, "dur_tot": 5.495}, {"t": 229.29, "n": "m_habla", "dur": 1.66, "v": 0, "t_ini": 229.29, "dur_tot": 1.66}, {"t": 230.95, "n": "a2_habla", "dur": 2.175, "v": 0, "t_ini": 230.95000000000002, "dur_tot": 2.175}, {"t": 233.125, "n": "adultos", "hora": "2023", "dur": 18.815, "v": 0, "t_ini": 233.125, "dur_tot": 18.815}, {"t": 237.829, "n": "adultos", "hora": "2023", "dur": 18.815, "v": 1, "t_ini": 233.125, "dur_tot": 18.815}, {"t": 242.532, "n": "adultos", "hora": "2023", "dur": 18.815, "v": 2, "t_ini": 233.125, "dur_tot": 18.815}, {"t": 247.236, "n": "adultos", "hora": "2023", "dur": 18.815, "v": 3, "t_ini": 233.125, "dur_tot": 18.815}, {"t": 251.94, "n": "esceptico", "hora": "14 SEP 1994", "dur": 16.825, "v": 0, "t_ini": 251.94, "dur_tot": 16.825}, {"t": 257.548, "n": "esceptico", "hora": "14 SEP 1994", "dur": 16.825, "v": 1, "t_ini": 251.94, "dur_tot": 16.825}, {"t": 263.157, "n": "esceptico", "hora": "14 SEP 1994", "dur": 16.825, "v": 2, "t_ini": 251.94, "dur_tot": 16.825}, {"t": 268.765, "n": "gancho", "dur": 8.875, "v": 0, "t_ini": 268.765, "dur_tot": 8.875}, {"t": 273.202, "n": "gancho", "dur": 8.875, "v": 1, "t_ini": 268.765, "dur_tot": 8.875}, {"t": 277.64, "n": "piedra", "dur": 7.165, "v": 0, "t_ini": 277.64, "dur_tot": 7.165}, {"t": 284.805, "n": "final", "dur": 9.165, "v": 0, "t_ini": 284.805, "dur_tot": 9.165}, {"t": 289.387, "n": "final", "dur": 9.165, "v": 1, "t_ini": 284.805, "dur_tot": 9.165}, {"t": 293.97, "n": "pregunta", "dur": 7.3, "v": 0, "t_ini": 293.97, "dur_tot": 7.3}], "subs": [{"t0": 0.3, "t1": 1.49, "txt": "SESENTA Y DOS", "key": "SESENTA"}, {"t0": 1.49, "t1": 2.855, "txt": "NIÑOS SALIERON AL", "key": "SALIERON"}, {"t0": 2.855, "t1": 3.77, "txt": "RECREO…", "key": "RECREO"}, {"t0": 3.77, "t1": 5.345, "txt": "Y VOLVIERON DICIENDO", "key": "VOLVIERON"}, {"t0": 5.345, "t1": 6.545, "txt": "QUE ALGO HABÍA", "key": "HABÍA"}, {"t0": 6.545, "t1": 8.26, "txt": "BAJADO DEL CIELO.", "key": "BAJADO"}, {"t0": 8.26, "t1": 9.35, "txt": "ESTO PASÓ EL", "key": ""}, {"t0": 9.35, "t1": 11.045, "txt": "DIECISÉIS DE SEPTIEMBRE", "key": "SEPTIEMBRE"}, {"t0": 11.045, "t1": 12.465, "txt": "DE MIL NOVECIENTOS", "key": "NOVECIENTOS"}, {"t0": 12.465, "t1": 14.025, "txt": "NOVENTA Y CUATRO,", "key": "NOVENTA"}, {"t0": 14.025, "t1": 15.17, "txt": "EN LA ESCUELA", "key": "ESCUELA"}, {"t0": 15.17, "t1": 15.83, "txt": "ARIEL,", "key": "ARIEL"}, {"t0": 15.83, "t1": 17.14, "txt": "UN COLEGIO CERCA", "key": "COLEGIO"}, {"t0": 17.14, "t1": 18.035, "txt": "DE RUWA,", "key": ""}, {"t0": 18.035, "t1": 19.225, "txt": "A UNOS VEINTE", "key": "VEINTE"}, {"t0": 19.225, "t1": 20.96, "txt": "KILÓMETROS DE HARARE,", "key": "KILÓMETROS"}, {"t0": 20.96, "t1": 22.275, "txt": "EN ZIMBABUE.", "key": "ZIMBABUE"}, {"t0": 22.275, "t1": 23.42, "txt": "ERAN LAS DIEZ", "key": ""}, {"t0": 23.42, "t1": 24.915, "txt": "DE LA MAÑANA.", "key": "MAÑANA"}, {"t0": 24.915, "t1": 26.23, "txt": "HACÍA CALOR.", "key": "HACÍA"}, {"t0": 26.23, "t1": 27.87, "txt": "LOS PROFESORES ESTABAN", "key": "PROFESORES"}, {"t0": 27.87, "t1": 28.64, "txt": "ADENTRO,", "key": "ADENTRO"}, {"t0": 28.64, "t1": 30.245, "txt": "EN UNA REUNIÓN.", "key": "REUNIÓN"}, {"t0": 30.245, "t1": 31.28, "txt": "EN EL PATIO", "key": "PATIO"}, {"t0": 31.28, "t1": 32.645, "txt": "SOLO QUEDABAN LOS", "key": "QUEDABAN"}, {"t0": 32.645, "t1": 33.415, "txt": "ALUMNOS,", "key": "ALUMNOS"}, {"t0": 33.415, "t1": 34.385, "txt": "DE SEIS A", "key": ""}, {"t0": 34.385, "t1": 35.59, "txt": "DOCE AÑOS.", "key": ""}, {"t0": 35.59, "t1": 37.105, "txt": "DOS NOCHES ANTES,", "key": "NOCHES"}, {"t0": 37.105, "t1": 38.195, "txt": "MEDIO SUR DE", "key": "MEDIO"}, {"t0": 38.195, "t1": 39.615, "txt": "ÁFRICA HABÍA VISTO", "key": "ÁFRICA"}, {"t0": 39.615, "t1": 40.65, "txt": "UNA BOLA DE", "key": ""}, {"t0": 40.65, "t1": 41.905, "txt": "FUEGO CRUZAR EL", "key": "CRUZAR"}, {"t0": 41.905, "t1": 42.765, "txt": "CIELO.", "key": "CIELO"}, {"t0": 42.765, "t1": 44.35, "txt": "LAS RADIOS RECIBIERON", "key": "RECIBIERON"}, {"t0": 44.35, "t1": 46.395, "txt": "LLAMADAS DURANTE HORAS.", "key": "LLAMADAS"}, {"t0": 46.395, "t1": 47.43, "txt": "NADIE EN LA", "key": "NADIE"}, {"t0": 47.43, "t1": 48.96, "txt": "ESCUELA IMAGINABA LO", "key": "IMAGINABA"}, {"t0": 48.96, "t1": 50.165, "txt": "QUE VENÍA.", "key": "VENÍA"}, {"t0": 50.165, "t1": 51.585, "txt": "SEGÚN CONTARON LOS", "key": "CONTARON"}, {"t0": 51.585, "t1": 52.245, "txt": "NIÑOS,", "key": "NIÑOS"}, {"t0": 52.245, "t1": 53.61, "txt": "PRIMERO VIERON UN", "key": "PRIMERO"}, {"t0": 53.61, "t1": 54.92, "txt": "BRILLO ENTRE LOS", "key": "BRILLO"}, {"t0": 54.92, "t1": 55.69, "txt": "ÁRBOLES,", "key": "ÁRBOLES"}, {"t0": 55.69, "t1": 56.78, "txt": "MÁS ALLÁ DEL", "key": ""}, {"t0": 56.78, "t1": 58.185, "txt": "CAMPO DE JUEGO,", "key": "CAMPO"}, {"t0": 58.185, "t1": 59.55, "txt": "DONDE EMPEZABA EL", "key": "EMPEZABA"}, {"t0": 59.55, "t1": 60.41, "txt": "MONTE.", "key": "MONTE"}, {"t0": 60.41, "t1": 61.85, "txt": "—¿QUÉ ES ESO?", "key": ""}, {"t0": 61.85, "t1": 63.51, "txt": "—PARECE UN DISCO…", "key": "PARECE"}, {"t0": 63.51, "t1": 65.225, "txt": "UN DISCO REDONDO.", "key": "REDONDO"}, {"t0": 65.225, "t1": 66.645, "txt": "VARIOS DIJERON QUE", "key": "DIJERON"}, {"t0": 66.645, "t1": 67.725, "txt": "ERAN TRES O", "key": ""}, {"t0": 67.725, "t1": 69.68, "txt": "CUATRO OBJETOS PLATEADOS,", "key": "PLATEADOS"}, {"t0": 69.68, "t1": 71.32, "txt": "QUE LLEGARON SIGUIENDO", "key": "SIGUIENDO"}, {"t0": 71.32, "t1": 72.465, "txt": "LOS CABLES DE", "key": "CABLES"}, {"t0": 72.465, "t1": 73.38, "txt": "LA LUZ Y", "key": ""}, {"t0": 73.38, "t1": 74.69, "txt": "BAJARON ENTRE LA", "key": "BAJARON"}, {"t0": 74.69, "t1": 75.605, "txt": "MALEZA.", "key": "MALEZA"}, {"t0": 75.605, "t1": 76.71, "txt": "Y ENTONCES,", "key": "ENTONCES"}, {"t0": 76.71, "t1": 78.17, "txt": "SEGÚN SU RELATO,", "key": "RELATO"}, {"t0": 78.17, "t1": 79.76, "txt": "APARECIÓ ALGUIEN.", "key": "APARECIÓ"}, {"t0": 79.76, "t1": 81.07, "txt": "—VI ALGO PLATEADO", "key": "PLATEADO"}, {"t0": 81.07, "t1": 82.31, "txt": "EN EL SUELO,", "key": "SUELO"}, {"t0": 82.31, "t1": 84.08, "txt": "ENTRE LOS ÁRBOLES.", "key": "ÁRBOLES"}, {"t0": 84.08, "t1": 85.27, "txt": "Y UNA PERSONA", "key": "PERSONA"}, {"t0": 85.27, "t1": 86.42, "txt": "DE NEGRO.", "key": "NEGRO"}, {"t0": 86.42, "t1": 87.51, "txt": "LOS NIÑOS LO", "key": "NIÑOS"}, {"t0": 87.51, "t1": 89.41, "txt": "DESCRIBIERON CASI IGUAL,", "key": "DESCRIBIERON"}, {"t0": 89.41, "t1": 90.65, "txt": "UNO POR UNO:", "key": ""}, {"t0": 90.65, "t1": 92.275, "txt": "UNA FIGURA PEQUEÑA,", "key": "PEQUEÑA"}, {"t0": 92.275, "t1": 93.31, "txt": "DE UN METRO", "key": "METRO"}, {"t0": 93.31, "t1": 94.595, "txt": "MÁS O MENOS,", "key": "MENOS"}, {"t0": 94.595, "t1": 95.685, "txt": "CON UN TRAJE", "key": "TRAJE"}, {"t0": 95.685, "t1": 97.3, "txt": "NEGRO Y BRILLANTE,", "key": "BRILLANTE"}, {"t0": 97.3, "t1": 98.435, "txt": "PELO LARGO Y", "key": "LARGO"}, {"t0": 98.435, "t1": 99.15, "txt": "OSCURO,", "key": "OSCURO"}, {"t0": 99.15, "t1": 100.23, "txt": "Y UNOS OJOS", "key": ""}, {"t0": 100.23, "t1": 101.0, "txt": "ENORMES,", "key": "ENORMES"}, {"t0": 101.0, "t1": 102.08, "txt": "ALARGADOS.", "key": "ALARGADOS"}, {"t0": 102.08, "t1": 103.39, "txt": "LOS MÁS PEQUEÑOS", "key": "PEQUEÑOS"}, {"t0": 103.39, "t1": 105.09, "txt": "SALIERON CORRIENDO.", "key": "CORRIENDO"}, {"t0": 105.09, "t1": 106.68, "txt": "ALGUNOS LLORABAN.", "key": "LLORABAN"}, {"t0": 106.68, "t1": 107.88, "txt": "LOS MAYORES SE", "key": "MAYORES"}, {"t0": 107.88, "t1": 109.27, "txt": "QUEDARON QUIETOS,", "key": "QUEDARON"}, {"t0": 109.27, "t1": 110.24, "txt": "MIRANDO.", "key": "MIRANDO"}, {"t0": 110.24, "t1": 111.935, "txt": "VARIOS CONTARON DESPUÉS", "key": "CONTARON"}, {"t0": 111.935, "t1": 113.025, "txt": "QUE ESA COSA", "key": ""}, {"t0": 113.025, "t1": 114.445, "txt": "LOS MIRÓ FIJAMENTE", "key": "FIJAMENTE"}, {"t0": 114.445, "t1": 115.875, "txt": "A LOS OJOS.", "key": ""}, {"t0": 115.875, "t1": 117.59, "txt": "—NO PODÍA MOVERME.", "key": "MOVERME"}, {"t0": 117.59, "t1": 118.735, "txt": "SENTÍA QUE ME", "key": "SENTÍA"}, {"t0": 118.735, "t1": 119.705, "txt": "HABLABA…", "key": "HABLABA"}, {"t0": 119.705, "t1": 120.795, "txt": "SIN ABRIR LA", "key": "ABRIR"}, {"t0": 120.795, "t1": 121.6, "txt": "BOCA.", "key": ""}, {"t0": 121.6, "t1": 123.075, "txt": "LOS NIÑOS CORRIERON", "key": "CORRIERON"}, {"t0": 123.075, "t1": 124.145, "txt": "A BUSCAR A", "key": "BUSCAR"}, {"t0": 124.145, "t1": 125.35, "txt": "UN ADULTO.", "key": "ADULTO"}, {"t0": 125.35, "t1": 126.66, "txt": "LA ÚNICA PERSONA", "key": "PERSONA"}, {"t0": 126.66, "t1": 127.75, "txt": "CERCA ERA LA", "key": "CERCA"}, {"t0": 127.75, "t1": 129.17, "txt": "SEÑORA QUE ATENDÍA", "key": "ATENDÍA"}, {"t0": 129.17, "t1": 130.315, "txt": "EL QUIOSCO DE", "key": "QUIOSCO"}, {"t0": 130.315, "t1": 131.395, "txt": "GOLOSINAS.", "key": "GOLOSINAS"}, {"t0": 131.395, "t1": 132.595, "txt": "CUANDO POR FIN", "key": "CUANDO"}, {"t0": 132.595, "t1": 134.33, "txt": "ENTRARON AL EDIFICIO,", "key": "ENTRARON"}, {"t0": 134.33, "t1": 135.64, "txt": "LES PIDIERON QUE", "key": "PIDIERON"}, {"t0": 135.64, "t1": 136.83, "txt": "SE CALMARAN Y", "key": "CALMARAN"}, {"t0": 136.83, "t1": 137.92, "txt": "NO LE DIERAN", "key": "DIERAN"}, {"t0": 137.92, "t1": 139.235, "txt": "MÁS VUELTAS.", "key": "VUELTAS"}, {"t0": 139.235, "t1": 140.73, "txt": "—FUE UN SUSTO.", "key": "SUSTO"}, {"t0": 140.73, "t1": 142.435, "txt": "VUELVAN A CLASE.", "key": "VUELVAN"}, {"t0": 142.435, "t1": 143.635, "txt": "PERO ESA TARDE", "key": "TARDE"}, {"t0": 143.635, "t1": 145.055, "txt": "LOS NIÑOS LLEGARON", "key": "LLEGARON"}, {"t0": 145.055, "t1": 146.135, "txt": "A SUS CASAS", "key": "CASAS"}, {"t0": 146.135, "t1": 147.905, "txt": "CONTANDO LO MISMO.", "key": "CONTANDO"}, {"t0": 147.905, "t1": 148.82, "txt": "Y AL DÍA", "key": ""}, {"t0": 148.82, "t1": 149.7, "txt": "SIGUIENTE,", "key": "SIGUIENTE"}, {"t0": 149.7, "t1": 151.01, "txt": "LOS TELÉFONOS DE", "key": "TELÉFONOS"}, {"t0": 151.01, "t1": 152.155, "txt": "LA ESCUELA NO", "key": "ESCUELA"}, {"t0": 152.155, "t1": 153.87, "txt": "DEJABAN DE SONAR.", "key": "DEJABAN"}, {"t0": 153.87, "t1": 155.29, "txt": "LOS PADRES QUERÍAN", "key": "QUERÍAN"}, {"t0": 155.29, "t1": 156.545, "txt": "SABER QUÉ HABÍA", "key": "SABER"}, {"t0": 156.545, "t1": 157.69, "txt": "PASADO EN ESE", "key": "PASADO"}, {"t0": 157.69, "t1": 158.55, "txt": "PATIO.", "key": "PATIO"}, {"t0": 158.55, "t1": 159.86, "txt": "EL DIECINUEVE DE", "key": "DIECINUEVE"}, {"t0": 159.86, "t1": 161.39, "txt": "SEPTIEMBRE LLEGÓ TIM", "key": "SEPTIEMBRE"}, {"t0": 161.39, "t1": 162.05, "txt": "LEACH,", "key": "LEACH"}, {"t0": 162.05, "t1": 163.47, "txt": "EL CORRESPONSAL DE", "key": "CORRESPONSAL"}, {"t0": 163.47, "t1": 164.395, "txt": "LA BBC EN", "key": ""}, {"t0": 164.395, "t1": 165.22, "txt": "ZIMBABUE,", "key": "ZIMBABUE"}, {"t0": 165.22, "t1": 166.825, "txt": "CON UNA CÁMARA.", "key": "CÁMARA"}, {"t0": 166.825, "t1": 168.18, "txt": "ENTREVISTÓ A LOS", "key": "ENTREVISTÓ"}, {"t0": 168.18, "t1": 169.305, "txt": "ALUMNOS Y A", "key": "ALUMNOS"}, {"t0": 169.305, "t1": 170.785, "txt": "LOS PROFESORES.", "key": "PROFESORES"}, {"t0": 170.785, "t1": 171.765, "txt": "UNO DE LOS", "key": ""}, {"t0": 171.765, "t1": 173.115, "txt": "NIÑOS LE DIJO,", "key": "NIÑOS"}, {"t0": 173.115, "t1": 174.25, "txt": "MIRANDO A LA", "key": "MIRANDO"}, {"t0": 174.25, "t1": 174.965, "txt": "CÁMARA:", "key": "CÁMARA"}, {"t0": 174.965, "t1": 176.495, "txt": "—PARECÍA QUE BRILLABA", "key": "BRILLABA"}, {"t0": 176.495, "t1": 178.265, "txt": "ENTRE LOS ÁRBOLES.", "key": "ÁRBOLES"}, {"t0": 178.265, "t1": 179.575, "txt": "AL DÍA SIGUIENTE", "key": "SIGUIENTE"}, {"t0": 179.575, "t1": 181.2, "txt": "LLEGÓ CYNTHIA HIND,", "key": "CYNTHIA"}, {"t0": 181.2, "t1": 182.73, "txt": "UNA INVESTIGADORA DE", "key": "INVESTIGADORA"}, {"t0": 182.73, "t1": 184.15, "txt": "OVNIS MUY CONOCIDA", "key": "CONOCIDA"}, {"t0": 184.15, "t1": 185.355, "txt": "EN ÁFRICA.", "key": "ÁFRICA"}, {"t0": 185.355, "t1": 186.49, "txt": "REUNIÓ A LOS", "key": "REUNIÓ"}, {"t0": 186.49, "t1": 187.745, "txt": "NIÑOS EN GRUPOS", "key": "GRUPOS"}, {"t0": 187.745, "t1": 188.77, "txt": "PEQUEÑOS…", "key": "PEQUEÑOS"}, {"t0": 188.77, "t1": 189.85, "txt": "Y LES PIDIÓ", "key": "PIDIÓ"}, {"t0": 189.85, "t1": 191.51, "txt": "ALGO MUY SIMPLE.", "key": "SIMPLE"}, {"t0": 191.51, "t1": 192.71, "txt": "—DIBUJEN LO QUE", "key": "DIBUJEN"}, {"t0": 192.71, "t1": 193.625, "txt": "VIERON.", "key": "VIERON"}, {"t0": 193.625, "t1": 194.775, "txt": "SOLO ESO.", "key": ""}, {"t0": 194.775, "t1": 196.62, "txt": "SEGÚN ESCRIBIÓ DESPUÉS,", "key": "ESCRIBIÓ"}, {"t0": 196.62, "t1": 197.82, "txt": "LOS DIBUJOS SE", "key": "DIBUJOS"}, {"t0": 197.82, "t1": 199.32, "txt": "PARECÍAN DEMASIADO:", "key": "DEMASIADO"}, {"t0": 199.32, "t1": 200.89, "txt": "UN DISCO PLATEADO,", "key": "PLATEADO"}, {"t0": 200.89, "t1": 202.06, "txt": "UNOS ÁRBOLES,", "key": "ÁRBOLES"}, {"t0": 202.06, "t1": 203.195, "txt": "Y UNA FIGURA", "key": "FIGURA"}, {"t0": 203.195, "t1": 204.45, "txt": "OSCURA CON OJOS", "key": "OSCURA"}, {"t0": 204.45, "t1": 205.42, "txt": "ENORMES.", "key": "ENORMES"}, {"t0": 205.42, "t1": 206.59, "txt": "EN NOVIEMBRE,", "key": "NOVIEMBRE"}, {"t0": 206.59, "t1": 207.735, "txt": "EL CASO CRUZÓ", "key": "CRUZÓ"}, {"t0": 207.735, "t1": 208.94, "txt": "EL OCÉANO.", "key": "OCÉANO"}, {"t0": 208.94, "t1": 209.945, "txt": "JOHN MACK,", "key": ""}, {"t0": 209.945, "t1": 211.64, "txt": "PROFESOR DE PSIQUIATRÍA", "key": "PSIQUIATRÍA"}, {"t0": 211.64, "t1": 213.005, "txt": "DE LA UNIVERSIDAD", "key": "UNIVERSIDAD"}, {"t0": 213.005, "t1": 214.065, "txt": "DE HARVARD,", "key": "HARVARD"}, {"t0": 214.065, "t1": 215.265, "txt": "VIAJÓ HASTA LA", "key": "VIAJÓ"}, {"t0": 215.265, "t1": 216.74, "txt": "ESCUELA PARA HABLAR", "key": "ESCUELA"}, {"t0": 216.74, "t1": 218.29, "txt": "CON LOS NIÑOS.", "key": "NIÑOS"}, {"t0": 218.29, "t1": 219.97, "txt": "EN ESAS ENTREVISTAS,", "key": "ENTREVISTAS"}, {"t0": 219.97, "t1": 221.445, "txt": "ALGUNOS DIJERON QUE", "key": "ALGUNOS"}, {"t0": 221.445, "t1": 222.59, "txt": "LA FIGURA LES", "key": "FIGURA"}, {"t0": 222.59, "t1": 223.845, "txt": "HABÍA DEJADO UN", "key": "DEJADO"}, {"t0": 223.845, "t1": 224.615, "txt": "MENSAJE,", "key": "MENSAJE"}, {"t0": 224.615, "t1": 225.785, "txt": "SIN PALABRAS,", "key": "PALABRAS"}, {"t0": 225.785, "t1": 226.93, "txt": "SOBRE EL DAÑO", "key": "SOBRE"}, {"t0": 226.93, "t1": 228.13, "txt": "QUE LE HACEMOS", "key": "HACEMOS"}, {"t0": 228.13, "t1": 229.39, "txt": "AL PLANETA.", "key": "PLANETA"}, {"t0": 229.39, "t1": 231.05, "txt": "—¿Y QUÉ SENTISTE?", "key": "SENTISTE"}, {"t0": 231.05, "t1": 231.91, "txt": "—MIEDO.", "key": "MIEDO"}, {"t0": 231.91, "t1": 233.225, "txt": "MUCHO MIEDO.", "key": "MUCHO"}, {"t0": 233.225, "t1": 234.535, "txt": "PASARON LOS AÑOS", "key": "PASARON"}, {"t0": 234.535, "t1": 235.67, "txt": "Y ESOS NIÑOS", "key": "NIÑOS"}, {"t0": 235.67, "t1": 236.75, "txt": "CRECIERON.", "key": "CRECIERON"}, {"t0": 236.75, "t1": 237.73, "txt": "EN DOS MIL", "key": ""}, {"t0": 237.73, "t1": 238.665, "txt": "VEINTITRÉS,", "key": "VEINTITRÉS"}, {"t0": 238.665, "t1": 240.125, "txt": "VARIOS DE ELLOS,", "key": "VARIOS"}, {"t0": 240.125, "t1": 241.185, "txt": "YA ADULTOS,", "key": "ADULTOS"}, {"t0": 241.185, "t1": 242.44, "txt": "HABLARON EN UNA", "key": "HABLARON"}, {"t0": 242.44, "t1": 244.03, "txt": "SERIE DOCUMENTAL.", "key": "DOCUMENTAL"}, {"t0": 244.03, "t1": 245.45, "txt": "LA MAYORÍA SOSTUVO", "key": "MAYORÍA"}, {"t0": 245.45, "t1": 246.54, "txt": "LO MISMO QUE", "key": "MISMO"}, {"t0": 246.54, "t1": 247.49, "txt": "DE NIÑOS:", "key": "NIÑOS"}, {"t0": 247.49, "t1": 248.91, "txt": "QUE AQUELLA MAÑANA", "key": "AQUELLA"}, {"t0": 248.91, "t1": 250.165, "txt": "VIERON ALGO QUE", "key": "VIERON"}, {"t0": 250.165, "t1": 251.99, "txt": "NO PUEDEN EXPLICAR.", "key": "EXPLICAR"}, {"t0": 251.99, "t1": 253.135, "txt": "PERO HAY OTRA", "key": ""}, {"t0": 253.135, "t1": 254.105, "txt": "VERSIÓN.", "key": "VERSIÓN"}, {"t0": 254.105, "t1": 255.745, "txt": "LOS ESCÉPTICOS SEÑALAN", "key": "ESCÉPTICOS"}, {"t0": 255.745, "t1": 256.78, "txt": "QUE LA BOLA", "key": ""}, {"t0": 256.78, "t1": 257.815, "txt": "DE FUEGO DE", "key": "FUEGO"}, {"t0": 257.815, "t1": 259.125, "txt": "DOS NOCHES ANTES", "key": "NOCHES"}, {"t0": 259.125, "t1": 260.215, "txt": "FUE LA CAÍDA", "key": "CAÍDA"}, {"t0": 260.215, "t1": 261.36, "txt": "DE LOS RESTOS", "key": "RESTOS"}, {"t0": 261.36, "t1": 262.45, "txt": "DE UN COHETE", "key": "COHETE"}, {"t0": 262.45, "t1": 263.055, "txt": "RUSO,", "key": ""}, {"t0": 263.055, "t1": 264.08, "txt": "Y QUE TODA", "key": ""}, {"t0": 264.08, "t1": 265.445, "txt": "LA REGIÓN HABLABA", "key": "HABLABA"}, {"t0": 265.445, "t1": 266.595, "txt": "DE OVNIS.", "key": "OVNIS"}, {"t0": 266.595, "t1": 267.74, "txt": "DICEN QUE LOS", "key": "DICEN"}, {"t0": 267.74, "t1": 269.71, "txt": "NIÑOS PUDIERON SUGESTIONARSE", "key": "SUGESTIONARSE"}, {"t0": 269.71, "t1": 271.05, "txt": "UNOS A OTROS,", "key": "OTROS"}, {"t0": 271.05, "t1": 272.46, "txt": "Y QUE ENTREVISTAS", "key": "ENTREVISTAS"}, {"t0": 272.46, "t1": 274.1, "txt": "HECHAS SEMANAS DESPUÉS", "key": "SEMANAS"}, {"t0": 274.1, "t1": 275.63, "txt": "PUDIERON MOLDEAR SUS", "key": "PUDIERON"}, {"t0": 275.63, "t1": 276.71, "txt": "RECUERDOS.", "key": "RECUERDOS"}, {"t0": 276.71, "t1": 277.69, "txt": "UNO DE LOS", "key": ""}, {"t0": 277.69, "t1": 279.33, "txt": "ANTIGUOS ALUMNOS LLEGÓ", "key": "ANTIGUOS"}, {"t0": 279.33, "t1": 280.41, "txt": "A DECIR QUE", "key": "DECIR"}, {"t0": 280.41, "t1": 281.83, "txt": "TODO EMPEZÓ CUANDO", "key": "EMPEZÓ"}, {"t0": 281.83, "t1": 282.975, "txt": "ÉL SEÑALÓ UNA", "key": "SEÑALÓ"}, {"t0": 282.975, "t1": 284.855, "txt": "PIEDRA QUE BRILLABA.", "key": "BRILLABA"}, {"t0": 284.855, "t1": 286.045, "txt": "SESENTA Y DOS", "key": "SESENTA"}, {"t0": 286.045, "t1": 286.905, "txt": "NIÑOS.", "key": "NIÑOS"}, {"t0": 286.905, "t1": 288.51, "txt": "UN SOLO RECREO.", "key": "RECREO"}, {"t0": 288.51, "t1": 289.425, "txt": "Y MÁS DE", "key": ""}, {"t0": 289.425, "t1": 291.16, "txt": "TREINTA AÑOS DESPUÉS,", "key": "TREINTA"}, {"t0": 291.16, "t1": 292.415, "txt": "NADIE HA PODIDO", "key": "PODIDO"}, {"t0": 292.415, "t1": 294.02, "txt": "CERRAR EL CASO.", "key": "CERRAR"}, {"t0": 294.02, "t1": 295.165, "txt": "¿TÚ QUÉ CREES", "key": "CREES"}, {"t0": 295.165, "t1": 296.425, "txt": "QUE VIERON?", "key": "VIERON"}, {"t0": 296.425, "t1": 297.79, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 297.79, "t1": 299.265, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 299.265, "t1": 299.92, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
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

  // ---------- T20: escuela Ariel, Ruwa, Zimbabue (16-sep-1994) ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const nina = personaje({ piel: '#f0c8a6', pelo: '#6a3a1a', ojos: '#3a5a2a', ropa: '#3f6a52', peinado: 'coletas', liso: true });
  const nino = personaje({ piel: '#8a5a3a', pelo: '#140c08', ojos: '#2a1a10', ropa: '#3f6a52', peinado: 'corto', liso: true });
  const nina2 = personaje({ piel: '#c89870', pelo: '#1a100a', ojos: '#2a1a10', ropa: '#3f6a52', peinado: 'largo', liso: true });
  const nina3 = personaje({ piel: '#e8bc96', pelo: '#b07a3a', ojos: '#2a4a6a', ropa: '#3f6a52', peinado: 'largo', liso: true });
  const k1 = personaje({ piel: '#6a4028', pelo: '#100806', ojos: '#2a1a10', ropa: '#3f6a52', peinado: 'corto', liso: true });
  const k2 = personaje({ piel: '#d8a882', pelo: '#2a1810', ojos: '#3a2a1a', ropa: '#3f6a52', peinado: 'coletas', liso: true });
  const profe = personaje({ adulto: true, piel: '#e9bc98', pelo: '#5a3a22', ojos: '#3a2a1a', ropa: '#6a5a7a', peinado: 'mono' });
  const profe2 = personaje({ adulto: true, piel: '#e0b088', pelo: '#3a2a1c', ojos: '#2a1a10', ropa: '#4a5a4a', peinado: 'corto', bigote: true });
  const senora = personaje({ adulto: true, piel: '#7a4a2e', pelo: '#120a06', ojos: '#2a1a10', ropa: '#b05a3a', peinado: 'mono', liso: true });
  const madre = personaje({ adulto: true, piel: '#efc6a2', pelo: '#7a4a24', ojos: '#3a5a2a', ropa: '#7a3a4a', peinado: 'largo', liso: true });
  const leach = personaje({ adulto: true, piel: '#efc29e', pelo: '#6a4a2a', ojos: '#3a4a6a', ropa: '#5a6a7a', peinado: 'corto' });
  const hind = personaje({ adulto: true, piel: '#f0c8a8', pelo: '#c8c0b8', ojos: '#3a4a5a', ropa: '#8a6a9a', peinado: 'mono', lentes: true, liso: true });
  const mack = personaje({ adulto: true, piel: '#eec4a0', pelo: '#b8b4ae', ojos: '#3a4a5a', ropa: '#3a3a4a', peinado: 'corto', lentes: true });
  const adulta = personaje({ adulto: true, piel: '#e8bc96', pelo: '#b07a3a', ojos: '#2a4a6a', ropa: '#2e3a4a', peinado: 'largo', liso: true });
  const todos = [nina, nino, nina2, nina3, k1, k2, profe, profe2, senora, madre, leach, hind, mack, adulta];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });

  // ---------- patio de la escuela (de día, calor, bruma) ----------
  const patio = new THREE.Group(); patio.position.set(0, 0, 80); scene.add(patio); const P = patio.position;
  const sol = new THREE.DirectionalLight('#ffe6b8', 0, 0); sol.position.set(8, 16, 92); sol.target.position.set(0, 0, 76); scene.add(sol, sol.target);
  const cieloLuz = new THREE.HemisphereLight('#c8d4e8', '#5a4a2a', 0); scene.add(cieloLuz);
  const pasto = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#7a8040'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) { const l = rnd(); c.fillStyle = l > 0.6 ? `rgba(160,140,80,${rnd() * 0.5})` : `rgba(60,80,30,${rnd() * 0.5})`; c.fillRect(rnd() * w, rnd() * h, 2, 4 + rnd() * 6); } });
  pasto.wrapS = pasto.wrapT = THREE.RepeatWrapping; pasto.repeat.set(12, 12);
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), fis({ map: pasto, roughness: 1 })); s.rotation.x = -Math.PI / 2; s.receiveShadow = true; patio.add(s);
    const tierra = new THREE.Mesh(new THREE.CircleGeometry(5, 40), fis({ color: '#a08058', roughness: 1 })); tierra.rotation.x = -Math.PI / 2; tierra.position.set(0, 0.01, 1); patio.add(tierra); }
  const texCieloD = lienzo(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7f9ab8'); gr.addColorStop(0.7, '#d8d0b4'); gr.addColorStop(1, '#e8dcc0'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(rnd() * w, rnd() * h * 0.5, 30 + rnd() * 40, 6 + rnd() * 6, 0, 0, 7); c.fill(); } });
  const texCieloN = lienzo(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#04070f'); gr.addColorStop(1, '#1a2640'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (let i = 0; i < 160; i++) c.fillRect(rnd() * w, rnd() * h * 0.8, 1, 1); });
  const matCielo = new THREE.MeshBasicMaterial({ map: texCieloD, fog: false });
  const cieloP = new THREE.Mesh(new THREE.SphereGeometry(45, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), matCielo); cieloP.material.side = THREE.BackSide; patio.add(cieloP);
  // edificio de la escuela (una planta, techo de chapa roja)
  const escuela = new THREE.Group(); escuela.position.set(0, 0, 9); escuela.rotation.y = Math.PI; patio.add(escuela);
  { const pared = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 5), fis({ color: '#e8dcc0', roughness: 0.9 })); pared.position.y = 1.5; pared.castShadow = true; escuela.add(pared);
    const techo = new THREE.Mesh(new THREE.BoxGeometry(17, 0.2, 6.2), fis({ color: '#8a3a2a', roughness: 0.6 })); techo.position.set(0, 3.2, 0); techo.rotation.x = 0.08; escuela.add(techo);
    for (let x = -6.5; x <= 6.5; x += 2.6) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), fis({ color: '#2a3a4a', roughness: 0.1, clearcoat: 1 })); v.position.set(x, 1.7, 2.51); escuela.add(v);
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.1), fis({ color: '#f4f0e8' })); m.position.set(x, 1.08, 2.53); escuela.add(m); }
    const pta = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), fis({ color: '#5a3a22', roughness: 0.6 })); pta.position.set(0, 1.1, 2.52); escuela.add(pta);
    const cartel = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.6), new THREE.MeshBasicMaterial({ map: lienzo(512, 96, (c, w, h) => { c.fillStyle = '#1f4a34'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4e8c0'; c.font = 'bold 58px serif'; c.textAlign = 'center'; c.fillText('ARIEL SCHOOL', w / 2, 70); }) }));
    cartel.position.set(0, 2.65, 2.53); escuela.add(cartel); }
  // quiosco de golosinas
  const quiosco = new THREE.Group(); quiosco.position.set(6, 0, 5); quiosco.rotation.y = Math.PI + 0.3; patio.add(quiosco);
  { const b = new THREE.Mesh(new THREE.BoxGeometry(2, 1.1, 1), fis({ color: '#c8a060', roughness: 0.8 })); b.position.y = 0.55; quiosco.add(b);
    const tol = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 1.4), fis({ color: '#c83a3a', roughness: 0.6 })); tol.position.set(0, 2.3, 0.3); tol.rotation.x = 0.2; quiosco.add(tol);
    for (const x of [-1.05, 1.05]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.3), matMadera); p.position.set(x, 1.15, 0.6); quiosco.add(p); }
    for (let i = 0; i < 8; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.08), fis({ color: ['#e53030', '#2f6fe0', '#f2c230', '#2fae4a'][i % 4], roughness: 0.3, clearcoat: 1 })); d.position.set(-0.8 + i * 0.22, 1.19, 0.2); quiosco.add(d); } }
  // árboles y monte al fondo
  const matTronco = fis({ color: '#4a3424', roughness: 0.9 }), matHoja = fis({ color: '#3a4a22', roughness: 0.9 }), matHoja2 = fis({ color: '#4e5a2a', roughness: 0.9 });
  for (let i = 0; i < 26; i++) { const x = -16 + i * 1.3 + (rnd() - 0.5), z = -12 - rnd() * 3, h = 2.5 + rnd() * 2.5; const tr = new THREE.Group(); tr.position.set(x, 0, z); patio.add(tr);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, h), matTronco); t.position.y = h / 2; tr.add(t);
    for (let j = 0; j < 3; j++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.9 + rnd() * 0.7, 16, 12), j % 2 ? matHoja : matHoja2); c.position.set((rnd() - 0.5) * 1.2, h + (rnd() - 0.3) * 0.8, (rnd() - 0.5) * 1.0); c.scale.y = 0.6; tr.add(c); } }
  for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.35 + rnd() * 0.4, 12, 8), i % 2 ? matHoja : matHoja2); m.position.set(-14 + rnd() * 28, 0.25, -9 - rnd() * 3); m.scale.y = 0.6; patio.add(m); }
  // postes y cables de luz
  const cables = [];
  for (let x = -18; x <= 18; x += 9) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 6), matTronco); p.position.set(x, 3, -10.5); patio.add(p);
    const cr = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.1), matTronco); cr.position.set(x, 5.7, -10.5); patio.add(cr); }
  for (const dx of [-0.6, 0.6]) { const pts = []; for (let x = -18; x <= 18; x += 0.5) { const f = ((x + 18) % 9) / 9; pts.push(new THREE.Vector3(x, 5.75 - Math.sin(f * Math.PI) * 0.5, -10.5 + dx * 0.05)); }
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#1a1a1a' })); l.position.x = 0; l.translateX(0); l.position.set(dx, 0, 0); patio.add(l); }
  // discos plateados
  const discos = [];
  for (let i = 0; i < 3; i++) { const d = new THREE.Group(); scene.add(d); d.visible = false;
    const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(0.8, 48, 24), fis({ color: '#dfe4ec', metalness: 0.55, roughness: 0.22, clearcoat: 1, emissive: '#30343c' })); cuerpo.scale.set(1, 0.22, 1); d.add(cuerpo);
    const domo = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), fis({ color: '#bfe0ff', transmission: 0.4, roughness: 0.05, emissive: '#2a4a6a' })); domo.position.y = 0.1; d.add(domo);
    for (let j = 0; j < 10; j++) { const a = j / 10 * Math.PI * 2; const l = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff4c0', toneMapped: false })); l.position.set(Math.cos(a) * 0.72, -0.03, Math.sin(a) * 0.72); d.add(l); }
    discos.push(d); }
  const brillo = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, transparent: true })); scene.add(brillo); brillo.visible = false;
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: lienzo(128, 128, (c, w, h) => { const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.2, 'rgba(255,250,220,0.6)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(0, 62, w, 4); c.fillRect(62, 0, 4, h); }), transparent: true, depthWrite: false, toneMapped: false })); scene.add(halo); halo.visible = false;
  // la figura de negro (ojos enormes, pelo largo)
  const ser = new THREE.Group(); scene.add(ser); ser.visible = false;
  { const traje = fis({ color: '#08080c', roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
    const cu = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.4, 8, 16), traje); cu.position.y = 0.45; ser.add(cu);
    for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.38, 6, 10), traje); b.position.set(s * 0.19, 0.48, 0); b.rotation.z = s * 0.12; ser.add(b);
      const pi = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.25, 6, 10), traje); pi.position.set(s * 0.07, 0.14, 0); ser.add(pi); }
    const cab = new THREE.Group(); cab.position.y = 0.88; ser.add(cab); ser.userData.cab = cab;
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.16, 32, 24), fis({ color: '#4a4a52', roughness: 0.5 })); k.scale.set(1, 1.15, 1); cab.add(k);
    const pelo = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.3, 8, 16), fis({ color: '#050505', roughness: 0.5, sheen: 1, sheenColor: new THREE.Color('#404050') })); pelo.position.set(0, -0.08, -0.07); pelo.scale.set(1.12, 1, 0.8); cab.add(pelo);
    const tope = new THREE.Mesh(new THREE.SphereGeometry(0.168, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45), pelo.material); tope.position.y = 0.02; tope.rotation.x = -0.25; cab.add(tope);
    for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 16), fis({ color: '#000000', roughness: 0.02, clearcoat: 1 })); o.scale.set(1, 1.7, 0.5); o.position.set(s * 0.065, 0.01, 0.135); o.rotation.z = s * 0.5; cab.add(o);
      const br = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ color: '#cfe0ff' })); br.position.set(s * 0.065 + 0.015, 0.04, 0.165); cab.add(br); }
    const boca = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.004, 0.01), new THREE.MeshBasicMaterial({ color: '#1a1a1a' })); boca.position.set(0, -0.1, 0.15); cab.add(boca); }
  // cámara de TV en trípode (BBC)
  const camTV = new THREE.Group(); scene.add(camTV); camTV.visible = false;
  { const neg = fis({ color: '#1a1a1e', roughness: 0.4, clearcoat: 0.8 }); const cj = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.5), neg); cj.position.y = 1.45; camTV.add(cj);
    const len = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.2, 20), neg); len.rotation.x = Math.PI / 2; len.position.set(0, 1.45, 0.33); camTV.add(len);
    const vid = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), fis({ color: '#203050', roughness: 0, clearcoat: 1 })); vid.position.set(0, 1.45, 0.431); camTV.add(vid);
    const rec = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff2020', toneMapped: false })); rec.position.set(0.08, 1.6, 0.2); camTV.add(rec);
    for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.45), neg); p.position.set(Math.cos(a) * 0.2, 0.68, Math.sin(a) * 0.2); p.rotation.set(Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22); camTV.add(p); } }
  // piedra brillante entre el pasto
  const piedra = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 1), fis({ color: '#c8ccd4', metalness: 0.8, roughness: 0.15, clearcoat: 1 })); piedra.position.set(-1, 0.07, -8); piedra.scale.set(1.3, 0.7, 1); patio.add(piedra);
  // bola de fuego (noche del 14 de septiembre)
  const bola = new THREE.Group(); scene.add(bola); bola.visible = false;
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.9 * (1 - i / 16), 16, 12), new THREE.MeshBasicMaterial({ color: i ? '#ff9a3a' : '#fff4d0', transparent: true, opacity: 1 - i / 14, toneMapped: false, fog: false })); m.position.x = -i * 1.1; m.position.y = i * 0.35; bola.add(m); }

  // ---------- aula ----------
  const aula = new THREE.Group(); aula.position.set(200, 0, 0); scene.add(aula); const A = aula.position;
  const luzAula = new THREE.PointLight('#ffe8c8', 0, 12, 1.6); luzAula.position.set(200.5, 2.8, 1); scene.add(luzAula);
  const luzVent = new THREE.DirectionalLight('#fff0d0', 0); luzVent.position.set(194, 4, 2); luzVent.target.position.set(200, 0.8, 0); scene.add(luzVent, luzVent.target);
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ map: madera, roughness: 0.6 })); p.rotation.x = -Math.PI / 2; aula.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#d8d0b0', roughness: 0.9 })); pa.position.set(0, 2.5, -2.5); aula.add(pa);
    const pi = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#cfc6a4', roughness: 0.9 })); pi.position.set(-3.5, 2.5, 0); pi.rotation.y = Math.PI / 2; aula.add(pi);
    for (const z of [-1.2, 1.2]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.3), new THREE.MeshBasicMaterial({ color: '#f4ecd0', toneMapped: true })); v.position.set(-3.48, 1.8, z); v.rotation.y = Math.PI / 2; aula.add(v); }
    const piz = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.3), fis({ roughness: 0.8, map: lienzo(512, 208, (c, w, h) => { c.fillStyle = '#1e3a2a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.font = '30px serif'; c.fillStyle = 'rgba(255,255,255,0.8)';
      c.font = '24px serif'; c.fillText('Friday 16th September 1994', 30, 140); c.fillText('7 x 8 = 56     9 x 6 = 54', 40, 185); }) })); piz.position.set(0.4, 1.75, -2.48); aula.add(piz);
    const mesaP = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.8), matMadera); mesaP.position.set(0, 0.75, -0.6); aula.add(mesaP);
    for (const [x, z] of [[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]]) { const pt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.75), matMadera); pt.position.set(x, 0.37, -0.6 + z); aula.add(pt); }
    for (const [x, z] of [[-1.4, 1.2], [0, 1.2], [1.4, 1.2], [-0.7, 2.4], [0.7, 2.4]]) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.5), matMadera); d.position.set(x, 0.55, z); aula.add(d);
      for (const [a, b] of [[-0.35, -0.2], [0.35, -0.2], [-0.35, 0.2], [0.35, 0.2]]) { const pt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.55), matMadera); pt.position.set(x + a, 0.27, z + b); aula.add(pt); }
      const hoja = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.22), fis({ color: '#f8f4ea' })); hoja.rotation.x = -Math.PI / 2; hoja.position.set(x, 0.58, z); aula.add(hoja); } }
  const tel = new THREE.Group(); tel.position.set(0.5, 0.78, -0.6); aula.add(tel);
  { const b = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.2), fis({ color: '#2a2a2a', roughness: 0.3, clearcoat: 1 })); b.position.y = 0.04; tel.add(b);
    const au = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.18, 6, 10), b.material); au.rotation.z = Math.PI / 2; au.position.y = 0.11; tel.add(au); }

  // ---------- estudio del documental (2023) ----------
  const estudio = new THREE.Group(); estudio.position.set(-200, 0, 0); scene.add(estudio); const Z = estudio.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#1a1a1e', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; estudio.add(p);
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), fis({ color: '#2a3036', roughness: 0.9 })); fondo.position.set(0, 3, -2.5); estudio.add(fondo);
    const lamp = new THREE.PointLight('#ffd8b0', 5, 6, 2); lamp.position.set(1.2, 2.0, 1.0 - 40 + 40); estudio.add(lamp);
    const contra = new THREE.PointLight('#6a8ad8', 3, 5, 2); contra.position.set(-1.2, 2.2, -1.2); estudio.add(contra); }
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
  const dibujoHTML = () => `<div style="position:absolute;left:14%;right:14%;top:24%;background:#fbf8ef;padding:${k3 * 16}px;transform:rotate(-3deg);box-shadow:0 25px 50px rgba(0,0,0,.6)">` +
    `<svg viewBox="0 0 300 260" width="100%"><g fill="none" stroke-linecap="round" stroke-width="4">` +
    `<path d="M10 200 Q60 190 120 205 T290 198" stroke="#5a8a2a"/><g stroke="#2a6a2a">${[30, 70, 230, 270].map(x => `<path d="M${x} 200 L${x} 140"/><circle cx="${x}" cy="125" r="24" fill="#6aa040"/>`).join('')}</g>` +
    `<ellipse cx="150" cy="80" rx="70" ry="16" fill="#c8ccd8" stroke="#555"/><path d="M118 72 Q150 30 182 72" fill="#bfe0ff" stroke="#555"/>` +
    `<path d="M80 78 L60 100 M150 96 L150 120 M220 78 L240 100" stroke="#e0b020" stroke-dasharray="4 6"/>` +
    `<path d="M150 150 L150 205 M150 165 L135 185 M150 165 L165 185 M150 205 L140 230 M150 205 L160 230" stroke="#111" stroke-width="7"/>` +
    `<ellipse cx="150" cy="142" rx="14" ry="17" fill="#555" stroke="#111"/><ellipse cx="144" cy="140" rx="4" ry="8" fill="#000" stroke="none" transform="rotate(20 144 140)"/>` +
    `<ellipse cx="156" cy="140" rx="4" ry="8" fill="#000" stroke="none" transform="rotate(-20 156 140)"/></g></svg></div>`;
  const F0 = new THREE.Color('#0a1020');
  const modo = (m) => { sol.intensity = 0; cieloLuz.intensity = 0; luzAula.intensity = 0; luzVent.intensity = 0; scene.fog.color.copy(F0); scene.fog.density = 0.035; matCielo.map = texCieloD;
    if (m === 'dia') { sol.intensity = 2.4; cieloLuz.intensity = 1.1; scene.fog.color.set('#c4bea4'); scene.fog.density = 0.014; }
    else if (m === 'noche') { cieloLuz.intensity = 0.25; cieloLuz.color.set('#4a5a8a'); scene.fog.color.set('#0a1020'); scene.fog.density = 0.012; matCielo.map = texCieloN; }
    else if (m === 'aula') { luzAula.intensity = 9; luzVent.intensity = 1.6; scene.fog.color.set('#2a2620'); scene.fog.density = 0.01; }
    else if (m === 'estudio') { scene.fog.density = 0.01; }
    if (m === 'dia') cieloLuz.color.set('#c8d4e8'); };
  const ninos = [nina, nino, nina2, nina3, k1, k2];
  const caraP = (p, dist = 2.2, dx = 0.35, fov = 30) => caraCam(p, dist, dx, fov);
  const discoEn = (d, x, y, z, t) => { d.visible = true; d.position.set(x, y + Math.sin(t * 2 + x) * 0.05, z); d.rotation.y = t * 0.6; d.rotation.z = Math.sin(t * 1.3 + x) * 0.05; };

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; luzPasillo.intensity = 3;
    discos.forEach(d => d.visible = false); brillo.visible = false; halo.visible = false; ser.visible = false; camTV.visible = false; bola.visible = false;
    salaModo('x'); modo('x');
    const glint = (x, y, z, s = 1) => { halo.visible = true; halo.position.set(x, y, z); halo.lookAt(cam.position); halo.scale.setScalar(s * (0.7 + Math.abs(Math.sin(t * 5)) * 0.6)); };
    const serEn = (x, z, ry = 0) => { ser.visible = true; ser.position.set(x, 0, z); ser.rotation.y = ry; ser.userData.cab.rotation.set(Math.sin(t * 0.5) * 0.04, Math.sin(t * 0.3) * 0.1, 0); };
    const grupoNinos = (miedo, mir) => { mostrar(nina, nino, nina2, nina3, k1, k2);
      pon(nina, -0.9, 1.22, 1.2, Math.PI + 0.2); pon(nino, 0.0, 1.22, 1.6, Math.PI); pon(nina2, 0.9, 1.22, 1.3, Math.PI - 0.2); pon(nina3, -1.7, 1.22, 2.1, Math.PI + 0.3); pon(k1, 1.7, 1.22, 2.2, Math.PI - 0.3); pon(k2, 0.4, 1.22, 2.6, Math.PI);
      ninos.forEach((p, i) => { p.g.position.add(P); expre(p, t, 0, { miedo, mirar: mir, fase: i * 0.7 }); }); };
    switch (sh.n) {
      case 'gancho': case 'miran': { modo('dia'); grupoNinos(1, [0, 0.45]); ninos.forEach((p, i) => { p.abrir(0.35 + 0.1 * Math.sin(t * 3 + i)); p.brazos[i % 2].rotation.x = -0.4; });
        discoEn(discos[0], 2 - k * 1.5, 9 - k * 2.5, P.z - 12, t);
        cam.fov = vert ? 50 : 40; cam.position.set(P.x + 0.3, 0.9, P.z - 2.2 + k * 0.4); cam.lookAt(P.x, 1.5, P.z + 1.5); break; }
      case 'escuela': case 'pregunta': { modo('dia'); mostrar(k1, k2, nina2); pon(k1, P.x - 2, 1.22, P.z + 4, 0.4); pon(k2, P.x - 1.2, 1.22, P.z + 4.3, -0.6); pon(nina2, P.x + 2.5, 1.22, P.z + 3.5, 0.2);
        [k1, k2, nina2].forEach((p, i) => { expre(p, t, 0, { miedo: 0, mirar: [0, 0], fase: i }); p.g.position.y += Math.abs(Math.sin(t * 5 + i)) * 0.05; });
        cam.fov = vert ? 54 : 42; cam.position.set(P.x - 3 + k * 1.2, 1.4, P.z - 2.5); cam.lookAt(P.x, 2.0, P.z + 8); break; }
      case 'reunion': { modo('aula'); mostrar(profe, profe2, hind); hind.g.visible = false; pon(profe, A.x - 0.5, 1.15, A.z - 1.2, 0.2); pon(profe2, A.x + 0.6, 1.15, A.z - 1.2, -0.2);
        [profe, profe2].forEach((p, i) => { expre(p, t, 0, { miedo: 0, mirar: [i ? -0.4 : 0.4, 0], fase: i }); p.abrir(i === Math.floor(t / 1.5) % 2 ? 0.15 + 0.2 * Math.abs(Math.sin(t * 9)) : 0.02); });
        cam.fov = vert ? 46 : 36; cam.position.set(A.x + 0.2 - k * 0.3, 1.7, A.z + 2.8); cam.lookAt(A.x, 1.1, A.z - 1.0); break; }
      case 'patio': { modo('dia'); mostrar(nina, nino, nina2, nina3, k1, k2);
        ninos.forEach((p, i) => { const a = t * 0.8 + i * 1.05; pon(p, P.x + Math.cos(a) * (2 + i % 3 * 0.6), 1.22 + Math.abs(Math.sin(t * 7 + i)) * 0.08, P.z + 1.5 + Math.sin(a) * 1.6, a + Math.PI); expre(p, t, 0, { miedo: 0, mirar: [0, 0], fase: i }); p.abrir(0.25); });
        cam.fov = vert ? 54 : 42; cam.position.set(P.x + 4 - k * 1.5, 2.6, P.z + 6); cam.lookAt(P.x, 1.0, P.z + 1); break; }
      case 'fuego': case 'esceptico': { modo('noche'); mostrar(); bola.visible = true; bola.position.set(-14 + k * 28, 9 - k * 3, P.z - 22); bola.rotation.z = -0.12;
        cam.fov = vert ? 60 : 48; cam.position.set(P.x, 1.6, P.z + 4); cam.lookAt(P.x + 2, 6, P.z - 20); break; }
      case 'brillo': { modo('dia'); grupoNinos(0.6, [0, 0.1]); glint(P.x - 0.8, 1.3, P.z - 11.5, 1.1);
        cam.fov = vert ? 44 : 34; cam.position.set(P.x + 2.6, 1.9, P.z + 4.2); cam.lookAt(P.x - 0.5, 1.6, P.z - 10); break; }
      case 'a_habla': case 'a2_habla': { const aula2 = sh.n === 'a2_habla'; mostrar(nina);
        if (aula2) { modo('aula'); pon(nina, A.x + 0.3, 1.0, A.z + 0.9, Math.PI + 0.5); } else { modo('dia'); pon(nina, P.x - 0.9, 1.22, P.z + 1.2, Math.PI + 0.2); }
        expre(nina, t, 0, { miedo: 1, mirar: aula2 ? [0.4, 0] : [0.1, 0.3], spk: 'A' }); caraP(nina); break; }
      case 'b_habla': case 'b2_habla': { modo('dia'); mostrar(nino); pon(nino, P.x, 1.22, P.z + 1.6, sh.n === 'b2_habla' ? 0.3 : Math.PI);
        expre(nino, t, 0, { miedo: sh.n === 'b2_habla' ? 0.7 : 0.9, mirar: sh.n === 'b2_habla' ? [-0.3, 0] : [0.1, 0.3], spk: 'B' }); caraP(nino); break; }
      case 'c_habla': { modo('dia'); mostrar(nina2); pon(nina2, P.x + 0.9, 1.22, P.z + 1.3, Math.PI - 0.2); expre(nina2, t, 0, { miedo: 1, mirar: [-0.2, 0.15], spk: 'C' }); caraP(nina2); break; }
      case 'd_habla': { modo('dia'); mostrar(nina3); pon(nina3, P.x - 1.7, 1.22, P.z + 2.1, Math.PI + 0.3); expre(nina3, t, 0, { miedo: 1, mirar: [0, 0.05], spk: 'D' }); caraP(nina3, 2.1, 0.3); break; }
      case 'discos': { modo('dia'); mostrar();
        discos.forEach((d, i) => { const f = Math.min(1, Math.max(0, k * 1.3 - i * 0.15)); discoEn(d, 7 - f * (8 + i * 1.8), 5.9 + i * 0.3 - Math.max(0, f - 0.6) * 12 * (0.45 + i * 0.05), P.z - 10.8 - i * 0.6, t); d.position.y = Math.max(0.5 + i * 0.4, d.position.y); });
        cam.fov = vert ? 52 : 40; cam.position.set(P.x + 1.5, 1.3, P.z + 3); cam.lookAt(P.x + 1.5, 3.4, P.z - 10); break; }
      case 'figura': { modo('dia'); mostrar(); discoEn(discos[0], P.x - 2.2, 0.7, P.z - 12.2, t * 0.2); serEn(P.x + 0.6, P.z - 9.4, -0.1); glint(P.x - 2.2, 1.0, P.z - 11.6, 0.8);
        cam.fov = vert ? 40 : 30; cam.position.set(P.x + 0.4, 1.0, P.z - 4.0 - k * 1.5); cam.lookAt(P.x + 0.3, 0.8, P.z - 10); break; }
      case 'mirada': { modo('dia'); mostrar(); serEn(P.x + 0.6, P.z - 9.4, -0.1); const h = ser.userData.cab.getWorldPosition(new THREE.Vector3());
        cam.fov = vert ? 30 : 24; cam.position.set(h.x - 0.05, h.y + 0.02, h.z + 1.7 - k * 0.5); cam.lookAt(h.x, h.y - 0.02, h.z); break; }
      case 'corren': { modo('dia'); mostrar(nina, nino, k1, k2, nina2);
        [nina, nino, k1, k2, nina2].forEach((p, i) => { pon(p, P.x - 2 + i * 1.0, 1.22 + Math.abs(Math.sin(t * 9 + i)) * 0.1, P.z - 3 + k * 6 + (i % 2) * 0.8, 0); expre(p, t, 0, { miedo: 1, mirar: [0, 0], fase: i }); p.abrir(0.55 + 0.2 * Math.sin(t * 6 + i));
          p.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 9 + i + j * 3) * 0.9); });
        cam.fov = vert ? 50 : 40; cam.position.set(P.x + 0.5, 1.5, P.z + 7); cam.lookAt(P.x, 1.1, P.z); break; }
      case 'quietos': { modo('dia'); mostrar(nina3, nina2); pon(nina3, P.x - 0.6, 1.22, P.z - 4.5, Math.PI); pon(nina2, P.x + 0.5, 1.22, P.z - 4.3, Math.PI); serEn(P.x + 0.6, P.z - 9.4, 0);
        [nina3, nina2].forEach((p, i) => expre(p, t, 0, { miedo: 1, mirar: [0, 0], fase: i }));
        cam.fov = vert ? 46 : 36; cam.position.set(P.x + 0.3, 2.1, P.z - 1.6 - k * 0.5); cam.lookAt(P.x + 0.3, 0.7, P.z - 9); break; }
      case 'quiosco': { modo('dia'); mostrar(senora, nina, nino); const Q = quiosco.position; pon(senora, P.x + Q.x, 1.62, P.z + Q.z + 0.6, Math.PI + 0.3);
        pon(nina, P.x + Q.x - 1.0, 1.22 + Math.abs(Math.sin(t * 8)) * 0.06, P.z + Q.z - 1.6 + k * 0.4, 0.4); pon(nino, P.x + Q.x + 0.2, 1.22, P.z + Q.z - 1.8 + k * 0.4, 0.2);
        expre(senora, t, 0, { miedo: 0.5, mirar: [0, -0.2] }); [nina, nino].forEach((p, i) => { expre(p, t, 0, { miedo: 1, mirar: [0, 0.3], fase: i }); p.abrir(0.5); p.brazos[1].rotation.x = -1.4; });
        cam.fov = vert ? 46 : 36; cam.position.set(P.x + Q.x - 3.0, 1.7, P.z + Q.z - 2.6); cam.lookAt(P.x + Q.x, 1.2, P.z + Q.z); break; }
      case 'p_habla': { modo('aula'); mostrar(profe); pon(profe, A.x - 0.8, 1.62, A.z + 0.2, 0.4); expre(profe, t, 0, { miedo: 0, mirar: [0.3, -0.1], spk: 'P' }); profe.enojo(0.25); caraCam(profe, 1.85, 0.35, 30); break; }
      case 'casa': { salaModo('sala'); mostrar(madre, nina); pon(madre, -0.85, 1.62, -0.2, 1.3); pon(nina, 0.0, 1.22, -0.4, -1.6);
        expre(madre, t, 0, { miedo: 0.7, mirar: [0.4, -0.3] }); expre(nina, t, 0, { miedo: 1, mirar: [-0.2, 0.3] }); nina.abrir(0.2 + 0.4 * Math.abs(Math.sin(t * 8))); nina.brazos[0].rotation.x = -1.0 + Math.sin(t * 3) * 0.3;
        cam.fov = vert ? 44 : 34; cam.position.set(-0.4 + k * 0.2, 1.5, 3.1); cam.lookAt(-0.4, 1.3, -0.3); break; }
      case 'telefono': { modo('aula'); mostrar(profe2); pon(profe2, A.x - 0.75, 1.62, A.z - 0.5, 0.9); expre(profe2, t, 0, { miedo: 0.8, mirar: [0.5, -0.3] });
        tel.rotation.z = Math.sin(t * 60) * 0.06; tel.position.y = 0.78 + Math.abs(Math.sin(t * 60)) * 0.01; if (ti % 1.4 < 0.7) extra = golpe('RIIIING');
        cam.fov = vert ? 40 : 32; cam.position.set(A.x + 1.3, 1.6, A.z + 1.6); cam.lookAt(A.x - 0.3, 1.1, A.z - 0.4); break; }
      case 'bbc': { modo('dia'); mostrar(leach, nino); camTV.visible = true; camTV.position.set(P.x + 1.0, 0, P.z + 3.4); camTV.rotation.y = Math.PI - 0.3;
        pon(leach, P.x + 1.7, 1.62, P.z + 3.6, Math.PI - 0.4); pon(nino, P.x + 0.2, 1.22, P.z + 1.4, 0.3);
        expre(leach, t, 0, { miedo: 0, mirar: [-0.2, -0.3] }); expre(nino, t, 0, { miedo: 0.6, mirar: [0.3, 0.1] }); leach.brazos[0].rotation.x = -1.0;
        cam.fov = vert ? 54 : 42; cam.position.set(P.x - 4.5, 1.6, P.z + 2.5 + k * 0.3); cam.lookAt(P.x + 1.0, 1.2, P.z + 2.6); break; }
      case 'hind': case 'dibujos': { modo('aula'); mostrar(hind, nina, nino, nina2, k1, k2);
        pon(hind, A.x + 0.6, 1.62, A.z - 0.1, Math.PI * 0 + 0.1); [[nina, -1.4, 1.6], [nino, 0, 1.6], [nina2, 1.4, 1.6], [k1, -0.7, 2.8], [k2, 0.7, 2.8]].forEach(([p, x, z], i) => { pon(p, A.x + x, 1.0, A.z + z, Math.PI);
          expre(p, t, 0, { miedo: 0.3, mirar: sh.n === 'dibujos' ? [0, -0.6] : [0, 0.15], fase: i }); p.brazos[1].rotation.x = sh.n === 'dibujos' ? -1.1 + Math.sin(t * 8 + i) * 0.1 : 0; });
        expre(hind, t, 0, { miedo: 0, mirar: [0, -0.1] });
        if (sh.n === 'dibujos') { if (k > 0.3) extra = dibujoHTML(); cam.fov = vert ? 44 : 34; cam.position.set(A.x - 0.3, 2.0, A.z + 4.2); cam.lookAt(A.x, 0.8, A.z + 2); }
        else { cam.fov = vert ? 48 : 38; cam.position.set(A.x + 0.2 + k * 0.3, 2.3, A.z + 3.2); cam.lookAt(A.x + 0.5, 1.2, A.z); } break; }
      case 'h_habla': { modo('aula'); mostrar(hind); pon(hind, A.x + 0.6, 1.62, A.z - 0.1, 0.1); expre(hind, t, 0, { miedo: 0, mirar: [0.2, -0.2], spk: 'H' }); caraCam(hind, 1.85, 0.35, 30); break; }
      case 'mack': { modo('aula'); mostrar(mack, nina); pon(mack, A.x - 0.45, 1.32, A.z + 0.4, 1.1); pon(nina, A.x + 0.4, 1.0, A.z + 0.7, -2.0);
        expre(mack, t, 0, { miedo: 0, mirar: [0.1, -0.2] }); expre(nina, t, 0, { miedo: 0.9, mirar: [0, -0.2] }); mack.abrir(0.15 * Math.abs(Math.sin(t * 7)));
        cam.fov = vert ? 46 : 36; cam.position.set(A.x - 0.05, 1.5, A.z + 3.8 - k * 0.4); cam.lookAt(A.x, 1.0, A.z + 0.5); break; }
      case 'm_habla': { modo('aula'); mostrar(mack); pon(mack, A.x - 0.6, 1.32, A.z + 0.4, 1.1); expre(mack, t, 0, { miedo: 0.1, mirar: [0.3, -0.1], spk: 'M' }); caraCam(mack, 1.85, 0.35, 30); break; }
      case 'mensaje': { modo('dia'); mostrar(); serEn(P.x + 0.6, P.z - 9.4, -0.1); const h = ser.userData.cab.getWorldPosition(new THREE.Vector3());
        cam.fov = vert ? 40 : 30; cam.position.set(h.x + 0.6, h.y - 0.1, h.z + 2.0 - k * 0.5); cam.lookAt(h.x, h.y - 0.25, h.z); break; }
      case 'adultos': { modo('estudio'); mostrar(adulta); pon(adulta, Z.x, 1.62, Z.z, 0.35); expre(adulta, t, 0, { miedo: 0.5, mirar: [0.35, 0] }); adulta.abrir(0.1 + 0.25 * Math.abs(Math.sin(t * 8)) * (Math.sin(t * 1.3) > 0));
        caraCam(adulta, 1.85, 0.5 - k * 0.2, 32); break; }
      case 'piedra': { modo('dia'); mostrar(); const w = piedra.getWorldPosition(new THREE.Vector3()); glint(w.x + 0.03, w.y + 0.12, w.z, 0.35);
        cam.fov = vert ? 34 : 26; cam.position.set(w.x + 0.3, 0.45, w.z + 1.4 - k * 0.3); cam.lookAt(w.x, w.y, w.z); break; }
      case 'final': { modo('dia'); mostrar(); scene.fog.density = 0.02;
        cam.fov = vert ? 50 : 40; cam.position.set(P.x, 1.3, P.z + 2 - k * 4); cam.lookAt(P.x - 0.4, 1.4, P.z - 12); glint(P.x - 0.8, 1.3, P.z - 11.5, 0.5 * (Math.sin(t * 1.7) > 0.6)); break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
