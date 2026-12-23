// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 306.61, "segs": [{"spk": "N", "t0": 0.3, "dur": 48.93, "words": [[0.0, 0.285], [0.345, 0.96], [1.02, 1.415], [1.475, 1.76], [1.82, 2.38], [2.44, 2.67], [2.73, 3.29], [3.35, 4.075], [4.485, 4.705], [4.765, 5.38], [5.44, 5.66], [5.72, 6.39], [6.45, 6.9], [7.11, 7.395], [7.455, 7.85], [7.91, 8.14], [8.2, 8.43], [8.49, 8.885], [9.295, 9.855], [9.915, 10.31], [10.37, 10.985], [11.195, 11.425], [11.485, 11.99], [12.2, 12.43], [12.49, 12.94], [13.0, 13.395], [13.455, 13.685], [13.745, 13.975], [14.035, 14.65], [14.71, 14.995], [15.055, 15.395], [15.455, 16.07], [16.28, 16.51], [16.57, 17.24], [17.65, 18.265], [18.325, 18.555], [18.615, 19.01], [19.07, 19.3], [19.36, 19.645], [19.705, 19.99], [20.05, 20.445], [20.855, 21.085], [21.145, 21.375], [21.435, 21.995], [22.055, 22.56], [22.62, 22.85], [22.91, 23.47], [23.53, 24.035], [24.245, 24.53], [24.59, 25.315], [25.525, 26.03], [26.09, 26.31], [26.37, 26.93], [26.99, 27.715], [28.125, 28.355], [28.415, 28.81], [28.87, 29.21], [29.27, 29.72], [29.78, 30.065], [30.125, 30.795], [30.855, 31.085], [31.145, 31.705], [31.915, 32.42], [32.48, 33.205], [33.265, 33.495], [33.555, 34.115], [34.175, 34.395], [34.455, 34.685], [34.745, 35.305], [35.365, 35.595], [35.655, 36.325], [36.735, 37.075], [37.135, 37.585], [37.645, 37.985], [38.045, 38.385], [38.445, 38.95], [39.01, 39.46], [39.87, 40.155], [40.215, 40.94], [41.0, 41.23], [41.29, 41.85], [41.91, 42.415], [42.475, 42.705], [42.765, 42.995], [43.055, 43.615], [43.675, 44.125], [44.185, 44.47], [44.53, 45.145], [45.555, 45.775], [45.835, 46.12], [46.18, 46.85], [47.06, 47.565], [47.625, 48.075], [48.135, 48.365], [48.425, 48.93]]}, {"spk": "S", "t0": 49.64, "dur": 0.795, "words": [[0.0, 0.45], [0.51, 0.795]]}, {"spk": "N", "t0": 50.845, "dur": 38.965, "words": [[0.0, 0.78], [1.19, 1.585], [1.645, 2.315], [2.725, 3.34], [3.75, 3.98], [4.04, 4.545], [4.605, 5.055], [5.115, 5.565], [5.975, 6.26], [6.32, 6.77], [6.83, 7.06], [7.12, 7.79], [7.85, 8.245], [8.305, 8.81], [9.22, 9.725], [9.785, 10.015], [10.075, 10.745], [11.155, 11.66], [11.72, 12.005], [12.065, 12.295], [12.355, 12.86], [12.92, 13.37], [13.78, 14.065], [14.125, 14.85], [14.91, 15.47], [15.53, 15.75], [15.81, 16.04], [16.1, 17.045], [17.455, 17.85], [17.91, 18.14], [18.2, 18.65], [18.71, 19.49], [19.7, 19.93], [19.99, 20.605], [20.665, 21.06], [21.12, 21.405], [21.465, 21.805], [21.865, 22.26], [22.67, 23.01], [23.07, 23.63], [23.69, 24.305], [24.365, 24.585], [24.645, 25.095], [25.155, 25.44], [25.5, 26.225], [26.635, 26.865], [26.925, 27.155], [27.215, 27.665], [27.725, 27.955], [28.015, 28.575], [28.635, 29.36], [29.57, 29.855], [29.915, 30.475], [30.535, 30.82], [30.88, 31.385], [31.445, 31.665], [31.725, 32.01], [32.07, 32.685], [32.745, 32.975], [33.035, 33.65], [33.71, 34.16], [34.57, 34.855], [34.915, 35.53], [35.59, 35.985], [36.045, 36.275], [36.335, 36.62], [36.68, 37.13], [37.19, 37.42], [37.48, 37.71], [37.77, 38.165], [38.225, 38.455], [38.515, 38.965]]}, {"spk": "E", "t0": 90.22, "dur": 6.125, "words": [[0.0, 0.56], [0.62, 0.84], [0.9, 1.515], [1.575, 1.795], [1.855, 2.36], [2.42, 2.64], [2.7, 3.37], [3.78, 4.0], [4.06, 4.29], [4.35, 4.58], [4.64, 4.98], [5.04, 5.27], [5.33, 5.615], [5.675, 6.125]]}, {"spk": "N", "t0": 96.755, "dur": 32.69, "words": [[0.0, 0.23], [0.29, 0.96], [1.02, 1.305], [1.365, 1.705], [2.115, 2.335], [2.395, 2.79], [3.2, 3.485], [3.545, 4.105], [4.165, 4.395], [4.455, 5.07], [5.28, 5.5], [5.56, 5.79], [5.85, 6.19], [6.25, 6.755], [6.815, 7.035], [7.095, 7.82], [8.03, 8.315], [8.375, 8.66], [8.72, 9.115], [9.175, 9.9], [9.96, 10.19], [10.25, 10.48], [10.54, 11.21], [11.62, 12.125], [12.185, 12.525], [12.585, 12.815], [12.875, 13.545], [13.605, 13.89], [13.95, 14.51], [14.92, 15.205], [15.265, 15.66], [15.72, 16.005], [16.065, 16.57], [16.63, 16.86], [16.92, 17.315], [17.375, 17.595], [17.655, 17.885], [17.945, 18.285], [18.345, 18.63], [18.69, 19.195], [19.255, 19.705], [19.765, 20.38], [20.44, 20.67], [20.73, 21.455], [21.865, 22.26], [22.32, 22.55], [22.61, 23.115], [23.325, 23.61], [23.67, 24.065], [24.125, 24.355], [24.415, 24.645], [24.705, 25.155], [25.215, 25.5], [25.56, 26.23], [26.64, 26.87], [26.93, 27.38], [27.44, 27.66], [27.72, 28.17], [28.23, 28.515], [28.575, 29.025], [29.085, 29.315], [29.375, 29.605], [29.665, 30.17], [30.58, 30.8], [30.86, 31.09], [31.15, 31.49], [31.55, 31.835], [31.895, 32.235], [32.295, 32.69]]}, {"spk": "F", "t0": 129.855, "dur": 1.72, "words": [[0.0, 0.23], [0.29, 0.52], [0.58, 0.975], [1.035, 1.265], [1.325, 1.72]]}, {"spk": "N", "t0": 131.985, "dur": 35.0, "words": [[0.0, 0.23], [0.29, 0.85], [0.91, 1.525], [1.935, 2.165], [2.225, 2.73], [2.79, 3.02], [3.08, 3.53], [3.94, 4.39], [4.45, 4.68], [4.74, 5.355], [5.415, 5.645], [5.705, 6.045], [6.255, 6.815], [6.875, 7.27], [7.33, 7.56], [7.62, 8.015], [8.075, 8.69], [9.1, 9.385], [9.445, 10.115], [10.175, 10.405], [10.465, 10.97], [11.03, 11.535], [11.595, 11.88], [11.94, 12.445], [12.505, 12.9], [12.96, 13.41], [13.47, 13.755], [13.815, 14.045], [14.105, 14.445], [14.505, 14.725], [14.785, 15.07], [15.13, 15.525], [15.935, 16.155], [16.215, 16.61], [16.67, 17.01], [17.07, 17.3], [17.36, 17.645], [17.705, 17.99], [18.05, 18.28], [18.34, 19.01], [19.07, 19.355], [19.415, 20.03], [20.44, 20.725], [20.785, 21.015], [21.075, 21.525], [21.935, 22.44], [22.65, 23.045], [23.105, 23.335], [23.395, 23.625], [23.685, 24.245], [24.455, 24.685], [24.745, 25.14], [25.2, 25.485], [25.545, 25.83], [25.89, 26.285], [26.345, 26.85], [26.91, 27.14], [27.2, 27.87], [28.08, 28.365], [28.425, 28.655], [28.715, 29.11], [29.17, 29.4], [29.46, 29.69], [29.75, 30.145], [30.555, 30.785], [30.845, 31.075], [31.135, 31.695], [32.105, 32.335], [32.395, 32.955], [33.015, 33.465], [33.525, 33.81], [33.87, 34.09], [34.15, 34.49], [34.55, 35.0]]}, {"spk": "F", "t0": 167.395, "dur": 0.795, "words": [[0.0, 0.23], [0.29, 0.795]]}, {"spk": "N", "t0": 168.25, "dur": 30.325, "words": [[0.0, 0.23], [0.29, 0.905], [0.965, 1.36], [1.77, 2.0], [2.06, 2.455], [2.515, 2.855], [3.065, 3.295], [3.355, 3.64], [3.7, 4.095], [4.155, 4.77], [4.98, 5.21], [5.27, 5.665], [5.725, 6.45], [6.51, 6.96], [7.02, 7.24], [7.3, 7.585], [7.645, 8.04], [8.45, 8.735], [8.795, 9.52], [9.58, 10.195], [10.255, 10.54], [10.6, 10.885], [10.945, 11.56], [11.97, 12.475], [12.685, 13.135], [13.195, 13.425], [13.485, 13.99], [14.05, 14.61], [14.67, 14.9], [14.96, 15.41], [15.82, 16.05], [16.11, 16.505], [16.565, 16.96], [17.02, 17.415], [17.475, 17.705], [17.765, 18.545], [18.605, 18.835], [18.895, 19.29], [19.35, 19.635], [19.695, 20.035], [20.095, 20.71], [21.12, 21.35], [21.41, 22.025], [22.235, 22.63], [22.69, 23.195], [23.405, 23.8], [23.86, 24.145], [24.205, 24.435], [24.495, 25.0], [25.06, 25.29], [25.35, 25.91], [25.97, 26.365], [26.575, 26.795], [26.855, 27.085], [27.145, 27.705], [27.765, 28.16], [28.22, 28.45], [28.51, 28.795], [28.855, 29.525], [29.585, 29.87], [29.93, 30.325]]}, {"spk": "K", "t0": 198.985, "dur": 6.53, "words": [[0.0, 0.395], [0.455, 0.675], [0.735, 1.46], [1.87, 2.155], [2.215, 2.775], [2.835, 3.12], [3.18, 3.41], [3.47, 4.03], [4.09, 4.32], [4.38, 4.83], [4.89, 5.11], [5.17, 5.73], [5.79, 6.02], [6.08, 6.53]]}, {"spk": "N", "t0": 205.925, "dur": 32.2, "words": [[0.0, 0.22], [0.28, 0.675], [0.735, 1.075], [1.135, 1.97], [2.18, 2.575], [2.635, 2.92], [2.98, 3.43], [3.84, 4.07], [4.13, 4.415], [4.475, 5.035], [5.095, 5.325], [5.385, 5.945], [6.005, 6.455], [6.665, 7.005], [7.065, 7.57], [7.63, 7.86], [7.92, 8.315], [8.375, 8.605], [8.665, 8.95], [9.01, 9.625], [9.685, 9.915], [9.975, 10.645], [11.055, 11.34], [11.4, 11.685], [11.745, 11.975], [12.035, 12.815], [12.875, 13.27], [13.33, 13.615], [13.675, 14.51], [14.57, 15.13], [15.54, 16.045], [16.105, 16.39], [16.45, 16.68], [16.74, 17.355], [17.415, 17.645], [17.705, 18.21], [18.27, 18.555], [18.615, 19.12], [19.53, 20.035], [20.095, 20.38], [20.44, 20.67], [20.73, 21.235], [21.295, 21.525], [21.585, 22.255], [22.315, 22.535], [22.595, 22.88], [22.94, 23.28], [23.34, 23.57], [23.63, 23.86], [23.92, 24.425], [24.835, 25.395], [25.455, 25.85], [25.91, 26.36], [26.42, 26.65], [26.71, 26.995], [27.405, 27.635], [27.695, 27.98], [28.04, 28.545], [28.755, 28.975], [29.035, 29.375], [29.435, 29.72], [29.78, 30.01], [30.07, 30.355], [30.415, 30.7], [30.76, 31.21], [31.42, 32.2]]}, {"spk": "E", "t0": 238.535, "dur": 1.305, "words": [[0.0, 0.34], [0.4, 0.905], [0.965, 1.305]]}, {"spk": "N", "t0": 240.25, "dur": 64.855, "words": [[0.0, 0.615], [1.025, 1.365], [1.425, 1.765], [1.825, 2.055], [2.115, 2.345], [2.405, 2.965], [3.025, 3.42], [3.48, 4.095], [4.505, 4.845], [4.905, 5.19], [5.25, 6.03], [6.09, 6.375], [6.435, 6.665], [6.725, 7.34], [7.55, 7.945], [8.005, 8.345], [8.405, 8.635], [8.695, 9.035], [9.095, 9.655], [9.715, 10.0], [10.06, 10.29], [10.35, 10.635], [10.695, 10.925], [10.985, 11.325], [11.385, 11.835], [12.245, 12.75], [12.81, 13.37], [13.43, 13.66], [13.72, 13.95], [14.01, 14.57], [14.63, 15.19], [15.6, 15.94], [16.0, 16.285], [16.345, 16.74], [16.8, 17.69], [18.1, 18.33], [18.39, 18.95], [19.01, 19.405], [19.465, 19.75], [19.81, 20.26], [20.32, 20.99], [21.05, 21.445], [21.505, 21.9], [21.96, 22.52], [22.58, 22.865], [22.925, 23.155], [23.215, 23.83], [23.89, 24.34], [24.75, 24.98], [25.04, 25.655], [25.715, 25.945], [26.005, 26.29], [26.35, 26.8], [26.86, 27.09], [27.15, 27.6], [27.81, 28.04], [28.1, 28.495], [28.555, 28.775], [28.835, 29.12], [29.18, 29.685], [29.745, 30.03], [30.09, 30.54], [30.6, 30.83], [30.89, 31.23], [31.29, 31.52], [31.58, 31.92], [31.98, 32.43], [32.49, 32.885], [32.945, 33.23], [33.29, 33.905], [33.965, 34.36], [34.42, 34.64], [34.7, 35.315], [35.375, 35.825], [35.885, 36.39], [36.45, 36.79], [36.85, 37.245], [37.655, 37.875], [37.935, 38.165], [38.225, 38.62], [38.68, 38.91], [38.97, 39.2], [39.26, 39.765], [39.825, 40.165], [40.225, 40.62], [40.68, 41.02], [41.08, 41.64], [41.7, 41.985], [42.045, 42.55], [42.61, 42.895], [42.955, 43.35], [43.41, 43.97], [44.38, 44.775], [44.835, 45.12], [45.18, 45.41], [45.47, 45.7], [45.76, 46.21], [46.27, 46.775], [46.835, 47.505], [47.565, 48.07], [48.13, 48.415], [48.475, 49.035], [49.095, 49.435], [49.495, 49.725], [49.785, 50.07], [50.13, 50.745], [51.155, 51.385], [51.445, 51.84], [51.9, 52.35], [52.41, 52.64], [52.7, 53.095], [53.305, 53.81], [53.87, 54.32], [54.38, 54.94], [55.15, 55.38], [55.44, 55.67], [55.73, 56.29], [56.35, 56.58], [56.64, 57.31], [57.52, 57.805], [57.865, 58.535], [58.595, 59.155], [59.215, 59.61], [59.67, 59.9], [59.96, 60.41], [60.47, 60.7], [60.76, 61.1], [61.51, 62.07], [62.13, 62.47], [62.53, 62.815], [62.875, 63.49], [63.55, 64.0], [64.06, 64.29], [64.35, 64.855]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "3:07 AM", "dur": 9.545, "v": 0, "t_ini": 0, "dur_tot": 9.545}, {"t": 4.772, "n": "gancho", "hora": "3:07 AM", "dur": 9.545, "v": 1, "t_ini": 0, "dur_tot": 9.545}, {"t": 9.545, "n": "ext", "cab": ["HOSPITAL ST. BARNABAS", "LIBODE · SUDÁFRICA · MARZO 2011"], "dur": 11.56, "v": 0, "t_ini": 9.545, "dur_tot": 11.56}, {"t": 15.325, "n": "ext", "dur": 11.56, "v": 1, "t_ini": 9.545, "dur_tot": 11.56}, {"t": 21.105, "n": "pasillo", "dur": 7.27, "v": 0, "t_ini": 21.105, "dur_tot": 7.27}, {"t": 28.375, "n": "guardia", "hora": "11:30 PM", "dur": 8.61, "v": 0, "t_ini": 28.375, "dur_tot": 8.61}, {"t": 32.68, "n": "guardia", "hora": "11:30 PM", "dur": 8.61, "v": 1, "t_ini": 28.375, "dur_tot": 8.61}, {"t": 36.985, "n": "estudiantes", "hora": "2:40 AM", "cab": ["TRES SEMANAS ANTES", "PABELLÓN DE ESTUDIANTES"], "dur": 10.325, "v": 0, "t_ini": 36.985, "dur_tot": 10.325}, {"t": 42.148, "n": "estudiantes", "hora": "2:40 AM", "dur": 10.325, "v": 1, "t_ini": 36.985, "dur_tot": 10.325}, {"t": 47.31, "n": "puerta", "hora": "2:41 AM", "dur": 2.28, "v": 0, "t_ini": 47.31, "dur_tot": 2.28}, {"t": 49.59, "n": "est_habla", "dur": 2.395, "v": 0, "t_ini": 49.59, "dur_tot": 2.395}, {"t": 51.985, "n": "abren", "dur": 2.56, "v": 0, "t_ini": 51.985, "dur_tot": 2.56}, {"t": 54.545, "n": "pasillo", "dur": 10.03, "v": 0, "t_ini": 54.545, "dur_tot": 10.03}, {"t": 59.56, "n": "pasillo", "dur": 10.03, "v": 1, "t_ini": 54.545, "dur_tot": 10.03}, {"t": 64.575, "n": "estudiantes2", "dur": 8.89, "v": 0, "t_ini": 64.575, "dur_tot": 8.89}, {"t": 69.02, "n": "estudiantes2", "dur": 8.89, "v": 1, "t_ini": 64.575, "dur_tot": 8.89}, {"t": 73.465, "n": "rumores", "dur": 3.965, "v": 0, "t_ini": 73.465, "dur_tot": 3.965}, {"t": 77.43, "n": "uci", "hora": "3:15 AM", "cab": ["CUIDADOS INTENSIVOS", "TURNO DE NOCHE"], "dur": 7.935, "v": 0, "t_ini": 77.43, "dur_tot": 7.935}, {"t": 81.398, "n": "uci", "hora": "3:15 AM", "dur": 7.935, "v": 1, "t_ini": 77.43, "dur_tot": 7.935}, {"t": 85.365, "n": "enf_uci", "dur": 4.805, "v": 0, "t_ini": 85.365, "dur_tot": 4.805}, {"t": 90.17, "n": "enf_habla", "dur": 6.535, "v": 0, "t_ini": 90.17, "dur_tot": 6.535}, {"t": 96.705, "n": "monitores", "dur": 3.2, "v": 0, "t_ini": 96.705, "dur_tot": 3.2}, {"t": 99.905, "n": "reinicia", "dur": 8.42, "v": 0, "t_ini": 99.905, "dur_tot": 8.42}, {"t": 104.115, "n": "reinicia", "dur": 8.42, "v": 1, "t_ini": 99.905, "dur_tot": 8.42}, {"t": 108.325, "n": "maternidad", "hora": "1:20 AM", "cab": ["MATERNIDAD", "SAINT BARNABAS"], "dur": 12.505, "v": 0, "t_ini": 108.325, "dur_tot": 12.505}, {"t": 112.493, "n": "maternidad", "hora": "1:20 AM", "dur": 12.505, "v": 1, "t_ini": 108.325, "dur_tot": 12.505}, {"t": 116.662, "n": "maternidad", "hora": "1:20 AM", "dur": 12.505, "v": 2, "t_ini": 108.325, "dur_tot": 12.505}, {"t": 120.83, "n": "fant_cama", "dur": 8.975, "v": 0, "t_ini": 120.83, "dur_tot": 8.975}, {"t": 125.317, "n": "fant_cama", "dur": 8.975, "v": 1, "t_ini": 120.83, "dur_tot": 8.975}, {"t": 129.805, "n": "fant_habla", "dur": 2.13, "v": 0, "t_ini": 129.80499999999998, "dur_tot": 2.13}, {"t": 131.935, "n": "pac", "dur": 3.94, "v": 0, "t_ini": 131.935, "dur_tot": 3.94}, {"t": 135.875, "n": "pac_pregunta", "dur": 11.995, "v": 0, "t_ini": 135.875, "dur_tot": 11.995}, {"t": 141.873, "n": "pac_pregunta", "dur": 11.995, "v": 1, "t_ini": 135.875, "dur_tot": 11.995}, {"t": 147.87, "n": "ext_trab", "hora": "10:50 PM", "dur": 8.52, "v": 0, "t_ini": 147.87, "dur_tot": 8.52}, {"t": 152.13, "n": "ext_trab", "hora": "10:50 PM", "dur": 8.52, "v": 1, "t_ini": 147.87, "dur_tot": 8.52}, {"t": 156.39, "n": "ext_fant", "dur": 10.955, "v": 0, "t_ini": 156.39, "dur_tot": 10.955}, {"t": 161.867, "n": "ext_fant", "dur": 10.955, "v": 1, "t_ini": 156.39, "dur_tot": 10.955}, {"t": 167.345, "n": "fant2_habla", "dur": 2.625, "v": 0, "t_ini": 167.345, "dur_tot": 2.625}, {"t": 169.97, "n": "desaparece", "dur": 4.74, "v": 0, "t_ini": 169.97, "dur_tot": 4.74}, {"t": 174.71, "n": "trab_rostro", "dur": 1.94, "v": 0, "t_ini": 174.71, "dur_tot": 1.94}, {"t": 176.65, "n": "cansancio", "dur": 7.37, "v": 0, "t_ini": 176.65, "dur_tot": 7.37}, {"t": 184.02, "n": "oficina", "cab": ["SIZWE KUPELO", "PORTAVOZ · DEPARTAMENTO DE SALUD"], "dur": 14.915, "v": 0, "t_ini": 184.02, "dur_tot": 14.915}, {"t": 188.992, "n": "oficina", "dur": 14.915, "v": 1, "t_ini": 184.02, "dur_tot": 14.915}, {"t": 193.963, "n": "oficina", "dur": 14.915, "v": 2, "t_ini": 184.02, "dur_tot": 14.915}, {"t": 198.935, "n": "kup_habla", "dur": 6.94, "v": 0, "t_ini": 198.935, "dur_tot": 6.94}, {"t": 205.875, "n": "quirofano", "dur": 15.54, "v": 0, "t_ini": 205.875, "dur_tot": 15.54}, {"t": 211.055, "n": "quirofano", "dur": 15.54, "v": 1, "t_ini": 205.875, "dur_tot": 15.54}, {"t": 216.235, "n": "quirofano", "dur": 15.54, "v": 2, "t_ini": 205.875, "dur_tot": 15.54}, {"t": 221.415, "n": "camina", "hora": "3:00 AM", "dur": 9.295, "v": 0, "t_ini": 221.415, "dur_tot": 9.295}, {"t": 226.062, "n": "camina", "hora": "3:00 AM", "dur": 9.295, "v": 1, "t_ini": 221.415, "dur_tot": 9.295}, {"t": 230.71, "n": "pasos", "hora": "3:00 AM", "dur": 7.775, "v": 0, "t_ini": 230.71, "dur_tot": 7.775}, {"t": 234.597, "n": "pasos", "hora": "3:00 AM", "dur": 7.775, "v": 1, "t_ini": 230.71, "dur_tot": 7.775}, {"t": 238.485, "n": "enf_habla2", "hora": "3:01 AM", "dur": 1.715, "v": 0, "t_ini": 238.48499999999999, "dur_tot": 1.715}, {"t": 240.2, "n": "pasillo_vacio", "hora": "3:01 AM", "dur": 1.025, "v": 0, "t_ini": 240.2, "dur_tot": 1.025}, {"t": 241.225, "n": "ext_final", "dur": 14.575, "v": 0, "t_ini": 241.225, "dur_tot": 14.575}, {"t": 246.083, "n": "ext_final", "dur": 14.575, "v": 1, "t_ini": 241.225, "dur_tot": 14.575}, {"t": 250.942, "n": "ext_final", "dur": 14.575, "v": 2, "t_ini": 241.225, "dur_tot": 14.575}, {"t": 255.8, "n": "reinicia", "dur": 9.15, "v": 0, "t_ini": 255.8, "dur_tot": 9.15}, {"t": 260.375, "n": "reinicia", "dur": 9.15, "v": 1, "t_ini": 255.8, "dur_tot": 9.15}, {"t": 264.95, "n": "cansancio", "dur": 12.905, "v": 0, "t_ini": 264.95, "dur_tot": 12.905}, {"t": 269.252, "n": "cansancio", "dur": 12.905, "v": 1, "t_ini": 264.95, "dur_tot": 12.905}, {"t": 273.553, "n": "cansancio", "dur": 12.905, "v": 2, "t_ini": 264.95, "dur_tot": 12.905}, {"t": 277.855, "n": "pac", "dur": 6.725, "v": 0, "t_ini": 277.855, "dur_tot": 6.725}, {"t": 284.58, "n": "periodico", "dur": 6.775, "v": 0, "t_ini": 284.58, "dur_tot": 6.775}, {"t": 291.355, "n": "pasillo_fin", "hora": "3:07 AM", "dur": 10.355, "v": 0, "t_ini": 291.355, "dur_tot": 10.355}, {"t": 296.533, "n": "pasillo_fin", "hora": "3:07 AM", "dur": 10.355, "v": 1, "t_ini": 291.355, "dur_tot": 10.355}, {"t": 301.71, "n": "ext_final2", "dur": 4.9, "v": 0, "t_ini": 301.71, "dur_tot": 4.9}], "subs": [{"t0": 0.3, "t1": 1.775, "txt": "UNA ENFERMERA APAGÓ", "key": "ENFERMERA"}, {"t0": 1.775, "t1": 3.03, "txt": "LAS MÁQUINAS DE", "key": "MÁQUINAS"}, {"t0": 3.03, "t1": 4.785, "txt": "CUIDADOS INTENSIVOS.", "key": "INTENSIVOS"}, {"t0": 4.785, "t1": 6.02, "txt": "Y VOLVIERON A", "key": "VOLVIERON"}, {"t0": 6.02, "t1": 7.41, "txt": "ENCENDERSE SOLAS,", "key": "ENCENDERSE"}, {"t0": 7.41, "t1": 8.5, "txt": "SIN NADIE EN", "key": "NADIE"}, {"t0": 8.5, "t1": 9.595, "txt": "LA SALA.", "key": ""}, {"t0": 9.595, "t1": 11.495, "txt": "HOSPITAL SAINT BARNABAS,", "key": "HOSPITAL"}, {"t0": 11.495, "t1": 12.5, "txt": "EN LIBODE,", "key": "LIBODE"}, {"t0": 12.5, "t1": 13.755, "txt": "UN PUEBLO RURAL", "key": "PUEBLO"}, {"t0": 13.755, "t1": 15.01, "txt": "DE LA PROVINCIA", "key": "PROVINCIA"}, {"t0": 15.01, "t1": 16.58, "txt": "DEL CABO ORIENTAL,", "key": "ORIENTAL"}, {"t0": 16.58, "t1": 17.95, "txt": "EN SUDÁFRICA.", "key": "SUDÁFRICA"}, {"t0": 17.95, "t1": 19.37, "txt": "COMIENZOS DE MARZO", "key": "COMIENZOS"}, {"t0": 19.37, "t1": 20.35, "txt": "DE DOS MIL", "key": ""}, {"t0": 20.35, "t1": 21.155, "txt": "ONCE.", "key": ""}, {"t0": 21.155, "t1": 22.355, "txt": "ES UN HOSPITAL", "key": "HOSPITAL"}, {"t0": 22.355, "t1": 23.83, "txt": "PÚBLICO DE PASILLOS", "key": "PASILLOS"}, {"t0": 23.83, "t1": 24.545, "txt": "LARGOS,", "key": "LARGOS"}, {"t0": 24.545, "t1": 25.825, "txt": "CON MATERNIDAD,", "key": "MATERNIDAD"}, {"t0": 25.825, "t1": 27.29, "txt": "CIRUGÍA Y CUIDADOS", "key": "CUIDADOS"}, {"t0": 27.29, "t1": 28.425, "txt": "INTENSIVOS.", "key": "INTENSIVOS"}, {"t0": 28.425, "t1": 29.57, "txt": "DE NOCHE SOLO", "key": "NOCHE"}, {"t0": 29.57, "t1": 31.155, "txt": "QUEDAN LAS ENFERMERAS", "key": "ENFERMERAS"}, {"t0": 31.155, "t1": 32.215, "txt": "DE GUARDIA,", "key": "GUARDIA"}, {"t0": 32.215, "t1": 33.855, "txt": "ALGUNOS ESTUDIANTES DE", "key": "ESTUDIANTES"}, {"t0": 33.855, "t1": 35.045, "txt": "MEDICINA Y EL", "key": "MEDICINA"}, {"t0": 35.045, "t1": 37.035, "txt": "PERSONAL DE SEGURIDAD.", "key": "SEGURIDAD"}, {"t0": 37.035, "t1": 38.345, "txt": "TODO EMPEZÓ UNAS", "key": "EMPEZÓ"}, {"t0": 38.345, "t1": 40.17, "txt": "TRES SEMANAS ANTES.", "key": "SEMANAS"}, {"t0": 40.17, "t1": 41.59, "txt": "LOS ESTUDIANTES DE", "key": "ESTUDIANTES"}, {"t0": 41.59, "t1": 43.065, "txt": "MEDICINA DORMÍAN EN", "key": "MEDICINA"}, {"t0": 43.065, "t1": 44.485, "txt": "UN PABELLÓN DENTRO", "key": "PABELLÓN"}, {"t0": 44.485, "t1": 45.855, "txt": "DEL HOSPITAL.", "key": "HOSPITAL"}, {"t0": 45.855, "t1": 47.36, "txt": "Y UNA MADRUGADA,", "key": "MADRUGADA"}, {"t0": 47.36, "t1": 48.725, "txt": "ALGUIEN GOLPEÓ LA", "key": "ALGUIEN"}, {"t0": 48.725, "t1": 49.64, "txt": "PUERTA.", "key": "PUERTA"}, {"t0": 49.64, "t1": 50.845, "txt": "—¿QUIÉN ES?", "key": "QUIÉN"}, {"t0": 50.845, "t1": 52.035, "txt": "PREGUNTARON.", "key": "PREGUNTARON"}, {"t0": 52.035, "t1": 53.57, "txt": "NADIE RESPONDIÓ.", "key": "RESPONDIÓ"}, {"t0": 53.57, "t1": 54.595, "txt": "ABRIERON.", "key": "ABRIERON"}, {"t0": 54.595, "t1": 55.96, "txt": "EL PASILLO ESTABA", "key": "PASILLO"}, {"t0": 55.96, "t1": 56.82, "txt": "VACÍO.", "key": "VACÍO"}, {"t0": 56.82, "t1": 57.965, "txt": "LOS GOLPES SE", "key": "GOLPES"}, {"t0": 57.965, "t1": 60.065, "txt": "REPITIERON OTRAS NOCHES.", "key": "REPITIERON"}, {"t0": 60.065, "t1": 62.0, "txt": "SIEMPRE DE MADRUGADA.", "key": "MADRUGADA"}, {"t0": 62.0, "t1": 63.2, "txt": "SIEMPRE CON EL", "key": "SIEMPRE"}, {"t0": 63.2, "t1": 64.625, "txt": "PASILLO VACÍO.", "key": "PASILLO"}, {"t0": 64.625, "t1": 66.375, "txt": "LOS ESTUDIANTES AVISARON", "key": "ESTUDIANTES"}, {"t0": 66.375, "t1": 68.3, "txt": "A LA ADMINISTRACIÓN.", "key": "ADMINISTRACIÓN"}, {"t0": 68.3, "t1": 69.555, "txt": "SEGÚN LA PRENSA", "key": "PRENSA"}, {"t0": 69.555, "t1": 70.545, "txt": "SUDAFRICANA,", "key": "SUDAFRICANA"}, {"t0": 70.545, "t1": 71.965, "txt": "AL PRINCIPIO NADIE", "key": "PRINCIPIO"}, {"t0": 71.965, "t1": 73.515, "txt": "LES HIZO CASO.", "key": ""}, {"t0": 73.515, "t1": 75.21, "txt": "PERO ENTONCES EMPEZARON", "key": "EMPEZARON"}, {"t0": 75.21, "t1": 76.345, "txt": "A HABLAR LAS", "key": "HABLAR"}, {"t0": 76.345, "t1": 77.48, "txt": "ENFERMERAS.", "key": "ENFERMERAS"}, {"t0": 77.48, "t1": 78.57, "txt": "EN LA UNIDAD", "key": "UNIDAD"}, {"t0": 78.57, "t1": 80.415, "txt": "DE CUIDADOS INTENSIVOS,", "key": "INTENSIVOS"}, {"t0": 80.415, "t1": 81.725, "txt": "LOS APARATOS QUE", "key": "APARATOS"}, {"t0": 81.725, "t1": 82.915, "txt": "VIGILAN A LOS", "key": "VIGILAN"}, {"t0": 82.915, "t1": 84.555, "txt": "PACIENTES SE ENCENDÍAN", "key": "PACIENTES"}, {"t0": 84.555, "t1": 85.415, "txt": "SOLOS.", "key": "SOLOS"}, {"t0": 85.415, "t1": 86.89, "txt": "UNA ENFERMERA CONTÓ", "key": "ENFERMERA"}, {"t0": 86.89, "t1": 88.035, "txt": "LO QUE PASABA", "key": "PASABA"}, {"t0": 88.035, "t1": 89.07, "txt": "EN SU TURNO", "key": "TURNO"}, {"t0": 89.07, "t1": 90.22, "txt": "DE NOCHE.", "key": "NOCHE"}, {"t0": 90.22, "t1": 91.795, "txt": "—ENTRAMOS A APAGARLAS", "key": "APAGARLAS"}, {"t0": 91.795, "t1": 92.92, "txt": "Y VUELVEN A", "key": "VUELVEN"}, {"t0": 92.92, "t1": 94.0, "txt": "FUNCIONAR.", "key": "FUNCIONAR"}, {"t0": 94.0, "t1": 94.86, "txt": "Y EN LA", "key": ""}, {"t0": 94.86, "t1": 95.895, "txt": "SALA NO HAY", "key": ""}, {"t0": 95.895, "t1": 96.755, "txt": "NADIE.", "key": "NADIE"}, {"t0": 96.755, "t1": 98.12, "txt": "LO INTENTABAN UNA", "key": "INTENTABAN"}, {"t0": 98.12, "t1": 98.87, "txt": "VEZ.", "key": ""}, {"t0": 98.87, "t1": 99.955, "txt": "Y OTRA.", "key": ""}, {"t0": 99.955, "t1": 101.21, "txt": "LAS MÁQUINAS SE", "key": "MÁQUINAS"}, {"t0": 101.21, "t1": 102.035, "txt": "APAGABAN,", "key": "APAGABAN"}, {"t0": 102.035, "t1": 103.005, "txt": "Y AL RATO", "key": ""}, {"t0": 103.005, "t1": 104.785, "txt": "VOLVÍAN A ENCENDERSE,", "key": "ENCENDERSE"}, {"t0": 104.785, "t1": 105.93, "txt": "CON SUS LUCES", "key": "LUCES"}, {"t0": 105.93, "t1": 107.295, "txt": "PARPADEANDO EN LA", "key": "PARPADEANDO"}, {"t0": 107.295, "t1": 108.375, "txt": "OSCURIDAD.", "key": "OSCURIDAD"}, {"t0": 108.375, "t1": 109.63, "txt": "DESPUÉS VINO EL", "key": "DESPUÉS"}, {"t0": 109.63, "t1": 111.675, "txt": "TESTIMONIO MÁS EXTRAÑO.", "key": "TESTIMONIO"}, {"t0": 111.675, "t1": 112.82, "txt": "UNA MUJER QUE", "key": "MUJER"}, {"t0": 112.82, "t1": 114.13, "txt": "ACABABA DE TENER", "key": "ACABABA"}, {"t0": 114.13, "t1": 115.1, "txt": "A SU BEBÉ", "key": ""}, {"t0": 115.1, "t1": 116.52, "txt": "POR CESÁREA ESTABA", "key": "CESÁREA"}, {"t0": 116.52, "t1": 118.62, "txt": "INTERNADA EN MATERNIDAD.", "key": "MATERNIDAD"}, {"t0": 118.62, "t1": 120.08, "txt": "SEGÚN SU RELATO,", "key": "RELATO"}, {"t0": 120.08, "t1": 121.17, "txt": "UNA NOCHE SE", "key": "NOCHE"}, {"t0": 121.17, "t1": 122.315, "txt": "LE ACERCÓ UNA", "key": "ACERCÓ"}, {"t0": 122.315, "t1": 123.395, "txt": "ENFERMERA.", "key": "ENFERMERA"}, {"t0": 123.395, "t1": 124.475, "txt": "LE EMPEZÓ A", "key": "EMPEZÓ"}, {"t0": 124.475, "t1": 125.84, "txt": "QUITAR LAS VENDAS", "key": "QUITAR"}, {"t0": 125.84, "t1": 127.335, "txt": "DE LA HERIDA.", "key": "HERIDA"}, {"t0": 127.335, "t1": 128.305, "txt": "Y LE DIJO", "key": ""}, {"t0": 128.305, "t1": 129.855, "txt": "UNA SOLA COSA.", "key": ""}, {"t0": 129.855, "t1": 130.89, "txt": "—NO ME MIRES", "key": "MIRES"}, {"t0": 130.89, "t1": 131.985, "txt": "LA CARA.", "key": ""}, {"t0": 131.985, "t1": 133.92, "txt": "LA PACIENTE OBEDECIÓ.", "key": "PACIENTE"}, {"t0": 133.92, "t1": 135.065, "txt": "NO LEVANTÓ LA", "key": "LEVANTÓ"}, {"t0": 135.065, "t1": 135.925, "txt": "VISTA.", "key": "VISTA"}, {"t0": 135.925, "t1": 137.4, "txt": "CUANDO LA ENFERMERA", "key": "ENFERMERA"}, {"t0": 137.4, "t1": 138.24, "txt": "SE FUE,", "key": ""}, {"t0": 138.24, "t1": 139.605, "txt": "PREGUNTÓ QUIÉN LA", "key": "PREGUNTÓ"}, {"t0": 139.605, "t1": 141.085, "txt": "HABÍA ATENDIDO.", "key": "ATENDIDO"}, {"t0": 141.085, "t1": 142.45, "txt": "LAS ENFERMERAS DE", "key": "ENFERMERAS"}, {"t0": 142.45, "t1": 143.925, "txt": "GUARDIA DIJERON QUE", "key": "GUARDIA"}, {"t0": 143.925, "t1": 145.455, "txt": "NINGUNA HABÍA PASADO", "key": "NINGUNA"}, {"t0": 145.455, "t1": 146.49, "txt": "POR SU CAMA", "key": ""}, {"t0": 146.49, "t1": 147.92, "txt": "A ESA HORA.", "key": ""}, {"t0": 147.92, "t1": 149.055, "txt": "Y LUEGO ESTÁ", "key": "LUEGO"}, {"t0": 149.055, "t1": 150.035, "txt": "LO QUE VIO", "key": ""}, {"t0": 150.035, "t1": 151.4, "txt": "UN TRABAJADOR DEL", "key": "TRABAJADOR"}, {"t0": 151.4, "t1": 152.425, "txt": "HOSPITAL.", "key": "HOSPITAL"}, {"t0": 152.425, "t1": 153.92, "txt": "ERA DE NOCHE.", "key": "NOCHE"}, {"t0": 153.92, "t1": 154.635, "txt": "AFUERA,", "key": "AFUERA"}, {"t0": 154.635, "t1": 155.67, "txt": "CERCA DE LA", "key": "CERCA"}, {"t0": 155.67, "t1": 156.44, "txt": "ENTRADA,", "key": "ENTRADA"}, {"t0": 156.44, "t1": 157.53, "txt": "SE CRUZÓ CON", "key": "CRUZÓ"}, {"t0": 157.53, "t1": 158.895, "txt": "UNA MUJER VESTIDA", "key": "VESTIDA"}, {"t0": 158.895, "t1": 160.065, "txt": "DE ENFERMERA,", "key": "ENFERMERA"}, {"t0": 160.065, "t1": 161.155, "txt": "CON UN BOLSO", "key": "BOLSO"}, {"t0": 161.155, "t1": 162.54, "txt": "EN LA MANO.", "key": ""}, {"t0": 162.54, "t1": 164.09, "txt": "NO LA CONOCÍA.", "key": "CONOCÍA"}, {"t0": 164.09, "t1": 165.51, "txt": "LE PREGUNTÓ ADÓNDE", "key": "PREGUNTÓ"}, {"t0": 165.51, "t1": 166.535, "txt": "IBA A ESAS", "key": ""}, {"t0": 166.535, "t1": 167.395, "txt": "HORAS.", "key": "HORAS"}, {"t0": 167.395, "t1": 168.25, "txt": "—ES TRABAJO", "key": "TRABAJO"}, {"t0": 168.25, "t1": 170.02, "txt": "LE RESPONDIÓ ELLA.", "key": "RESPONDIÓ"}, {"t0": 170.02, "t1": 171.315, "txt": "ÉL CONTÓ QUE,", "key": "CONTÓ"}, {"t0": 171.315, "t1": 172.405, "txt": "EN ESE MISMO", "key": "MISMO"}, {"t0": 172.405, "t1": 173.23, "txt": "INSTANTE,", "key": "INSTANTE"}, {"t0": 173.23, "t1": 174.76, "txt": "LA MUJER DESAPARECIÓ", "key": "DESAPARECIÓ"}, {"t0": 174.76, "t1": 175.895, "txt": "FRENTE A SUS", "key": "FRENTE"}, {"t0": 175.895, "t1": 176.7, "txt": "OJOS.", "key": ""}, {"t0": 176.7, "t1": 178.505, "txt": "LOS TESTIMONIOS CORRIERON", "key": "TESTIMONIOS"}, {"t0": 178.505, "t1": 180.22, "txt": "POR LOS PASILLOS.", "key": "PASILLOS"}, {"t0": 180.22, "t1": 180.935, "txt": "PRONTO,", "key": "PRONTO"}, {"t0": 180.935, "t1": 182.3, "txt": "MUCHOS NO QUERÍAN", "key": "QUERÍAN"}, {"t0": 182.3, "t1": 184.07, "txt": "QUEDARSE DE NOCHE.", "key": "QUEDARSE"}, {"t0": 184.07, "t1": 185.27, "txt": "EL MIEDO LLEGÓ", "key": "MIEDO"}, {"t0": 185.27, "t1": 186.855, "txt": "HASTA EL DEPARTAMENTO", "key": "DEPARTAMENTO"}, {"t0": 186.855, "t1": 187.945, "txt": "DE SALUD DEL", "key": "SALUD"}, {"t0": 187.945, "t1": 189.37, "txt": "CABO ORIENTAL.", "key": "ORIENTAL"}, {"t0": 189.37, "t1": 190.485, "txt": "SU PORTAVOZ,", "key": "PORTAVOZ"}, {"t0": 190.485, "t1": 191.655, "txt": "SIZWE KUPELO,", "key": "KUPELO"}, {"t0": 191.655, "t1": 192.745, "txt": "HABLÓ CON LA", "key": "HABLÓ"}, {"t0": 192.745, "t1": 194.22, "txt": "AGENCIA DE NOTICIAS", "key": "NOTICIAS"}, {"t0": 194.22, "t1": 194.825, "txt": "SAPA,", "key": ""}, {"t0": 194.825, "t1": 196.015, "txt": "Y LA HISTORIA", "key": "HISTORIA"}, {"t0": 196.015, "t1": 197.105, "txt": "SALIÓ EN LOS", "key": "SALIÓ"}, {"t0": 197.105, "t1": 198.985, "txt": "PERIÓDICOS DEL PAÍS.", "key": "PERIÓDICOS"}, {"t0": 198.985, "t1": 200.855, "txt": "—VAMOS A INVESTIGAR.", "key": "INVESTIGAR"}, {"t0": 200.855, "t1": 202.165, "txt": "NOS PREOCUPA QUE", "key": "PREOCUPA"}, {"t0": 202.165, "t1": 203.365, "txt": "EL PERSONAL SE", "key": "PERSONAL"}, {"t0": 203.365, "t1": 204.775, "txt": "NIEGUE A TRABAJAR", "key": "TRABAJAR"}, {"t0": 204.775, "t1": 205.925, "txt": "DE NOCHE.", "key": "NOCHE"}, {"t0": 205.925, "t1": 207.06, "txt": "Y HABÍA OTRA", "key": "HABÍA"}, {"t0": 207.06, "t1": 208.105, "txt": "PREOCUPACIÓN,", "key": "PREOCUPACIÓN"}, {"t0": 208.105, "t1": 209.765, "txt": "MUCHO MÁS SERIA.", "key": "MUCHO"}, {"t0": 209.765, "t1": 211.02, "txt": "SI LAS MÁQUINAS", "key": "MÁQUINAS"}, {"t0": 211.02, "t1": 212.59, "txt": "SE APAGABAN SOLAS,", "key": "APAGABAN"}, {"t0": 212.59, "t1": 213.845, "txt": "¿QUÉ PASARÍA EN", "key": "PASARÍA"}, {"t0": 213.845, "t1": 214.935, "txt": "MEDIO DE UNA", "key": "MEDIO"}, {"t0": 214.935, "t1": 216.98, "txt": "OPERACIÓN DE MADRUGADA?", "key": "OPERACIÓN"}, {"t0": 216.98, "t1": 217.96, "txt": "POR ESO EL", "key": ""}, {"t0": 217.96, "t1": 219.6, "txt": "DEPARTAMENTO ABRIÓ UNA", "key": "DEPARTAMENTO"}, {"t0": 219.6, "t1": 221.465, "txt": "INVESTIGACIÓN OFICIAL.", "key": "INVESTIGACIÓN"}, {"t0": 221.465, "t1": 222.665, "txt": "IMAGINA SER LA", "key": "IMAGINA"}, {"t0": 222.665, "t1": 224.195, "txt": "ENFERMERA DE GUARDIA", "key": "ENFERMERA"}, {"t0": 224.195, "t1": 225.455, "txt": "ESA SEMANA.", "key": "SEMANA"}, {"t0": 225.455, "t1": 226.655, "txt": "CAMINAS POR EL", "key": "CAMINAS"}, {"t0": 226.655, "t1": 228.24, "txt": "PASILLO DE MATERNIDAD", "key": "MATERNIDAD"}, {"t0": 228.24, "t1": 229.265, "txt": "A LAS TRES", "key": ""}, {"t0": 229.265, "t1": 230.76, "txt": "DE LA MAÑANA.", "key": "MAÑANA"}, {"t0": 230.76, "t1": 232.345, "txt": "ESCUCHAS PASOS DETRÁS", "key": "ESCUCHAS"}, {"t0": 232.345, "t1": 233.33, "txt": "DE TI.", "key": ""}, {"t0": 233.33, "t1": 234.68, "txt": "TE DAS VUELTA,", "key": "VUELTA"}, {"t0": 234.68, "t1": 235.705, "txt": "Y SOLO VES", "key": ""}, {"t0": 235.705, "t1": 236.685, "txt": "LA LUZ DEL", "key": ""}, {"t0": 236.685, "t1": 237.345, "txt": "FONDO,", "key": "FONDO"}, {"t0": 237.345, "t1": 238.535, "txt": "PARPADEANDO.", "key": "PARPADEANDO"}, {"t0": 238.535, "t1": 240.25, "txt": "—¿HAY ALGUIEN AHÍ?", "key": "ALGUIEN"}, {"t0": 240.25, "t1": 241.275, "txt": "SILENCIO.", "key": "SILENCIO"}, {"t0": 241.275, "t1": 242.365, "txt": "¿QUÉ PASÓ EN", "key": ""}, {"t0": 242.365, "t1": 243.73, "txt": "EL HOSPITAL SAINT", "key": "HOSPITAL"}, {"t0": 243.73, "t1": 244.755, "txt": "BARNABAS?", "key": "BARNABAS"}, {"t0": 244.755, "t1": 246.34, "txt": "PARA LOS TRABAJADORES", "key": "TRABAJADORES"}, {"t0": 246.34, "t1": 247.8, "txt": "QUE LO CONTARON,", "key": "CONTARON"}, {"t0": 247.8, "t1": 248.945, "txt": "HABÍA ALGO EN", "key": "HABÍA"}, {"t0": 248.945, "t1": 250.31, "txt": "ESOS PASILLOS QUE", "key": "PASILLOS"}, {"t0": 250.31, "t1": 251.235, "txt": "NO ERA DE", "key": ""}, {"t0": 251.235, "t1": 252.495, "txt": "ESTE MUNDO.", "key": "MUNDO"}, {"t0": 252.495, "t1": 253.97, "txt": "ALGUNOS HABLARON DE", "key": "HABLARON"}, {"t0": 253.97, "t1": 255.85, "txt": "UN ESPÍRITU MALIGNO.", "key": "ESPÍRITU"}, {"t0": 255.85, "t1": 257.05, "txt": "PERO HAY OTRAS", "key": "OTRAS"}, {"t0": 257.05, "t1": 258.35, "txt": "EXPLICACIONES.", "key": "EXPLICACIONES"}, {"t0": 258.35, "t1": 259.715, "txt": "UN HOSPITAL RURAL", "key": "HOSPITAL"}, {"t0": 259.715, "t1": 261.3, "txt": "CON FALLAS ELÉCTRICAS", "key": "ELÉCTRICAS"}, {"t0": 261.3, "t1": 262.83, "txt": "PUEDE TENER APARATOS", "key": "APARATOS"}, {"t0": 262.83, "t1": 264.14, "txt": "QUE SE REINICIAN", "key": "REINICIAN"}, {"t0": 264.14, "t1": 265.0, "txt": "SOLOS.", "key": "SOLOS"}, {"t0": 265.0, "t1": 266.255, "txt": "EL CANSANCIO DE", "key": "CANSANCIO"}, {"t0": 266.255, "t1": 267.4, "txt": "LOS TURNOS DE", "key": "TURNOS"}, {"t0": 267.4, "t1": 268.06, "txt": "NOCHE,", "key": "NOCHE"}, {"t0": 268.06, "t1": 269.085, "txt": "EL MIEDO Y", "key": "MIEDO"}, {"t0": 269.085, "t1": 270.34, "txt": "LOS RUMORES QUE", "key": "RUMORES"}, {"t0": 270.34, "t1": 271.54, "txt": "CORREN DE BOCA", "key": "CORREN"}, {"t0": 271.54, "t1": 272.74, "txt": "EN BOCA PUEDEN", "key": "PUEDEN"}, {"t0": 272.74, "t1": 274.215, "txt": "HACER QUE CUALQUIER", "key": "CUALQUIER"}, {"t0": 274.215, "t1": 275.625, "txt": "GOLPE O CUALQUIER", "key": "CUALQUIER"}, {"t0": 275.625, "t1": 277.1, "txt": "SOMBRA PAREZCA OTRA", "key": "PAREZCA"}, {"t0": 277.1, "t1": 277.905, "txt": "COSA.", "key": ""}, {"t0": 277.905, "t1": 278.93, "txt": "Y LA MUJER", "key": "MUJER"}, {"t0": 278.93, "t1": 280.075, "txt": "DE LA CESÁREA", "key": "CESÁREA"}, {"t0": 280.075, "t1": 281.33, "txt": "PUDO HABER SIDO", "key": "HABER"}, {"t0": 281.33, "t1": 282.86, "txt": "ATENDIDA POR ALGUIEN", "key": "ATENDIDA"}, {"t0": 282.86, "t1": 284.63, "txt": "QUE NADIE RECORDÓ.", "key": "RECORDÓ"}, {"t0": 284.63, "t1": 285.72, "txt": "HASTA HOY NO", "key": "HASTA"}, {"t0": 285.72, "t1": 287.085, "txt": "SE CONOCE NINGUNA", "key": "NINGUNA"}, {"t0": 287.085, "t1": 288.725, "txt": "CONCLUSIÓN PÚBLICA QUE", "key": "CONCLUSIÓN"}, {"t0": 288.725, "t1": 290.035, "txt": "EXPLIQUE TODO LO", "key": "EXPLIQUE"}, {"t0": 290.035, "t1": 291.405, "txt": "QUE CONTARON.", "key": "CONTARON"}, {"t0": 291.405, "t1": 292.66, "txt": "LO ÚNICO SEGURO", "key": "SEGURO"}, {"t0": 292.66, "t1": 293.555, "txt": "ES ESTO:", "key": ""}, {"t0": 293.555, "t1": 295.4, "txt": "DURANTE VARIAS SEMANAS,", "key": "DURANTE"}, {"t0": 295.4, "t1": 296.6, "txt": "EN UN HOSPITAL", "key": "HOSPITAL"}, {"t0": 296.6, "t1": 297.77, "txt": "DE SUDÁFRICA,", "key": "SUDÁFRICA"}, {"t0": 297.77, "t1": 299.465, "txt": "LAS ENFERMERAS TUVIERON", "key": "ENFERMERAS"}, {"t0": 299.465, "t1": 300.72, "txt": "MIEDO DE APAGAR", "key": "APAGAR"}, {"t0": 300.72, "t1": 301.76, "txt": "LA LUZ.", "key": ""}, {"t0": 301.76, "t1": 303.125, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 303.125, "t1": 304.6, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 304.6, "t1": 305.255, "txt": "TERROR.", "key": "TERROR"}], "nota": "Enfermeras, estudiantes y pacientes del hospital St Barnabas (Libode) denuncian fenómenos nocturnos. El Departamento de Salud del Cabo Oriental abre una investigación."};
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

  // ---------- T16: hospital Saint Barnabas (Libode, Sudáfrica, 2011) ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const enf = personaje({ adulto: true, piel: '#6e4a34', pelo: '#120c08', ojos: '#2a1a10', ropa: '#e9eef2', peinado: 'mono', liso: true });
  const enf2 = personaje({ adulto: true, piel: '#5a3a28', pelo: '#0e0906', ojos: '#2a1a10', ropa: '#8fb0d4', peinado: 'mono', liso: true });
  const fant = personaje({ adulto: true, piel: '#7a5640', pelo: '#0e0906', ojos: '#1a120c', ropa: '#f6f6f0', peinado: 'mono', liso: true });
  const pac = personaje({ adulto: true, piel: '#6a4430', pelo: '#120c08', ojos: '#2a1a10', ropa: '#a8c8d8', peinado: 'largo', liso: true });
  const est1 = personaje({ adulto: true, piel: '#5e3e2a', pelo: '#0e0906', ojos: '#2a1a10', ropa: '#3a5a8a', peinado: 'corto' });
  const est2 = personaje({ adulto: true, piel: '#76503a', pelo: '#120c08', ojos: '#2a1a10', ropa: '#7a3a3a', peinado: 'corto', lentes: true });
  const trab = personaje({ adulto: true, piel: '#5a3a28', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#2e3a2c', peinado: 'corto', bigote: true });
  const kup = personaje({ adulto: true, piel: '#5e3e2a', pelo: '#0e0906', ojos: '#2a1a10', ropa: '#22252e', peinado: 'corto', lentes: true });
  const todos = [enf, enf2, fant, pac, est1, est2, trab, kup];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  // la enfermera fantasma: translúcida y pálida, con su bolso
  const matsF = []; fant.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; if (o.material.emissive) { o.material.emissive = new THREE.Color('#9fb8ff'); o.material.emissiveIntensity = 0.35; } o.castShadow = false; matsF.push(o.material); } });
  const bolso = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.09), fis({ color: '#3a2418', roughness: 0.5, transparent: true })); bolso.position.set(0, -0.42, 0.05); fant.brazos[1].add(bolso); matsF.push(bolso.material);
  const cofia = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.1, 24), fis({ color: '#ffffff', transparent: true, emissive: new THREE.Color('#9fb8ff'), emissiveIntensity: 0.35 })); cofia.position.set(0, 0.27, 0.02); cofia.rotation.x = -0.3; fant.cab.add(cofia); matsF.push(cofia.material);
  const opacF = (a) => matsF.forEach(m => { m.opacity = a; m.depthWrite = a > 0.95; });
  const cofia2 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.1, 24), fis({ color: '#ffffff', roughness: 0.6 })); cofia2.position.set(0, 0.27, 0.02); cofia2.rotation.x = -0.3; enf.cab.add(cofia2);
  const linterna = new THREE.SpotLight('#fff4d8', 0, 9, 0.35, 0.5, 1.5); scene.add(linterna, linterna.target);

  // texturas comunes
  const baldosa = lienzo(512, 512, (c, w, h) => { for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { const l = ((x + y) / 64) % 2 ? 200 : 150; c.fillStyle = `rgb(${l},${l + 6},${l - 4})`; c.fillRect(x, y, 63, 63); }
    for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(60,50,40,${rnd() * 0.08})`; c.fillRect(rnd() * w, rnd() * h, 2, 2); } });
  baldosa.wrapS = baldosa.wrapT = THREE.RepeatWrapping;
  const matPiso = (rx, ry) => { const t = baldosa.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return fis({ map: t, roughness: 0.35, clearcoat: 0.6 }); };
  const paredH = lienzo(256, 512, (c, w, h) => { c.fillStyle = '#9fb8a8'; c.fillRect(0, 0, w, h); c.fillStyle = '#6f8a7a'; c.fillRect(0, h * 0.62, w, h * 0.38); c.fillStyle = '#4a5e52'; c.fillRect(0, h * 0.6, w, 8);
    for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(40,30,20,${rnd() * 0.06})`; c.fillRect(rnd() * w, rnd() * h, 3, 3); } });
  paredH.wrapS = THREE.RepeatWrapping;
  const matParedH = (rx) => { const t = paredH.clone(); t.needsUpdate = true; t.repeat.set(rx, 1); return fis({ map: t, roughness: 0.85 }); };
  const matMetal = fis({ color: '#c8ccd0', metalness: 0.8, roughness: 0.35 });
  const lampTubo = (grupo, x, y, z, largo = 1.2) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, largo), new THREE.MeshBasicMaterial({ color: '#eaf6ff' })); m.position.set(x, y, z); grupo.add(m); return m; };
  const puertaH = (grupo, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; grupo.add(g);
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.1, 0.06), fis({ color: '#d8d2c0', roughness: 0.6 })); p.position.y = 1.05; g.add(p);
    const v = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), new THREE.MeshBasicMaterial({ color: '#10161c' })); v.position.set(0, 1.55, 0.035); g.add(v);
    const mar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 2.18, 0.04), fis({ color: '#5a6a60', roughness: 0.6 })); mar.position.set(0, 1.09, -0.01); g.add(mar); return g; };

  // ---------- PASILLO del hospital (z = 40) ----------
  const pas = new THREE.Group(); pas.position.set(0, 0, 40); scene.add(pas);
  const tubos = [];
  { const L = 24; const pi = new THREE.Mesh(new THREE.PlaneGeometry(4, L), matPiso(4, 24)); pi.rotation.x = -Math.PI / 2; pi.position.z = -L / 2 + 3; pi.receiveShadow = true; pas.add(pi);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(L, 3), matParedH(12)); w.position.set(s * 2, 1.5, -L / 2 + 3); w.rotation.y = -s * Math.PI / 2; w.receiveShadow = true; pas.add(w); }
    const te = new THREE.Mesh(new THREE.PlaneGeometry(4, L), fis({ color: '#d8dcd8', roughness: 0.9 })); te.rotation.x = Math.PI / 2; te.position.set(0, 3, -L / 2 + 3); pas.add(te);
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), matParedH(2)); fondo.position.set(0, 1.5, -L + 3); pas.add(fondo);
    const atras = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), matParedH(2)); atras.position.set(0, 1.5, 3); atras.rotation.y = Math.PI; pas.add(atras);
    for (let z = 1; z > -L + 3; z -= 3) tubos.push(lampTubo(pas, 0, 2.97, z));
    for (let z = -1; z > -L + 4; z -= 4) { puertaH(pas, -1.97, z, Math.PI / 2); puertaH(pas, 1.97, z - 2, -Math.PI / 2); }
    // mostrador de enfermería
    const mos = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.05, 0.6), fis({ color: '#e0d8c4', roughness: 0.6 })); mos.position.set(-1.2, 0.52, 0.6); mos.rotation.y = Math.PI / 2; mos.castShadow = true; pas.add(mos);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.4), fis({ color: '#f4f1e8' })); fl.position.set(-1.2, 1.06, 0.4); pas.add(fl);
    const cartel = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.32), new THREE.MeshBasicMaterial({ map: lienzo(512, 116, (c, w, h) => { c.fillStyle = '#1a4a8a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 54px sans-serif'; c.textAlign = 'center'; c.fillText('MATERNITY  →', w / 2, 76); }) }));
    cartel.position.set(0, 2.6, -14); pas.add(cartel);
    // camilla vacía
    const cam1 = new THREE.Group(); cam1.position.set(1.3, 0, -6); pas.add(cam1);
    { const c = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 1.9), fis({ color: '#f0ece4', roughness: 0.8 })); c.position.y = 0.8; cam1.add(c);
      for (const [x, z] of [[-0.3, -0.85], [0.3, -0.85], [-0.3, 0.85], [0.3, 0.85]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.75), matMetal); p.position.set(x, 0.38, z); cam1.add(p); } } }
  const luzPas = [], fondoLuz = new THREE.PointLight('#dff0ff', 0, 7, 2); fondoLuz.position.set(0, 2.6, 40 - 19); scene.add(fondoLuz);
  for (const z of [1.5, -4.5, -10.5]) { const l = new THREE.PointLight('#e4f2ff', 0, 8, 2); l.position.set(0, 2.6, 40 + z); scene.add(l); luzPas.push(l); }
  const sombraF = new THREE.Group(); sombraF.position.set(0.3, 0, 40 - 18.5); scene.add(sombraF); sombraF.visible = false;
  { const cu = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.3, 8, 16), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.8 })); cu.position.y = 1.05; sombraF.add(cu);
    const ca = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.8 })); ca.position.y = 1.85; sombraF.add(ca); }

  // ---------- SALA: cuidados intensivos + maternidad (z = -40) ----------
  const uci = new THREE.Group(); uci.position.set(0, 0, -40); scene.add(uci);
  const cvMon = []; const monitores = [];
  const pintaMon = (c, w, h, t, on) => { c.fillStyle = '#04090a'; c.fillRect(0, 0, w, h); if (!on) return; c.strokeStyle = '#30ff70'; c.lineWidth = 4; c.shadowColor = '#30ff70'; c.shadowBlur = 10; c.beginPath();
    for (let x = 0; x < w; x += 3) { const f = ((x / w) * 3 + t * 1.2) % 1; let y = h * 0.42; if (f > 0.4 && f < 0.44) y -= h * 0.28 * Math.sin((f - 0.4) / 0.04 * Math.PI); if (f > 0.46 && f < 0.5) y += h * 0.1 * Math.sin((f - 0.46) / 0.04 * Math.PI); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    c.shadowBlur = 0; c.fillStyle = '#30ff70'; c.font = 'bold 40px monospace'; c.fillText('♥ 78', 12, h - 20); c.fillStyle = '#40c8ff'; c.fillText('SpO2 97', w - 190, h - 20); };
  { const pi = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), matPiso(10, 8)); pi.rotation.x = -Math.PI / 2; pi.receiveShadow = true; uci.add(pi);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(10, 3.2), matParedH(5)); pa.position.set(0, 1.6, -2.5); pa.receiveShadow = true; uci.add(pa);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.2), matParedH(4)); pl.position.set(-3.2, 1.6, 1.5); pl.rotation.y = Math.PI / 2; uci.add(pl);
    const pr = pl.clone(); pr.position.x = 3.6; pr.rotation.y = -Math.PI / 2; uci.add(pr);
    const te = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), fis({ color: '#d8dcd8', roughness: 0.9 })); te.rotation.x = Math.PI / 2; te.position.y = 3.2; uci.add(te);
    tubos.push(lampTubo(uci, -1.5, 3.17, 0, 1.4), lampTubo(uci, 1.8, 3.17, 0, 1.4));
    const ventU = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.1), new THREE.MeshBasicMaterial({ map: lienzo(128, 128, (c, w, h) => { c.fillStyle = '#0c1630'; c.fillRect(0, 0, w, h); c.fillStyle = '#eef3ff'; c.beginPath(); c.arc(90, 36, 12, 0, 7); c.fill(); }) }));
    ventU.position.set(0.2, 1.9, -2.48); uci.add(ventU);
    const cama = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); uci.add(g);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 2.1), fis({ color: '#b8c4cc', roughness: 0.5, metalness: 0.3 })); base.position.y = 0.25; g.add(base);
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 2.0), fis({ color: '#f4f1ea', roughness: 0.9 })); col.position.y = 0.58; g.add(col);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.9, 0.06), matMetal); cab.position.set(0, 0.7, -1.05); g.add(cab);
      const alm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.4), fis({ color: '#ffffff', roughness: 0.9 })); alm.position.set(0, 0.72, -0.8); alm.rotation.x = 0.35; g.add(alm);
      const sab = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.18, 1.2), fis({ color: '#cfe0ea', roughness: 0.9 })); sab.position.set(0, 0.72, 0.38); g.add(sab);
      g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
    const camaU = cama(-1.5, -0.9), camaM = cama(1.8, -0.9);
    // monitores junto a la cama de cuidados intensivos
    for (const [x, y, z] of [[-2.45, 1.45, -1.6], [-2.45, 0.95, -1.4]]) {
      const cv = document.createElement('canvas'); cv.width = 384; cv.height = 256; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; cvMon.push([cv, tx]);
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = 0.7; uci.add(g);
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.38, 0.16), fis({ color: '#d0d4d0', roughness: 0.4 })));
      const pant = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.3), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); pant.position.z = 0.081; g.add(pant);
      const brazo = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, y), matMetal); brazo.position.set(0, -y / 2, -0.05); g.add(brazo); monitores.push(g); }
    const suero = new THREE.Group(); suero.position.set(-0.6, 0, -1.7); uci.add(suero);
    { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.9), matMetal); p.position.y = 0.95; suero.add(p);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.05), fis({ color: '#e8f4ff', transmission: 0.6, roughness: 0.1, thickness: 0.05 })); b.position.set(0.08, 1.75, 0); suero.add(b); }
    // cortina entre camas
    const geo = new THREE.PlaneGeometry(2.0, 2.2, 30, 4); const pp = geo.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 14) * 0.05); geo.computeVertexNormals();
    const cort = new THREE.Mesh(geo, fis({ color: '#8ab0a0', roughness: 0.85, side: THREE.DoubleSide })); cort.position.set(0.2, 1.3, -0.4); cort.rotation.y = Math.PI / 2; uci.add(cort);
    uci.userData = { camaU, camaM };
    // lámpara de quirófano (para la toma de la operación)
    const qui = new THREE.Group(); qui.position.set(-1.5, 2.55, -0.6); uci.add(qui); qui.visible = false; uci.userData.qui = qui;
    { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.42, 0.14, 32), matMetal); qui.add(d);
      const f = new THREE.Mesh(new THREE.CircleGeometry(0.4, 32), new THREE.MeshBasicMaterial({ color: '#fffaf0' })); f.rotation.x = Math.PI / 2; f.position.y = -0.075; qui.add(f); } }
  const luzU = [new THREE.PointLight('#e4f2ff', 0, 8, 2), new THREE.PointLight('#e4f2ff', 0, 8, 2)]; luzU[0].position.set(-1.5, 2.8, -40); luzU[1].position.set(1.8, 2.8, -40); luzU.forEach(l => scene.add(l));
  const verde = new THREE.PointLight('#30ff70', 0, 3, 2); verde.position.set(-2.1, 1.3, -41.3); scene.add(verde);
  const luzQ = new THREE.SpotLight('#fff6e0', 0, 6, 0.5, 0.5, 1.4); luzQ.position.set(-1.5, 2.45, -40.6); luzQ.target.position.set(-1.5, 0.6, -40.6); scene.add(luzQ, luzQ.target);
  const lunaU = new THREE.SpotLight('#9fc0ff', 0, 10, 0.5, 0.6, 1.3); lunaU.position.set(0.2, 2.6, -43.5); lunaU.target.position.set(0.5, 0.5, -40); scene.add(lunaU, lunaU.target);

  // ---------- OFICINA del Departamento de Salud (x = -40) ----------
  const ofi = new THREE.Group(); ofi.position.set(-40, 0, 0); scene.add(ofi);
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), fis({ color: '#4a4440', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; ofi.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(10, 4), fis({ color: '#c8c0a8', roughness: 0.9 })); pa.position.set(0, 2, -1.6); ofi.add(pa);
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.9), new THREE.MeshBasicMaterial({ map: lienzo(640, 240, (c, w, h) => { c.fillStyle = '#1a5a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c230'; c.fillRect(0, h - 22, w, 22);
      c.fillStyle = '#fff'; c.font = 'bold 60px sans-serif'; c.textAlign = 'center'; c.fillText('DEPARTMENT OF HEALTH', w / 2, 100); c.font = '44px sans-serif'; c.fillText('EASTERN CAPE', w / 2, 168); }) }));
    logo.position.set(0, 2.25, -1.58); ofi.add(logo);
    const esc = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.8), matMadera); esc.position.set(0, 0.78, 0.5); ofi.add(esc);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.75, 0.04), matMadera); fr.position.set(0, 0.38, 0.88); ofi.add(fr);
    for (const x of [-0.25, 0, 0.25]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3), fis({ color: '#111' })); m.position.set(x, 0.96, 0.75); m.rotation.x = -0.4; ofi.add(m);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), fis({ color: ['#c02020', '#2040a0', '#e0a020'][(x * 4 + 1) | 0] || '#333', roughness: 0.4 })); b.position.set(x, 1.1, 0.82); ofi.add(b); }
    const lamp = new THREE.PointLight('#ffe0b0', 5, 6, 2); lamp.position.set(0.8, 2.2, 1.6); ofi.add(lamp); }

  // ---------- exterior: cartel del hospital sobre la casa de ladrillo ----------
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.55), new THREE.MeshBasicMaterial({ map: lienzo(768, 140, (c, w, h) => { c.fillStyle = '#f2efe6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a4a8a'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
      c.fillStyle = '#1a4a8a'; c.font = 'bold 54px sans-serif'; c.textAlign = 'center'; c.fillText('ST BARNABAS HOSPITAL', w / 2, 92); }) }));
    s.position.set(-1.6, 2.42, 0.14); ext.add(s);
    const cruz = new THREE.Group(); cruz.position.set(1.6, 3.8, 0.12); ext.add(cruz);
    for (const [w, h] of [[0.7, 0.22], [0.22, 0.7]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: '#ff3030', toneMapped: false })); cruz.add(m); }
    const luzCruz = new THREE.PointLight('#ff3030', 2, 4, 2); luzCruz.position.set(61.6, 3.8, 0.8); scene.add(luzCruz); }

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
  const notaHTML = (txt) => `<div style="position:absolute;left:10%;right:10%;top:28%;background:#f4f1e8;padding:${k3 * 26}px;transform:rotate(-2deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:Maq;font-size:${k3 * 28}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">PRENSA · SUDÁFRICA · 5-03-2011</div>` +
    `<div style="font-family:Osw;font-weight:700;font-size:${k3 * 44}px;line-height:1.05;margin-bottom:10px">Hospital staff terrorised by 'evil spirit'</div>${txt}</div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.enojo(-0.5 * miedo); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const salaModo = (s) => { dorm.visible = s === 'dorm'; sala.visible = s === 'sala'; };
  const E = ext.position, P = pas.position, U = uci.position, O = ofi.position;
  let monT = -1, monOn = null;
  const monitor = (t, on) => { const key = on ? Math.floor(t * 12) : -2; if (key === monT && on === monOn) return; monT = key; monOn = on;
    for (const [cv, tx] of cvMon) { pintaMon(cv.getContext('2d'), cv.width, cv.height, t, on); tx.needsUpdate = true; } };
  const sentada = (p, x, z) => { pon(p, x, 1.5, z, 0); p.g.rotation.x = -0.18; p.brazos.forEach((b, j) => { b.rotation.x = -0.5; b.rotation.z = (j ? 1 : -1) * 0.3; }); };

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; linterna.intensity = 0; luzPasillo.intensity = 0; luna.intensity = 0;
    luzPas.forEach(l => l.intensity = 0); fondoLuz.intensity = 0; luzU.forEach(l => l.intensity = 0); verde.intensity = 0; luzQ.intensity = 0; lunaU.intensity = 0;
    sombraF.visible = false; uci.userData.qui.visible = false; opacF(0.55); tubos.forEach(m => m.material.color.set('#eaf6ff'));
    todos.forEach(p => { p.g.rotation.x = 0; p.brazos.forEach((b, j) => { b.rotation.set(0, 0, (j ? 1 : -1) * 0.25); }); });
    hoja.position.set(-0.4, 1.05, 0.75); hoja.rotation.y = 0.9;
    const parpadeo = (base, fuerza = 1) => base * (Math.sin(t * 23) > 0.85 - 0.3 * fuerza ? 0.15 : 1);
    const pasillo = (int = 9, fondoFlick = true) => { salaModo('x'); luzPas.forEach((l, i) => l.intensity = int * (i === 2 ? 0.7 : 1)); fondoLuz.intensity = fondoFlick ? parpadeo(7, 1) : 7;
      tubos.forEach((m, i) => { if (i === 6 && fondoFlick) m.material.color.set(Math.sin(t * 23) > 0.55 ? '#2a3038' : '#eaf6ff'); }); };
    const salaH = (int = 6) => { salaModo('x'); luzU.forEach(l => l.intensity = int); lunaU.intensity = 18; };
    const habit = () => { salaModo('dorm'); luna.intensity = 55; pintarReloj(sh.hora ? sh.hora.replace(/ ?[AP]M/, '') : '3:07'); };
    switch (sh.n) {
      case 'gancho': case 'monitores': case 'reinicia': { salaH(sh.n === 'gancho' ? 2.5 : 3); mostrar(enf);
        const on = sh.n === 'gancho' ? !(ti > 0.8 && ti < 3.2) : (Math.floor(ti / 1.6) % 2 === 1); monitor(t, on); verde.intensity = on ? 2.2 : 0;
        pon(enf, U.x - 1.5, 1.62, U.z - 0.3, 0.3); expre(enf, t, 0, { miedo: on ? 1 : 0.4, mirar: [-0.8, 0.1] }); enf.cab.rotation.y = -0.5; enf.brazos[0].rotation.set(-0.6, 0, -0.5); if (on) enf.abrir(0.4);
        if (sh.n === 'monitores') { mostrar(); cam.fov = vert ? 34 : 26; cam.position.set(U.x - 1.4, 1.4, U.z - 0.2); cam.lookAt(U.x - 2.45, 1.2, U.z - 1.5); }
        else { cam.fov = vert ? 48 : 38; cam.position.set(U.x - 1.0 - k * 0.2, 1.75, U.z + 2.1); cam.lookAt(U.x - 1.95, 1.3, U.z - 0.8); llave.intensity = 1.8; llave.position.set(U.x - 1.2, 2.0, U.z + 0.8); }
        break; }
      case 'uci': { salaH(3); mostrar(); monitor(t, true); verde.intensity = 2.2; cam.fov = vert ? 50 : 40; cam.position.set(U.x + 1.6 - k * 0.6, 1.8, U.z + 2.6); cam.lookAt(U.x - 1.6, 1.0, U.z - 1.0); break; }
      case 'enf_uci': case 'enf_habla': { salaH(3); mostrar(enf); monitor(t, true); verde.intensity = 2.2; pon(enf, U.x - 1.2, 1.62, U.z + 0.6, 0.5);
        expre(enf, t, 0, { miedo: 1, mirar: [-0.4, 0], spk: sh.n === 'enf_habla' ? 'E' : null }); caraCam(enf, 1.85, 0.35, 30); break; }
      case 'ext': case 'ext_final': case 'ext_final2': { salaModo('x'); mostrar();
        cam.fov = vert ? 52 : 40; if (sh.n === 'ext') { cam.position.set(E.x + 2.0 - k * 1.2, 1.7 + k * 0.4, 10 - k * 2); cam.lookAt(E.x - 0.6, 2.4, 0); }
        else { cam.position.set(E.x - 3.0 + k * 1.5, 1.4 + k * 0.8, 11 - k * 2.5); cam.lookAt(E.x, 3.0, -1); } break; }
      case 'pasillo': case 'pasillo_vacio': case 'pasillo_fin': { pasillo(sh.n === 'pasillo_fin' ? 9 * Math.max(0, 1 - k * 1.3) : 8); mostrar();
        if (sh.n === 'pasillo_vacio') { sombraF.visible = Math.sin(t * 23) > 0.55; }
        cam.fov = vert ? 50 : 40; cam.position.set(P.x + 0.3, 1.6, P.z + 2.2 - k * 2.5); cam.lookAt(P.x, 1.4, P.z - 18); break; }
      case 'guardia': case 'rumores': case 'cansancio': { pasillo(9, false); mostrar(enf, enf2, trab);
        pon(enf, P.x - 0.4, 1.62, P.z + 0.4, -0.5); pon(enf2, P.x + 0.5, 1.62, P.z + 0.2, 0.6); pon(trab, P.x + 0.1, 1.62, P.z - 0.6, 0.1);
        [enf, enf2, trab].forEach((p, i) => expre(p, t, 0, { miedo: sh.n === 'guardia' ? 0.3 : 0.9, mirar: [i === 0 ? 0.4 : -0.4, 0], fase: i * 0.9 }));
        if (sh.n === 'rumores') { enf.abrir(habla('N', t) * 0.6); }
        cam.fov = vert ? 46 : 36; cam.position.set(P.x - 0.2 + k * 0.3, 1.6, P.z + 3.0 - k * 0.3); cam.lookAt(P.x, 1.35, P.z); break; }
      case 'estudiantes': case 'estudiantes2': { habit(); mostrar(est1, est2);
        if (sh.n === 'estudiantes') { sentada(est1, -1.6, -1.2); sentada(est2, 1.0, -1.2); [est1, est2].forEach((p, i) => { expre(p, t, 0, { miedo: ti > 1.5 ? 1 : 0.2, mirar: [ti > 1.5 ? 0.8 : 0, 0], fase: i }); p.parpado(ti > 1.0 ? parp(t, i) : 1); });
          cam.fov = vert ? 46 : 36; cam.position.set(-0.3 + k * 0.3, 1.9, 2.6); cam.lookAt(-0.3, 1.0, -1.2); }
        else { pon(est1, -0.4, 1.62, 0.6, 0.6); pon(est2, 0.5, 1.62, 0.5, -0.6); [est1, est2].forEach((p, i) => expre(p, t, 0, { miedo: 0.8, mirar: [i ? -0.5 : 0.5, 0], fase: i })); est2.abrir(habla('N', t) * 0.5);
          cam.fov = vert ? 50 : 40; cam.position.set(0.1, 1.6, 3.8 - k * 0.3); cam.lookAt(0, 1.3, 0.4); llave.intensity = 3; llave.position.set(0, 2.0, 2.0); }
        break; }
      case 'puerta': { habit(); mostrar(); hoja.position.set(0, 1.05, 0); hoja.rotation.y = 0; const g = (ti % 1.2) < 0.12;
        if ((ti % 1.2) < 0.25 && ti < 3.6) extra = golpe('TOC TOC'); hoja.position.x = g ? -0.02 : 0;
        cam.fov = vert ? 44 : 34; cam.position.set(1.2 + (g ? 0.01 : 0), 1.5, 1.6); cam.lookAt(3.48, 1.3, 1.2); break; }
      case 'est_habla': { habit(); mostrar(est1); pon(est1, 2.4, 1.62, 0.9, 1.4); expre(est1, t, 0, { miedo: 0.9, mirar: [0.2, 0], spk: 'S' }); caraCam(est1, 1.85, -0.35, 30); llave.intensity = 1.8; break; }
      case 'abren': { habit(); mostrar(est1); hoja.position.set(-0.4, 1.05, 0.75); hoja.rotation.y = Math.min(0.9, ti * 1.2); luzPasillo.intensity = 30 * Math.min(1, ti);
        pon(est1, 2.6, 1.62, 1.1, 1.57); expre(est1, t, 0, { miedo: 1, mirar: [0, 0] });
        cam.fov = vert ? 46 : 36; cam.position.set(0.0, 1.6, 2.2 - k * 0.3); cam.lookAt(3.4, 1.3, 1.1); break; }
      case 'maternidad': case 'fant_cama': case 'fant_habla': case 'pac': case 'pac_pregunta': { salaH(sh.n === 'pac_pregunta' ? 4 : 1.2); const M = uci.userData.camaM.position;
        const vis = [pac]; sentada(pac, U.x + M.x, U.z + M.z - 0.5);
        const ff = sh.n === 'fant_cama' || sh.n === 'fant_habla'; if (ff) vis.push(fant); if (sh.n === 'pac_pregunta') vis.push(enf2); mostrar(...vis);
        expre(pac, t, 0, { miedo: sh.n === 'maternidad' ? 0.2 : 1, mirar: [sh.n === 'pac_pregunta' ? 0.6 : 0, ff || sh.n === 'pac' ? -0.7 : 0] });
        if (sh.n === 'maternidad') pac.parpado(0.85);
        if (ff) { pon(fant, U.x + M.x - 0.85, 1.62, U.z + M.z - 0.2, 1.2); opacF(0.6 + Math.sin(t * 5) * 0.08); expre(fant, t, 0, { miedo: 0, mirar: [0, -0.5], spk: 'F' }); fant.brazos[1].rotation.set(-0.9, 0, 0.4); fant.brazos[0].rotation.set(-0.9, 0, -0.4); fant.cab.rotation.x = 0.4; }
        if (sh.n === 'pac_pregunta') { pon(enf2, U.x + M.x + 0.85, 1.62, U.z + M.z + 0.3, -1.3); expre(enf2, t, 0, { miedo: 0.5, mirar: [-0.3, -0.2] }); pac.abrir(habla('N', t) * 0.5); }
        if (sh.n === 'pac' || sh.n === 'pac_pregunta') { caraCam(pac, 1.85, 0.35, 30); if (sh.n === 'pac_pregunta') { cam.fov = vert ? 44 : 34; cam.position.set(U.x + M.x + 0.2, 1.8, U.z + M.z + 2.6); cam.lookAt(U.x + M.x + 0.3, 1.3, U.z + M.z - 0.1); } }
        else if (sh.n === 'fant_habla') { cam.fov = vert ? 34 : 26; const h = pac.cab.getWorldPosition(new THREE.Vector3()); cam.position.set(h.x + 1.3, h.y + 0.25, h.z + 1.3); cam.lookAt(h.x - 0.35, h.y - 0.05, h.z); llave.intensity = 1.6; llave.position.set(h.x + 0.6, h.y + 0.8, h.z + 0.8); }
        else { cam.fov = vert ? 44 : 34; cam.position.set(U.x + M.x + 1.4 - k * 0.3, 1.9, U.z + M.z + 2.3); cam.lookAt(U.x + M.x - 0.3, 1.2, U.z + M.z - 0.4); }
        break; }
      case 'ext_trab': case 'ext_fant': case 'fant2_habla': case 'desaparece': { salaModo('x');
        pon(trab, E.x + 0.8 - (sh.n === 'ext_trab' ? k * 1.0 : 1.0), 1.62, 3.0, -1.4); const vis = [trab];
        if (sh.n !== 'ext_trab') { vis.push(fant); pon(fant, E.x - 1.2, 1.62, 3.1, 1.6); opacF(sh.n === 'desaparece' ? Math.max(0, 0.75 * (1 - ti * 0.9)) : 0.72); expre(fant, t, 0, { miedo: 0, mirar: [0, 0], spk: 'F' }); fant.brazos[1].rotation.z = 0.1; }
        mostrar(...vis); expre(trab, t, 0, { miedo: sh.n === 'ext_trab' ? 0.2 : sh.n === 'desaparece' ? 1 : 0.6, mirar: [0, 0] }); if (sh.n === 'ext_trab') trab.g.position.y += Math.abs(Math.sin(t * 7)) * 0.03; if (sh.n === 'desaparece') trab.abrir(0.7);
        if (sh.n === 'fant2_habla') { trab.g.visible = false; caraCam(fant, 1.85, 0.35, 30); }
        else if (sh.n === 'desaparece') { cam.fov = vert ? 44 : 34; cam.position.set(E.x - 0.2, 1.7, 7.0 - k * 0.6); cam.lookAt(E.x - 0.6, 1.5, 3.0); }
        else { const cx = sh.n === 'ext_trab' ? E.x + 0.3 - k * 0.5 : E.x - 0.7; cam.fov = vert ? 48 : 38; cam.position.set(cx, 1.9, 7.5 - k * 0.6); cam.lookAt(cx, 1.6, 2.6); }
        break; }
      case 'oficina': case 'kup_habla': case 'periodico': { salaModo('x'); mostrar(kup); pon(kup, O.x, 1.62, O.z + 0.0, 0); expre(kup, t, 0, { miedo: 0.15, mirar: [0, 0], spk: sh.n === 'kup_habla' ? 'K' : null }); kup.enojo(0.15);
        if (sh.n === 'kup_habla') caraCam(kup, 1.85, 0.35, 30);
        else { cam.fov = vert ? 46 : 36; cam.position.set(O.x + 0.6, 1.6, O.z + 3.4 - k * 0.4); cam.lookAt(O.x, 1.4, O.z); if (sh.n === 'periodico' && k > 0.15) extra = notaHTML(D.nota || ''); }
        break; }
      case 'quirofano': { salaH(0.6); mostrar(); uci.userData.qui.visible = true; const on = Math.sin(t * 9) > -0.2 || ti < 1.5; luzQ.intensity = on ? 14 : 0; monitor(t, on); verde.intensity = on ? 2 : 0;
        cam.fov = vert ? 44 : 34; cam.position.set(U.x + 0.6, 2.0, U.z + 2.0 - k * 0.4); cam.lookAt(U.x - 1.6, 1.0, U.z - 0.8); break; }
      case 'camina': case 'pasos': case 'enf_habla2': { pasillo(7); mostrar(enf); linterna.intensity = 0;
        if (sh.n === 'camina') { pon(enf, P.x - 0.2, 1.62, P.z - 2 - k * 2.5, Math.PI); enf.g.position.y += Math.abs(Math.sin(t * 6)) * 0.03; expre(enf, t, 0, { miedo: 0.5 });
          cam.fov = vert ? 46 : 36; cam.position.set(P.x + 0.2, 1.7, P.z + 1.2 - k * 2.5); cam.lookAt(P.x - 0.2, 1.3, P.z - 8 - k * 2.5); }
        else { pon(enf, P.x - 0.2, 1.62, P.z - 4.5, Math.min(Math.PI, ti * 2.5) - Math.PI + 0.2); expre(enf, t, 0, { miedo: 1, mirar: [0, 0], spk: sh.n === 'enf_habla2' ? 'E' : null });
          if (sh.n === 'pasos') { enf.g.rotation.y = Math.PI - Math.min(Math.PI - 0.2, ti * 2.5); cam.fov = vert ? 40 : 32; cam.position.set(P.x + 0.4, 1.65, P.z - 2.4); cam.lookAt(P.x - 0.2, 1.45, P.z - 4.5); llave.intensity = 1.5; llave.position.set(P.x, 2.2, P.z - 3.4); }
          else { enf.g.rotation.y = 0.2; caraCam(enf, 1.85, 0.35, 30); } }
        break; }
      case 'trab_rostro': { salaModo('x'); mostrar(trab); pon(trab, E.x - 0.2, 1.62, 3.0, -0.3); expre(trab, t, 0, { miedo: 1, mirar: [-0.5, 0] }); trab.abrir(0.5); caraCam(trab, 1.85, 0.35, 30); break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
