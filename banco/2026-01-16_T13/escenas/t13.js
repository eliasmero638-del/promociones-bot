// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 316.5, "segs": [{"spk": "N", "t0": 0.3, "dur": 48.71, "words": [[0.0, 0.23], [0.29, 0.96], [1.02, 1.415], [1.475, 1.695], [1.755, 2.04], [2.1, 2.44], [2.5, 2.785], [2.845, 3.075], [3.135, 3.75], [4.16, 4.38], [4.44, 4.835], [4.895, 5.4], [5.46, 5.745], [5.805, 6.035], [6.095, 6.655], [6.715, 7.055], [7.115, 7.51], [7.57, 7.8], [7.86, 8.42], [8.83, 9.17], [9.23, 9.57], [9.63, 9.86], [9.92, 10.425], [10.485, 10.715], [10.775, 11.06], [11.12, 11.405], [11.465, 12.19], [12.4, 12.63], [12.69, 13.195], [13.405, 13.635], [13.695, 14.145], [14.205, 14.435], [14.495, 14.945], [15.005, 15.455], [15.665, 15.895], [15.955, 16.185], [16.245, 16.53], [16.59, 16.82], [16.88, 17.33], [17.74, 17.96], [18.02, 18.25], [18.31, 18.54], [18.6, 18.995], [19.055, 19.285], [19.345, 20.07], [20.13, 20.36], [20.42, 21.035], [21.245, 21.475], [21.535, 22.095], [22.155, 22.385], [22.445, 23.005], [23.215, 23.445], [23.505, 24.23], [24.29, 24.905], [24.965, 25.185], [25.245, 25.475], [25.535, 26.26], [26.47, 26.755], [26.815, 27.265], [27.325, 27.545], [27.605, 28.22], [28.63, 29.025], [29.085, 29.48], [29.54, 29.99], [30.2, 30.485], [30.545, 30.775], [30.835, 31.12], [31.18, 31.905], [31.965, 32.195], [32.255, 32.485], [32.545, 33.105], [33.315, 33.655], [33.715, 34.165], [34.225, 34.455], [34.515, 34.855], [34.915, 35.145], [35.205, 35.765], [36.175, 36.405], [36.465, 36.915], [37.325, 37.61], [37.67, 38.065], [38.125, 38.74], [39.15, 39.38], [39.44, 39.78], [39.84, 40.125], [40.185, 40.525], [40.585, 40.925], [40.985, 41.215], [41.275, 41.505], [41.565, 41.96], [42.37, 42.875], [42.935, 43.33], [43.74, 44.245], [44.305, 44.755], [44.815, 45.045], [45.105, 45.335], [45.395, 46.12], [46.33, 46.67], [46.73, 46.96], [47.02, 47.525], [47.585, 48.145], [48.205, 48.71]]}, {"spk": "M", "t0": 49.42, "dur": 1.125, "words": [[0.0, 0.725], [0.785, 1.125]]}, {"spk": "D", "t0": 50.955, "dur": 1.25, "words": [[0.0, 0.395], [0.455, 0.74], [0.8, 1.25]]}, {"spk": "N", "t0": 52.615, "dur": 71.965, "words": [[0.0, 0.23], [0.29, 0.795], [0.855, 1.195], [1.255, 1.485], [1.545, 1.83], [1.89, 2.285], [2.345, 3.07], [3.28, 3.73], [4.14, 4.7], [4.76, 4.98], [5.04, 5.6], [5.66, 6.385], [6.445, 6.665], [6.725, 6.945], [7.005, 7.675], [7.735, 8.405], [8.815, 9.155], [9.215, 9.61], [9.67, 10.01], [10.07, 10.41], [10.47, 11.36], [11.57, 11.91], [11.97, 12.255], [12.315, 12.6], [12.66, 13.165], [13.225, 13.62], [13.68, 13.9], [13.96, 14.355], [14.565, 14.905], [14.965, 15.635], [16.045, 16.55], [16.61, 16.95], [17.01, 17.35], [17.41, 17.915], [17.975, 18.205], [18.265, 18.605], [18.665, 18.895], [18.955, 19.24], [19.3, 19.64], [19.7, 20.205], [20.615, 21.23], [21.29, 21.575], [21.635, 22.25], [22.31, 22.925], [23.335, 23.675], [23.735, 24.46], [24.87, 25.43], [25.49, 25.775], [25.835, 26.065], [26.125, 26.85], [26.91, 27.195], [27.255, 27.705], [28.115, 28.455], [28.515, 29.075], [29.285, 29.515], [29.575, 29.97], [30.03, 30.26], [30.32, 30.55], [30.61, 31.005], [31.215, 31.445], [31.505, 31.735], [31.795, 32.19], [32.25, 32.47], [32.53, 32.925], [32.985, 33.49], [33.55, 34.0], [34.41, 34.63], [34.69, 35.085], [35.145, 35.375], [35.435, 35.83], [35.89, 36.175], [36.235, 36.74], [36.8, 37.47], [37.53, 37.76], [37.82, 38.38], [38.79, 39.295], [39.355, 39.75], [39.81, 40.03], [40.09, 40.815], [40.875, 41.16], [41.22, 41.45], [41.51, 42.015], [42.075, 42.69], [43.1, 43.385], [43.445, 44.005], [44.065, 44.295], [44.355, 44.585], [44.645, 45.04], [45.1, 45.715], [45.775, 46.005], [46.065, 46.515], [46.575, 47.135], [47.195, 47.415], [47.475, 47.705], [47.765, 48.49], [48.55, 49.0], [49.41, 49.75], [49.81, 50.04], [50.1, 50.66], [50.87, 51.485], [51.545, 51.775], [51.835, 52.065], [52.125, 52.63], [52.84, 53.125], [53.185, 53.525], [53.585, 53.87], [53.93, 54.435], [54.495, 54.78], [54.84, 55.235], [55.295, 55.855], [56.265, 56.55], [56.61, 56.84], [56.9, 57.295], [57.355, 57.64], [57.7, 57.93], [57.99, 58.33], [58.39, 58.895], [58.955, 59.35], [59.41, 60.08], [60.49, 60.885], [60.945, 61.23], [61.29, 61.575], [61.635, 62.36], [62.77, 63.165], [63.225, 63.455], [63.515, 64.02], [64.23, 64.625], [64.685, 64.915], [64.975, 65.645], [65.705, 66.32], [66.38, 66.6], [66.66, 67.0], [67.06, 67.565], [67.625, 67.855], [67.915, 68.365], [68.775, 69.06], [69.12, 69.515], [69.925, 70.145], [70.205, 70.435], [70.495, 70.89], [70.95, 71.345], [71.405, 71.965]]}, {"spk": "C", "t0": 124.99, "dur": 1.485, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 0.975], [1.035, 1.485]]}, {"spk": "O", "t0": 126.885, "dur": 3.095, "words": [[0.0, 0.615], [0.825, 1.275], [1.335, 1.675], [1.735, 2.24], [2.3, 2.585], [2.645, 3.095]]}, {"spk": "N", "t0": 130.39, "dur": 43.44, "words": [[0.0, 0.615], [0.675, 1.07], [1.13, 1.635], [1.695, 2.035], [2.245, 2.86], [3.07, 3.3], [3.36, 3.755], [3.815, 4.035], [4.095, 4.38], [4.44, 4.78], [4.84, 5.06], [5.12, 5.35], [5.41, 5.86], [5.92, 6.205], [6.265, 6.495], [6.555, 7.005], [7.415, 7.635], [7.695, 8.145], [8.205, 8.435], [8.495, 8.78], [8.84, 9.29], [9.35, 9.69], [9.75, 10.2], [10.41, 10.86], [10.92, 11.26], [11.32, 11.55], [11.61, 11.84], [11.9, 12.46], [12.87, 13.1], [13.16, 13.72], [13.78, 14.01], [14.07, 14.575], [14.785, 15.015], [15.075, 15.415], [15.475, 15.925], [15.985, 16.765], [16.975, 17.205], [17.265, 17.605], [17.665, 17.895], [17.955, 18.46], [18.52, 19.19], [19.6, 19.83], [19.89, 20.395], [20.455, 20.74], [20.8, 21.195], [21.255, 21.485], [21.545, 21.94], [22.0, 22.56], [22.97, 23.42], [23.48, 23.71], [23.77, 24.0], [24.06, 24.62], [24.68, 25.02], [25.08, 25.75], [25.81, 26.37], [26.78, 27.01], [27.07, 27.465], [27.525, 27.92], [27.98, 28.65], [28.71, 28.94], [29.0, 29.34], [29.4, 29.685], [29.745, 30.36], [30.77, 31.0], [31.06, 31.73], [31.79, 32.24], [32.3, 32.64], [32.7, 33.095], [33.155, 33.495], [33.705, 34.265], [34.325, 35.105], [35.165, 35.385], [35.445, 35.675], [35.735, 36.295], [36.505, 36.79], [36.85, 37.19], [37.25, 37.535], [37.595, 37.99], [38.05, 38.28], [38.34, 38.845], [38.905, 39.3], [39.36, 39.59], [39.65, 39.88], [39.94, 40.445], [40.655, 40.875], [40.935, 41.22], [41.28, 41.51], [41.57, 42.185], [42.245, 42.475], [42.535, 42.875], [42.935, 43.44]]}, {"spk": "M", "t0": 174.24, "dur": 2.105, "words": [[0.0, 0.285], [0.345, 0.685], [0.745, 1.305], [1.365, 1.705], [1.765, 2.105]]}, {"spk": "R", "t0": 176.755, "dur": 1.015, "words": [[0.0, 0.505], [0.565, 1.015]]}, {"spk": "N", "t0": 178.18, "dur": 33.615, "words": [[0.0, 0.34], [0.4, 1.07], [1.28, 1.73], [1.79, 2.02], [2.08, 2.365], [2.425, 2.655], [2.715, 3.0], [3.06, 3.565], [3.625, 3.855], [3.915, 4.145], [4.205, 4.6], [4.81, 5.15], [5.21, 5.495], [5.555, 5.785], [5.845, 6.295], [6.355, 6.75], [6.81, 7.26], [7.32, 7.825], [7.885, 8.115], [8.175, 8.735], [8.795, 9.025], [9.085, 9.645], [10.055, 10.45], [10.51, 11.015], [11.075, 11.525], [11.585, 12.145], [12.355, 12.915], [12.975, 13.205], [13.265, 13.935], [13.995, 14.72], [14.78, 15.01], [15.07, 15.3], [15.36, 16.25], [16.66, 16.89], [16.95, 17.235], [17.295, 17.525], [17.585, 18.035], [18.095, 18.325], [18.385, 19.055], [19.465, 19.805], [19.865, 20.37], [20.43, 20.65], [20.71, 20.94], [21.0, 21.395], [21.455, 21.74], [21.8, 22.085], [22.145, 22.375], [22.435, 22.94], [23.0, 23.23], [23.29, 23.795], [23.855, 24.305], [24.365, 24.76], [24.97, 25.255], [25.315, 25.82], [25.88, 26.275], [26.335, 26.84], [27.25, 27.47], [27.53, 27.87], [27.93, 28.215], [28.275, 28.505], [28.565, 29.18], [29.24, 29.58], [29.79, 30.02], [30.08, 30.365], [30.425, 31.04], [31.25, 31.48], [31.54, 32.1], [32.16, 32.83], [32.89, 33.615]]}, {"spk": "S", "t0": 212.205, "dur": 2.125, "words": [[0.0, 0.23], [0.29, 0.52], [0.58, 0.865], [1.275, 1.67], [1.73, 2.125]]}, {"spk": "N", "t0": 214.74, "dur": 51.12, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.195], [1.255, 1.485], [1.545, 2.05], [2.11, 2.33], [2.39, 2.84], [2.9, 3.295], [3.705, 3.935], [3.995, 4.83], [4.89, 5.285], [5.345, 5.565], [5.625, 5.855], [5.915, 6.42], [6.48, 6.7], [6.76, 7.045], [7.105, 7.445], [7.505, 8.01], [8.42, 8.64], [8.7, 9.095], [9.155, 9.66], [9.72, 10.5], [10.71, 10.995], [11.055, 11.78], [11.84, 12.07], [12.13, 12.36], [12.42, 12.925], [12.985, 13.435], [13.495, 13.715], [13.775, 14.28], [14.69, 15.195], [15.255, 15.815], [15.875, 16.545], [16.605, 16.825], [16.885, 17.28], [17.34, 17.79], [17.85, 18.07], [18.13, 18.36], [18.42, 18.815], [19.025, 19.585], [19.645, 19.93], [19.99, 20.495], [20.555, 21.005], [21.065, 21.46], [21.52, 22.135], [22.345, 22.85], [22.91, 23.415], [23.625, 24.13], [24.19, 24.41], [24.47, 25.14], [25.55, 25.78], [25.84, 26.18], [26.24, 26.47], [26.53, 26.98], [27.04, 27.27], [27.33, 27.78], [27.84, 28.345], [28.405, 28.635], [28.695, 29.035], [29.095, 29.49], [29.55, 29.77], [29.83, 30.06], [30.12, 30.515], [30.575, 31.3], [31.71, 32.05], [32.11, 32.56], [32.77, 33.22], [33.28, 33.5], [33.56, 34.01], [34.07, 34.3], [34.36, 35.03], [35.44, 35.66], [35.72, 35.95], [36.01, 36.35], [36.41, 37.025], [37.085, 37.315], [37.375, 37.715], [37.775, 38.17], [38.58, 38.81], [38.87, 39.375], [39.585, 40.145], [40.355, 40.75], [40.81, 41.095], [41.155, 41.385], [41.445, 41.84], [41.9, 42.405], [42.615, 42.9], [42.96, 43.355], [43.415, 44.14], [44.35, 44.635], [44.695, 45.145], [45.205, 45.49], [45.55, 45.78], [45.84, 46.4], [46.61, 46.83], [46.89, 47.175], [47.235, 47.685], [47.745, 47.965], [48.025, 48.805], [49.015, 49.355], [49.415, 49.7], [49.76, 50.155], [50.215, 50.61], [50.67, 51.12]]}, {"spk": "E", "t0": 266.27, "dur": 5.365, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.03], [1.09, 1.32], [1.38, 1.665], [1.725, 2.395], [2.805, 3.035], [3.095, 3.435], [3.495, 3.78], [3.84, 4.07], [4.13, 4.525], [4.585, 5.365]]}, {"spk": "N", "t0": 272.045, "dur": 42.955, "words": [[0.0, 0.34], [0.4, 0.74], [0.8, 1.36], [1.42, 1.815], [1.875, 2.105], [2.165, 2.56], [2.97, 3.475], [3.535, 4.095], [4.305, 4.535], [4.595, 4.99], [5.05, 5.555], [5.615, 6.01], [6.07, 6.29], [6.35, 6.635], [6.695, 7.2], [7.26, 7.545], [7.605, 8.0], [8.06, 8.51], [8.57, 8.91], [8.97, 9.53], [9.74, 10.19], [10.25, 10.535], [10.595, 11.1], [11.16, 11.775], [11.985, 12.215], [12.275, 12.725], [12.785, 13.18], [13.59, 14.04], [14.1, 14.33], [14.39, 15.005], [15.215, 15.5], [15.56, 15.955], [16.015, 16.575], [16.985, 17.205], [17.265, 17.825], [17.885, 18.17], [18.23, 18.57], [18.63, 19.08], [19.14, 19.48], [19.54, 19.825], [19.885, 20.555], [20.765, 20.985], [21.045, 21.33], [21.39, 21.62], [21.68, 22.075], [22.135, 22.53], [22.59, 22.985], [23.045, 23.495], [23.555, 24.06], [24.47, 24.865], [24.925, 25.155], [25.215, 25.61], [25.67, 25.89], [25.95, 26.4], [26.81, 27.205], [27.265, 27.605], [27.665, 27.95], [28.01, 28.735], [28.795, 29.355], [29.765, 29.985], [30.045, 30.275], [30.335, 31.005], [31.065, 31.515], [31.575, 32.135], [32.195, 32.48], [32.54, 32.935], [32.995, 33.39], [33.45, 33.735], [33.795, 34.41], [34.82, 35.49], [35.9, 36.12], [36.18, 36.465], [36.525, 36.92], [36.98, 37.265], [37.325, 37.775], [37.835, 38.055], [38.115, 38.455], [38.515, 38.745], [38.805, 39.2], [39.61, 40.17], [40.23, 40.57], [40.63, 40.915], [40.975, 41.59], [41.65, 42.1], [42.16, 42.39], [42.45, 42.955]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "26 FEB 2017", "dur": 9.08, "v": 0, "t_ini": 0, "dur_tot": 9.08}, {"t": 4.54, "n": "gancho", "hora": "26 FEB 2017", "dur": 9.08, "v": 1, "t_ini": 0, "dur_tot": 9.08}, {"t": 9.08, "n": "exterior", "cab": ["ALERCE, PUERTO MONTT", "CHILE · FEBRERO 2017"], "dur": 19.8, "v": 0, "t_ini": 9.08, "dur_tot": 19.8}, {"t": 14.03, "n": "exterior", "dur": 19.8, "v": 1, "t_ini": 9.08, "dur_tot": 19.8}, {"t": 18.98, "n": "exterior", "dur": 19.8, "v": 2, "t_ini": 9.08, "dur_tot": 19.8}, {"t": 23.93, "n": "exterior", "dur": 19.8, "v": 3, "t_ini": 9.08, "dur_tot": 19.8}, {"t": 28.88, "n": "diego2", "hora": "08 FEB 2017", "dur": 10.81, "v": 0, "t_ini": 28.88, "dur_tot": 10.81}, {"t": 34.285, "n": "diego2", "hora": "08 FEB 2017", "dur": 10.81, "v": 1, "t_ini": 28.88, "dur_tot": 10.81}, {"t": 39.69, "n": "vaso", "hora": "08 FEB 2017", "dur": 4.865, "v": 0, "t_ini": 39.69, "dur_tot": 4.865}, {"t": 44.555, "n": "techo", "hora": "3:07 AM", "dur": 4.665, "v": 0, "t_ini": 44.555, "dur_tot": 4.665}, {"t": 49.22, "n": "mujer_habla", "dur": 1.635, "v": 0, "t_ini": 49.22, "dur_tot": 1.635}, {"t": 50.855, "n": "diego_habla", "dur": 1.66, "v": 0, "t_ini": 50.855, "dur_tot": 1.66}, {"t": 52.515, "n": "rezo", "dur": 16.095, "v": 0, "t_ini": 52.515, "dur_tot": 16.095}, {"t": 57.88, "n": "rezo", "dur": 16.095, "v": 1, "t_ini": 52.515, "dur_tot": 16.095}, {"t": 63.245, "n": "rezo", "dur": 16.095, "v": 2, "t_ini": 52.515, "dur_tot": 16.095}, {"t": 68.61, "n": "quemado", "dur": 12.07, "v": 0, "t_ini": 68.61, "dur_tot": 12.07}, {"t": 74.645, "n": "quemado", "dur": 12.07, "v": 1, "t_ini": 68.61, "dur_tot": 12.07}, {"t": 80.68, "n": "juan", "dur": 6.575, "v": 0, "t_ini": 80.68, "dur_tot": 6.575}, {"t": 87.255, "n": "domingo", "hora": "26 FEB 2017", "dur": 5.4, "v": 0, "t_ini": 87.255, "dur_tot": 5.4}, {"t": 92.655, "n": "patrulla", "hora": "26 FEB 2017", "dur": 10.78, "v": 0, "t_ini": 92.655, "dur_tot": 10.78}, {"t": 98.045, "n": "patrulla", "hora": "26 FEB 2017", "dur": 10.78, "v": 1, "t_ini": 92.655, "dur_tot": 10.78}, {"t": 103.435, "n": "vereda", "hora": "26 FEB 2017", "dur": 5.395, "v": 0, "t_ini": 103.435, "dur_tot": 5.395}, {"t": 108.83, "n": "entra", "hora": "26 FEB 2017", "dur": 6.505, "v": 0, "t_ini": 108.83, "dur_tot": 6.505}, {"t": 115.335, "n": "caen", "hora": "26 FEB 2017", "dur": 9.555, "v": 0, "t_ini": 115.335, "dur_tot": 9.555}, {"t": 120.112, "n": "caen", "hora": "26 FEB 2017", "dur": 9.555, "v": 1, "t_ini": 115.335, "dur_tot": 9.555}, {"t": 124.89, "n": "comp_habla", "dur": 1.895, "v": 0, "t_ini": 124.89, "dur_tot": 1.895}, {"t": 126.785, "n": "olav_habla", "dur": 3.505, "v": 0, "t_ini": 126.78500000000001, "dur_tot": 3.505}, {"t": 130.29, "n": "olav2", "dur": 7.745, "v": 0, "t_ini": 130.29, "dur_tot": 7.745}, {"t": 134.162, "n": "olav2", "dur": 7.745, "v": 1, "t_ini": 130.29, "dur_tot": 7.745}, {"t": 138.035, "n": "cuchillo", "hora": "26 FEB 2017", "dur": 11.905, "v": 0, "t_ini": 138.035, "dur_tot": 11.905}, {"t": 143.987, "n": "cuchillo", "hora": "26 FEB 2017", "dur": 11.905, "v": 1, "t_ini": 138.035, "dur_tot": 11.905}, {"t": 149.94, "n": "olav2", "dur": 3.37, "v": 0, "t_ini": 149.94, "dur_tot": 3.37}, {"t": 153.31, "n": "vecinos", "hora": "26 FEB 2017", "dur": 8.09, "v": 0, "t_ini": 153.31, "dur_tot": 8.09}, {"t": 157.355, "n": "vecinos", "hora": "26 FEB 2017", "dur": 8.09, "v": 1, "t_ini": 153.31, "dur_tot": 8.09}, {"t": 161.4, "n": "olla", "hora": "26 FEB 2017", "dur": 12.74, "v": 0, "t_ini": 161.4, "dur_tot": 12.74}, {"t": 165.647, "n": "olla", "hora": "26 FEB 2017", "dur": 12.74, "v": 1, "t_ini": 161.4, "dur_tot": 12.74}, {"t": 169.893, "n": "olla", "hora": "26 FEB 2017", "dur": 12.74, "v": 2, "t_ini": 161.4, "dur_tot": 12.74}, {"t": 174.14, "n": "quema", "dur": 3.94, "v": 0, "t_ini": 174.14000000000001, "dur_tot": 3.94}, {"t": 178.08, "n": "sillon", "dur": 10.105, "v": 0, "t_ini": 178.08, "dur_tot": 10.105}, {"t": 183.133, "n": "sillon", "dur": 10.105, "v": 1, "t_ini": 178.08, "dur_tot": 10.105}, {"t": 188.185, "n": "arturo", "cab": ["ARTURO SÁNCHEZ", "DIRECTOR DE DESARROLLO COMUNITARIO"], "dur": 12.38, "v": 0, "t_ini": 188.185, "dur_tot": 12.38}, {"t": 194.375, "n": "arturo", "dur": 12.38, "v": 1, "t_ini": 188.185, "dur_tot": 12.38}, {"t": 200.565, "n": "cepillo", "dur": 6.13, "v": 0, "t_ini": 200.565, "dur_tot": 6.13}, {"t": 206.695, "n": "arturo", "dur": 5.41, "v": 0, "t_ini": 206.695, "dur_tot": 5.41}, {"t": 212.105, "n": "arturo_habla", "dur": 2.535, "v": 0, "t_ini": 212.10500000000002, "dur_tot": 2.535}, {"t": 214.64, "n": "sede", "hora": "26 FEB 2017", "dur": 9.205, "v": 0, "t_ini": 214.64000000000001, "dur_tot": 9.205}, {"t": 219.243, "n": "sede", "hora": "26 FEB 2017", "dur": 9.205, "v": 1, "t_ini": 214.64000000000001, "dur_tot": 9.205}, {"t": 223.845, "n": "exterior", "dur": 5.535, "v": 0, "t_ini": 223.845, "dur_tot": 5.535}, {"t": 229.38, "n": "vidente", "cab": ["VANESSA DAROCH", "VIDENTE"], "dur": 13.15, "v": 0, "t_ini": 229.38, "dur_tot": 13.15}, {"t": 233.763, "n": "vidente", "dur": 13.15, "v": 1, "t_ini": 229.38, "dur_tot": 13.15}, {"t": 238.147, "n": "vidente", "dur": 13.15, "v": 2, "t_ini": 229.38, "dur_tot": 13.15}, {"t": 242.53, "n": "memes", "hora": "MARZO 2017", "dur": 11.03, "v": 0, "t_ini": 242.53, "dur_tot": 11.03}, {"t": 248.045, "n": "memes", "hora": "MARZO 2017", "dur": 11.03, "v": 1, "t_ini": 242.53, "dur_tot": 11.03}, {"t": 253.56, "n": "olav_triste", "dur": 12.61, "v": 0, "t_ini": 253.56, "dur_tot": 12.61}, {"t": 257.763, "n": "olav_triste", "dur": 12.61, "v": 1, "t_ini": 253.56, "dur_tot": 12.61}, {"t": 261.967, "n": "olav_triste", "dur": 12.61, "v": 2, "t_ini": 253.56, "dur_tot": 12.61}, {"t": 266.17, "n": "cecilia", "cab": ["CECILIA CÁRDENAS", "ESPOSA DEL CABO"], "dur": 5.775, "v": 0, "t_ini": 266.16999999999996, "dur_tot": 5.775}, {"t": 271.945, "n": "giro", "dur": 17.315, "v": 0, "t_ini": 271.945, "dur_tot": 17.315}, {"t": 277.717, "n": "giro", "dur": 17.315, "v": 1, "t_ini": 271.945, "dur_tot": 17.315}, {"t": 283.488, "n": "giro", "dur": 17.315, "v": 2, "t_ini": 271.945, "dur_tot": 17.315}, {"t": 289.26, "n": "revista", "hora": "MARZO 2017", "dur": 7.205, "v": 0, "t_ini": 289.26, "dur_tot": 7.205}, {"t": 296.465, "n": "final", "dur": 10.35, "v": 0, "t_ini": 296.465, "dur_tot": 10.35}, {"t": 301.64, "n": "final", "dur": 10.35, "v": 1, "t_ini": 296.465, "dur_tot": 10.35}, {"t": 306.815, "n": "pregunta", "dur": 4.79, "v": 0, "t_ini": 306.815, "dur_tot": 4.79}, {"t": 311.605, "n": "exterior", "dur": 4.895, "v": 0, "t_ini": 311.605, "dur_tot": 4.895}], "subs": [{"t0": 0.3, "t1": 1.775, "txt": "UN CARABINERO ENTRÓ", "key": "CARABINERO"}, {"t0": 1.775, "t1": 2.8, "txt": "A UNA CASA", "key": ""}, {"t0": 2.8, "t1": 4.46, "txt": "POR UN INCENDIO…", "key": "INCENDIO"}, {"t0": 4.46, "t1": 5.76, "txt": "Y SALIÓ JURANDO", "key": "JURANDO"}, {"t0": 5.76, "t1": 7.015, "txt": "QUE UN CUCHILLO", "key": "CUCHILLO"}, {"t0": 7.015, "t1": 8.16, "txt": "VOLÓ HACIA SU", "key": "HACIA"}, {"t0": 8.16, "t1": 9.13, "txt": "ESPALDA.", "key": "ESPALDA"}, {"t0": 9.13, "t1": 10.22, "txt": "ESTO PASÓ EN", "key": ""}, {"t0": 10.22, "t1": 11.42, "txt": "FEBRERO DE DOS", "key": "FEBRERO"}, {"t0": 11.42, "t1": 12.7, "txt": "MIL DIECISIETE,", "key": "DIECISIETE"}, {"t0": 12.7, "t1": 13.705, "txt": "EN ALERCE,", "key": "ALERCE"}, {"t0": 13.705, "t1": 14.795, "txt": "UN SECTOR DE", "key": "SECTOR"}, {"t0": 14.795, "t1": 15.965, "txt": "PUERTO MONTT,", "key": "PUERTO"}, {"t0": 15.965, "t1": 16.89, "txt": "EN EL SUR", "key": ""}, {"t0": 16.89, "t1": 18.04, "txt": "DE CHILE.", "key": "CHILE"}, {"t0": 18.04, "t1": 18.9, "txt": "Y NO LO", "key": ""}, {"t0": 18.9, "t1": 20.43, "txt": "CONTÓ UN DESCONOCIDO", "key": "DESCONOCIDO"}, {"t0": 20.43, "t1": 21.545, "txt": "EN INTERNET:", "key": "INTERNET"}, {"t0": 21.545, "t1": 22.745, "txt": "LO CONTARON UN", "key": "CONTARON"}, {"t0": 22.745, "t1": 23.515, "txt": "POLICÍA,", "key": "POLICÍA"}, {"t0": 23.515, "t1": 25.265, "txt": "UN FUNCIONARIO MUNICIPAL", "key": "FUNCIONARIO"}, {"t0": 25.265, "t1": 26.77, "txt": "Y UN PERIODISTA,", "key": "PERIODISTA"}, {"t0": 26.77, "t1": 27.905, "txt": "CON NOMBRE Y", "key": "NOMBRE"}, {"t0": 27.905, "t1": 28.93, "txt": "APELLIDO.", "key": "APELLIDO"}, {"t0": 28.93, "t1": 30.5, "txt": "SEGÚN CONTÓ DIEGO,", "key": "SEGÚN"}, {"t0": 30.5, "t1": 31.48, "txt": "UNO DE LOS", "key": ""}, {"t0": 31.48, "t1": 32.845, "txt": "INTEGRANTES DE LA", "key": "INTEGRANTES"}, {"t0": 32.845, "t1": 33.615, "txt": "FAMILIA,", "key": "FAMILIA"}, {"t0": 33.615, "t1": 34.815, "txt": "TODO EMPEZÓ EL", "key": "EMPEZÓ"}, {"t0": 34.815, "t1": 36.475, "txt": "OCHO DE FEBRERO.", "key": "FEBRERO"}, {"t0": 36.475, "t1": 37.625, "txt": "DE NOCHE.", "key": "NOCHE"}, {"t0": 37.625, "t1": 39.45, "txt": "CON COSAS PEQUEÑAS.", "key": "PEQUEÑAS"}, {"t0": 39.45, "t1": 40.485, "txt": "UN VASO QUE", "key": ""}, {"t0": 40.485, "t1": 41.575, "txt": "CAÍA SOLO DE", "key": ""}, {"t0": 41.575, "t1": 42.67, "txt": "LA MESA.", "key": ""}, {"t0": 42.67, "t1": 44.04, "txt": "DESPUÉS OTRO.", "key": "DESPUÉS"}, {"t0": 44.04, "t1": 45.405, "txt": "DESPUÉS RUIDOS EN", "key": "DESPUÉS"}, {"t0": 45.405, "t1": 46.63, "txt": "EL ENTRETECHO,", "key": "ENTRETECHO"}, {"t0": 46.63, "t1": 47.885, "txt": "COMO SI ALGUIEN", "key": "ALGUIEN"}, {"t0": 47.885, "t1": 49.42, "txt": "CAMINARA ARRIBA.", "key": "CAMINARA"}, {"t0": 49.42, "t1": 50.955, "txt": "—¿ESCUCHASTE ESO?", "key": "ESCUCHASTE"}, {"t0": 50.955, "t1": 52.615, "txt": "—VIENE DEL TECHO.", "key": "VIENE"}, {"t0": 52.615, "t1": 53.87, "txt": "LA FAMILIA HIZO", "key": "FAMILIA"}, {"t0": 53.87, "t1": 54.96, "txt": "LO QUE HARÍA", "key": "HARÍA"}, {"t0": 54.96, "t1": 55.895, "txt": "CUALQUIERA:", "key": "CUALQUIERA"}, {"t0": 55.895, "t1": 56.755, "txt": "REZAR.", "key": "REZAR"}, {"t0": 56.755, "t1": 58.275, "txt": "LLAMARON A PASTORES", "key": "LLAMARON"}, {"t0": 58.275, "t1": 59.62, "txt": "EVANGÉLICOS Y A", "key": "EVANGÉLICOS"}, {"t0": 59.62, "t1": 61.43, "txt": "SACERDOTES CATÓLICOS.", "key": "SACERDOTES"}, {"t0": 61.43, "t1": 62.685, "txt": "PERO DIEGO DIJO", "key": "DIEGO"}, {"t0": 62.685, "t1": 64.185, "txt": "ALGO ESCALOFRIANTE:", "key": "ESCALOFRIANTE"}, {"t0": 64.185, "t1": 65.275, "txt": "CADA VEZ QUE", "key": ""}, {"t0": 65.275, "t1": 66.575, "txt": "ALGUIEN VENÍA A", "key": "ALGUIEN"}, {"t0": 66.575, "t1": 67.18, "txt": "ORAR,", "key": ""}, {"t0": 67.18, "t1": 68.66, "txt": "TODO EMPEORABA.", "key": "EMPEORABA"}, {"t0": 68.66, "t1": 70.025, "txt": "DURANTE CASI TRES", "key": "DURANTE"}, {"t0": 70.025, "t1": 71.28, "txt": "SEMANAS LA CASA", "key": "SEMANAS"}, {"t0": 71.28, "t1": 72.315, "txt": "NO LOS DEJÓ", "key": ""}, {"t0": 72.315, "t1": 73.23, "txt": "DORMIR.", "key": "DORMIR"}, {"t0": 73.23, "t1": 74.925, "txt": "COLCHONES QUE APARECÍAN", "key": "COLCHONES"}, {"t0": 74.925, "t1": 75.95, "txt": "QUEMADOS.", "key": "QUEMADOS"}, {"t0": 75.95, "t1": 77.485, "txt": "ROPA CHAMUSCADA.", "key": "CHAMUSCADA"}, {"t0": 77.485, "t1": 78.74, "txt": "LÁMPARAS QUE SE", "key": "LÁMPARAS"}, {"t0": 78.74, "t1": 80.73, "txt": "DESPRENDÍAN DEL TECHO.", "key": "DESPRENDÍAN"}, {"t0": 80.73, "t1": 81.9, "txt": "JUAN INSULZA,", "key": "INSULZA"}, {"t0": 81.9, "t1": 82.935, "txt": "EL DUEÑO DE", "key": "DUEÑO"}, {"t0": 82.935, "t1": 83.83, "txt": "LA CASA,", "key": ""}, {"t0": 83.83, "t1": 84.865, "txt": "YA NO SABÍA", "key": "SABÍA"}, {"t0": 84.865, "t1": 86.165, "txt": "A QUIÉN PEDIRLE", "key": "PEDIRLE"}, {"t0": 86.165, "t1": 87.025, "txt": "AYUDA.", "key": "AYUDA"}, {"t0": 87.025, "t1": 88.05, "txt": "Y LLEGÓ LA", "key": "LLEGÓ"}, {"t0": 88.05, "t1": 89.415, "txt": "NOCHE DEL DOMINGO", "key": "DOMINGO"}, {"t0": 89.415, "t1": 91.405, "txt": "VEINTISÉIS DE FEBRERO.", "key": "VEINTISÉIS"}, {"t0": 91.405, "t1": 92.705, "txt": "ALGUIEN LLAMÓ A", "key": "ALGUIEN"}, {"t0": 92.705, "t1": 94.125, "txt": "CARABINEROS POR UN", "key": "CARABINEROS"}, {"t0": 94.125, "t1": 95.715, "txt": "POSIBLE INCENDIO.", "key": "INCENDIO"}, {"t0": 95.715, "t1": 96.97, "txt": "LOS POLICÍAS DE", "key": "POLICÍAS"}, {"t0": 96.97, "t1": 98.39, "txt": "LA SEXTA COMISARÍA", "key": "COMISARÍA"}, {"t0": 98.39, "t1": 99.81, "txt": "DE ALERCE LLEGARON", "key": "LLEGARON"}, {"t0": 99.81, "t1": 101.165, "txt": "Y NO ENCONTRARON", "key": "ENCONTRARON"}, {"t0": 101.165, "t1": 102.025, "txt": "FUEGO.", "key": "FUEGO"}, {"t0": 102.025, "t1": 103.485, "txt": "PERO LA FAMILIA,", "key": "FAMILIA"}, {"t0": 103.485, "t1": 104.74, "txt": "TEMBLANDO EN LA", "key": "TEMBLANDO"}, {"t0": 104.74, "t1": 105.455, "txt": "VEREDA,", "key": "VEREDA"}, {"t0": 105.455, "t1": 106.545, "txt": "LES DIJO QUE", "key": ""}, {"t0": 106.545, "t1": 107.91, "txt": "ADENTRO LAS COSAS", "key": "ADENTRO"}, {"t0": 107.91, "t1": 108.88, "txt": "VOLABAN.", "key": "VOLABAN"}, {"t0": 108.88, "t1": 109.97, "txt": "UNO DE ELLOS", "key": "ELLOS"}, {"t0": 109.97, "t1": 111.005, "txt": "ERA EL CABO", "key": ""}, {"t0": 111.005, "t1": 113.105, "txt": "SEGUNDO BORIS OLAVARRÍA.", "key": "OLAVARRÍA"}, {"t0": 113.105, "t1": 114.25, "txt": "ENTRÓ CON SUS", "key": "ENTRÓ"}, {"t0": 114.25, "t1": 115.385, "txt": "COMPAÑEROS.", "key": "COMPAÑEROS"}, {"t0": 115.385, "t1": 116.845, "txt": "SEGÚN SU RELATO,", "key": "RELATO"}, {"t0": 116.845, "t1": 118.32, "txt": "DESDE EL ENTRETECHO", "key": "ENTRETECHO"}, {"t0": 118.32, "t1": 119.675, "txt": "EMPEZARON A CAER", "key": "EMPEZARON"}, {"t0": 119.675, "t1": 121.39, "txt": "OBJETOS DE GOLPE.", "key": "OBJETOS"}, {"t0": 121.39, "t1": 122.54, "txt": "VIO HUMO.", "key": ""}, {"t0": 122.54, "t1": 123.565, "txt": "Y NO HABÍA", "key": "HABÍA"}, {"t0": 123.565, "t1": 124.99, "txt": "NADIE ADENTRO.", "key": "ADENTRO"}, {"t0": 124.99, "t1": 126.025, "txt": "—AQUÍ NO HAY", "key": ""}, {"t0": 126.025, "t1": 126.885, "txt": "NADIE.", "key": "NADIE"}, {"t0": 126.885, "t1": 127.71, "txt": "—ENTONCES,", "key": "ENTONCES"}, {"t0": 127.71, "t1": 129.185, "txt": "¿QUIÉN ESTÁ TIRANDO", "key": "TIRANDO"}, {"t0": 129.185, "t1": 130.39, "txt": "LAS COSAS?", "key": "COSAS"}, {"t0": 130.39, "t1": 132.085, "txt": "OLAVARRÍA CONTÓ DESPUÉS", "key": "OLAVARRÍA"}, {"t0": 132.085, "t1": 132.635, "txt": "QUE,", "key": ""}, {"t0": 132.635, "t1": 133.46, "txt": "NERVIOSO,", "key": "NERVIOSO"}, {"t0": 133.46, "t1": 134.485, "txt": "LE HABLÓ A", "key": "HABLÓ"}, {"t0": 134.485, "t1": 135.51, "txt": "ESA COSA Y", "key": ""}, {"t0": 135.51, "t1": 136.655, "txt": "LE ORDENÓ QUE", "key": "ORDENÓ"}, {"t0": 136.655, "t1": 137.805, "txt": "SE FUERA.", "key": "FUERA"}, {"t0": 137.805, "t1": 138.885, "txt": "Y CUANDO SE", "key": "CUANDO"}, {"t0": 138.885, "t1": 140.14, "txt": "DIO VUELTA PARA", "key": "VUELTA"}, {"t0": 140.14, "t1": 140.8, "txt": "SALIR,", "key": "SALIR"}, {"t0": 140.8, "t1": 142.0, "txt": "SINTIÓ ALGO EN", "key": "SINTIÓ"}, {"t0": 142.0, "t1": 143.26, "txt": "LA ESPALDA.", "key": "ESPALDA"}, {"t0": 143.26, "t1": 144.46, "txt": "UN CUCHILLO DE", "key": "CUCHILLO"}, {"t0": 144.46, "t1": 145.175, "txt": "COCINA,", "key": "COCINA"}, {"t0": 145.175, "t1": 146.375, "txt": "DE UNOS QUINCE", "key": "QUINCE"}, {"t0": 146.375, "t1": 147.365, "txt": "CENTÍMETROS,", "key": "CENTÍMETROS"}, {"t0": 147.365, "t1": 148.345, "txt": "LE ROZÓ EL", "key": ""}, {"t0": 148.345, "t1": 149.99, "txt": "CHALECO ANTIBALAS.", "key": "ANTIBALAS"}, {"t0": 149.99, "t1": 151.19, "txt": "ÉL ASEGURÓ QUE", "key": "ASEGURÓ"}, {"t0": 151.19, "t1": 152.39, "txt": "NADIE LO HABÍA", "key": "NADIE"}, {"t0": 152.39, "t1": 153.36, "txt": "LANZADO.", "key": "LANZADO"}, {"t0": 153.36, "t1": 154.45, "txt": "AFUERA YA SE", "key": "AFUERA"}, {"t0": 154.45, "t1": 156.2, "txt": "JUNTABAN UNOS DOSCIENTOS", "key": "DOSCIENTOS"}, {"t0": 156.2, "t1": 157.17, "txt": "VECINOS.", "key": "VECINOS"}, {"t0": 157.17, "t1": 158.37, "txt": "UN MEDIO LOCAL", "key": "MEDIO"}, {"t0": 158.37, "t1": 159.79, "txt": "TRANSMITÍA EN VIVO", "key": "TRANSMITÍA"}, {"t0": 159.79, "t1": 161.16, "txt": "POR FACEBOOK.", "key": "FACEBOOK"}, {"t0": 161.16, "t1": 162.69, "txt": "EL PERIODISTA ALEXIS", "key": "PERIODISTA"}, {"t0": 162.69, "t1": 164.095, "txt": "RUIZ CONTÓ QUE,", "key": "CONTÓ"}, {"t0": 164.095, "t1": 165.835, "txt": "MIENTRAS ENTREVISTABA A", "key": "ENTREVISTABA"}, {"t0": 165.835, "t1": 166.895, "txt": "LA FAMILIA,", "key": "FAMILIA"}, {"t0": 166.895, "t1": 167.985, "txt": "UNA OLLA CON", "key": ""}, {"t0": 167.985, "t1": 169.295, "txt": "PAPAS SE PRENDIÓ", "key": "PRENDIÓ"}, {"t0": 169.295, "t1": 170.33, "txt": "FUEGO EN LA", "key": "FUEGO"}, {"t0": 170.33, "t1": 171.045, "txt": "COCINA,", "key": "COCINA"}, {"t0": 171.045, "t1": 171.96, "txt": "Y QUE UN", "key": ""}, {"t0": 171.96, "t1": 173.325, "txt": "UTENSILIO LE CAYÓ", "key": "UTENSILIO"}, {"t0": 173.325, "t1": 174.24, "txt": "ENCIMA.", "key": "ENCIMA"}, {"t0": 174.24, "t1": 175.605, "txt": "—¡SE ESTÁ QUEMANDO", "key": "QUEMANDO"}, {"t0": 175.605, "t1": 176.755, "txt": "OTRA VEZ!", "key": ""}, {"t0": 176.755, "t1": 178.18, "txt": "—¡SALGAN TODOS!", "key": "SALGAN"}, {"t0": 178.18, "t1": 179.46, "txt": "ALEX RODRÍGUEZ,", "key": "RODRÍGUEZ"}, {"t0": 179.46, "t1": 180.605, "txt": "PAREJA DE UNA", "key": "PAREJA"}, {"t0": 180.605, "t1": 181.805, "txt": "DE LAS MUJERES", "key": "MUJERES"}, {"t0": 181.805, "t1": 182.99, "txt": "DE LA CASA,", "key": ""}, {"t0": 182.99, "t1": 184.025, "txt": "DIJO QUE EL", "key": ""}, {"t0": 184.025, "t1": 185.5, "txt": "SILLÓN DONDE ESTABA", "key": "SILLÓN"}, {"t0": 185.5, "t1": 186.975, "txt": "SENTADO SE ENCENDIÓ", "key": "ENCENDIÓ"}, {"t0": 186.975, "t1": 188.235, "txt": "DE REPENTE.", "key": "REPENTE"}, {"t0": 188.235, "t1": 189.765, "txt": "LLEGÓ TAMBIÉN ARTURO", "key": "TAMBIÉN"}, {"t0": 189.765, "t1": 190.535, "txt": "SÁNCHEZ,", "key": "SÁNCHEZ"}, {"t0": 190.535, "t1": 192.175, "txt": "DIRECTOR DE DESARROLLO", "key": "DESARROLLO"}, {"t0": 192.175, "t1": 193.54, "txt": "COMUNITARIO DE LA", "key": "COMUNITARIO"}, {"t0": 193.54, "t1": 194.84, "txt": "MUNICIPALIDAD.", "key": "MUNICIPALIDAD"}, {"t0": 194.84, "t1": 195.765, "txt": "NO ERA UN", "key": ""}, {"t0": 195.765, "t1": 197.645, "txt": "HOMBRE DE FANTASMAS.", "key": "FANTASMAS"}, {"t0": 197.645, "t1": 198.89, "txt": "PERO DECLARÓ A", "key": "DECLARÓ"}, {"t0": 198.89, "t1": 199.98, "txt": "LA RADIO QUE", "key": "RADIO"}, {"t0": 199.98, "t1": 201.18, "txt": "VIO UN CEPILLO", "key": "CEPILLO"}, {"t0": 201.18, "t1": 202.545, "txt": "DE DIENTES SALTAR", "key": "DIENTES"}, {"t0": 202.545, "t1": 203.15, "txt": "SOLO,", "key": ""}, {"t0": 203.15, "t1": 204.515, "txt": "SIN NINGUNA CAUSA", "key": "NINGUNA"}, {"t0": 204.515, "t1": 205.43, "txt": "LÓGICA.", "key": "LÓGICA"}, {"t0": 205.43, "t1": 206.455, "txt": "Y DIJO QUE", "key": ""}, {"t0": 206.455, "t1": 207.97, "txt": "LA SITUACIÓN ERA,", "key": "SITUACIÓN"}, {"t0": 207.97, "t1": 209.43, "txt": "EN SUS PALABRAS,", "key": "PALABRAS"}, {"t0": 209.43, "t1": 211.07, "txt": "DE CARÁCTER TOTALMENTE", "key": "TOTALMENTE"}, {"t0": 211.07, "t1": 212.205, "txt": "PARANORMAL.", "key": "PARANORMAL"}, {"t0": 212.205, "t1": 213.48, "txt": "—YO LO VI.", "key": ""}, {"t0": 213.48, "t1": 214.74, "txt": "SALTÓ SOLO.", "key": "SALTÓ"}, {"t0": 214.74, "t1": 215.995, "txt": "ESA NOCHE NADIE", "key": "NOCHE"}, {"t0": 215.995, "t1": 217.13, "txt": "SE ATREVIÓ A", "key": "ATREVIÓ"}, {"t0": 217.13, "t1": 218.445, "txt": "DORMIR ALLÍ.", "key": "DORMIR"}, {"t0": 218.445, "t1": 220.085, "txt": "LA MUNICIPALIDAD LLEVÓ", "key": "MUNICIPALIDAD"}, {"t0": 220.085, "t1": 221.22, "txt": "A LA FAMILIA", "key": "FAMILIA"}, {"t0": 221.22, "t1": 222.245, "txt": "A UNA SEDE", "key": ""}, {"t0": 222.245, "t1": 223.16, "txt": "SOCIAL.", "key": "SOCIAL"}, {"t0": 223.16, "t1": 224.46, "txt": "Y SEGÚN FUENTES", "key": "FUENTES"}, {"t0": 224.46, "t1": 225.45, "txt": "MUNICIPALES,", "key": "MUNICIPALES"}, {"t0": 225.45, "t1": 226.87, "txt": "LOS CARABINEROS YA", "key": "CARABINEROS"}, {"t0": 226.87, "t1": 228.235, "txt": "NO QUERÍAN VOLVER", "key": "QUERÍAN"}, {"t0": 228.235, "t1": 229.43, "txt": "A ENTRAR.", "key": "ENTRAR"}, {"t0": 229.43, "t1": 231.345, "txt": "DESPUÉS VINIERON SACERDOTES", "key": "SACERDOTES"}, {"t0": 231.345, "t1": 232.59, "txt": "A REZAR FRENTE", "key": "FRENTE"}, {"t0": 232.59, "t1": 233.765, "txt": "A LA CASA,", "key": ""}, {"t0": 233.765, "t1": 235.295, "txt": "MIENTRAS UNA VIDENTE", "key": "MIENTRAS"}, {"t0": 235.295, "t1": 237.085, "txt": "TRAÍDA DESDE SANTIAGO,", "key": "SANTIAGO"}, {"t0": 237.085, "t1": 238.365, "txt": "VANESSA DAROCH,", "key": "VANESSA"}, {"t0": 238.365, "t1": 240.29, "txt": "ENTRABA A LIMPIARLA.", "key": "LIMPIARLA"}, {"t0": 240.29, "t1": 241.27, "txt": "LA CASA DE", "key": ""}, {"t0": 241.27, "t1": 242.58, "txt": "ALERCE SE VOLVIÓ", "key": "ALERCE"}, {"t0": 242.58, "t1": 243.835, "txt": "NOTICIA EN TODO", "key": "NOTICIA"}, {"t0": 243.835, "t1": 244.86, "txt": "CHILE Y EN", "key": "CHILE"}, {"t0": 244.86, "t1": 246.45, "txt": "MEDIO CONTINENTE.", "key": "CONTINENTE"}, {"t0": 246.45, "t1": 247.51, "txt": "HUBO MEMES,", "key": "MEMES"}, {"t0": 247.51, "t1": 248.81, "txt": "BURLAS Y VIDEOS", "key": "BURLAS"}, {"t0": 248.81, "t1": 250.18, "txt": "DE YOUTUBERS.", "key": "YOUTUBERS"}, {"t0": 250.18, "t1": 251.15, "txt": "Y EL CABO", "key": ""}, {"t0": 251.15, "t1": 252.515, "txt": "OLAVARRÍA LO PAGÓ", "key": "OLAVARRÍA"}, {"t0": 252.515, "t1": 253.32, "txt": "CARO.", "key": ""}, {"t0": 253.32, "t1": 254.325, "txt": "SU ESPOSA,", "key": "ESPOSA"}, {"t0": 254.325, "t1": 255.095, "txt": "CECILIA,", "key": "CECILIA"}, {"t0": 255.095, "t1": 256.185, "txt": "CONTÓ QUE NO", "key": "CONTÓ"}, {"t0": 256.185, "t1": 257.355, "txt": "PODÍA DORMIR,", "key": "DORMIR"}, {"t0": 257.355, "t1": 259.09, "txt": "QUE TENÍA PESADILLAS,", "key": "PESADILLAS"}, {"t0": 259.09, "t1": 260.29, "txt": "QUE SENTÍA QUE", "key": "SENTÍA"}, {"t0": 260.29, "t1": 261.35, "txt": "LO SEGUÍAN,", "key": "SEGUÍAN"}, {"t0": 261.35, "t1": 262.485, "txt": "Y QUE EMPEZÓ", "key": "EMPEZÓ"}, {"t0": 262.485, "t1": 263.755, "txt": "A PERSIGNARSE,", "key": "PERSIGNARSE"}, {"t0": 263.755, "t1": 264.955, "txt": "ALGO QUE ANTES", "key": "ANTES"}, {"t0": 264.955, "t1": 266.27, "txt": "NUNCA HACÍA.", "key": "NUNCA"}, {"t0": 266.27, "t1": 267.36, "txt": "—ME LLAMÓ CON", "key": "LLAMÓ"}, {"t0": 267.36, "t1": 269.075, "txt": "LA VOZ TEMBLANDO.", "key": "TEMBLANDO"}, {"t0": 269.075, "t1": 270.11, "txt": "ME DIJO QUE", "key": ""}, {"t0": 270.11, "t1": 272.045, "txt": "NO TENÍA EXPLICACIÓN.", "key": "EXPLICACIÓN"}, {"t0": 272.045, "t1": 273.465, "txt": "PERO ESTA HISTORIA", "key": "HISTORIA"}, {"t0": 273.465, "t1": 275.015, "txt": "TIENE UN GIRO.", "key": "TIENE"}, {"t0": 275.015, "t1": 276.35, "txt": "SEMANAS DESPUÉS,", "key": "SEMANAS"}, {"t0": 276.35, "t1": 277.66, "txt": "LA MISMA VIDENTE", "key": "VIDENTE"}, {"t0": 277.66, "t1": 278.74, "txt": "CONTÓ A UNA", "key": "CONTÓ"}, {"t0": 278.74, "t1": 280.105, "txt": "REVISTA QUE HABÍA", "key": "REVISTA"}, {"t0": 280.105, "t1": 281.785, "txt": "NOTADO ALGO EXTRAÑO:", "key": "EXTRAÑO"}, {"t0": 281.785, "t1": 283.205, "txt": "CUANDO LAS CÁMARAS", "key": "CÁMARAS"}, {"t0": 283.205, "t1": 284.03, "txt": "GRABABAN,", "key": "GRABABAN"}, {"t0": 284.03, "t1": 285.635, "txt": "NO PASABA NADA.", "key": "PASABA"}, {"t0": 285.635, "t1": 287.26, "txt": "CUANDO SE APAGABAN,", "key": "APAGABAN"}, {"t0": 287.26, "t1": 289.03, "txt": "LAS COSAS VOLABAN.", "key": "VOLABAN"}, {"t0": 289.03, "t1": 290.275, "txt": "Y CONCLUYÓ QUE", "key": "CONCLUYÓ"}, {"t0": 290.275, "t1": 291.585, "txt": "TODO HABRÍA SIDO", "key": "HABRÍA"}, {"t0": 291.585, "t1": 292.81, "txt": "UNA JUGARRETA,", "key": "JUGARRETA"}, {"t0": 292.81, "t1": 293.725, "txt": "Y QUE EL", "key": ""}, {"t0": 293.725, "t1": 295.09, "txt": "DUEÑO SABÍA QUIÉN", "key": "DUEÑO"}, {"t0": 295.09, "t1": 296.515, "txt": "ESTABA DETRÁS.", "key": "ESTABA"}, {"t0": 296.515, "t1": 297.715, "txt": "NUNCA SE ACUSÓ", "key": "NUNCA"}, {"t0": 297.715, "t1": 298.855, "txt": "A NADIE.", "key": "NADIE"}, {"t0": 298.855, "t1": 300.055, "txt": "NUNCA HUBO UNA", "key": "NUNCA"}, {"t0": 300.055, "t1": 301.81, "txt": "EXPLICACIÓN OFICIAL.", "key": "EXPLICACIÓN"}, {"t0": 301.81, "t1": 303.11, "txt": "Y EL CARABINERO", "key": "CARABINERO"}, {"t0": 303.11, "t1": 304.585, "txt": "SIGUIÓ DICIENDO QUE", "key": "DICIENDO"}, {"t0": 304.585, "t1": 305.84, "txt": "NADIE LANZÓ ESE", "key": "NADIE"}, {"t0": 305.84, "t1": 306.865, "txt": "CUCHILLO.", "key": "CUCHILLO"}, {"t0": 306.865, "t1": 307.945, "txt": "¿FANTASMA…", "key": "FANTASMA"}, {"t0": 307.945, "t1": 309.025, "txt": "O UNA BROMA", "key": "BROMA"}, {"t0": 309.025, "t1": 310.16, "txt": "QUE ASUSTÓ A", "key": "ASUSTÓ"}, {"t0": 310.16, "t1": 311.655, "txt": "TODO UN PAÍS?", "key": ""}, {"t0": 311.655, "t1": 313.02, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 313.02, "t1": 314.495, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 314.495, "t1": 315.15, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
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

  // ---------- T13: casa de Alerce, Puerto Montt (2017) ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const diego = personaje({ adulto: true, piel: '#d9a87e', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#3a5a7a', peinado: 'corto' });
  const mujer = personaje({ adulto: true, piel: '#d8a47c', pelo: '#1e140e', ojos: '#3a2a1a', ropa: '#8a3a4a', peinado: 'mono' });
  const juan = personaje({ adulto: true, piel: '#d4a078', pelo: '#9a948c', ojos: '#2a1a10', ropa: '#5a4a3a', peinado: 'corto', bigote: true });
  const olav = personaje({ adulto: true, piel: '#dcaa82', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#3c5a34', peinado: 'corto', gorra: true, liso: true });
  const comp = personaje({ adulto: true, piel: '#e0b28c', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#3c5a34', peinado: 'corto', gorra: true, liso: true, bigote: true });
  const alexis = personaje({ adulto: true, piel: '#e2b48e', pelo: '#3a2414', ojos: '#3a2a1a', ropa: '#2a2a30', peinado: 'corto', lentes: true });
  const arturo = personaje({ adulto: true, piel: '#e6b894', pelo: '#4a3a2e', ojos: '#2a1a10', ropa: '#2e3a52', peinado: 'corto', lentes: true, bigote: true });
  const cecilia = personaje({ adulto: true, piel: '#e4b48e', pelo: '#3a2416', ojos: '#4a2a14', ropa: '#6a5a8a', peinado: 'largo', liso: true });
  const vanessa = personaje({ adulto: true, piel: '#eec4a0', pelo: '#6a2a1a', ojos: '#2a4a3a', ropa: '#4a1a4a', peinado: 'largo', liso: true });
  const vec1 = personaje({ adulto: true, piel: '#d0a07a', pelo: '#2a1a10', ojos: '#2a1a10', ropa: '#7a6a3a', peinado: 'corto', liso: true });
  const vec2 = personaje({ adulto: true, piel: '#e0b090', pelo: '#3a2a1a', ojos: '#2a1a10', ropa: '#3a6a6a', peinado: 'mono', liso: true });
  const vec3 = personaje({ adulto: true, piel: '#c8946c', pelo: '#1a1010', ojos: '#2a1a10', ropa: '#6a2a2a', peinado: 'corto', liso: true });
  const todos = [diego, mujer, juan, olav, comp, alexis, arturo, cecilia, vanessa, vec1, vec2, vec3];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  // gorras verdes de Carabineros
  [olav, comp].forEach(p => p.cab.traverse(o => { if (o.material && o.material.color && o.material.color.getHexString() === '141a2e') o.material.color.set('#26371f');
    if (o.material && o.material.map && o.geometry && o.geometry.type === 'CylinderGeometry' && o.geometry.parameters.height < 0.05) { o.material.map = null; o.material.color = new THREE.Color('#d8c060'); o.material.needsUpdate = true; } }));
  const linterna = new THREE.SpotLight('#fff4d8', 0, 9, 0.3, 0.5, 1.5); linterna.castShadow = true; scene.add(linterna, linterna.target);
  const linterna2 = new THREE.SpotLight('#fff4d8', 0, 9, 0.3, 0.5, 1.5); scene.add(linterna2, linterna2.target);
  // patrulla de Carabineros (verde y blanco)
  { const a = ext.userData.auto; a.children.forEach(o => { if (o.material && o.material.color && o.material.color.getHexString() === '1b2d6a') o.material.color.set('#1f4a2a'); }); }
  // fuego (llamas + luz que parpadea)
  const fuegos = [];
  const hacerFuego = (padre, x, y, z, s) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
    const ll = [];
    for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.05 + rnd() * 0.04, 0.22 + rnd() * 0.18, 12), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff7a1a' : '#ffc040', transparent: true, opacity: 0.85, toneMapped: false }));
      m.position.set((rnd() - 0.5) * 0.22, 0.12, (rnd() - 0.5) * 0.18); m.userData.f = rnd() * 6; g.add(m); ll.push(m); }
    const luz = new THREE.PointLight('#ff8a30', 0, 4, 2); luz.position.y = 0.3; g.add(luz);
    g.userData = { ll, luz }; g.visible = false; fuegos.push(g); return g; };
  const animFuego = (g, t, fuerza = 1) => { g.visible = true; g.userData.luz.intensity = (3 + Math.sin(t * 23) * 0.8 + Math.sin(t * 37) * 0.5) * fuerza;
    g.userData.ll.forEach(m => { const a = Math.sin(t * 14 + m.userData.f); m.scale.set(1 + a * 0.15, 1 + a * 0.35, 1 + a * 0.15); }); };
  // olla en la mesita (cocina improvisada)
  const olla = new THREE.Group(); olla.position.set(-1.5, 0.45, -1.0); sala.add(olla); olla.visible = false;
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.16, 28, 1, true), fis({ color: '#9aa0a8', metalness: 0.9, roughness: 0.3, side: THREE.DoubleSide })); c.position.y = 0.08; olla.add(c);
    for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), fis({ color: '#d8b070', roughness: 0.8 })); p.position.set((rnd() - 0.5) * 0.18, 0.15, (rnd() - 0.5) * 0.18); olla.add(p); } }
  const fOlla = hacerFuego(sala, -1.5, 0.6, -1.0, 1.0);
  const fSofa = hacerFuego(sala, -1.9, 0.5, -2.15, 2.2);
  const fCama = hacerFuego(dorm, -1.6, 0.64, -0.9, 1.8);
  // colchón quemado
  const quemado = new THREE.Mesh(new THREE.CircleGeometry(0.42, 28), fis({ color: '#0a0605', roughness: 1, transparent: true, opacity: 0.92 }));
  quemado.rotation.x = -Math.PI / 2; quemado.position.set(-1.5, 0.705, -0.75); quemado.scale.set(1, 1.4, 1); dorm.add(quemado); quemado.visible = false;
  // humo
  const humo = []; const humoG = new THREE.Group(); scene.add(humoG);
  for (let i = 0; i < 45; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.08 + rnd() * 0.08, 10, 8), new THREE.MeshBasicMaterial({ color: '#1a1a1e', transparent: true, opacity: 0.4, depthWrite: false }));
    m.userData = { f: rnd(), a: rnd() * 6.28, r: rnd() }; humoG.add(m); humo.push(m); }
  humoG.visible = false;
  const animHumo = (x, y, z, t, ancho = 0.4) => { humoG.visible = true; humo.forEach(m => { const f = (m.userData.f + t * 0.12) % 1;
    m.position.set(x + Math.sin(m.userData.a + t * 0.6) * ancho * (0.3 + f), y + f * 2.0, z + Math.cos(m.userData.a) * ancho * 0.6); m.scale.setScalar(0.6 + f * 2.2); m.material.opacity = 0.42 * (1 - f); }); };
  // objetos que caen del entretecho
  const caen = [];
  for (let i = 0; i < 14; i++) { const col = ['#c8b090', '#8a4a2a', '#d0d0d0', '#5a6a8a', '#e0c060'][i % 5];
    const m = i % 2 ? new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.12), fis({ color: col, roughness: 0.6 })) : new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.1, 14), fis({ color: col, roughness: 0.3, clearcoat: 0.8 }));
    m.userData = { x: (rnd() - 0.5) * 3, z: (rnd() - 0.5) * 2, f: rnd(), v: 0.7 + rnd() * 0.6 }; m.visible = false; scene.add(m); caen.push(m); }
  const animCaen = (cx, cz, ti) => caen.forEach(m => { m.visible = true; const f = ((m.userData.f + ti * 0.35 * m.userData.v) % 1);
    const y = Math.max(0.03, 3.2 - f * f * 6); m.position.set(cx + m.userData.x, y, cz + m.userData.z); m.rotation.set(ti * 4 * m.userData.v, ti * 3, 0); });
  // vaso sobre la mesita
  const vaso = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.11, 20, 1, true), fis({ color: '#ffffff', transmission: 0.9, roughness: 0.05, thickness: 0.02, side: THREE.DoubleSide }));
  sala.add(vaso);
  // cepillo de dientes
  const cepillo = new THREE.Group(); sala.add(cepillo); cepillo.visible = false;
  { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.16, 6, 10), fis({ color: '#30a0e0', roughness: 0.3, clearcoat: 1 })); m.rotation.z = Math.PI / 2; cepillo.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.02), fis({ color: '#ffffff', roughness: 0.8 })); c.position.set(0.09, 0.018, 0); cepillo.add(c); }
  // lámpara de techo del dormitorio
  const lamparaT = new THREE.Group(); dorm.add(lamparaT);
  { const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.8), fis({ color: '#111' })); cable.position.y = 0.4; lamparaT.add(cable);
    const pan = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.2, 24, 1, true), fis({ color: '#e8d8b0', side: THREE.DoubleSide, roughness: 0.6 })); lamparaT.add(pan);
    const foco = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff2c0' })); foco.position.y = -0.06; lamparaT.add(foco); }
  // cuchillo
  const cuchillo = new THREE.Group(); scene.add(cuchillo); cuchillo.visible = false;
  { const h = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.03, 0.006), fis({ color: '#e0e4ea', metalness: 1, roughness: 0.15 })); h.position.x = 0.075; cuchillo.add(h);
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.022), fis({ color: '#2a1a10', roughness: 0.5 })); m.position.x = -0.05; cuchillo.add(m); }
  // cámara de TV con luz REC
  const camara = new THREE.Group(); sala.add(camara); camara.visible = false; camara.position.set(1.4, 0, 1.2);
  { const c = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.42), fis({ color: '#1a1a1c', roughness: 0.3, clearcoat: 1 })); c.position.y = 1.45; camara.add(c);
    const lente = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 20), fis({ color: '#0a0a0a', roughness: 0.1, clearcoat: 1 })); lente.rotation.x = Math.PI / 2; lente.position.set(0, 1.45, -0.26); camara.add(lente);
    for (const a of [0, 2.1, 4.2]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.4), fis({ color: '#333' })); p.position.set(Math.sin(a) * 0.18, 0.68, Math.cos(a) * 0.18); p.rotation.set(Math.cos(a) * 0.13, 0, -Math.sin(a) * 0.13); camara.add(p); }
    const rec = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff1010', toneMapped: false })); rec.position.set(0.06, 1.57, -0.15); camara.add(rec); camara.userData.rec = rec; }
  // vela de la vidente
  const velaV = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.15, 16), fis({ color: '#f0e8d0' })); velaV.position.set(-1.35, 0.52, -0.95); sala.add(velaV); velaV.visible = false;
  const llamaV = new THREE.PointLight('#ffa040', 0, 3, 2); llamaV.position.set(-1.35, 0.68, -0.95); sala.add(llamaV);
  grabadora.visible = false; sala.children.forEach(o => { if (o.geometry && o.geometry.parameters && o.geometry.parameters.radiusTop === 0.045) o.visible = false; });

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
    `font-family:Maq;font-size:${k3 * 28}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">LA VIDENTE, SEMANAS DESPUÉS · MARZO 2017</div>${txt}<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 32}px;color:#1a2a6a">Vanessa Daroch</div></div>`;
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
  const brazosAbajo = () => todos.forEach(p => p.brazos.forEach((b, j) => b.rotation.set(0, 0, (j ? 1 : -1) * 0.25)));

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; linterna.intensity = 0; linterna2.intensity = 0; brazosAbajo();
    ext.userData.auto.visible = false; ext.userData.luzSirena.intensity = 0; fuegos.forEach(f => { f.visible = false; f.userData.luz.intensity = 0; });
    humoG.visible = false; caen.forEach(m => m.visible = false); cuchillo.visible = false; cepillo.visible = false; camara.visible = false; olla.visible = false; quemado.visible = false;
    velaV.visible = false; llamaV.intensity = 0; luzPasillo.intensity = 3;
    vaso.position.set(-1.3, 0.5, -0.9); vaso.rotation.set(0, 0, 0); lamparaT.position.set(0.2, 2.55, -0.2); lamparaT.rotation.set(0, 0, 0);
    const linternas = (a, b, tx, ty, tz) => { linterna.intensity = 22; linterna.position.copy(a.g.position).add(new THREE.Vector3(0, -0.4, 0.2)); linterna.target.position.set(tx + Math.sin(t) * 0.4, ty, tz);
      if (b) { linterna2.intensity = 18; linterna2.position.copy(b.g.position).add(new THREE.Vector3(0, -0.4, 0.2)); linterna2.target.position.set(tx - Math.sin(t * 0.8) * 0.5, ty, tz + 0.4); } };
    const patrulla = () => { ext.userData.auto.visible = true; ext.userData.luzSirena.intensity = 6 + Math.sin(t * 14) * 6; ext.userData.sirena.material.color.set(Math.sin(t * 14) > 0 ? '#3a7bff' : '#0a1a40'); };
    switch (sh.n) {
      case 'gancho': case 'cuchillo': { salaModo('sala'); mostrar(olav); const avance = Math.min(1, ti / dur);
        pon(olav, 0.6 + avance * 1.6, 1.62, 0.6 + avance * 0.4, 1.35); expre(olav, t, 0, { miedo: ti > 1.6 ? 1 : 0.5, mirar: [ti > 1.8 ? -0.6 : 0, 0] });
        olav.g.position.y += Math.abs(Math.sin(t * 6)) * 0.02; olav.brazos[1].rotation.set(-0.9, 0, -0.2);
        linterna.intensity = 20; linterna.position.copy(olav.g.position).add(new THREE.Vector3(0.2, -0.4, 0)); linterna.target.position.set(3.4, 1.0, 1.2);
        const fc = Math.min(1, Math.max(0, (ti - 0.6) / 1.1)); cuchillo.visible = fc < 1;
        const desde = new THREE.Vector3(-2.2, 1.5, -1.6), hasta = olav.g.position.clone().add(new THREE.Vector3(-0.15, -0.35, -0.12));
        cuchillo.position.lerpVectors(desde, hasta, fc); cuchillo.rotation.set(0, -0.6, fc * 14);
        if (fc > 0.92 && ti < 2.4) extra = golpe('¡ZAS!');
        animHumo(-1.5, 0.5, -1.0, t, 0.6);
        const O = olav.g.position; cam.fov = vert ? 52 : 42; cam.position.set(O.x - 0.7, 1.6, O.z + 3.6 - k * 0.3); cam.lookAt(O.x - 0.2, 1.15, O.z - 0.2); llave.intensity = 1.2; llave.position.set(0.5, 2.2, 2.0); break; }
      case 'exterior': case 'domingo': case 'final': case 'pregunta': { salaModo('x'); mostrar();
        cam.fov = vert ? 52 : 40; cam.position.set(E.x + 2.4 - k * 1.2, 1.7 + k * 0.5, 11 - k * 2.0); cam.lookAt(E.x - 0.8, 2.6, -1); break; }
      case 'vaso': { salaModo('sala'); mostrar(); const f = Math.min(1, Math.max(0, (ti - 1.2) / 1.2));
        if (f < 0.5) vaso.position.x = -1.3 + f * 2 * 0.25; else { vaso.position.x = -1.05 - (f - 0.5) * 0.2; vaso.position.y = Math.max(0.06, 0.5 - (f - 0.5) * 2 * 0.44); vaso.rotation.z = (f - 0.5) * 6; }
        cam.fov = vert ? 34 : 26; cam.position.set(-0.4, 0.9, 0.4); cam.lookAt(-1.25, 0.45, -0.95); llave.intensity = 1.4; llave.position.set(-0.8, 1.4, -0.3); break; }
      case 'techo': case 'rezo': { const rezo = sh.n === 'rezo'; salaModo('sala'); mostrar(diego, mujer, juan);
        pon(mujer, -0.6, rezo ? 1.25 : 1.6, 0.3, 0.3); pon(diego, 0.3, rezo ? 1.27 : 1.62, 0.5, -0.2); pon(juan, -1.3, rezo ? 1.27 : 1.62, 0.6, 0.5);
        [mujer, diego, juan].forEach((p, i) => { expre(p, t, 0, { miedo: rezo ? 0.7 : 1, mirar: rezo ? [0, -0.3] : [0.1, 0.8], fase: i }); if (rezo) { p.parpado(0.85); p.brazos.forEach((b, j) => b.rotation.set(-1.25, 0, (j ? -1 : 1) * 0.35)); } });
        if (rezo) { velaV.visible = true; llamaV.intensity = 2 + Math.sin(t * 23) * 0.4; if (ti > dur * 0.5) animCaen(-0.4, -0.6, ti); }
        cam.fov = vert ? 58 : 46; cam.position.set(-0.5 + k * 0.2, rezo ? 1.6 : 1.1, 4.6 - k * 0.4); cam.lookAt(-0.5, rezo ? 1.0 : 1.4, 0.4); llave.intensity = 1.6; llave.position.set(-0.4, 2.2, 2.0); break; }
      case 'mujer_habla': { salaModo('sala'); mostrar(mujer); pon(mujer, -0.6, 1.6, 0.3, 0.3); expre(mujer, t, 0, { miedo: 1, mirar: [0.2, 0.7], spk: 'M' }); caraCam(mujer, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'diego_habla': case 'diego2': { salaModo('sala'); mostrar(diego); pon(diego, 0.3, 1.62, 0.5, -0.2); expre(diego, t, 0, { miedo: 1, mirar: sh.n === 'diego2' ? [0.3, 0] : [-0.1, 0.8], spk: 'D' }); caraCam(diego, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'quemado': { salaModo('dorm'); mostrar(); quemado.visible = true; const fl = Math.min(1, Math.max(0, (ti - 1.5) / 0.6));
        lamparaT.position.y = 2.55 - fl * fl * 2.0; lamparaT.rotation.z = fl * 1.2; if (fl > 0.95 && ti < 2.6) extra = golpe('¡CRAC!');
        animHumo(-1.5, 0.7, -0.75, t, 0.3);
        cam.fov = vert ? 46 : 36; cam.position.set(1.0 + k * 0.2, 2.0, 2.0 - k * 0.3); cam.lookAt(-1.1, 0.8, -0.8); rojo.intensity = 1.0; rojo.position.set(-1.2, 1.2, -0.4); break; }
      case 'juan': { salaModo('sala'); mostrar(juan); pon(juan, -1.0, 1.62, 0.2, 0.4); expre(juan, t, 0, { miedo: 0.9, mirar: [0.4, -0.2] }); juan.abrir(0.1); caraCam(juan, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'patrulla': case 'vereda': { salaModo('x'); patrulla(); const v = sh.n === 'vereda';
        mostrar(olav, comp, diego, mujer, juan);
        pon(mujer, E.x - 2.6, 1.6, 3.0, 0.5); pon(diego, E.x - 3.3, 1.62, 3.2, 0.6); pon(juan, E.x - 3.9, 1.62, 2.9, 0.6);
        pon(olav, E.x + 2.2 - k * 1.6, 1.62, 4.4 - k * 0.6, -2.3); pon(comp, E.x + 3.0 - k * 1.6, 1.62, 4.6 - k * 0.6, -2.3);
        [mujer, diego, juan, olav, comp].forEach((p, i) => { expre(p, t, 0, { miedo: i < 3 ? 1 : 0.3, mirar: [0.3, 0], fase: i }); p.g.position.x += Math.sin(t * 9 + i) * (i < 3 ? 0.01 : 0); });
        [mujer, diego].forEach(p => p.brazos.forEach((b, j) => b.rotation.set(-0.5, 0, (j ? 1 : -1) * 0.6)));
        if (v) { cam.fov = vert ? 40 : 32; cam.position.set(E.x - 1.3, 1.7, 7.0); cam.lookAt(E.x - 3.2, 1.45, 3.0); }
        else { cam.fov = vert ? 56 : 44; cam.position.set(E.x + 0.8, 2.2, 10.5); cam.lookAt(E.x + 2.4, 1.2, 4.0); } break; }
      case 'entra': case 'caen': { salaModo('sala'); mostrar(olav, comp); pon(olav, 2.4 - k * 0.8, 1.62, 1.0, -1.9); pon(comp, 2.7 - k * 0.8, 1.62, 1.8, -2.1);
        [olav, comp].forEach((p, i) => { expre(p, t, 0, { miedo: sh.n === 'caen' ? 1 : 0.4, mirar: sh.n === 'caen' ? [0, 0.6] : [-0.2, 0], fase: i }); p.brazos[1].rotation.set(-1.2, 0, -0.2); if (sh.n === 'caen') p.abrir(0.45); });
        linternas(olav, comp, -1.0, sh.n === 'caen' ? 2.4 : 1.0, -1.0); luzPasillo.intensity = 2;
        if (sh.n === 'caen') { animCaen(0.2, -0.6, ti); animHumo(-1.6, 0.5, -1.8, t, 0.7); if ((ti % 1.7) < 0.18) extra = golpe('¡PUM!'); }
        cam.fov = vert ? 50 : 40; cam.position.set(0.6 + k * 0.3, 1.6, 5.4); cam.lookAt(2.0, 1.3, 1.3); llave.intensity = 1.2; llave.position.set(0.5, 2.2, 2.4); break; }
      case 'comp_habla': { salaModo('sala'); mostrar(comp); pon(comp, 1.6, 1.62, 1.4, -1.6); expre(comp, t, 0, { miedo: 0.9, mirar: [-0.4, 0.3], spk: 'C' }); comp.brazos[1].rotation.set(-1.2, 0, -0.2);
        linterna.intensity = 20; linterna.position.copy(comp.g.position).add(new THREE.Vector3(0, -0.4, 0)); linterna.target.position.set(-2, 1.2, -1.5); caraCam(comp, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'olav_habla': case 'olav2': { salaModo('sala'); mostrar(olav); pon(olav, 1.2, 1.62, 1.1, -1.5); expre(olav, t, 0, { miedo: 1, mirar: [-0.4, 0.4], spk: 'O' }); if (sh.n === 'olav2') olav.enojo(0.4);
        olav.brazos[1].rotation.set(-1.2, 0, -0.2); linterna.intensity = 20; linterna.position.copy(olav.g.position).add(new THREE.Vector3(0, -0.4, 0)); linterna.target.position.set(-2, 1.4, -1.5);
        if (sh.n === 'olav2') animHumo(-1.0, 0.4, -1.2, t, 0.8); caraCam(olav, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'vecinos': { salaModo('x'); patrulla(); mostrar(alexis, vec1, vec2, vec3, juan);
        pon(alexis, E.x - 0.4, 1.62, 3.6, Math.PI); pon(vec1, E.x - 2.0, 1.62, 4.0, Math.PI - 0.2); pon(vec2, E.x + 1.0, 1.6, 4.2, Math.PI + 0.2); pon(vec3, E.x - 3.2, 1.62, 4.4, Math.PI - 0.3); pon(juan, E.x + 2.3, 1.62, 3.9, Math.PI + 0.3);
        [alexis, vec1, vec2, vec3, juan].forEach((p, i) => { expre(p, t, 0, { miedo: 0.6, mirar: [0, 0.2], fase: i }); p.brazos[1].rotation.set(-1.7, 0, -0.1); });
        cam.fov = vert ? 50 : 40; cam.position.set(E.x - 0.6 + k * 0.6, 2.2, -1.2 + 0); cam.lookAt(E.x - 0.6, 1.4, 4.2);
        cam.fov = vert ? 58 : 46; cam.position.set(E.x - 0.8 + k * 0.6, 2.6, 10.0); cam.lookAt(E.x - 0.5, 1.5, 2.0); break; }
      case 'olla': case 'quema': { salaModo('sala'); mostrar(alexis, mujer); olla.visible = true; animFuego(fOlla, t, 1.4); animHumo(-1.5, 0.8, -1.0, t, 0.25);
        pon(alexis, -0.85, 1.62, -1.2, -1.2); pon(mujer, -2.15, 1.6, -1.15, 1.2);
        [alexis, mujer].forEach((p, i) => { expre(p, t, 0, { miedo: 1, mirar: [-0.5, -0.4], fase: i, spk: sh.n === 'quema' ? (i ? 'M' : 'R') : null }); p.brazos.forEach((b, j) => b.rotation.set(-0.8, 0, (j ? 1 : -1) * 0.5)); });
        const fl = Math.min(1, Math.max(0, (ti - 2.0) / 0.7)); if (sh.n === 'olla' && fl > 0 && fl < 1) { cuchillo.visible = true; cuchillo.position.set(-0.9 + fl * 1.1, 2.4 - fl * 1.2, 0.4); cuchillo.rotation.set(0, 0, fl * 10); }
        cam.fov = vert ? 50 : 40; cam.position.set(-1.5, 1.5, 2.6 - k * 0.3); cam.lookAt(-1.5, 1.05, -1.1); break; }
      case 'sillon': { salaModo('sala'); mostrar(); animFuego(fSofa, t, 1.6); animHumo(-1.9, 0.9, -2.15, t, 0.4);
        cam.fov = vert ? 40 : 32; cam.position.set(-0.2 + k * 0.2, 1.2, 0.6); cam.lookAt(-1.8, 0.6, -2.2); break; }
      case 'arturo': case 'arturo_habla': { salaModo('x'); patrulla(); mostrar(arturo); pon(arturo, E.x + 0.4, 1.62, 3.4, 0.2);
        expre(arturo, t, 0, { miedo: sh.n === 'arturo' ? 0.4 : 0.8, mirar: [0.2, 0], spk: sh.n === 'arturo_habla' ? 'S' : null }); if (sh.n === 'arturo') arturo.abrir(0.06); caraCam(arturo, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'cepillo': { salaModo('sala'); mostrar(); cepillo.visible = true; const sx = (ti % 1.4) / 1.4, salto = Math.sin(sx * Math.PI) * 0.45 * (ti > 1.0);
        cepillo.position.set(-1.5 + Math.min(1, ti / dur) * 0.1, 0.46 + salto, -0.95); cepillo.rotation.set(0, 0.4, salto * 6);
        cam.fov = vert ? 30 : 24; cam.position.set(-0.7, 0.95, 0.3); cam.lookAt(-1.5, 0.65, -0.95); llave.intensity = 1.4; llave.position.set(-1.0, 1.4, -0.3); break; }
      case 'sede': { salaModo('x'); mostrar(diego, mujer, juan);
        [mujer, diego, juan].forEach((p, i) => { pon(p, E.x - 1.0 - i * 0.8 - k * 3.0, i ? 1.62 : 1.6, 3.1 + i * 0.15, -Math.PI / 2); expre(p, t, 0, { miedo: 0.8, mirar: [0, 0], fase: i }); p.g.position.y += Math.abs(Math.sin(t * 6 + i)) * 0.03; });
        cam.fov = vert ? 50 : 40; cam.position.set(E.x - 1.2, 2.0, 9.0); cam.lookAt(E.x - 2.6, 1.4, 2.4); break; }
      case 'vidente': { salaModo('sala'); mostrar(vanessa); pon(vanessa, -0.6, 1.6, 0.2, 0.2); expre(vanessa, t, 0, { miedo: 0.3, mirar: [0, -0.2] }); vanessa.parpado(0.8);
        vanessa.brazos.forEach((b, j) => b.rotation.set(-1.3, 0, (j ? -1 : 1) * 0.5)); velaV.visible = true; llamaV.intensity = 2.2 + Math.sin(t * 23) * 0.4;
        cam.fov = vert ? 44 : 34; cam.position.set(0.6 + k * 0.2, 1.6, 2.8 - k * 0.3); cam.lookAt(-0.6, 1.3, 0.2); llave.intensity = 1.3; llave.position.set(-0.2, 2.0, 1.4); break; }
      case 'memes': case 'olav_triste': { salaModo('dorm'); mostrar(olav); pon(olav, 0.6, 1.62, 0.6, 0.3); expre(olav, t, 0, { miedo: 0.9, mirar: [0.3, -0.4] }); olav.parpado(0.35);
        if (sh.n === 'olav_triste') olav.brazos[1].rotation.set(-0.4, 0, 0.9);
        if (sh.n === 'memes') { cam.fov = vert ? 44 : 34; cam.position.set(1.6, 1.7, 3.0 - k * 0.4); cam.lookAt(0.4, 1.3, 0.4); } else caraCam(olav, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'cecilia': { salaModo('dorm'); mostrar(cecilia); pon(cecilia, -0.2, 1.6, 0.6, 0.2); expre(cecilia, t, 0, { miedo: 0.9, mirar: [0.3, 0], spk: 'E' }); caraCam(cecilia, 2.6, 0.3, 30, 0.1, -0.12); break; }
      case 'giro': case 'revista': { salaModo('sala'); mostrar(vanessa); camara.visible = true; pon(vanessa, -0.3, 1.6, -0.2, 0.6);
        expre(vanessa, t, 0, { miedo: 0.4, mirar: [0.5, 0] }); const rec = (ti % 2.4) < 1.2; camara.userData.rec.visible = rec;
        if (sh.n === 'giro') { if (!rec) { animCaen(-0.8, -0.8, ti); } cam.fov = vert ? 48 : 38; cam.position.set(2.4, 1.7, 3.2); cam.lookAt(0.2, 1.2, -0.2); extra = rec ? `<div style="position:absolute;top:${vert ? 9 : 6}%;right:7%;font-family:monospace;font-weight:700;font-size:${k3 * 44}px;color:#ff2020">● REC</div>` : ''; }
        else { cam.fov = vert ? 44 : 34; cam.position.set(1.2, 1.6, 2.4); cam.lookAt(-0.3, 1.3, -0.2); if (k > 0.25) extra = notaHTML('Cuando las cámaras grababan, no pasaba nada. Cuando no había cámaras, las cosas volaban... Fue una jugarreta.'); }
        break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
