// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 296.38, "segs": [{"spk": "N", "t0": 0.3, "dur": 54.125, "words": [[0.0, 0.22], [0.28, 0.51], [0.57, 0.855], [0.915, 1.135], [1.195, 1.92], [1.98, 2.21], [2.27, 2.5], [2.56, 3.23], [3.44, 3.67], [3.73, 3.96], [4.02, 4.47], [4.53, 4.76], [4.82, 5.435], [5.495, 5.89], [5.95, 6.18], [6.24, 6.635], [6.695, 7.145], [7.355, 7.64], [7.7, 8.26], [8.32, 8.55], [8.61, 9.005], [9.065, 9.68], [9.74, 10.355], [10.415, 10.635], [10.695, 11.2], [11.26, 11.71], [12.12, 12.34], [12.4, 12.63], [12.69, 13.195], [13.255, 13.485], [13.545, 13.94], [14.0, 14.34], [14.4, 14.63], [14.69, 15.195], [15.255, 15.475], [15.535, 15.765], [15.825, 16.275], [16.685, 17.025], [17.085, 17.425], [17.485, 17.715], [17.775, 18.005], [18.065, 18.515], [18.575, 19.135], [19.345, 19.575], [19.635, 20.03], [20.09, 20.32], [20.38, 21.05], [21.46, 21.69], [21.75, 22.145], [22.205, 22.435], [22.495, 22.835], [22.895, 23.29], [23.35, 23.58], [23.64, 24.09], [24.15, 24.38], [24.44, 24.725], [24.785, 25.07], [25.13, 25.965], [26.175, 26.395], [26.455, 26.905], [26.965, 27.36], [27.42, 27.705], [27.765, 28.16], [28.22, 28.45], [28.51, 28.905], [28.965, 29.305], [29.365, 30.2], [30.61, 30.84], [30.9, 31.13], [31.19, 31.805], [31.865, 32.095], [32.155, 32.385], [32.445, 32.675], [32.735, 33.075], [33.135, 33.365], [33.425, 33.985], [34.045, 34.275], [34.335, 34.675], [34.735, 35.185], [35.395, 35.845], [36.055, 36.505], [36.565, 37.18], [37.24, 37.525], [37.585, 37.87], [37.93, 38.435], [38.845, 39.075], [39.135, 39.64], [39.7, 39.93], [39.99, 40.495], [40.555, 40.895], [40.955, 41.175], [41.235, 41.63], [41.84, 42.18], [42.24, 42.47], [42.53, 43.035], [43.095, 43.71], [43.77, 44.275], [44.335, 44.565], [44.625, 45.02], [45.43, 45.66], [45.72, 45.95], [46.01, 46.24], [46.3, 46.64], [46.7, 47.205], [47.265, 47.495], [47.555, 48.005], [48.415, 48.645], [48.705, 48.99], [49.05, 49.5], [49.91, 50.14], [50.2, 50.76], [50.97, 51.365], [51.425, 51.655], [51.715, 52.11], [52.17, 52.39], [52.45, 52.845], [52.905, 53.52], [53.73, 54.125]]}, {"spk": "G", "t0": 54.635, "dur": 4.69, "words": [[0.0, 0.395], [0.455, 0.675], [0.735, 1.24], [1.3, 1.52], [1.58, 1.865], [1.925, 2.54], [2.6, 2.885], [2.945, 3.34], [3.4, 3.96], [4.02, 4.69]]}, {"spk": "N", "t0": 59.735, "dur": 46.48, "words": [[0.0, 0.23], [0.29, 0.795], [1.205, 1.49], [1.55, 2.11], [2.17, 2.4], [2.46, 2.69], [2.75, 3.365], [3.775, 3.995], [4.055, 4.615], [4.675, 5.015], [5.075, 5.415], [5.475, 5.76], [5.82, 6.215], [6.275, 6.505], [6.565, 7.235], [7.295, 7.515], [7.575, 8.025], [8.235, 8.465], [8.525, 8.975], [9.035, 9.265], [9.325, 9.61], [9.67, 9.9], [9.96, 10.41], [10.62, 10.96], [11.02, 11.635], [11.695, 11.98], [12.04, 12.38], [12.44, 12.67], [12.73, 13.18], [13.24, 13.47], [13.53, 13.815], [13.875, 14.38], [14.44, 14.835], [14.895, 15.4], [15.46, 15.8], [16.21, 16.55], [16.61, 17.17], [17.38, 17.61], [17.67, 18.12], [18.18, 18.41], [18.47, 18.865], [18.925, 19.265], [19.325, 19.61], [19.67, 20.175], [20.585, 21.145], [21.205, 21.435], [21.495, 21.89], [21.95, 22.18], [22.24, 22.47], [22.53, 23.035], [23.095, 23.325], [23.385, 23.89], [23.95, 24.345], [24.405, 24.635], [24.695, 24.98], [25.04, 25.38], [25.44, 25.66], [25.72, 25.95], [26.01, 26.625], [27.035, 27.265], [27.325, 27.83], [27.89, 28.12], [28.18, 28.74], [28.8, 29.02], [29.08, 29.31], [29.37, 29.82], [29.88, 30.11], [30.17, 30.51], [30.57, 31.185], [31.245, 31.86], [32.27, 32.5], [32.56, 32.79], [32.85, 33.245], [33.305, 33.59], [33.65, 34.21], [34.42, 34.87], [34.93, 35.6], [35.66, 36.275], [36.335, 36.555], [36.615, 37.065], [37.125, 37.74], [38.15, 38.435], [38.495, 38.78], [38.84, 39.29], [39.7, 39.985], [40.045, 40.77], [40.83, 41.115], [41.175, 41.68], [41.89, 42.175], [42.235, 42.63], [42.69, 42.92], [42.98, 43.265], [43.325, 43.555], [43.615, 44.12], [44.33, 44.615], [44.675, 45.015], [45.075, 45.295], [45.355, 45.64], [45.7, 46.48]]}, {"spk": "A", "t0": 106.425, "dur": 1.43, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 0.975], [1.035, 1.43]]}, {"spk": "N", "t0": 108.265, "dur": 22.725, "words": [[0.0, 0.22], [0.28, 0.73], [0.79, 1.075], [1.135, 1.365], [1.425, 1.71], [1.77, 2.165], [2.225, 2.565], [2.625, 3.02], [3.08, 3.64], [3.7, 4.205], [4.265, 4.55], [4.61, 5.06], [5.12, 5.625], [5.835, 6.055], [6.115, 6.4], [6.46, 6.69], [6.75, 6.98], [7.04, 7.435], [7.645, 7.865], [7.925, 8.32], [8.38, 8.775], [8.835, 9.065], [9.125, 9.355], [9.415, 9.865], [10.075, 10.305], [10.365, 10.925], [10.985, 11.38], [11.44, 12.055], [12.465, 12.915], [12.975, 13.425], [13.485, 13.88], [13.94, 14.225], [14.285, 14.68], [14.74, 15.245], [15.305, 15.59], [15.65, 16.155], [16.365, 16.585], [16.645, 17.04], [17.1, 17.385], [17.445, 17.73], [17.79, 18.13], [18.54, 18.99], [19.05, 19.28], [19.34, 20.065], [20.125, 20.355], [20.415, 20.645], [20.705, 20.935], [20.995, 21.335], [21.395, 21.845], [22.055, 22.725]]}, {"spk": "L", "t0": 131.2, "dur": 5.26, "words": [[0.0, 0.22], [0.28, 0.51], [0.57, 0.8], [0.86, 1.09], [1.15, 1.38], [1.44, 1.89], [2.3, 2.695], [2.755, 3.095], [3.155, 3.44], [3.5, 3.84], [3.9, 4.295], [4.355, 4.75], [4.81, 5.26]]}, {"spk": "N", "t0": 136.87, "dur": 41.635, "words": [[0.0, 0.34], [0.4, 0.905], [0.965, 1.195], [1.255, 1.485], [1.545, 1.775], [1.835, 2.23], [2.29, 2.685], [2.745, 2.975], [3.035, 3.65], [3.71, 4.105], [4.165, 4.45], [4.51, 4.795], [4.855, 5.415], [5.475, 5.76], [5.82, 6.325], [6.385, 6.78], [6.84, 7.18], [7.59, 7.82], [7.88, 8.11], [8.17, 8.73], [8.79, 9.46], [9.67, 9.9], [9.96, 10.245], [10.305, 10.535], [10.595, 10.825], [10.885, 11.39], [11.6, 11.995], [12.055, 12.505], [12.565, 13.18], [13.24, 13.47], [13.53, 14.255], [14.665, 15.06], [15.12, 15.35], [15.41, 15.805], [15.865, 16.085], [16.145, 16.595], [16.655, 17.215], [17.425, 17.655], [17.715, 18.055], [18.265, 18.66], [18.72, 18.95], [19.01, 19.295], [19.355, 19.75], [19.96, 20.245], [20.305, 20.535], [20.595, 21.375], [21.435, 21.665], [21.725, 22.56], [22.62, 22.84], [22.9, 23.185], [23.245, 23.465], [23.525, 23.755], [23.815, 24.43], [24.49, 24.775], [24.835, 25.285], [25.345, 25.565], [25.625, 25.965], [26.025, 26.42], [26.83, 27.17], [27.23, 27.57], [27.63, 28.08], [28.14, 28.48], [28.69, 28.92], [28.98, 29.43], [29.49, 29.72], [29.78, 30.12], [30.18, 31.07], [31.48, 31.71], [31.77, 32.22], [32.28, 32.565], [32.625, 32.855], [32.915, 33.475], [33.885, 34.115], [34.175, 34.955], [35.365, 35.585], [35.645, 35.985], [36.045, 36.495], [36.555, 36.775], [36.835, 37.285], [37.345, 37.685], [37.745, 38.03], [38.09, 38.375], [38.435, 38.83], [39.24, 39.8], [39.86, 40.09], [40.15, 40.545], [40.605, 40.835], [40.895, 41.18], [41.24, 41.635]]}, {"spk": "J", "t0": 178.715, "dur": 6.625, "words": [[0.0, 0.34], [0.4, 0.62], [0.68, 1.075], [1.135, 1.475], [1.535, 1.755], [1.815, 2.045], [2.105, 2.555], [2.615, 2.845], [2.905, 3.245], [3.305, 3.81], [4.02, 4.36], [4.42, 4.65], [4.71, 5.16], [5.22, 5.44], [5.5, 6.225], [6.285, 6.625]]}, {"spk": "N", "t0": 185.75, "dur": 56.065, "words": [[0.0, 0.395], [0.455, 0.905], [1.115, 1.51], [1.57, 2.02], [2.08, 2.3], [2.36, 2.975], [3.385, 3.835], [3.895, 4.29], [4.35, 5.02], [5.08, 5.64], [5.7, 5.985], [6.045, 6.55], [6.61, 6.84], [6.9, 7.185], [7.245, 7.695], [8.105, 8.335], [8.395, 8.625], [8.685, 9.19], [9.25, 9.755], [9.815, 10.54], [10.75, 11.035], [11.095, 11.325], [11.385, 11.67], [11.73, 12.015], [12.075, 12.635], [12.695, 12.925], [12.985, 13.215], [13.275, 13.78], [13.99, 14.22], [14.28, 14.895], [14.955, 15.35], [15.41, 15.86], [15.92, 16.315], [16.375, 16.66], [16.72, 16.95], [17.01, 17.24], [17.3, 17.805], [17.865, 18.15], [18.21, 18.605], [18.665, 19.28], [19.34, 19.56], [19.62, 20.18], [20.59, 20.82], [20.88, 21.22], [21.28, 21.51], [21.57, 22.13], [22.54, 22.77], [22.83, 23.06], [23.12, 23.625], [23.835, 24.055], [24.115, 24.345], [24.405, 24.91], [24.97, 25.75], [26.16, 26.445], [26.505, 27.065], [27.125, 27.355], [27.415, 27.7], [27.76, 28.265], [28.325, 28.72], [28.78, 29.065], [29.125, 29.52], [29.58, 30.14], [30.2, 30.42], [30.48, 30.985], [31.045, 31.33], [31.39, 32.06], [32.47, 32.92], [32.98, 33.265], [33.325, 33.83], [34.04, 34.27], [34.33, 35.0], [35.06, 35.28], [35.34, 35.79], [36.2, 36.42], [36.48, 36.71], [36.77, 37.055], [37.115, 37.565], [37.775, 38.005], [38.065, 38.515], [38.575, 38.86], [38.92, 39.425], [39.485, 39.715], [39.775, 40.445], [40.655, 41.105], [41.165, 41.615], [41.675, 42.125], [42.335, 42.62], [42.68, 43.075], [43.135, 43.475], [43.535, 43.985], [44.045, 44.385], [44.445, 44.675], [44.735, 45.02], [45.08, 45.31], [45.37, 45.655], [45.715, 46.275], [46.485, 46.99], [47.05, 47.335], [47.395, 47.845], [47.905, 48.52], [48.58, 49.14], [49.2, 49.485], [49.545, 50.105], [50.165, 50.395], [50.455, 50.74], [50.8, 51.25], [51.31, 51.87], [52.08, 52.3], [52.36, 52.645], [52.705, 52.99], [53.05, 53.28], [53.34, 53.625], [53.685, 53.97], [54.03, 54.26], [54.32, 54.88], [54.94, 55.335], [55.395, 56.065]]}, {"spk": "W", "t0": 242.225, "dur": 6.36, "words": [[0.0, 0.45], [0.51, 0.795], [0.855, 1.085], [1.145, 1.595], [1.805, 2.255], [2.315, 2.655], [2.715, 2.935], [2.995, 3.225], [3.285, 3.735], [3.795, 4.355], [4.765, 5.05], [5.11, 5.505], [5.565, 5.85], [5.91, 6.36]]}, {"spk": "N", "t0": 248.995, "dur": 45.88, "words": [[0.0, 0.34], [0.4, 1.18], [1.59, 1.93], [1.99, 2.22], [2.28, 2.73], [2.79, 3.185], [3.245, 3.585], [3.645, 4.205], [4.415, 5.085], [5.145, 5.43], [5.49, 5.94], [6.15, 6.38], [6.44, 6.67], [6.73, 7.235], [7.295, 7.745], [7.805, 8.09], [8.15, 8.71], [8.77, 9.0], [9.06, 9.29], [9.35, 9.855], [9.915, 10.135], [10.195, 10.865], [10.925, 11.155], [11.215, 11.61], [11.82, 12.05], [12.11, 12.725], [12.785, 13.015], [13.075, 13.525], [13.585, 13.815], [13.875, 14.49], [14.55, 14.945], [15.005, 15.29], [15.35, 15.855], [16.065, 16.285], [16.345, 16.63], [16.69, 17.36], [17.42, 17.705], [17.765, 18.05], [18.11, 18.34], [18.4, 18.795], [18.855, 19.14], [19.2, 19.65], [19.71, 19.995], [20.055, 20.285], [20.345, 20.575], [20.635, 21.14], [21.55, 21.78], [21.84, 22.51], [22.57, 22.965], [23.025, 23.64], [23.85, 24.52], [24.58, 24.865], [24.925, 25.485], [25.695, 26.255], [26.315, 26.765], [26.825, 27.055], [27.115, 27.51], [27.57, 28.185], [28.245, 28.465], [28.525, 28.755], [28.815, 29.54], [29.6, 29.885], [29.945, 30.45], [30.51, 30.905], [30.965, 31.195], [31.255, 31.87], [32.28, 32.565], [32.625, 32.965], [33.175, 33.405], [33.465, 33.75], [33.81, 34.205], [34.265, 34.66], [34.72, 35.005], [35.065, 35.295], [35.355, 35.86], [35.92, 36.14], [36.2, 36.485], [36.545, 36.83], [36.89, 37.395], [37.455, 38.125], [38.185, 38.58], [38.79, 39.625], [39.685, 39.97], [40.03, 40.26], [40.32, 40.825], [41.235, 42.125], [42.535, 43.095], [43.155, 43.495], [43.555, 43.84], [43.9, 44.515], [44.575, 45.025], [45.085, 45.315], [45.375, 45.88]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "1:25 AM", "dur": 12.75, "v": 0, "t_ini": 0, "dur_tot": 12.75}, {"t": 4.25, "n": "gancho", "hora": "1:25 AM", "dur": 12.75, "v": 1, "t_ini": 0, "dur_tot": 12.75}, {"t": 8.5, "n": "gancho", "hora": "1:25 AM", "dur": 12.75, "v": 2, "t_ini": 0, "dur_tot": 12.75}, {"t": 12.75, "n": "guardia_graba", "hora": "1:25 AM", "dur": 4.185, "v": 0, "t_ini": 12.75, "dur_tot": 4.185}, {"t": 16.935, "n": "parque", "cab": ["PARQUE SAMANES", "GUAYAQUIL · AGOSTO 2024"], "dur": 9.77, "v": 0, "t_ini": 16.935, "dur_tot": 9.77}, {"t": 21.82, "n": "parque", "dur": 9.77, "v": 1, "t_ini": 16.935, "dur_tot": 9.77}, {"t": 26.705, "n": "periodistas", "dia": 1, "fuente": "FUENTE: DIARIO EXTRA", "dur": 4.735, "v": 0, "t_ini": 26.705, "dur_tot": 4.735}, {"t": 31.44, "n": "rec", "hora": "1:25 AM", "dur": 8.8, "v": 0, "t_ini": 31.44, "dur_tot": 8.8}, {"t": 35.84, "n": "rec", "hora": "1:25 AM", "dur": 8.8, "v": 1, "t_ini": 31.44, "dur_tot": 8.8}, {"t": 40.24, "n": "espalda", "hora": "1:25 AM", "dur": 10.98, "v": 0, "t_ini": 40.24, "dur_tot": 10.98}, {"t": 45.73, "n": "espalda", "hora": "1:25 AM", "dur": 10.98, "v": 1, "t_ini": 40.24, "dur_tot": 10.98}, {"t": 51.22, "n": "guardia_cara", "hora": "1:25 AM", "dur": 3.315, "v": 0, "t_ini": 51.22, "dur_tot": 3.315}, {"t": 54.535, "n": "guardia_habla", "hora": "1:25 AM", "dur": 5.1, "v": 0, "t_ini": 54.535, "dur_tot": 5.1}, {"t": 59.635, "n": "acerca", "hora": "1:26 AM", "dur": 8.575, "v": 0, "t_ini": 59.635, "dur_tot": 8.575}, {"t": 63.922, "n": "acerca", "hora": "1:26 AM", "dur": 8.575, "v": 1, "t_ini": 59.635, "dur_tot": 8.575}, {"t": 68.21, "n": "sienta", "hora": "1:26 AM", "dur": 7.685, "v": 0, "t_ini": 68.21, "dur_tot": 7.685}, {"t": 72.052, "n": "sienta", "hora": "1:26 AM", "dur": 7.685, "v": 1, "t_ini": 68.21, "dur_tot": 7.685}, {"t": 75.895, "n": "prueba", "dia": 1, "hora": "DÍAS DESPUÉS", "dur": 14.36, "v": 0, "t_ini": 75.895, "dur_tot": 14.36}, {"t": 80.682, "n": "prueba", "dia": 1, "hora": "DÍAS DESPUÉS", "dur": 14.36, "v": 1, "t_ini": 75.895, "dur_tot": 14.36}, {"t": 85.468, "n": "prueba", "dia": 1, "hora": "DÍAS DESPUÉS", "dur": 14.36, "v": 2, "t_ini": 75.895, "dur_tot": 14.36}, {"t": 90.255, "n": "tiempo22", "dia": 1, "dur": 4.79, "v": 0, "t_ini": 90.255, "dur_tot": 4.79}, {"t": 95.045, "n": "tiempo54", "dur": 4.685, "v": 0, "t_ini": 95.045, "dur_tot": 4.685}, {"t": 99.73, "n": "trabajadora", "dia": 1, "dur": 6.595, "v": 0, "t_ini": 99.73, "dur_tot": 6.595}, {"t": 106.325, "n": "trab_habla", "dia": 1, "dur": 8.93, "v": 0, "t_ini": 106.325, "dur_tot": 8.93}, {"t": 110.79, "n": "trab_habla", "dia": 1, "dur": 8.93, "v": 1, "t_ini": 106.325, "dur_tot": 8.93}, {"t": 115.255, "n": "bano", "hora": "3:00 AM", "dur": 5.425, "v": 0, "t_ini": 115.255, "dur_tot": 5.425}, {"t": 120.68, "n": "gloria", "dia": 1, "dur": 10.42, "v": 0, "t_ini": 120.68, "dur_tot": 10.42}, {"t": 125.89, "n": "gloria", "dia": 1, "dur": 10.42, "v": 1, "t_ini": 120.68, "dur_tot": 10.42}, {"t": 131.1, "n": "gloria_habla", "dia": 1, "dur": 5.67, "v": 0, "t_ini": 131.1, "dur_tot": 5.67}, {"t": 136.77, "n": "ciudad", "cab": ["GUAYAQUIL", "NO ES EL ÚNICO LUGAR"], "dur": 8.22, "v": 0, "t_ini": 136.77, "dur_tot": 8.22}, {"t": 140.88, "n": "ciudad", "dur": 8.22, "v": 1, "t_ini": 136.77, "dur_tot": 8.22}, {"t": 144.99, "n": "hospital", "cab": ["HOSPITAL GUAYAQUIL", "SUR DE LA CIUDAD"], "fuente": "FUENTE: DIARIO EXPRESO", "dur": 15.645, "v": 0, "t_ini": 144.99, "dur_tot": 15.645}, {"t": 150.205, "n": "hospital", "fuente": "FUENTE: DIARIO EXPRESO", "dur": 15.645, "v": 1, "t_ini": 144.99, "dur_tot": 15.645}, {"t": 155.42, "n": "hospital", "fuente": "FUENTE: DIARIO EXPRESO", "dur": 15.645, "v": 2, "t_ini": 144.99, "dur_tot": 15.645}, {"t": 160.635, "n": "compa", "dur": 7.955, "v": 0, "t_ini": 160.635, "dur_tot": 7.955}, {"t": 164.612, "n": "compa", "dur": 7.955, "v": 1, "t_ini": 160.635, "dur_tot": 7.955}, {"t": 168.59, "n": "sigue", "dur": 6.665, "v": 0, "t_ini": 168.59, "dur_tot": 6.665}, {"t": 175.255, "n": "frio", "dur": 3.36, "v": 0, "t_ini": 175.255, "dur_tot": 3.36}, {"t": 178.615, "n": "jenny_habla", "dur": 7.035, "v": 0, "t_ini": 178.615, "dur_tot": 7.035}, {"t": 185.65, "n": "jenny2", "dur": 8.735, "v": 0, "t_ini": 185.65, "dur_tot": 8.735}, {"t": 190.018, "n": "jenny2", "dur": 8.735, "v": 1, "t_ini": 185.65, "dur_tot": 8.735}, {"t": 194.385, "n": "estadio", "cab": ["COLEGIO VICENTE ROCAFUERTE", "GUAYAQUIL"], "hora": "DE NOCHE", "dur": 12.195, "v": 0, "t_ini": 194.385, "dur_tot": 12.195}, {"t": 200.482, "n": "estadio", "hora": "DE NOCHE", "dur": 12.195, "v": 1, "t_ini": 194.385, "dur_tot": 12.195}, {"t": 206.58, "n": "bosco", "dur": 5.625, "v": 0, "t_ini": 206.58, "dur_tot": 5.625}, {"t": 212.205, "n": "escaleras", "hora": "DE NOCHE", "dur": 10.61, "v": 0, "t_ini": 212.205, "dur_tot": 10.61}, {"t": 217.51, "n": "escaleras", "hora": "DE NOCHE", "dur": 10.61, "v": 1, "t_ini": 212.205, "dur_tot": 10.61}, {"t": 222.815, "n": "penas", "cab": ["LAS PEÑAS", "EL BARRIO MÁS ANTIGUO DE GUAYAQUIL"], "dur": 3.54, "v": 0, "t_ini": 222.815, "dur_tot": 3.54}, {"t": 226.355, "n": "wilman", "dur": 15.77, "v": 0, "t_ini": 226.355, "dur_tot": 15.77}, {"t": 231.612, "n": "wilman", "dur": 15.77, "v": 1, "t_ini": 226.355, "dur_tot": 15.77}, {"t": 236.868, "n": "wilman", "dur": 15.77, "v": 2, "t_ini": 226.355, "dur_tot": 15.77}, {"t": 242.125, "n": "wilman_habla", "dur": 6.77, "v": 0, "t_ini": 242.125, "dur_tot": 6.77}, {"t": 248.895, "n": "fisico", "cab": ["JORGE LUIS MONTOYA", "FÍSICO · CONSULTADO POR EXTRA"], "dur": 21.89, "v": 0, "t_ini": 248.895, "dur_tot": 21.89}, {"t": 254.368, "n": "fisico", "dur": 21.89, "v": 1, "t_ini": 248.895, "dur_tot": 21.89}, {"t": 259.84, "n": "fisico", "dur": 21.89, "v": 2, "t_ini": 248.895, "dur_tot": 21.89}, {"t": 265.312, "n": "fisico", "dur": 21.89, "v": 3, "t_ini": 248.895, "dur_tot": 21.89}, {"t": 270.785, "n": "psiq", "cab": ["PEDRO POSLIGUA", "PSIQUIATRA · CONSULTADO POR EXPRESO"], "dur": 10.44, "v": 0, "t_ini": 270.785, "dur_tot": 10.44}, {"t": 276.005, "n": "psiq", "dur": 10.44, "v": 1, "t_ini": 270.785, "dur_tot": 10.44}, {"t": 281.225, "n": "final", "hora": "1:25 AM", "dur": 15.155, "v": 0, "t_ini": 281.225, "dur_tot": 15.155}, {"t": 286.277, "n": "final", "hora": "1:25 AM", "dur": 15.155, "v": 1, "t_ini": 281.225, "dur_tot": 15.155}, {"t": 291.328, "n": "final", "hora": "1:25 AM", "dur": 15.155, "v": 2, "t_ini": 281.225, "dur_tot": 15.155}], "subs": [{"t0": 0.3, "t1": 1.215, "txt": "A LA UNA", "key": ""}, {"t0": 1.215, "t1": 2.57, "txt": "Y VEINTICINCO DE", "key": "VEINTICINCO"}, {"t0": 2.57, "t1": 3.74, "txt": "LA MADRUGADA,", "key": "MADRUGADA"}, {"t0": 3.74, "t1": 4.83, "txt": "EN UN PARQUE", "key": "PARQUE"}, {"t0": 4.83, "t1": 6.25, "txt": "DE GUAYAQUIL DONDE", "key": "GUAYAQUIL"}, {"t0": 6.25, "t1": 7.655, "txt": "NO HABÍA NADIE,", "key": "HABÍA"}, {"t0": 7.655, "t1": 8.91, "txt": "DOS MÁQUINAS DE", "key": "MÁQUINAS"}, {"t0": 8.91, "t1": 10.715, "txt": "HACER EJERCICIO EMPEZARON", "key": "EJERCICIO"}, {"t0": 10.715, "t1": 12.42, "txt": "A MOVERSE SOLAS.", "key": "MOVERSE"}, {"t0": 12.42, "t1": 13.555, "txt": "Y EL GUARDIA", "key": "GUARDIA"}, {"t0": 13.555, "t1": 14.7, "txt": "DE TURNO SACÓ", "key": "TURNO"}, {"t0": 14.7, "t1": 15.835, "txt": "SU CELULAR Y", "key": "CELULAR"}, {"t0": 15.835, "t1": 16.985, "txt": "LO GRABÓ.", "key": "GRABÓ"}, {"t0": 16.985, "t1": 18.075, "txt": "ESTO PASÓ EN", "key": ""}, {"t0": 18.075, "t1": 19.645, "txt": "EL PARQUE SAMANES,", "key": "SAMANES"}, {"t0": 19.645, "t1": 20.68, "txt": "AL NORTE DE", "key": "NORTE"}, {"t0": 20.68, "t1": 21.76, "txt": "GUAYAQUIL.", "key": "GUAYAQUIL"}, {"t0": 21.76, "t1": 22.795, "txt": "EL VIDEO SE", "key": "VIDEO"}, {"t0": 22.795, "t1": 23.94, "txt": "HIZO VIRAL EN", "key": "VIRAL"}, {"t0": 23.94, "t1": 25.085, "txt": "AGOSTO DE DOS", "key": "AGOSTO"}, {"t0": 25.085, "t1": 26.475, "txt": "MIL VEINTICUATRO,", "key": "VEINTICUATRO"}, {"t0": 26.475, "t1": 27.72, "txt": "Y DIARIO EXTRA", "key": "DIARIO"}, {"t0": 27.72, "t1": 28.81, "txt": "FUE HASTA EL", "key": "HASTA"}, {"t0": 28.81, "t1": 30.91, "txt": "LUGAR PARA INVESTIGARLO.", "key": "INVESTIGARLO"}, {"t0": 30.91, "t1": 32.165, "txt": "EN LA GRABACIÓN", "key": "GRABACIÓN"}, {"t0": 32.165, "t1": 33.035, "txt": "SE VE LA", "key": ""}, {"t0": 33.035, "t1": 34.345, "txt": "ZONA DE MÁQUINAS", "key": "MÁQUINAS"}, {"t0": 34.345, "t1": 35.695, "txt": "AL AIRE LIBRE,", "key": "LIBRE"}, {"t0": 35.695, "t1": 36.355, "txt": "VACÍA,", "key": "VACÍA"}, {"t0": 36.355, "t1": 37.885, "txt": "APENAS ILUMINADA POR", "key": "ILUMINADA"}, {"t0": 37.885, "t1": 39.145, "txt": "LOS POSTES.", "key": "POSTES"}, {"t0": 39.145, "t1": 40.29, "txt": "LA MÁQUINA DE", "key": "MÁQUINA"}, {"t0": 40.29, "t1": 41.535, "txt": "ESPALDA SUBE Y", "key": "ESPALDA"}, {"t0": 41.535, "t1": 42.14, "txt": "BAJA,", "key": ""}, {"t0": 42.14, "t1": 43.395, "txt": "COMO SI ALGUIEN", "key": "ALGUIEN"}, {"t0": 43.395, "t1": 44.925, "txt": "ESTUVIERA SENTADO EN", "key": "ESTUVIERA"}, {"t0": 44.925, "t1": 45.73, "txt": "ELLA.", "key": ""}, {"t0": 45.73, "t1": 46.6, "txt": "LA DE AL", "key": ""}, {"t0": 46.6, "t1": 47.855, "txt": "LADO TAMBIÉN SE", "key": "TAMBIÉN"}, {"t0": 47.855, "t1": 48.715, "txt": "MUEVE.", "key": "MUEVE"}, {"t0": 48.715, "t1": 50.21, "txt": "NO HAY NADIE.", "key": "NADIE"}, {"t0": 50.21, "t1": 51.27, "txt": "EL GUARDIA,", "key": "GUARDIA"}, {"t0": 51.27, "t1": 52.47, "txt": "MEDIO EN BROMA", "key": "MEDIO"}, {"t0": 52.47, "t1": 54.03, "txt": "Y MEDIO NERVIOSO,", "key": "NERVIOSO"}, {"t0": 54.03, "t1": 54.635, "txt": "DICE:", "key": ""}, {"t0": 54.635, "t1": 55.935, "txt": "—VAMOS A SALUDAR", "key": "SALUDAR"}, {"t0": 55.935, "t1": 57.235, "txt": "A LOS AMIGUITOS", "key": "AMIGUITOS"}, {"t0": 57.235, "t1": 58.655, "txt": "QUE ESTÁN HACIENDO", "key": "HACIENDO"}, {"t0": 58.655, "t1": 59.735, "txt": "EJERCICIO.", "key": "EJERCICIO"}, {"t0": 59.735, "t1": 60.94, "txt": "SE ACERCA.", "key": "ACERCA"}, {"t0": 60.94, "t1": 62.195, "txt": "LAS MÁQUINAS NO", "key": "MÁQUINAS"}, {"t0": 62.195, "t1": 63.51, "txt": "SE DETIENEN.", "key": "DETIENEN"}, {"t0": 63.51, "t1": 64.81, "txt": "Y ENTONCES HACE", "key": "ENTONCES"}, {"t0": 64.81, "t1": 66.01, "txt": "ALGO QUE POCOS", "key": "POCOS"}, {"t0": 66.01, "t1": 67.31, "txt": "SE ATREVERÍAN A", "key": "ATREVERÍAN"}, {"t0": 67.31, "t1": 67.97, "txt": "HACER:", "key": "HACER"}, {"t0": 67.97, "t1": 69.06, "txt": "SE SIENTA EN", "key": "SIENTA"}, {"t0": 69.06, "t1": 70.355, "txt": "UNA DE ELLAS,", "key": "ELLAS"}, {"t0": 70.355, "t1": 71.775, "txt": "PARA DEMOSTRAR QUE", "key": "DEMOSTRAR"}, {"t0": 71.775, "t1": 72.975, "txt": "SOLO LA FUERZA", "key": "FUERZA"}, {"t0": 72.975, "t1": 74.175, "txt": "DE UNA PERSONA", "key": "PERSONA"}, {"t0": 74.175, "t1": 75.945, "txt": "PODÍA MOVERLA ASÍ.", "key": "MOVERLA"}, {"t0": 75.945, "t1": 77.115, "txt": "DÍAS DESPUÉS,", "key": "DESPUÉS"}, {"t0": 77.115, "t1": 78.205, "txt": "EL EQUIPO DE", "key": "EQUIPO"}, {"t0": 78.205, "t1": 79.405, "txt": "EXTRA HIZO UNA", "key": "EXTRA"}, {"t0": 79.405, "t1": 80.32, "txt": "PRUEBA.", "key": "PRUEBA"}, {"t0": 80.32, "t1": 81.685, "txt": "SUBIERON LA BARRA", "key": "SUBIERON"}, {"t0": 81.685, "t1": 82.83, "txt": "DE LA MÁQUINA", "key": "MÁQUINA"}, {"t0": 82.83, "t1": 84.14, "txt": "DE ESPALDA HASTA", "key": "ESPALDA"}, {"t0": 84.14, "t1": 85.175, "txt": "LO MÁS ALTO", "key": ""}, {"t0": 85.175, "t1": 86.77, "txt": "Y LA SOLTARON.", "key": "SOLTARON"}, {"t0": 86.77, "t1": 87.915, "txt": "EL APARATO SE", "key": "APARATO"}, {"t0": 87.915, "t1": 89.105, "txt": "BALANCEÓ Y SE", "key": "BALANCEÓ"}, {"t0": 89.105, "t1": 90.305, "txt": "DETUVO EN UNOS", "key": "DETUVO"}, {"t0": 90.305, "t1": 92.005, "txt": "VEINTIDÓS SEGUNDOS.", "key": "VEINTIDÓS"}, {"t0": 92.005, "t1": 93.04, "txt": "EN EL VIDEO", "key": "VIDEO"}, {"t0": 93.04, "t1": 94.155, "txt": "DEL GUARDIA,", "key": "GUARDIA"}, {"t0": 94.155, "t1": 96.07, "txt": "SIGUIÓ MOVIÉNDOSE CINCUENTA", "key": "MOVIÉNDOSE"}, {"t0": 96.07, "t1": 97.885, "txt": "Y CUATRO SEGUNDOS.", "key": "SEGUNDOS"}, {"t0": 97.885, "t1": 99.435, "txt": "MÁS DEL DOBLE.", "key": "DOBLE"}, {"t0": 99.435, "t1": 100.91, "txt": "UNA TRABAJADORA DEL", "key": "TRABAJADORA"}, {"t0": 100.91, "t1": 101.625, "txt": "PARQUE,", "key": "PARQUE"}, {"t0": 101.625, "t1": 102.715, "txt": "QUE PIDIÓ NO", "key": "PIDIÓ"}, {"t0": 102.715, "t1": 104.065, "txt": "DAR SU NOMBRE,", "key": "NOMBRE"}, {"t0": 104.065, "t1": 105.09, "txt": "LES DIJO A", "key": ""}, {"t0": 105.09, "t1": 106.425, "txt": "LOS PERIODISTAS:", "key": "PERIODISTAS"}, {"t0": 106.425, "t1": 107.46, "txt": "—EL VIDEO ES", "key": "VIDEO"}, {"t0": 107.46, "t1": 108.265, "txt": "REAL.", "key": ""}, {"t0": 108.265, "t1": 109.4, "txt": "Y AGREGÓ QUE", "key": "AGREGÓ"}, {"t0": 109.4, "t1": 110.49, "txt": "EN ESA MISMA", "key": "MISMA"}, {"t0": 110.49, "t1": 111.965, "txt": "ÁREA OTROS GUARDIAS", "key": "GUARDIAS"}, {"t0": 111.965, "t1": 113.385, "txt": "TAMBIÉN HAN PASADO", "key": "TAMBIÉN"}, {"t0": 113.385, "t1": 114.1, "txt": "SUSTOS,", "key": "SUSTOS"}, {"t0": 114.1, "t1": 115.015, "txt": "Y QUE EN", "key": ""}, {"t0": 115.015, "t1": 115.91, "txt": "EL BAÑO,", "key": ""}, {"t0": 115.91, "t1": 117.1, "txt": "A ALTAS HORAS", "key": "ALTAS"}, {"t0": 117.1, "t1": 118.34, "txt": "DE LA NOCHE,", "key": "NOCHE"}, {"t0": 118.34, "t1": 119.705, "txt": "SE ESCUCHAN COSAS", "key": "ESCUCHAN"}, {"t0": 119.705, "t1": 120.73, "txt": "EXTRAÑAS.", "key": "EXTRAÑAS"}, {"t0": 120.73, "t1": 122.205, "txt": "GLORIA BERMEO USABA", "key": "GLORIA"}, {"t0": 122.205, "t1": 123.57, "txt": "ESA MISMA MÁQUINA", "key": "MÁQUINA"}, {"t0": 123.57, "t1": 124.63, "txt": "ESA SEMANA,", "key": "SEMANA"}, {"t0": 124.63, "t1": 125.71, "txt": "A PLENA LUZ", "key": "PLENA"}, {"t0": 125.71, "t1": 126.805, "txt": "DEL DÍA.", "key": ""}, {"t0": 126.805, "t1": 128.39, "txt": "CUANDO LE PREGUNTARON", "key": "PREGUNTARON"}, {"t0": 128.39, "t1": 129.26, "txt": "SI NO LE", "key": ""}, {"t0": 129.26, "t1": 130.32, "txt": "DABA MIEDO,", "key": "MIEDO"}, {"t0": 130.32, "t1": 131.2, "txt": "RESPONDIÓ:", "key": "RESPONDIÓ"}, {"t0": 131.2, "t1": 132.06, "txt": "—A MÍ NO", "key": ""}, {"t0": 132.06, "t1": 133.5, "txt": "ME DA MIEDO.", "key": "MIEDO"}, {"t0": 133.5, "t1": 134.7, "txt": "QUIEN ANDA CON", "key": "QUIEN"}, {"t0": 134.7, "t1": 136.01, "txt": "DIOS JAMÁS TIENE", "key": "JAMÁS"}, {"t0": 136.01, "t1": 136.87, "txt": "MIEDO.", "key": "MIEDO"}, {"t0": 136.87, "t1": 138.125, "txt": "PERO SAMANES NO", "key": "SAMANES"}, {"t0": 138.125, "t1": 139.16, "txt": "ES EL ÚNICO", "key": "ÚNICO"}, {"t0": 139.16, "t1": 140.58, "txt": "LUGAR DE GUAYAQUIL", "key": "GUAYAQUIL"}, {"t0": 140.58, "t1": 141.725, "txt": "DONDE LOS QUE", "key": "DONDE"}, {"t0": 141.725, "t1": 143.255, "txt": "TRABAJAN AHÍ CUENTAN", "key": "TRABAJAN"}, {"t0": 143.255, "t1": 144.46, "txt": "COSAS ASÍ.", "key": "COSAS"}, {"t0": 144.46, "t1": 145.66, "txt": "EN EL HOSPITAL", "key": "HOSPITAL"}, {"t0": 145.66, "t1": 146.54, "txt": "GUAYAQUIL,", "key": "GUAYAQUIL"}, {"t0": 146.54, "t1": 147.465, "txt": "AL SUR DE", "key": ""}, {"t0": 147.465, "t1": 148.47, "txt": "LA CIUDAD,", "key": "CIUDAD"}, {"t0": 148.47, "t1": 150.11, "txt": "JENNY BURGOS TRABAJABA", "key": "TRABAJABA"}, {"t0": 150.11, "t1": 151.535, "txt": "EN ADMISIONES.", "key": "ADMISIONES"}, {"t0": 151.535, "t1": 152.735, "txt": "SEGÚN LE CONTÓ", "key": "SEGÚN"}, {"t0": 152.735, "t1": 154.295, "txt": "A DIARIO EXPRESO,", "key": "EXPRESO"}, {"t0": 154.295, "t1": 155.135, "txt": "UN DÍA,", "key": ""}, {"t0": 155.135, "t1": 156.225, "txt": "CERCA DE LAS", "key": "CERCA"}, {"t0": 156.225, "t1": 156.83, "txt": "DIEZ,", "key": ""}, {"t0": 156.83, "t1": 158.305, "txt": "FUE AL DEPARTAMENTO", "key": "DEPARTAMENTO"}, {"t0": 158.305, "t1": 159.77, "txt": "DE DOCUMENTACIÓN Y", "key": "DOCUMENTACIÓN"}, {"t0": 159.77, "t1": 160.685, "txt": "VIO A UN", "key": ""}, {"t0": 160.685, "t1": 162.215, "txt": "COMPAÑERO CON CAMISA", "key": "COMPAÑERO"}, {"t0": 162.215, "t1": 163.7, "txt": "Y JEAN AZUL.", "key": ""}, {"t0": 163.7, "t1": 165.01, "txt": "PERO ALGO ESTABA", "key": "ESTABA"}, {"t0": 165.01, "t1": 165.56, "txt": "MAL:", "key": ""}, {"t0": 165.56, "t1": 166.65, "txt": "SU ROSTRO SE", "key": "ROSTRO"}, {"t0": 166.65, "t1": 168.35, "txt": "VEÍA DISTORSIONADO.", "key": "DISTORSIONADO"}, {"t0": 168.35, "t1": 169.495, "txt": "LO SIGUIÓ POR", "key": "SIGUIÓ"}, {"t0": 169.495, "t1": 170.755, "txt": "EL PASILLO.", "key": "PASILLO"}, {"t0": 170.755, "t1": 172.235, "txt": "ÉL DESAPARECIÓ.", "key": "DESAPARECIÓ"}, {"t0": 172.235, "t1": 173.425, "txt": "Y ELLA EMPEZÓ", "key": "EMPEZÓ"}, {"t0": 173.425, "t1": 174.615, "txt": "A SENTIR CADA", "key": "SENTIR"}, {"t0": 174.615, "t1": 176.11, "txt": "VEZ MÁS FRÍO.", "key": ""}, {"t0": 176.11, "t1": 177.475, "txt": "ENTONCES LE HABLÓ", "key": "ENTONCES"}, {"t0": 177.475, "t1": 178.715, "txt": "EN VOZ ALTA:", "key": ""}, {"t0": 178.715, "t1": 179.85, "txt": "—VETE A DONDE", "key": "DONDE"}, {"t0": 179.85, "t1": 180.82, "txt": "DIOS O EL", "key": ""}, {"t0": 180.82, "t1": 182.02, "txt": "DIABLO TE HAYA", "key": "DIABLO"}, {"t0": 182.02, "t1": 182.735, "txt": "PUESTO,", "key": "PUESTO"}, {"t0": 182.735, "t1": 183.935, "txt": "PERO NO VENGAS", "key": "VENGAS"}, {"t0": 183.935, "t1": 185.75, "txt": "A FASTIDIARME MÁS.", "key": "FASTIDIARME"}, {"t0": 185.75, "t1": 186.865, "txt": "SEGÚN JENNY,", "key": "SEGÚN"}, {"t0": 186.865, "t1": 188.11, "txt": "NUNCA VOLVIÓ A", "key": "VOLVIÓ"}, {"t0": 188.11, "t1": 189.135, "txt": "APARECER.", "key": "APARECER"}, {"t0": 189.135, "t1": 190.83, "txt": "AUNQUE OTROS COMPAÑEROS", "key": "COMPAÑEROS"}, {"t0": 190.83, "t1": 192.36, "txt": "ASEGURAN QUE TAMBIÉN", "key": "ASEGURAN"}, {"t0": 192.36, "t1": 193.855, "txt": "LO HAN VISTO.", "key": "VISTO"}, {"t0": 193.855, "t1": 195.0, "txt": "EN EL COLEGIO", "key": "COLEGIO"}, {"t0": 195.0, "t1": 196.5, "txt": "VICENTE ROCAFUERTE,", "key": "ROCAFUERTE"}, {"t0": 196.5, "t1": 197.48, "txt": "UNO DE LOS", "key": ""}, {"t0": 197.48, "t1": 198.735, "txt": "MÁS ANTIGUOS DE", "key": "ANTIGUOS"}, {"t0": 198.735, "t1": 199.74, "txt": "LA CIUDAD,", "key": "CIUDAD"}, {"t0": 199.74, "t1": 201.16, "txt": "EL JARDINERO BOSCO", "key": "JARDINERO"}, {"t0": 201.16, "t1": 202.47, "txt": "CEDEÑO CONTÓ QUE", "key": "CEDEÑO"}, {"t0": 202.47, "t1": 203.615, "txt": "EN EL ESTADIO", "key": "ESTADIO"}, {"t0": 203.615, "t1": 205.09, "txt": "VIO PASAR CORRIENDO", "key": "CORRIENDO"}, {"t0": 205.09, "t1": 206.34, "txt": "A ALGUIEN.", "key": "ALGUIEN"}, {"t0": 206.34, "t1": 207.32, "txt": "LE TOCÓ LA", "key": ""}, {"t0": 207.32, "t1": 208.29, "txt": "ESPALDA.", "key": "ESPALDA"}, {"t0": 208.29, "t1": 209.585, "txt": "ÉL LO SIGUIÓ,", "key": "SIGUIÓ"}, {"t0": 209.585, "t1": 210.72, "txt": "Y LA PERSONA", "key": "PERSONA"}, {"t0": 210.72, "t1": 211.91, "txt": "DESAPARECIÓ.", "key": "DESAPARECIÓ"}, {"t0": 211.91, "t1": 213.165, "txt": "LOS GUARDIAS DE", "key": "GUARDIAS"}, {"t0": 213.165, "t1": 214.53, "txt": "ESE COLEGIO DICEN", "key": "COLEGIO"}, {"t0": 214.53, "t1": 215.95, "txt": "VER GENTE SUBIENDO", "key": "SUBIENDO"}, {"t0": 215.95, "t1": 217.14, "txt": "Y BAJANDO LAS", "key": "BAJANDO"}, {"t0": 217.14, "t1": 218.22, "txt": "ESCALERAS.", "key": "ESCALERAS"}, {"t0": 218.22, "t1": 219.79, "txt": "CUANDO VAN DETRÁS,", "key": "CUANDO"}, {"t0": 219.79, "t1": 221.09, "txt": "NO ENCUENTRAN A", "key": "ENCUENTRAN"}, {"t0": 221.09, "t1": 221.95, "txt": "NADIE.", "key": "NADIE"}, {"t0": 221.95, "t1": 222.865, "txt": "Y EN LAS", "key": ""}, {"t0": 222.865, "t1": 223.525, "txt": "PEÑAS,", "key": "PEÑAS"}, {"t0": 223.525, "t1": 224.67, "txt": "EL BARRIO MÁS", "key": "BARRIO"}, {"t0": 224.67, "t1": 226.405, "txt": "ANTIGUO DE GUAYAQUIL,", "key": "GUAYAQUIL"}, {"t0": 226.405, "t1": 228.085, "txt": "WILMAN CEDEÑO BRAVO,", "key": "WILMAN"}, {"t0": 228.085, "t1": 229.285, "txt": "QUE VIVIÓ UNOS", "key": "VIVIÓ"}, {"t0": 229.285, "t1": 230.485, "txt": "VEINTE AÑOS EN", "key": "VEINTE"}, {"t0": 230.485, "t1": 231.465, "txt": "UNA DE SUS", "key": ""}, {"t0": 231.465, "t1": 232.235, "txt": "CASONAS,", "key": "CASONAS"}, {"t0": 232.235, "t1": 233.655, "txt": "ASEGURA QUE CUATRO", "key": "ASEGURA"}, {"t0": 233.655, "t1": 235.295, "txt": "FANTASMAS RECORREN LOS", "key": "FANTASMAS"}, {"t0": 235.295, "t1": 236.55, "txt": "PASILLOS DE UNA", "key": "PASILLOS"}, {"t0": 236.55, "t1": 237.83, "txt": "CASONA ANTIGUA,", "key": "ANTIGUA"}, {"t0": 237.83, "t1": 238.8, "txt": "Y QUE MÁS", "key": ""}, {"t0": 238.8, "t1": 239.78, "txt": "DE UNA VEZ", "key": ""}, {"t0": 239.78, "t1": 241.145, "txt": "LO HICIERON SALIR", "key": "HICIERON"}, {"t0": 241.145, "t1": 242.225, "txt": "CORRIENDO.", "key": "CORRIENDO"}, {"t0": 242.225, "t1": 243.37, "txt": "—CUANDO LOS HE", "key": "CUANDO"}, {"t0": 243.37, "t1": 244.03, "txt": "VISTO,", "key": "VISTO"}, {"t0": 244.03, "t1": 245.22, "txt": "LLEVAN ROPA A", "key": "LLEVAN"}, {"t0": 245.22, "t1": 246.99, "txt": "LA USANZA ANTIGUA.", "key": "ANTIGUA"}, {"t0": 246.99, "t1": 248.135, "txt": "HAY HASTA DOS", "key": "HASTA"}, {"t0": 248.135, "t1": 248.995, "txt": "NIÑOS.", "key": "NIÑOS"}, {"t0": 248.995, "t1": 250.585, "txt": "¿HAY EXPLICACIÓN?", "key": "EXPLICACIÓN"}, {"t0": 250.585, "t1": 251.785, "txt": "PARA EL FÍSICO", "key": "FÍSICO"}, {"t0": 251.785, "t1": 253.41, "txt": "JORGE LUIS MONTOYA,", "key": "MONTOYA"}, {"t0": 253.41, "t1": 255.145, "txt": "CONSULTADO POR EXTRA,", "key": "CONSULTADO"}, {"t0": 255.145, "t1": 256.29, "txt": "LO DE SAMANES", "key": "SAMANES"}, {"t0": 256.29, "t1": 257.765, "txt": "PODRÍA SER DESGASTE", "key": "DESGASTE"}, {"t0": 257.765, "t1": 258.91, "txt": "DE LA MÁQUINA", "key": "MÁQUINA"}, {"t0": 258.91, "t1": 260.21, "txt": "O CORRIENTES DE", "key": "CORRIENTES"}, {"t0": 260.21, "t1": 260.815, "txt": "AIRE:", "key": ""}, {"t0": 260.815, "t1": 262.07, "txt": "DE MADRUGADA EL", "key": "MADRUGADA"}, {"t0": 262.07, "t1": 263.545, "txt": "VIENTO EN GUAYAQUIL", "key": "GUAYAQUIL"}, {"t0": 263.545, "t1": 265.06, "txt": "SOPLA MÁS FUERTE,", "key": "FUERTE"}, {"t0": 265.06, "t1": 266.415, "txt": "Y ESO EXPLICARÍA", "key": "EXPLICARÍA"}, {"t0": 266.415, "t1": 267.395, "txt": "POR QUÉ SE", "key": ""}, {"t0": 267.395, "t1": 268.705, "txt": "MOVIÓ MÁS TIEMPO", "key": "TIEMPO"}, {"t0": 268.705, "t1": 269.63, "txt": "QUE EN LA", "key": ""}, {"t0": 269.63, "t1": 270.545, "txt": "PRUEBA.", "key": "PRUEBA"}, {"t0": 270.545, "t1": 272.02, "txt": "EL PSIQUIATRA PEDRO", "key": "PSIQUIATRA"}, {"t0": 272.02, "t1": 272.845, "txt": "POSLIGUA,", "key": "POSLIGUA"}, {"t0": 272.845, "t1": 274.69, "txt": "CONSULTADO POR EXPRESO,", "key": "CONSULTADO"}, {"t0": 274.69, "t1": 276.11, "txt": "ATRIBUYE MUCHAS DE", "key": "ATRIBUYE"}, {"t0": 276.11, "t1": 277.52, "txt": "ESTAS CREENCIAS A", "key": "CREENCIAS"}, {"t0": 277.52, "t1": 278.94, "txt": "UN PENSAMIENTO QUE", "key": "PENSAMIENTO"}, {"t0": 278.94, "t1": 280.25, "txt": "TRAEMOS DESDE LA", "key": "TRAEMOS"}, {"t0": 280.25, "t1": 281.275, "txt": "INFANCIA.", "key": "INFANCIA"}, {"t0": 281.275, "t1": 282.17, "txt": "ASÍ QUE,", "key": ""}, {"t0": 282.17, "t1": 283.26, "txt": "SI UNA NOCHE", "key": "NOCHE"}, {"t0": 283.26, "t1": 284.35, "txt": "PASAS POR EL", "key": "PASAS"}, {"t0": 284.35, "t1": 285.54, "txt": "SAMANES Y VES", "key": "SAMANES"}, {"t0": 285.54, "t1": 287.18, "txt": "UNA MÁQUINA MOVIÉNDOSE", "key": "MOVIÉNDOSE"}, {"t0": 287.18, "t1": 287.785, "txt": "SOLA,", "key": ""}, {"t0": 287.785, "t1": 289.315, "txt": "PROBABLEMENTE SEA EL", "key": "PROBABLEMENTE"}, {"t0": 289.315, "t1": 290.23, "txt": "VIENTO.", "key": "VIENTO"}, {"t0": 290.23, "t1": 291.53, "txt": "PROBABLEMENTE.", "key": "PROBABLEMENTE"}, {"t0": 291.53, "t1": 292.895, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 292.895, "t1": 294.37, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 294.37, "t1": 295.025, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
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

  // ---------- T21: Parque Samanes (Guayaquil), Hospital Guayaquil, colegio Vicente Rocafuerte, Las Peñas ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const frio = new THREE.PointLight('#6aa8ff', 0, 7, 2); scene.add(frio);
  const guardia = personaje({ adulto: true, piel: '#c69468', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#24324a', peinado: 'corto', bigote: true, liso: true });
  const per1 = personaje({ adulto: true, piel: '#d8a47c', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#8a3a2a', peinado: 'corto', lentes: true });
  const per2 = personaje({ adulto: true, piel: '#e0b08a', pelo: '#3a2014', ojos: '#3a2a1a', ropa: '#3a5a8a', peinado: 'largo', liso: true });
  const trab = personaje({ adulto: true, piel: '#c99572', pelo: '#1e140c', ojos: '#2a1a10', ropa: '#2f6a4a', peinado: 'mono', liso: true });
  const gloria = personaje({ adulto: true, piel: '#d8a882', pelo: '#9a948e', ojos: '#3a2a1a', ropa: '#d0607a', peinado: 'mono' });
  const jenny = personaje({ adulto: true, piel: '#c8956c', pelo: '#1a100a', ojos: '#2a1a10', ropa: '#5a9ac8', peinado: 'largo', liso: true });
  const compa = personaje({ adulto: true, piel: '#c09070', pelo: '#140c08', ojos: '#101010', ropa: '#3a66b8', peinado: 'corto', liso: true });
  const bosco = personaje({ adulto: true, piel: '#a8784e', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#6a7a3a', peinado: 'corto', bigote: true });
  const wilman = personaje({ adulto: true, piel: '#d0a078', pelo: '#3a3632', ojos: '#2a1a10', ropa: '#d8d0c0', peinado: 'corto', lentes: true, liso: true });
  const fisico = personaje({ adulto: true, piel: '#dcac86', pelo: '#4a4a4a', ojos: '#2a3a4a', ropa: '#e4e4e8', peinado: 'corto', lentes: true, liso: true });
  const psiq = personaje({ adulto: true, piel: '#e0b490', pelo: '#8a8a8a', ojos: '#3a2a1a', ropa: '#3a3a4a', peinado: 'corto', lentes: true, bigote: true });
  const todos = [guardia, per1, per2, trab, gloria, jenny, compa, bosco, wilman, fisico, psiq];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  // el compañero del hospital: jean azul y algo transparente
  compa.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.8; if (o.material.color && o.material.color.getHex() === 0x2a2c34) o.material.color.set('#34507a'); } });
  // celular del guardia
  const cel = new THREE.Group(); cel.position.set(0, -0.36, 0.06); guardia.brazos[1].add(cel);
  { cel.add(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.14, 0.012), fis({ color: '#111', roughness: 0.3, clearcoat: 1 })));
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.125), new THREE.MeshBasicMaterial({ color: '#bfe0ff' })); sc.position.z = -0.007; sc.rotation.y = Math.PI; cel.add(sc); }
  const luzCel = new THREE.PointLight('#cfe4ff', 0, 1.5, 2); scene.add(luzCel);
  const linterna = new THREE.SpotLight('#fff4d8', 0, 10, 0.32, 0.5, 1.5); scene.add(linterna, linterna.target);

  // ---------- PARQUE SAMANES de noche ----------
  const parque = new THREE.Group(); parque.position.set(0, 0, 80); scene.add(parque); const P = parque.position;
  const texPasto = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#1f3a1c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const l = 40 + rnd() * 60; c.fillStyle = `rgba(${l * 0.5},${l},${l * 0.4},0.5)`; c.fillRect(rnd() * w, rnd() * h, 1.5, 4); } });
  texPasto.wrapS = texPasto.wrapT = THREE.RepeatWrapping; texPasto.repeat.set(14, 14);
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), fis({ map: texPasto, roughness: 0.95 })); s.rotation.x = -Math.PI / 2; s.position.y = 0.01; s.receiveShadow = true; parque.add(s);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.06, 4.2), fis({ color: '#7a3a30', roughness: 0.9 })); pad.position.set(0, 0.03, 0.2); pad.receiveShadow = true; parque.add(pad);
    const sendero = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 40), fis({ color: '#8a8478', roughness: 0.9 })); sendero.rotation.x = -Math.PI / 2; sendero.rotation.z = 0.4; sendero.position.set(4.5, 0.02, 4); sendero.receiveShadow = true; parque.add(sendero); }
  const matAm = fis({ color: '#e8c020', roughness: 0.35, clearcoat: 0.8, metalness: 0.3 }), matVe = fis({ color: '#1f8a4a', roughness: 0.35, clearcoat: 0.8, metalness: 0.3 });
  const tubo = (a, b, r, mat, padre) => { const v = new THREE.Vector3().subVectors(b, a); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, v.length(), 16), mat);
    m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); m.castShadow = true; padre.add(m); return m; };
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // máquina 1: la de espalda (asiento colgante que sube y baja)
  const maq1 = new THREE.Group(); maq1.position.set(-1.1, 0, 0); parque.add(maq1);
  tubo(V3(-0.55, 0, -0.5), V3(-0.55, 2.3, 0), 0.06, matVe, maq1); tubo(V3(0.55, 0, -0.5), V3(0.55, 2.3, 0), 0.06, matVe, maq1);
  tubo(V3(-0.55, 0, 0.5), V3(-0.55, 2.3, 0), 0.06, matVe, maq1); tubo(V3(0.55, 0, 0.5), V3(0.55, 2.3, 0), 0.06, matVe, maq1);
  tubo(V3(-0.6, 2.3, 0), V3(0.6, 2.3, 0), 0.07, matAm, maq1);
  const piv1 = new THREE.Group(); piv1.position.set(0, 2.2, 0); maq1.add(piv1);
  tubo(V3(-0.3, 0, 0), V3(-0.3, -1.65, 0.1), 0.04, matAm, piv1); tubo(V3(0.3, 0, 0), V3(0.3, -1.65, 0.1), 0.04, matAm, piv1);
  const asiento1 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.45), fis({ color: '#222', roughness: 0.5 })); asiento1.position.set(0, -1.68, 0.12); asiento1.castShadow = true; piv1.add(asiento1);
  tubo(V3(-0.5, -0.3, 0.35), V3(0.5, -0.3, 0.35), 0.03, matAm, piv1); tubo(V3(0, 0, 0), V3(0, -0.3, 0.35), 0.03, matAm, piv1);
  // máquina 2: caminador (dos péndulos)
  const maq2 = new THREE.Group(); maq2.position.set(1.2, 0, 0); parque.add(maq2);
  tubo(V3(0, 0, -0.4), V3(0, 1.5, 0), 0.07, matVe, maq2); tubo(V3(0, 0, 0.4), V3(0, 1.5, 0), 0.07, matVe, maq2);
  tubo(V3(-0.45, 1.5, 0), V3(0.45, 1.5, 0), 0.06, matAm, maq2); tubo(V3(0, 1.5, 0), V3(0, 1.75, 0.2), 0.05, matVe, maq2); tubo(V3(-0.35, 1.75, 0.2), V3(0.35, 1.75, 0.2), 0.035, matAm, maq2);
  const piernas = [];
  for (const s of [-1, 1]) { const pv = new THREE.Group(); pv.position.set(s * 0.32, 1.45, 0); maq2.add(pv); piernas.push(pv);
    tubo(V3(0, 0, 0), V3(0, -1.2, 0), 0.035, matAm, pv); const pie = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.34), fis({ color: '#222' })); pie.position.set(0, -1.22, 0.05); pv.add(pie); }
  const mover = (a, t) => { piv1.rotation.x = Math.sin(t * 2.4) * 0.42 * a; piernas[0].rotation.x = Math.sin(t * 2.0 + 0.5) * 0.45 * a; piernas[1].rotation.x = -Math.sin(t * 2.0 + 0.5) * 0.45 * a; };
  // postes de luz
  const lucesP = [];
  for (const [x, z, c, sh] of [[-3.4, -1.8, '#ffd6a0', true], [3.8, 2.4, '#e8f0ff', false]]) {
    tubo(V3(x, 0, z), V3(x, 4.6, z), 0.07, fis({ color: '#2a2e32', metalness: 0.6, roughness: 0.4 }), parque);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: c })); f.position.set(x, 4.6, z); parque.add(f);
    const L = new THREE.SpotLight(c, 70, 16, 0.85, 0.6, 1.4); L.position.set(P.x + x, 4.5, P.z + z); L.target.position.set(P.x, 0, P.z); L.castShadow = sh; if (sh) L.shadow.mapSize.set(1024, 1024); scene.add(L, L.target); lucesP.push(L); }
  const lunaP = new THREE.DirectionalLight('#7f9ee0', 0.5); lunaP.position.set(P.x - 8, 12, P.z + 6); lunaP.target.position.copy(P); scene.add(lunaP, lunaP.target);
  const diaLuz = new THREE.DirectionalLight('#fff0d8', 0); diaLuz.position.set(P.x + 6, 14, P.z + 8); diaLuz.target.position.copy(P); scene.add(diaLuz, diaLuz.target);
  // árboles (samanes)
  const matTr = fis({ color: '#3a2a1c', roughness: 0.9 }), matHo = fis({ color: '#16301a', roughness: 0.9 });
  for (const [x, z, s] of [[-6, -6, 1.3], [-2, -8, 1.6], [3, -7.5, 1.4], [7, -4, 1.2], [-7.5, 1, 1.1], [8, 3, 1.3], [-4, -12, 1.8], [6, -12, 1.7]]) {
    tubo(V3(x, 0, z), V3(x, 2.6 * s, z), 0.18 * s, matTr, parque);
    for (const [dx, dy, dz, r] of [[0, 3.2, 0, 1.6], [1.1, 2.9, 0.3, 1.1], [-1.0, 3.0, -0.2, 1.2], [0.2, 3.6, 0.6, 1.0]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r * s, 20, 14), matHo); b.position.set(x + dx * s, dy * s, z + dz * s); b.scale.y = 0.6; parque.add(b); } }
  const texNoche = lienzo(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#050916'); gr.addColorStop(1, '#1d2b48'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (let i = 0; i < 90; i++) c.fillRect(rnd() * w, rnd() * h * 0.6, 1, 1); c.fillStyle = '#e8eeff'; c.beginPath(); c.arc(60, 26, 9, 0, 7); c.fill(); });
  const texDia = lienzo(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a9ad8'); gr.addColorStop(1, '#cfe4f4'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(rnd() * w, 20 + rnd() * 50, 24, 7, 0, 0, 7); c.fill(); } });
  const cieloP = new THREE.Mesh(new THREE.PlaneGeometry(90, 34), new THREE.MeshBasicMaterial({ map: texNoche, fog: false })); cieloP.position.set(0, 12, -18); parque.add(cieloP);
  // baño del parque
  const bano = new THREE.Group(); bano.position.set(-5.5, 0, -3.5); bano.rotation.y = 0.5; parque.add(bano);
  { const b = new THREE.Mesh(new THREE.BoxGeometry(3, 2.6, 2.4), fis({ color: '#bdb5a0', roughness: 0.9 })); b.position.y = 1.3; b.castShadow = true; bano.add(b);
    const te = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.15, 2.7), fis({ color: '#5a4a3a' })); te.position.y = 2.66; bano.add(te);
    for (const x of [-0.7, 0.7]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.9), new THREE.MeshBasicMaterial({ color: '#07090c' })); p.position.set(x, 0.95, 1.21); bano.add(p); }
    const ro = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.3), new THREE.MeshBasicMaterial({ map: lienzo(256, 56, (c) => { c.fillStyle = '#1a4a7a'; c.fillRect(0, 0, 256, 56); c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('BAÑOS', 128, 40); }) })); ro.position.set(0, 2.25, 1.22); bano.add(ro);
    const foco = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff2c0' })); foco.position.set(0, 2.0, 1.3); bano.add(foco); bano.userData.foco = foco; }
  const luzBano = new THREE.PointLight('#fff0c0', 0, 6, 2); scene.add(luzBano);
  bano.updateMatrixWorld(true); luzBano.position.copy(bano.localToWorld(new THREE.Vector3(0, 2.0, 1.6)));

  // ---------- HOSPITAL: pasillo ----------
  const hosp = new THREE.Group(); hosp.position.set(0, 0, -80); scene.add(hosp); const HP = hosp.position;
  const texBald = lienzo(256, 256, (c, w, h) => { for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { c.fillStyle = (x + y) / 32 % 2 ? '#a8b8a8' : '#c8d4c4'; c.fillRect(x, y, 31, 31); } });
  texBald.wrapS = texBald.wrapT = THREE.RepeatWrapping; texBald.repeat.set(2, 10);
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(4, 22), fis({ map: texBald, roughness: 0.25, clearcoat: 0.6 })); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.02, -6); s.receiveShadow = true; hosp.add(s);
    const matPH = fis({ color: '#9ab4a8', roughness: 0.85 });
    for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(22, 3.2), matPH); w.position.set(sx * 2, 1.6, -6); w.rotation.y = -sx * Math.PI / 2; hosp.add(w);
      const zo = new THREE.Mesh(new THREE.PlaneGeometry(22, 1.0), fis({ color: '#4a6a62', roughness: 0.6 })); zo.position.set(sx * 1.99, 0.5, -6); zo.rotation.y = -sx * Math.PI / 2; hosp.add(zo);
      for (let z = 2; z > -16; z -= 4.5) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.1, 1.0), fis({ color: '#c8c0a8', roughness: 0.5 })); d.position.set(sx * 1.97, 1.05, z); hosp.add(d); } }
    const techo = new THREE.Mesh(new THREE.PlaneGeometry(4, 22), fis({ color: '#d8dcd4', roughness: 0.9 })); techo.rotation.x = Math.PI / 2; techo.position.set(0, 3.2, -6); hosp.add(techo);
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(4, 3.2), fis({ color: '#7a948a' })); fondo.position.set(0, 1.6, -17); hosp.add(fondo);
    for (let z = 1; z > -16; z -= 3.5) { const tb = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 1.2), new THREE.MeshBasicMaterial({ color: '#eaf6ff' })); tb.position.set(0, 3.18, z); hosp.add(tb); }
    const letrero = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.3), new THREE.MeshBasicMaterial({ map: lienzo(320, 68, (c) => { c.fillStyle = '#1a5a8a'; c.fillRect(0, 0, 320, 68); c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('DOCUMENTACIÓN', 160, 46); }) }));
    letrero.position.set(1.96, 2.45, -6.9); letrero.rotation.y = -Math.PI / 2; hosp.add(letrero); }
  const lucesH = []; for (const z of [1, -4, -9.5]) { const L = new THREE.PointLight('#dff0ff', 7, 8, 1.6); L.position.set(0, 2.9, HP.z + z); scene.add(L); lucesH.push(L); }

  // ---------- COLEGIO: estadio y graderío ----------
  const cole = new THREE.Group(); cole.position.set(0, 0, 140); scene.add(cole); const CP = cole.position;
  { const c = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), fis({ map: texPasto, roughness: 0.95 })); c.rotation.x = -Math.PI / 2; c.position.y = 0.01; c.receiveShadow = true; cole.add(c);
    for (const z of [2, -4]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.1), new THREE.MeshBasicMaterial({ color: '#d8d8d0' })); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.02, z); cole.add(l); }
    const matG = fis({ color: '#8a8a84', roughness: 0.9 });
    for (let i = 0; i < 7; i++) { const g = new THREE.Mesh(new THREE.BoxGeometry(14, 0.45, 0.7), matG); g.position.set(-1, 0.22 + i * 0.45, -6.5 - i * 0.7); g.castShadow = true; g.receiveShadow = true; cole.add(g);
      const r = new THREE.Mesh(new THREE.BoxGeometry(14, 0.06, 0.4), fis({ color: i % 2 ? '#c0302a' : '#e8e8e8', roughness: 0.6 })); r.position.set(-1, 0.47 + i * 0.45, -6.4 - i * 0.7); cole.add(r); }
    for (let i = 0; i < 7; i++) { const e = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.45, 0.7), fis({ color: '#6a6a64' })); e.position.set(6.6, 0.22 + i * 0.45, -6.5 - i * 0.7); cole.add(e); }
    tubo(V3(6.1, 0.9, -6.2), V3(6.1, 3.9, -10.4), 0.03, fis({ color: '#ccc', metalness: 0.8, roughness: 0.3 }), cole);
    const muro = new THREE.Mesh(new THREE.PlaneGeometry(30, 6), fis({ color: '#d8c890', roughness: 0.9 })); muro.position.set(0, 3, -11.5); cole.add(muro);
    for (let x = -12; x <= 12; x += 3) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), new THREE.MeshBasicMaterial({ color: '#141c2a' })); v.position.set(x, 4.4, -11.48); cole.add(v); } }
  const reflC = new THREE.SpotLight('#dfe8ff', 80, 30, 0.6, 0.5, 1.2); reflC.position.set(CP.x + 9, 8, CP.z + 6); reflC.target.position.set(CP.x, 0, CP.z - 4); reflC.castShadow = true; scene.add(reflC, reflC.target);
  const cieloC = new THREE.Mesh(new THREE.PlaneGeometry(90, 34), new THREE.MeshBasicMaterial({ map: texNoche, fog: false })); cieloC.position.set(0, 14, -16); cole.add(cieloC);
  // silueta que corre / sube escaleras
  const sil = new THREE.Group(); scene.add(sil); sil.visible = false;
  { const m = new THREE.MeshBasicMaterial({ color: '#0a0c10', transparent: true, opacity: 0.85 });
    const cu = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.9, 8, 16), m); cu.position.y = 1.05; sil.add(cu);
    const ca = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), m); ca.position.y = 1.78; sil.add(ca);
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.6, 6, 10), m); p.position.set(s * 0.1, 0.4, 0); sil.add(p); sil.userData['p' + s] = p; } }

  // ---------- LAS PEÑAS: fantasmas con ropa antigua frente a la casona ----------
  const fantasmas = [];
  for (const [x, z, s, som] of [[-3.0, 1.0, 1, true], [-0.4, 0.9, 1, false], [-2.2, 1.3, 0.62, false], [-1.2, 1.4, 0.58, true]]) {
    const g = new THREE.Group(); g.position.set(60 + x, 0, z); g.scale.setScalar(s); scene.add(g); fantasmas.push(g);
    const m = new THREE.MeshBasicMaterial({ color: '#dfe8ff', transparent: true, opacity: 0.35, depthWrite: false });
    const fal = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.5, 24, 1, true), m); fal.position.y = 0.75; g.add(fal);
    const to = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.4, 8, 12), m); to.position.y = 1.45; g.add(to);
    const ca = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), m); ca.position.y = 1.9; g.add(ca);
    if (som) { const ala = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 20), m); ala.position.y = 2.03; g.add(ala); const co = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.22, 16), m); co.position.y = 2.14; g.add(co); }
    g.visible = false; }

  // ---------- OFICINA (expertos) ----------
  const ofi = new THREE.Group(); ofi.position.set(0, 0, -140); scene.add(ofi); const OP = ofi.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#4a3a30', roughness: 0.8 })); p.rotation.x = -Math.PI / 2; p.position.y = 0.01; ofi.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#6a7a8a', roughness: 0.9 })); pa.position.set(0, 2.5, -1.6); ofi.add(pa);
    const esc = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.8), fis({ color: '#6a4a2a', roughness: 0.5, clearcoat: 0.4 })); esc.position.set(0, 0.75, 0.6); ofi.add(esc);
    const est = new THREE.Group(); est.position.set(-1.6, 0, -1.4); ofi.add(est);
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.35), fis({ color: '#5a3a20' })); b.position.y = 0.4 + i * 0.5; est.add(b);
      for (let j = 0; j < 9; j++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.26), fis({ color: ['#8a2a2a', '#2a4a7a', '#c8a040', '#2a6a3a'][(i + j) % 4], roughness: 0.6 })); l.position.set(-0.7 + j * 0.16, 0.6 + i * 0.5, 0); est.add(l); } }
    const pizarra = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ map: lienzo(320, 200, (c, w, h) => { c.fillStyle = '#f4f4ee'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a3a8a'; c.lineWidth = 3;
      c.beginPath(); for (let x = 10; x < w - 10; x++) { const y = 110 + Math.sin(x / 18) * 50 * Math.exp(-x / 160); x === 10 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.fillStyle = '#1a3a8a'; c.font = 'bold 22px sans-serif'; c.fillText('PÉNDULO · ROCE · VIENTO', 20, 30); }) }));
    pizarra.position.set(1.2, 1.9, -1.58); ofi.add(pizarra);
    const lamp = new THREE.PointLight('#ffd8a0', 5, 6, 2); lamp.position.set(0.6, 1.8, 0.9); ofi.add(lamp); }
  const marcaHTML = (num, lab, col) => `<div style="position:absolute;left:0;right:0;top:27%;text-align:center;font-family:Osw;text-transform:uppercase;text-shadow:0 6px 24px #000">` +
    `<div style="color:#fff;font-size:${k3 * 30}px;letter-spacing:3px">${lab}</div><div style="color:${col};font-weight:700;font-size:${k3 * 170}px;line-height:1;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill">${num}</div></div>`;
  const recHTML = (t) => `<div style="position:absolute;inset:3%;border:${k3 * 3}px solid rgba(255,255,255,.75);border-radius:${k3 * 20}px"></div>` +
    `<div style="position:absolute;top:${vert ? 22 : 8}%;left:8%;font-family:monospace;font-weight:700;font-size:${k3 * 34}px;color:#fff;text-shadow:0 2px 6px #000">` +
    `<span style="color:${Math.floor(t * 2) % 2 ? '#ff2b2b' : 'transparent'}">●</span> REC</div>`;
  const fuenteHTML = (txt) => `<div style="position:absolute;bottom:${vert ? 6 : 4}%;left:0;right:0;text-align:center;font-family:Osw;font-size:${k3 * 22}px;color:#ddd;letter-spacing:2px;text-shadow:0 2px 8px #000">${txt}</div>`;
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
  const ry = (p, x, z) => Math.atan2(x - p.g.position.x, z - p.g.position.z);   // girar hacia (x,z)
  const brazosNormal = () => todos.forEach(p => p.brazos.forEach((b, j) => b.rotation.set(0, 0, (j ? 1 : -1) * 0.25)));
  const asientoPos = () => asiento1.getWorldPosition(new THREE.Vector3());

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; frio.intensity = 0; frio.color.set('#6aa8ff'); linterna.intensity = 0; luzCel.intensity = 0; luzBano.intensity = 0; cel.visible = false;
    sil.visible = false; fantasmas.forEach(f => f.visible = false); ext.userData.auto.visible = false; ext.userData.luzSirena.intensity = 0;
    compa.cab.scale.set(1, 1, 1); brazosNormal(); mover(0, t);
    // noche por defecto
    const dia = !!sh.dia; scene.background.set(dia ? '#9cc4e8' : '#05070d'); scene.fog.color.set(dia ? '#a8bccc' : '#0a1020'); scene.fog.density = dia ? 0.012 : 0.035;
    cieloP.material.map = dia ? texDia : texNoche; diaLuz.intensity = dia ? 2.4 : 0; lunaP.intensity = dia ? 0 : 0.5; lucesP.forEach(L => L.intensity = dia ? 0 : 70);
    lucesH.forEach((L, i) => L.intensity = 7); salaModo('x');
    const camP = (x, y, z, lx, ly, lz, fov) => { cam.fov = vert ? fov : fov * 0.8; cam.position.set(P.x + x, y, P.z + z); cam.lookAt(P.x + lx, ly, P.z + lz); };
    switch (sh.n) {
      case 'gancho': case 'final': { mostrar(); mover(sh.n === 'final' ? 0.6 : 1, t);
        camP(0.2 + k * 0.3, 1.5 + k * 0.2, 6.2 - k * 1.6, 0, 1.1, 0, 46); break; }
      case 'parque': { mostrar(); mover(1, t); camP(6 - k * 2.5, 5.2 - k * 1.5, 12 - k * 2, 0, 0.8, -1, 52); break; }
      case 'guardia_graba': case 'rec': { const rec = sh.n === 'rec'; mostrar(rec ? null : guardia); mover(1, t);
        pon(guardia, P.x + 1.4, 1.62, P.z + 2.7, 0); guardia.g.rotation.y = ry(guardia, P.x - 0.3, P.z); expre(guardia, t, 0, { miedo: 0.8, mirar: [0, -0.1] });
        guardia.brazos[1].rotation.set(-1.45, 0, 0.1); cel.visible = true; luzCel.intensity = 0.8; luzCel.position.set(P.x + 1.3, 1.5, P.z + 2.3);
        if (rec) { camP(1.2 + Math.sin(t * 1.7) * 0.05, 1.5 + Math.sin(t * 2.3) * 0.04, 2.6, -0.2 + Math.sin(t * 1.3) * 0.1, 1.0, 0, 50); extra = recHTML(t); }
        else camP(3.2 + k * 0.2, 2.0, 5.6, -0.3, 1.1, 0, 48);
        break; }
      case 'espalda': { mostrar(); mover(1, t); camP(-0.4 + k * 0.2, 1.1, 2.0, -1.1, 0.9, 0, 44); break; }
      case 'guardia_cara': case 'guardia_habla': { mostrar(guardia); mover(1, t); pon(guardia, P.x + 1.4, 1.62, P.z + 2.7, 0); guardia.g.rotation.y = ry(guardia, P.x - 0.3, P.z);
        expre(guardia, t, 0, { miedo: sh.n === 'guardia_habla' ? 0.55 : 1, mirar: [0.2, 0], spk: sh.n === 'guardia_habla' ? 'G' : null });
        guardia.brazos[1].rotation.set(-1.2, 0, 0.1); cel.visible = true; caraCam(guardia, 2.4, 0.35, 30); break; }
      case 'acerca': { mostrar(guardia); mover(1, t); pon(guardia, P.x + 1.2 - k * 1.0, 1.62 + Math.abs(Math.sin(t * 6)) * 0.02, P.z + 2.8 - k * 1.5, 0);
        guardia.g.rotation.y = ry(guardia, P.x - 1.1, P.z); expre(guardia, t, 0, { miedo: 0.9, mirar: [0, 0] }); guardia.brazos[1].rotation.set(-1.2, 0, 0.1); cel.visible = true;
        camP(2.6, 1.6, 5.6, -0.2, 1.1, 0.8, 48); break; }
      case 'sienta': { mostrar(guardia); mover(1, t); const a = asientoPos(); guardia.g.position.set(a.x, a.y + 0.55, a.z + 0.05); guardia.g.rotation.set(piv1.rotation.x * 0.5, 0, 0);
        expre(guardia, t, 0, { miedo: 0.7, mirar: [0.3, 0] }); guardia.brazos.forEach(b => b.rotation.set(-2.6, 0, 0));
        camP(0.6 - k * 0.4, 1.4, 3.4, -1.1, 1.0, 0, 46); break; }
      case 'periodistas': case 'prueba': case 'tiempo22': { mostrar(per1, per2); const dec = sh.n === 'periodistas' ? 0 : Math.exp(-Math.max(0, ti - 0.5) / 5) * (ti > 0.5 ? 1 : 0);
        mover(dec, t); pon(per1, P.x - 0.45, 1.62, P.z + 1.1, 0); per1.g.rotation.y = ry(per1, P.x - 1.1, P.z); pon(per2, P.x - 1.85, 1.62, P.z + 1.4, 0); per2.g.rotation.y = ry(per2, P.x - 1.1, P.z);
        expre(per1, t, 0, { miedo: 0.3, mirar: [0, -0.1] }); expre(per2, t, 0, { miedo: 0.3, mirar: [0, -0.1], fase: 1 }); per2.brazos[1].rotation.set(-1.2, 0, 0);
        if (sh.n === 'tiempo22') camP(-0.8, 1.5, 4.0 - k * 0.6, -1.1, 1.1, 0, 44); else { camP(-1.15 + k * 0.2, 1.6, -3.6, -1.15, 1.35, 1.2, 46); frio.color.set('#fff0d8'); frio.intensity = 4; frio.position.set(P.x - 1.15, 2.0, P.z - 1.0); }
        if (sh.n === 'tiempo22' && ti > 0.3) extra = marcaHTML('22 s', 'Prueba de Extra', '#ffd21a'); break; }
      case 'tiempo54': { mostrar(); mover(1, t); camP(0.2, 1.3, 3.8, -0.4, 1.0, 0, 44); extra = recHTML(t) + (ti > 0.3 ? marcaHTML('54 s', 'Video del guardia', '#ff3b3b') : ''); break; }
      case 'trabajadora': case 'trab_habla': { mostrar(trab, sh.n === 'trab_habla' ? null : per2); pon(trab, P.x + 2.6, 1.6, P.z + 2.2, 0); pon(per2, P.x + 1.6, 1.62, P.z + 3.0, 0);
        trab.g.rotation.y = ry(trab, per2.g.position.x, per2.g.position.z); per2.g.rotation.y = ry(per2, trab.g.position.x, trab.g.position.z);
        expre(trab, t, 0, { miedo: 0.6, mirar: [0.2, 0], spk: sh.n === 'trab_habla' ? 'A' : null }); expre(per2, t, 0, { miedo: 0.3, fase: 2 }); per2.brazos[1].rotation.set(-1.0, 0, 0);
        if (sh.n === 'trab_habla') caraCam(trab, 2.4, 0.35, 30); else camP(5.2, 1.7, 6.4, 2.1, 1.4, 2.6, 46); break; }
      case 'bano': { mostrar(); const fl = Math.sin(t * 31) > 0.2 || Math.sin(t * 7) > 0.6; luzBano.intensity = fl ? 3 : 0.2; bano.userData.foco.material.color.set(fl ? '#fff2c0' : '#333');
        camP(-2.2 - k * 0.6, 1.5, 2.0 - k * 1.0, -5.5, 1.2, -3.5, 46); if (ti > dur - 1.2 && ti < dur - 0.9) extra = golpe('¡CLAC!'); break; }
      case 'gloria': case 'gloria_habla': { mostrar(gloria); if (sh.n === 'gloria') { mover(0.45, t); const a = asientoPos(); gloria.g.position.set(a.x, a.y + 0.55, a.z + 0.05); gloria.g.rotation.set(piv1.rotation.x * 0.5, 0, 0);
          gloria.brazos.forEach(b => b.rotation.set(-2.6, 0, 0)); expre(gloria, t, 0, { miedo: 0, mirar: [0.2, 0] }); camP(0.4, 1.5, 3.4, -1.1, 1.1, 0, 46); }
        else { pon(gloria, P.x - 0.3, 1.6, P.z + 1.6, 0.3); expre(gloria, t, 0, { miedo: 0, mirar: [0.3, 0], spk: 'L' }); gloria.enojo(0.15); caraCam(gloria, 2.4, 0.35, 30); }
        break; }
      case 'ciudad': { mostrar(); cam.fov = vert ? 52 : 40; cam.position.set(E.x + 3.0 - k * 1.5, 1.7 + k * 0.5, 10.5 - k * 2.0); cam.lookAt(E.x - 0.8, 2.8, -1); break; }
      case 'hospital': case 'sigue': { mostrar(jenny, compa); const sig = sh.n === 'sigue';
        pon(jenny, HP.x - 0.3, 1.6 + Math.abs(Math.sin(t * 5)) * 0.02, HP.z + (sig ? -1.5 - k * 3 : 1.5 - k * 2.5), Math.PI); expre(jenny, t, 0, { miedo: sig ? 0.9 : 0.2, mirar: [0, 0] });
        pon(compa, HP.x + 0.3, 1.62 + Math.abs(Math.sin(t * 5)) * 0.02, HP.z + (sig ? -8 - k * 4 : -7.5), Math.PI); compa.g.visible = !sig || (k < 0.75 && Math.sin(t * 40) > -0.6);
        expre(compa, t, 0, { miedo: 0, mirar: [0, 0] }); if (!sig) compa.g.visible = ti > dur * 0.5;
        cam.fov = vert ? 50 : 40; if (sig) { cam.position.set(HP.x - 0.6, 1.5, HP.z + 0.8 - k * 3); cam.lookAt(HP.x, 1.4, HP.z - 9); }
        else { cam.position.set(HP.x + 0.6, 1.7, HP.z - 3.5 + k * 0.5); cam.lookAt(HP.x - 0.3, 1.3, HP.z + 1.5); jenny.g.rotation.y = Math.PI; }
        if (sig) lucesH.forEach((L, i) => L.intensity = 7 * (Math.sin(t * 23 + i * 2) > -0.3 ? 1 : 0.15)); break; }
      case 'compa': { mostrar(compa); pon(compa, HP.x + 0.2, 1.62, HP.z - 6.5, 0); compa.g.rotation.y = 0;
        expre(compa, t, 0, { miedo: 0, mirar: [0, 0] }); compa.cab.scale.set(1 + Math.sin(t * 9) * 0.12, 1 + Math.sin(t * 13 + 1) * 0.14, 1); compa.cab.rotation.z = Math.sin(t * 17) * 0.12;
        lucesH.forEach((L, i) => L.intensity = 7 * (Math.sin(t * 19 + i) > -0.4 ? 1 : 0.1)); caraCam(compa, 2.9 - k * 0.6, 0.2, 32); llave.intensity = 1.2; break; }
      case 'frio': case 'jenny_habla': { mostrar(jenny); pon(jenny, HP.x - 0.3, 1.6, HP.z - 4.5, Math.PI); const hab = sh.n === 'jenny_habla';
        expre(jenny, t, 0, { miedo: hab ? 0.5 : 1, mirar: [hab ? 0 : Math.sin(t * 1.4) * 0.6, 0], spk: hab ? 'J' : null }); if (hab) jenny.enojo(0.45);
        jenny.brazos.forEach((b, j) => b.rotation.set(-0.9, 0, (j ? 1 : -1) * 0.9)); caraCam(jenny, 2.4, 0.35, 30); frio.intensity = 2.2; frio.position.copy(jenny.g.position).add(new THREE.Vector3(-0.8, 0.4, -0.8)); break; }
      case 'jenny2': { mostrar(); lucesH.forEach((L, i) => L.intensity = 7 * (Math.sin(t * 13 + i * 3) > 0 ? 1 : 0.2)); cam.fov = vert ? 50 : 40; cam.position.set(HP.x, 1.6, HP.z + 1.5 - k * 2); cam.lookAt(HP.x, 1.4, HP.z - 12); break; }
      case 'estadio': { mostrar(bosco); pon(bosco, CP.x - 0.9, 1.62, CP.z + 1.0, 0); const x = -3 + ((ti * 2.4) % 6); sil.visible = true; sil.position.set(CP.x + x, 0, CP.z - 2.2); sil.rotation.y = Math.PI / 2;
        sil.userData.p1.rotation.x = Math.sin(t * 12) * 0.6; sil.userData['p-1'].rotation.x = -Math.sin(t * 12) * 0.6; bosco.g.rotation.y = ry(bosco, sil.position.x, sil.position.z);
        expre(bosco, t, 0, { miedo: 0.9, mirar: [0, 0] }); cam.fov = vert ? 50 : 40; cam.position.set(CP.x + 0.6, 1.8, CP.z + 7.0 - k); cam.lookAt(CP.x - 0.2, 1.1, CP.z - 0.8); break; }
      case 'bosco': { mostrar(bosco); pon(bosco, CP.x - 1.5, 1.62, CP.z + 1.0, 0.5); expre(bosco, t, 0, { miedo: 1, mirar: [-0.5, 0] }); bosco.abrir(0.35);
        caraCam(bosco, 2.4, 0.35, 30); break; }
      case 'escaleras': { mostrar(); sil.visible = true; const f = (ti * 0.22) % 1, i = Math.floor(f * 7); sil.position.set(CP.x + 6.6, 0.45 * (f * 7), CP.z - 6.2 - f * 7 * 0.7); sil.rotation.y = Math.PI;
        sil.userData.p1.rotation.x = Math.sin(t * 8) * 0.5; sil.userData['p-1'].rotation.x = -Math.sin(t * 8) * 0.5; sil.visible = f < 0.97;
        cam.fov = vert ? 46 : 36; cam.position.set(CP.x + 3.5, 1.6, CP.z + 1.5); cam.lookAt(CP.x + 6.4, 1.8, CP.z - 8.5); break; }
      case 'penas': case 'wilman': case 'wilman_habla': { mostrar(sh.n === 'penas' ? null : wilman); fantasmas.forEach((g, i) => { g.visible = sh.n !== 'wilman_habla' && Math.sin(t * 1.3 + i * 1.7) > -0.3; g.position.y = 0.1 + Math.sin(t * 2 + i) * 0.05; g.rotation.y = Math.sin(t * 0.5 + i) * 0.3; });
        pon(wilman, E.x + 0.3, 1.62, 3.7, 0.35); expre(wilman, t, 0, { miedo: 0.7, mirar: [0.2, 0], spk: sh.n === 'wilman_habla' ? 'W' : null });
        if (sh.n === 'wilman_habla') caraCam(wilman, 2.4, 0.35, 30);
        else if (sh.n === 'wilman') { cam.fov = vert ? 46 : 36; cam.position.set(E.x + 2.6, 1.8, 7.2 - k * 0.6); cam.lookAt(E.x - 0.8, 1.5, 1.6); }
        else { cam.fov = vert ? 52 : 40; cam.position.set(E.x - 1.0 + k * 0.6, 1.8, 9.5 - k * 1.5); cam.lookAt(E.x - 1.6, 2.2, 0.5); }
        break; }
      case 'fisico': case 'psiq': { const p = sh.n === 'fisico' ? fisico : psiq; mostrar(p); pon(p, OP.x, 1.35, OP.z + 0.05, 0); expre(p, t, 0, { miedo: 0, mirar: [0.2, 0] });
        p.abrir(habla('N', t) * 0.5); p.brazos.forEach(b => b.rotation.x = -1.0);
        if (sh.v % 2) caraCam(p, 2.4, 0.35, 30); else { cam.fov = vert ? 44 : 34; cam.position.set(OP.x + 1.2, 1.6, OP.z + 2.6 - k * 0.3); cam.lookAt(OP.x, 1.1, OP.z + 0.3); } break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.75; else if (sh.v % 3 === 2) { cam.fov *= 0.88; cam.position.y += 0.15; cam.position.x += 0.2; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sh.fuente ? fuenteHTML(sh.fuente) : '') + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
