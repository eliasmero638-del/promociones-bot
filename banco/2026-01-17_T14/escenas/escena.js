// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 316.44, "segs": [{"spk": "N", "t0": 0.3, "dur": 51.09, "words": [[0.0, 0.285], [0.345, 0.905], [0.965, 1.25], [1.31, 1.705], [1.765, 2.38], [2.44, 2.66], [2.72, 3.445], [3.505, 3.955], [4.365, 4.585], [4.645, 5.04], [5.1, 5.33], [5.39, 5.675], [5.735, 6.24], [6.3, 6.585], [6.645, 7.095], [7.155, 7.715], [8.125, 8.795], [9.005, 9.565], [9.775, 10.39], [10.8, 11.195], [11.255, 11.485], [11.545, 11.83], [11.89, 12.615], [12.675, 13.18], [13.24, 13.46], [13.52, 13.97], [14.38, 14.61], [14.67, 14.955], [15.015, 15.41], [15.47, 16.14], [16.35, 16.58], [16.64, 17.145], [17.205, 17.71], [17.77, 18.11], [18.17, 18.565], [18.625, 18.855], [18.915, 19.53], [19.74, 20.08], [20.14, 20.92], [21.13, 21.69], [21.75, 21.98], [22.04, 22.655], [22.865, 23.315], [23.375, 23.99], [24.05, 24.27], [24.33, 24.615], [24.675, 25.345], [25.405, 25.635], [25.695, 26.365], [26.425, 26.765], [26.825, 27.33], [27.39, 28.005], [28.065, 28.68], [29.09, 29.32], [29.38, 29.775], [29.835, 30.285], [30.495, 31.11], [31.32, 31.715], [31.775, 32.005], [32.065, 32.845], [33.255, 33.595], [33.655, 33.94], [34.0, 34.395], [34.455, 34.905], [35.315, 35.655], [35.715, 36.165], [36.225, 36.51], [36.57, 36.855], [36.915, 37.585], [37.995, 38.5], [38.56, 38.845], [38.905, 39.355], [39.415, 39.635], [39.695, 39.925], [39.985, 40.325], [40.735, 41.075], [41.135, 41.75], [41.81, 42.04], [42.1, 42.715], [42.775, 42.995], [43.055, 43.285], [43.345, 43.74], [43.8, 44.25], [44.66, 45.0], [45.06, 45.29], [45.35, 45.91], [45.97, 46.42], [46.83, 47.17], [47.23, 47.515], [47.575, 47.915], [48.125, 48.345], [48.405, 48.8], [49.01, 49.23], [49.29, 49.685], [49.895, 50.29], [50.35, 50.635], [50.695, 51.09]]}, {"spk": "A", "t0": 51.8, "dur": 1.82, "words": [[0.0, 0.45], [0.86, 1.31], [1.37, 1.82]]}, {"spk": "N", "t0": 54.03, "dur": 19.35, "words": [[0.0, 0.505], [0.565, 1.125], [1.185, 1.47], [1.53, 2.145], [2.555, 2.785], [2.845, 3.405], [3.465, 4.135], [4.195, 4.425], [4.485, 4.99], [5.05, 5.555], [5.615, 5.845], [5.905, 6.465], [6.525, 6.745], [6.805, 7.035], [7.095, 7.435], [7.495, 8.055], [8.265, 8.495], [8.555, 9.005], [9.065, 9.405], [9.465, 9.75], [9.81, 10.095], [10.155, 10.605], [11.015, 11.235], [11.295, 11.69], [11.75, 12.2], [12.26, 12.49], [12.55, 12.78], [12.84, 13.235], [13.295, 13.8], [14.21, 14.495], [14.555, 15.005], [15.065, 15.295], [15.355, 15.585], [15.645, 15.93], [15.99, 16.385], [16.445, 16.84], [16.9, 17.35], [17.41, 17.64], [17.7, 17.93], [17.99, 18.55], [18.61, 18.84], [18.9, 19.35]]}, {"spk": "A", "t0": 73.79, "dur": 3.985, "words": [[0.0, 0.34], [0.4, 0.795], [0.855, 1.25], [1.31, 1.65], [1.71, 2.325], [2.385, 2.615], [2.675, 3.07], [3.48, 3.985]]}, {"spk": "N", "t0": 78.185, "dur": 47.645, "words": [[0.0, 0.285], [0.345, 0.905], [0.965, 1.25], [1.31, 1.76], [1.82, 2.325], [2.535, 2.82], [2.88, 3.44], [3.5, 4.06], [4.12, 4.405], [4.465, 5.135], [5.345, 5.96], [6.02, 6.305], [6.365, 6.98], [7.19, 7.805], [7.865, 8.15], [8.21, 8.66], [8.72, 8.94], [9.0, 9.56], [9.62, 9.85], [9.91, 10.525], [10.935, 11.22], [11.28, 11.84], [11.9, 12.515], [12.575, 13.355], [13.765, 14.16], [14.22, 14.67], [14.73, 15.015], [15.075, 15.525], [15.935, 16.22], [16.28, 16.675], [16.735, 17.57], [17.63, 17.86], [17.92, 18.48], [18.54, 18.76], [18.82, 19.05], [19.11, 19.725], [19.785, 20.235], [20.645, 20.93], [20.99, 21.605], [21.665, 21.895], [21.955, 22.57], [22.63, 22.86], [22.92, 23.205], [23.265, 23.99], [24.4, 24.685], [24.745, 25.25], [25.31, 25.705], [25.765, 25.995], [26.055, 26.78], [27.19, 27.475], [27.535, 28.095], [28.155, 28.715], [28.775, 29.06], [29.12, 29.625], [30.035, 30.265], [30.325, 30.83], [30.89, 31.505], [31.565, 31.795], [31.855, 32.085], [32.145, 32.595], [32.655, 33.05], [33.11, 33.33], [33.39, 33.62], [33.68, 34.35], [34.56, 34.9], [34.96, 35.52], [35.93, 36.435], [36.495, 36.725], [36.785, 37.29], [37.35, 37.635], [37.695, 38.255], [38.315, 38.545], [38.605, 39.22], [39.28, 39.51], [39.57, 39.855], [39.915, 40.255], [40.315, 40.545], [40.605, 41.055], [41.465, 41.685], [41.745, 41.975], [42.035, 42.43], [42.49, 42.94], [43.0, 43.22], [43.28, 43.565], [43.625, 44.075], [44.135, 44.695], [44.905, 45.355], [45.415, 45.645], [45.705, 45.935], [45.995, 46.39], [46.45, 46.68], [46.74, 47.19], [47.25, 47.645]]}, {"spk": "B", "t0": 126.24, "dur": 6.05, "words": [[0.0, 0.23], [0.29, 0.905], [0.965, 1.305], [1.365, 1.87], [2.28, 2.5], [2.56, 2.79], [2.85, 3.245], [3.305, 3.535], [3.595, 4.155], [4.565, 4.905], [4.965, 5.195], [5.255, 5.65], [5.71, 6.05]]}, {"spk": "N", "t0": 132.7, "dur": 28.79, "words": [[0.0, 0.615], [0.675, 0.96], [1.02, 1.525], [1.935, 2.77], [2.83, 3.06], [3.12, 3.625], [3.685, 3.915], [3.975, 4.205], [4.265, 4.55], [4.61, 4.83], [4.89, 5.45], [5.51, 5.74], [5.8, 6.415], [6.475, 6.98], [7.39, 7.73], [7.79, 8.295], [8.705, 9.265], [9.325, 9.61], [9.67, 10.23], [10.29, 10.575], [10.635, 11.03], [11.09, 11.705], [11.765, 11.985], [12.045, 12.605], [13.015, 13.245], [13.305, 14.03], [14.09, 14.43], [14.49, 14.72], [14.78, 15.285], [15.345, 15.63], [15.69, 16.305], [16.515, 16.855], [16.915, 17.2], [17.26, 17.545], [17.605, 18.11], [18.52, 18.75], [18.81, 19.26], [19.32, 19.55], [19.61, 19.84], [19.9, 20.295], [20.355, 20.695], [20.755, 21.15], [21.21, 21.44], [21.5, 21.95], [22.36, 22.645], [22.705, 23.21], [23.27, 23.5], [23.56, 24.01], [24.07, 24.52], [24.93, 25.15], [25.21, 25.44], [25.5, 26.17], [26.23, 26.9], [26.96, 27.19], [27.25, 27.7], [27.76, 27.99], [28.05, 28.28], [28.34, 28.79]]}, {"spk": "S", "t0": 161.9, "dur": 3.31, "words": [[0.0, 0.395], [0.455, 0.85], [1.26, 1.49], [1.55, 1.89], [1.95, 2.51], [2.57, 2.91], [2.97, 3.31]]}, {"spk": "A", "t0": 165.62, "dur": 1.67, "words": [[0.0, 0.23], [0.29, 0.63], [1.04, 1.27], [1.33, 1.67]]}, {"spk": "N", "t0": 167.7, "dur": 33.975, "words": [[0.0, 0.23], [0.29, 0.795], [0.855, 1.25], [1.31, 1.54], [1.6, 1.885], [1.945, 2.615], [2.675, 2.895], [2.955, 3.185], [3.245, 3.475], [3.535, 4.04], [4.1, 4.55], [4.96, 5.52], [5.58, 6.195], [6.405, 6.965], [7.025, 7.75], [8.16, 8.61], [8.67, 9.23], [9.29, 9.575], [9.635, 10.085], [10.145, 10.43], [10.49, 11.05], [11.11, 11.835], [11.895, 12.18], [12.24, 12.525], [12.585, 13.09], [13.15, 13.545], [13.755, 13.975], [14.035, 14.32], [14.38, 14.83], [14.89, 15.285], [15.345, 15.565], [15.625, 16.075], [16.135, 16.365], [16.425, 16.875], [16.935, 17.495], [17.905, 18.135], [18.195, 18.81], [18.87, 19.43], [19.49, 19.775], [19.835, 20.34], [20.4, 20.685], [20.745, 21.36], [21.42, 21.705], [21.765, 22.27], [22.48, 23.095], [23.155, 23.605], [23.665, 23.885], [23.945, 24.45], [24.51, 24.96], [25.37, 25.93], [25.99, 26.385], [26.595, 27.155], [27.365, 28.145], [28.355, 28.805], [28.865, 29.59], [30.0, 30.56], [30.62, 30.85], [30.91, 31.36], [31.57, 31.8], [31.86, 32.31], [32.52, 33.135], [33.195, 33.975]]}, {"spk": "K", "t0": 202.085, "dur": 4.77, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.305], [1.365, 1.76], [2.17, 2.4], [2.46, 3.185], [3.245, 3.75], [3.81, 4.205], [4.265, 4.77]]}, {"spk": "N", "t0": 207.265, "dur": 22.905, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.195], [1.255, 1.485], [1.545, 2.38], [2.44, 2.78], [2.84, 3.345], [3.555, 3.785], [3.845, 4.46], [4.87, 5.09], [5.15, 5.6], [5.66, 6.11], [6.17, 6.51], [6.57, 6.855], [6.915, 7.31], [7.37, 7.765], [7.825, 8.33], [8.39, 8.73], [8.94, 9.225], [9.285, 9.68], [9.74, 10.08], [10.14, 10.645], [10.705, 10.935], [10.995, 11.5], [11.56, 11.79], [11.85, 12.41], [12.62, 13.07], [13.13, 13.745], [13.805, 14.255], [14.315, 14.655], [15.065, 15.46], [15.52, 15.805], [15.865, 16.48], [16.69, 17.14], [17.2, 17.54], [17.6, 18.16], [18.22, 18.505], [18.565, 18.795], [18.855, 19.415], [19.625, 19.91], [19.97, 20.53], [20.59, 20.82], [20.88, 21.33], [21.39, 22.005], [22.065, 22.285], [22.345, 22.905]]}, {"spk": "H", "t0": 230.58, "dur": 5.355, "words": [[0.0, 0.34], [0.4, 0.905], [0.965, 1.415], [1.475, 1.815], [1.875, 2.325], [2.735, 2.955], [3.015, 3.355], [3.415, 3.645], [3.705, 4.21], [4.27, 4.72], [4.78, 5.01], [5.07, 5.355]]}, {"spk": "N", "t0": 236.345, "dur": 15.275, "words": [[0.0, 0.615], [0.675, 1.07], [1.13, 1.415], [1.475, 1.705], [1.765, 2.325], [2.385, 2.78], [2.99, 3.275], [3.335, 3.675], [3.735, 3.965], [4.025, 4.42], [4.48, 4.875], [5.085, 5.37], [5.43, 5.825], [5.885, 6.335], [6.745, 7.195], [7.255, 7.65], [7.71, 7.995], [8.055, 8.34], [8.4, 8.685], [8.745, 9.14], [9.2, 9.54], [9.6, 9.995], [10.055, 10.615], [10.825, 11.045], [11.105, 11.39], [11.45, 11.735], [11.795, 12.355], [12.565, 12.795], [12.855, 13.305], [13.365, 13.815], [14.025, 14.42], [14.48, 14.765], [14.825, 15.275]]}, {"spk": "S", "t0": 252.03, "dur": 2.76, "words": [[0.0, 0.23], [0.29, 0.52], [0.58, 0.92], [0.98, 1.375], [1.785, 2.015], [2.075, 2.305], [2.365, 2.76]]}, {"spk": "N", "t0": 255.2, "dur": 59.745, "words": [[0.0, 0.22], [0.28, 0.785], [0.845, 1.075], [1.135, 1.75], [1.81, 2.04], [2.1, 2.385], [2.445, 3.17], [3.23, 3.735], [3.795, 4.015], [4.075, 4.525], [4.735, 5.35], [5.41, 5.75], [5.81, 6.04], [6.1, 6.66], [7.07, 7.29], [7.35, 7.58], [7.64, 7.87], [7.93, 8.435], [8.495, 8.725], [8.785, 9.29], [9.35, 9.745], [9.955, 10.295], [10.355, 10.585], [10.645, 11.095], [11.505, 11.79], [11.85, 12.465], [12.525, 13.03], [13.09, 13.32], [13.38, 13.83], [14.24, 14.525], [14.585, 15.145], [15.205, 15.435], [15.495, 16.055], [16.115, 16.675], [17.085, 17.425], [17.485, 17.715], [17.775, 18.335], [18.395, 18.79], [18.85, 19.19], [19.25, 19.645], [20.055, 20.395], [20.455, 21.015], [21.225, 21.455], [21.515, 21.91], [21.97, 22.585], [22.645, 23.15], [23.21, 23.605], [23.665, 24.335], [24.395, 24.79], [24.85, 25.08], [25.14, 25.59], [25.65, 25.88], [25.94, 26.225], [26.285, 26.9], [27.31, 27.54], [27.6, 28.05], [28.11, 28.45], [28.51, 28.96], [29.02, 29.36], [29.42, 29.705], [29.765, 29.995], [30.055, 30.615], [30.675, 30.905], [30.965, 31.195], [31.255, 31.65], [31.71, 32.215], [32.275, 32.67], [32.73, 32.95], [33.01, 33.405], [33.815, 34.035], [34.095, 34.325], [34.385, 35.055], [35.115, 35.73], [35.79, 36.35], [36.41, 36.695], [36.755, 36.985], [37.045, 37.55], [37.61, 37.84], [37.9, 38.35], [38.41, 39.135], [39.195, 39.755], [39.815, 40.32], [40.73, 40.96], [41.02, 41.525], [41.585, 42.145], [42.205, 42.6], [42.66, 42.89], [42.95, 43.51], [43.92, 44.26], [44.32, 44.715], [44.925, 45.155], [45.215, 45.5], [45.56, 45.79], [45.85, 46.135], [46.195, 46.59], [46.65, 46.935], [46.995, 47.775], [47.835, 48.065], [48.125, 48.355], [48.415, 49.03], [49.44, 49.78], [49.84, 50.29], [50.5, 50.73], [50.79, 51.24], [51.3, 51.585], [51.645, 51.985], [52.045, 52.495], [52.905, 53.19], [53.25, 53.535], [53.595, 53.99], [54.05, 54.335], [54.395, 54.735], [54.795, 55.025], [55.085, 55.37], [55.43, 55.99], [56.4, 56.96], [57.02, 57.36], [57.42, 57.705], [57.765, 58.38], [58.44, 58.89], [58.95, 59.18], [59.24, 59.745]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "1967", "dur": 8.375, "v": 0, "t_ini": 0, "dur_tot": 8.375}, {"t": 4.188, "n": "gancho", "hora": "1967", "dur": 8.375, "v": 1, "t_ini": 0, "dur_tot": 8.375}, {"t": 8.375, "n": "ciudad", "cab": ["ROSENHEIM, ALEMANIA", "OTOÑO DE 1967"], "dur": 11.615, "v": 0, "t_ini": 8.375, "dur_tot": 11.615}, {"t": 14.183, "n": "ciudad", "dur": 11.615, "v": 1, "t_ini": 8.375, "dur_tot": 11.615}, {"t": 19.99, "n": "oficina", "cab": ["DESPACHO DEL ABOGADO", "SIGMUND ADAM"], "dur": 15.575, "v": 0, "t_ini": 19.99, "dur_tot": 15.575}, {"t": 25.182, "n": "oficina", "dur": 15.575, "v": 1, "t_ini": 19.99, "dur_tot": 15.575}, {"t": 30.373, "n": "oficina", "dur": 15.575, "v": 2, "t_ini": 19.99, "dur_tot": 15.575}, {"t": 35.565, "n": "telefonos", "hora": "9:14 AM", "dur": 5.82, "v": 0, "t_ini": 35.565, "dur_tot": 5.82}, {"t": 41.385, "n": "adam_tel", "hora": "9:14 AM", "dur": 5.695, "v": 0, "t_ini": 41.385, "dur_tot": 5.695}, {"t": 47.08, "n": "telefonos", "hora": "11:40 AM", "dur": 4.62, "v": 0, "t_ini": 47.08, "dur_tot": 4.62}, {"t": 51.7, "n": "adam_tel", "hora": "11:40 AM", "dur": 2.23, "v": 0, "t_ini": 51.699999999999996, "dur_tot": 2.23}, {"t": 53.93, "n": "factura", "dur": 19.76, "v": 0, "t_ini": 53.93, "dur_tot": 19.76}, {"t": 58.87, "n": "factura", "dur": 19.76, "v": 1, "t_ini": 53.93, "dur_tot": 19.76}, {"t": 63.81, "n": "factura", "dur": 19.76, "v": 2, "t_ini": 53.93, "dur_tot": 19.76}, {"t": 68.75, "n": "factura", "dur": 19.76, "v": 3, "t_ini": 53.93, "dur_tot": 19.76}, {"t": 73.69, "n": "adam2", "dur": 4.395, "v": 0, "t_ini": 73.69000000000001, "dur_tot": 4.395}, {"t": 78.085, "n": "tecnicos", "cab": ["CORREO ALEMÁN", "REVISAN LAS LÍNEAS"], "dur": 13.815, "v": 0, "t_ini": 78.08500000000001, "dur_tot": 13.815}, {"t": 82.69, "n": "tecnicos", "dur": 13.815, "v": 1, "t_ini": 78.08500000000001, "dur_tot": 13.815}, {"t": 87.295, "n": "tecnicos", "dur": 13.815, "v": 2, "t_ini": 78.08500000000001, "dur_tot": 13.815}, {"t": 91.9, "n": "luces", "hora": "OCT 1967", "dur": 16.56, "v": 0, "t_ini": 91.9, "dur_tot": 16.56}, {"t": 97.42, "n": "luces", "hora": "OCT 1967", "dur": 16.56, "v": 1, "t_ini": 91.9, "dur_tot": 16.56}, {"t": 102.94, "n": "luces", "hora": "OCT 1967", "dur": 16.56, "v": 2, "t_ini": 91.9, "dur_tot": 16.56}, {"t": 108.46, "n": "brunner", "cab": ["PAUL BRUNNER", "INGENIERO ELÉCTRICO"], "dur": 17.68, "v": 0, "t_ini": 108.46, "dur_tot": 17.68}, {"t": 112.88, "n": "brunner", "dur": 17.68, "v": 1, "t_ini": 108.46, "dur_tot": 17.68}, {"t": 117.3, "n": "brunner", "dur": 17.68, "v": 2, "t_ini": 108.46, "dur_tot": 17.68}, {"t": 121.72, "n": "brunner", "dur": 17.68, "v": 3, "t_ini": 108.46, "dur_tot": 17.68}, {"t": 126.14, "n": "brunner_habla", "dur": 6.46, "v": 0, "t_ini": 126.14, "dur_tot": 6.46}, {"t": 132.6, "n": "generador", "dur": 8.755, "v": 0, "t_ini": 132.6, "dur_tot": 8.755}, {"t": 136.977, "n": "generador", "dur": 8.755, "v": 1, "t_ini": 132.6, "dur_tot": 8.755}, {"t": 141.355, "n": "lamparas", "hora": "NOV 1967", "dur": 10.105, "v": 0, "t_ini": 141.355, "dur_tot": 10.105}, {"t": 146.407, "n": "lamparas", "hora": "NOV 1967", "dur": 10.105, "v": 1, "t_ini": 141.355, "dur_tot": 10.105}, {"t": 151.46, "n": "cuadro", "dur": 3.895, "v": 0, "t_ini": 151.46, "dur_tot": 3.895}, {"t": 155.355, "n": "lamparas", "dur": 6.445, "v": 0, "t_ini": 155.355, "dur_tot": 6.445}, {"t": 161.8, "n": "anne_habla", "cab": ["ANNEMARIE SCHABERL", "19 AÑOS"], "dur": 3.72, "v": 0, "t_ini": 161.8, "dur_tot": 3.72}, {"t": 165.52, "n": "adam3", "dur": 2.08, "v": 0, "t_ini": 165.52, "dur_tot": 2.08}, {"t": 167.6, "n": "prensa", "dur": 18.245, "v": 0, "t_ini": 167.6, "dur_tot": 18.245}, {"t": 172.161, "n": "prensa", "dur": 18.245, "v": 1, "t_ini": 167.6, "dur_tot": 18.245}, {"t": 176.722, "n": "prensa", "dur": 18.245, "v": 2, "t_ini": 167.6, "dur_tot": 18.245}, {"t": 181.284, "n": "prensa", "dur": 18.245, "v": 3, "t_ini": 167.6, "dur_tot": 18.245}, {"t": 185.845, "n": "fisicos", "hora": "DIC 1967", "cab": ["KARGER Y ZICHA", "FÍSICOS · MAX PLANCK"], "dur": 16.14, "v": 0, "t_ini": 185.845, "dur_tot": 16.14}, {"t": 191.225, "n": "fisicos", "hora": "DIC 1967", "dur": 16.14, "v": 1, "t_ini": 185.845, "dur_tot": 16.14}, {"t": 196.605, "n": "fisicos", "hora": "DIC 1967", "dur": 16.14, "v": 2, "t_ini": 185.845, "dur_tot": 16.14}, {"t": 201.985, "n": "karger_habla", "dur": 5.18, "v": 0, "t_ini": 201.985, "dur_tot": 5.18}, {"t": 207.165, "n": "bender", "cab": ["HANS BENDER", "PARAPSICÓLOGO"], "dur": 17.65, "v": 0, "t_ini": 207.165, "dur_tot": 17.65}, {"t": 211.577, "n": "bender", "dur": 17.65, "v": 1, "t_ini": 207.165, "dur_tot": 17.65}, {"t": 215.99, "n": "bender", "dur": 17.65, "v": 2, "t_ini": 207.165, "dur_tot": 17.65}, {"t": 220.403, "n": "bender", "dur": 17.65, "v": 3, "t_ini": 207.165, "dur_tot": 17.65}, {"t": 224.815, "n": "pasillo", "dur": 5.665, "v": 0, "t_ini": 224.815, "dur_tot": 5.665}, {"t": 230.48, "n": "bender_habla", "dur": 5.765, "v": 0, "t_ini": 230.48000000000002, "dur_tot": 5.765}, {"t": 236.245, "n": "anne_miedo", "dur": 15.685, "v": 0, "t_ini": 236.245, "dur_tot": 15.685}, {"t": 241.473, "n": "anne_miedo", "dur": 15.685, "v": 1, "t_ini": 236.245, "dur_tot": 15.685}, {"t": 246.702, "n": "anne_miedo", "dur": 15.685, "v": 2, "t_ini": 236.245, "dur_tot": 15.685}, {"t": 251.93, "n": "anne2", "dur": 3.17, "v": 0, "t_ini": 251.93, "dur_tot": 3.17}, {"t": 255.1, "n": "salida", "hora": "DIC 1967", "dur": 10.695, "v": 0, "t_ini": 255.1, "dur_tot": 10.695}, {"t": 260.447, "n": "salida", "hora": "DIC 1967", "dur": 10.695, "v": 1, "t_ini": 255.1, "dur_tot": 10.695}, {"t": 265.795, "n": "calma", "dur": 7.13, "v": 0, "t_ini": 265.795, "dur_tot": 7.13}, {"t": 272.925, "n": "esceptico", "hora": "1969", "dur": 26.145, "v": 0, "t_ini": 272.925, "dur_tot": 26.145}, {"t": 278.154, "n": "esceptico", "hora": "1969", "dur": 26.145, "v": 1, "t_ini": 272.925, "dur_tot": 26.145}, {"t": 283.383, "n": "esceptico", "hora": "1969", "dur": 26.145, "v": 2, "t_ini": 272.925, "dur_tot": 26.145}, {"t": 288.612, "n": "esceptico", "hora": "1969", "dur": 26.145, "v": 3, "t_ini": 272.925, "dur_tot": 26.145}, {"t": 293.841, "n": "esceptico", "hora": "1969", "dur": 26.145, "v": 4, "t_ini": 272.925, "dur_tot": 26.145}, {"t": 299.07, "n": "final", "dur": 17.37, "v": 0, "t_ini": 299.07, "dur_tot": 17.37}, {"t": 304.86, "n": "final", "dur": 17.37, "v": 1, "t_ini": 299.07, "dur_tot": 17.37}, {"t": 310.65, "n": "final", "dur": 17.37, "v": 2, "t_ini": 299.07, "dur_tot": 17.37}], "subs": [{"t0": 0.3, "t1": 1.61, "txt": "LAS LÁMPARAS DEL", "key": "LÁMPARAS"}, {"t0": 1.61, "t1": 3.02, "txt": "TECHO EMPEZARON A", "key": "EMPEZARON"}, {"t0": 3.02, "t1": 4.665, "txt": "BALANCEARSE SOLAS.", "key": "BALANCEARSE"}, {"t0": 4.665, "t1": 5.69, "txt": "Y NADIE EN", "key": "NADIE"}, {"t0": 5.69, "t1": 6.945, "txt": "ESA OFICINA LAS", "key": "OFICINA"}, {"t0": 6.945, "t1": 8.425, "txt": "ESTABA TOCANDO.", "key": "TOCANDO"}, {"t0": 8.425, "t1": 9.305, "txt": "ROSENHEIM,", "key": "ROSENHEIM"}, {"t0": 9.305, "t1": 10.075, "txt": "BAVIERA,", "key": "BAVIERA"}, {"t0": 10.075, "t1": 11.1, "txt": "ALEMANIA.", "key": "ALEMANIA"}, {"t0": 11.1, "t1": 12.19, "txt": "OTOÑO DE MIL", "key": "OTOÑO"}, {"t0": 12.19, "t1": 13.82, "txt": "NOVECIENTOS SESENTA Y", "key": "NOVECIENTOS"}, {"t0": 13.82, "t1": 14.68, "txt": "SIETE.", "key": "SIETE"}, {"t0": 14.68, "t1": 15.77, "txt": "EN UNA CALLE", "key": "CALLE"}, {"t0": 15.77, "t1": 16.65, "txt": "TRANQUILA,", "key": "TRANQUILA"}, {"t0": 16.65, "t1": 18.07, "txt": "EL ABOGADO SIGMUND", "key": "ABOGADO"}, {"t0": 18.07, "t1": 19.215, "txt": "ADAM TENÍA SU", "key": "TENÍA"}, {"t0": 19.215, "t1": 20.04, "txt": "DESPACHO:", "key": "DESPACHO"}, {"t0": 20.04, "t1": 21.43, "txt": "UNOS ESCRITORIOS,", "key": "ESCRITORIOS"}, {"t0": 21.43, "t1": 23.165, "txt": "MÁQUINAS DE ESCRIBIR,", "key": "MÁQUINAS"}, {"t0": 23.165, "t1": 24.63, "txt": "CUATRO TELÉFONOS Y", "key": "TELÉFONOS"}, {"t0": 24.63, "t1": 25.995, "txt": "UNA SECRETARIA DE", "key": "SECRETARIA"}, {"t0": 25.995, "t1": 27.69, "txt": "DIECINUEVE AÑOS LLAMADA", "key": "DIECINUEVE"}, {"t0": 27.69, "t1": 29.39, "txt": "ANNEMARIE SCHABERL.", "key": "ANNEMARIE"}, {"t0": 29.39, "t1": 30.795, "txt": "UN LUGAR SERIO,", "key": "LUGAR"}, {"t0": 30.795, "t1": 31.62, "txt": "ABURRIDO,", "key": "ABURRIDO"}, {"t0": 31.62, "t1": 33.555, "txt": "LLENO DE EXPEDIENTES.", "key": "EXPEDIENTES"}, {"t0": 33.555, "t1": 34.755, "txt": "NADA QUE DIERA", "key": "DIERA"}, {"t0": 34.755, "t1": 35.615, "txt": "MIEDO.", "key": "MIEDO"}, {"t0": 35.615, "t1": 36.87, "txt": "TODO EMPEZÓ CON", "key": "EMPEZÓ"}, {"t0": 36.87, "t1": 38.295, "txt": "LOS TELÉFONOS.", "key": "TELÉFONOS"}, {"t0": 38.295, "t1": 39.715, "txt": "SONABAN LOS CUATRO", "key": "SONABAN"}, {"t0": 39.715, "t1": 41.035, "txt": "A LA VEZ.", "key": ""}, {"t0": 41.035, "t1": 42.4, "txt": "ADAM LEVANTABA EL", "key": "LEVANTABA"}, {"t0": 42.4, "t1": 43.645, "txt": "AURICULAR Y NO", "key": "AURICULAR"}, {"t0": 43.645, "t1": 44.96, "txt": "HABÍA NADIE.", "key": "HABÍA"}, {"t0": 44.96, "t1": 46.27, "txt": "SOLO UN SILENCIO", "key": "SILENCIO"}, {"t0": 46.27, "t1": 47.13, "txt": "LARGO.", "key": "LARGO"}, {"t0": 47.13, "t1": 48.425, "txt": "PASÓ UNA VEZ,", "key": ""}, {"t0": 48.425, "t1": 49.31, "txt": "Y OTRA,", "key": ""}, {"t0": 49.31, "t1": 50.195, "txt": "Y OTRA,", "key": ""}, {"t0": 50.195, "t1": 51.8, "txt": "TODOS LOS DÍAS.", "key": "TODOS"}, {"t0": 51.8, "t1": 52.66, "txt": "—¿HOLA?", "key": ""}, {"t0": 52.66, "t1": 54.03, "txt": "¿QUIÉN HABLA?", "key": "QUIÉN"}, {"t0": 54.03, "t1": 55.56, "txt": "DESPUÉS LLEGARON LAS", "key": "LLEGARON"}, {"t0": 55.56, "t1": 56.585, "txt": "FACTURAS.", "key": "FACTURAS"}, {"t0": 56.585, "t1": 58.225, "txt": "LA COMPAÑÍA TELEFÓNICA", "key": "TELEFÓNICA"}, {"t0": 58.225, "t1": 59.645, "txt": "LE COBRABA CIENTOS", "key": "COBRABA"}, {"t0": 59.645, "t1": 60.835, "txt": "DE LLAMADAS A", "key": "LLAMADAS"}, {"t0": 60.835, "t1": 62.295, "txt": "LA HORA OFICIAL,", "key": "OFICIAL"}, {"t0": 62.295, "t1": 63.495, "txt": "EL NÚMERO CERO", "key": "NÚMERO"}, {"t0": 63.495, "t1": 65.045, "txt": "UNO UNO NUEVE.", "key": "NUEVE"}, {"t0": 65.045, "t1": 66.29, "txt": "A VECES VARIAS", "key": "VARIAS"}, {"t0": 66.29, "t1": 67.325, "txt": "EN UN MISMO", "key": "MISMO"}, {"t0": 67.325, "t1": 68.24, "txt": "MINUTO.", "key": "MINUTO"}, {"t0": 68.24, "t1": 69.385, "txt": "MÁS RÁPIDO DE", "key": "RÁPIDO"}, {"t0": 69.385, "t1": 70.475, "txt": "LO QUE NADIE", "key": "NADIE"}, {"t0": 70.475, "t1": 71.73, "txt": "PUEDE MARCAR EN", "key": "MARCAR"}, {"t0": 71.73, "t1": 72.93, "txt": "UN TELÉFONO DE", "key": "TELÉFONO"}, {"t0": 72.93, "t1": 73.79, "txt": "DISCO.", "key": "DISCO"}, {"t0": 73.79, "t1": 75.1, "txt": "—AQUÍ NADIE LLAMA", "key": "NADIE"}, {"t0": 75.1, "t1": 76.465, "txt": "PARA PREGUNTAR LA", "key": "PREGUNTAR"}, {"t0": 76.465, "t1": 77.27, "txt": "HORA.", "key": ""}, {"t0": 77.27, "t1": 78.185, "txt": "¡NADIE!", "key": "NADIE"}, {"t0": 78.185, "t1": 79.495, "txt": "LOS TÉCNICOS DEL", "key": "TÉCNICOS"}, {"t0": 79.495, "t1": 80.72, "txt": "CORREO ALEMÁN,", "key": "CORREO"}, {"t0": 80.72, "t1": 82.305, "txt": "QUE ENTONCES MANEJABA", "key": "ENTONCES"}, {"t0": 82.305, "t1": 83.53, "txt": "LOS TELÉFONOS,", "key": "TELÉFONOS"}, {"t0": 83.53, "t1": 85.375, "txt": "CAMBIARON LOS APARATOS,", "key": "CAMBIARON"}, {"t0": 85.375, "t1": 86.905, "txt": "REVISARON LAS LÍNEAS", "key": "REVISARON"}, {"t0": 86.905, "t1": 88.095, "txt": "Y PUSIERON UN", "key": "PUSIERON"}, {"t0": 88.095, "t1": 89.12, "txt": "CONTADOR.", "key": "CONTADOR"}, {"t0": 89.12, "t1": 90.76, "txt": "LAS LLAMADAS SIGUIERON", "key": "SIGUIERON"}, {"t0": 90.76, "t1": 91.95, "txt": "APARECIENDO.", "key": "APARECIENDO"}, {"t0": 91.95, "t1": 93.26, "txt": "LUEGO FUERON LAS", "key": "FUERON"}, {"t0": 93.26, "t1": 94.12, "txt": "LUCES.", "key": "LUCES"}, {"t0": 94.12, "t1": 95.815, "txt": "LOS TUBOS FLUORESCENTES", "key": "FLUORESCENTES"}, {"t0": 95.815, "t1": 97.005, "txt": "SE APAGABAN Y", "key": "APAGABAN"}, {"t0": 97.005, "t1": 98.83, "txt": "SE ENCENDÍAN SOLOS.", "key": "ENCENDÍAN"}, {"t0": 98.83, "t1": 100.14, "txt": "LAS BOMBILLAS SE", "key": "BOMBILLAS"}, {"t0": 100.14, "t1": 101.45, "txt": "AFLOJABAN EN SUS", "key": "AFLOJABAN"}, {"t0": 101.45, "t1": 102.585, "txt": "CASQUILLOS.", "key": "CASQUILLOS"}, {"t0": 102.585, "t1": 103.95, "txt": "UNA ESTALLÓ SOBRE", "key": "ESTALLÓ"}, {"t0": 103.95, "t1": 105.375, "txt": "UN ESCRITORIO.", "key": "ESCRITORIO"}, {"t0": 105.375, "t1": 106.96, "txt": "LOS FUSIBLES SALTABAN", "key": "FUSIBLES"}, {"t0": 106.96, "t1": 108.22, "txt": "SIN MOTIVO.", "key": "MOTIVO"}, {"t0": 108.22, "t1": 109.75, "txt": "LA EMPRESA ELÉCTRICA", "key": "ELÉCTRICA"}, {"t0": 109.75, "t1": 110.84, "txt": "DE LA CIUDAD", "key": "CIUDAD"}, {"t0": 110.84, "t1": 111.865, "txt": "MANDÓ A SU", "key": "MANDÓ"}, {"t0": 111.865, "t1": 112.745, "txt": "INGENIERO,", "key": "INGENIERO"}, {"t0": 112.745, "t1": 114.115, "txt": "PAUL BRUNNER.", "key": "BRUNNER"}, {"t0": 114.115, "t1": 115.535, "txt": "INSTALÓ UN APARATO", "key": "INSTALÓ"}, {"t0": 115.535, "t1": 116.79, "txt": "QUE DIBUJABA LA", "key": "DIBUJABA"}, {"t0": 116.79, "t1": 118.1, "txt": "CORRIENTE EN UNA", "key": "CORRIENTE"}, {"t0": 118.1, "t1": 119.65, "txt": "TIRA DE PAPEL.", "key": "PAPEL"}, {"t0": 119.65, "t1": 120.675, "txt": "Y LA AGUJA", "key": "AGUJA"}, {"t0": 120.675, "t1": 121.81, "txt": "EMPEZÓ A DAR", "key": "EMPEZÓ"}, {"t0": 121.81, "t1": 123.09, "txt": "SALTOS ENORMES,", "key": "ENORMES"}, {"t0": 123.09, "t1": 124.18, "txt": "AUNQUE EN LA", "key": "AUNQUE"}, {"t0": 124.18, "t1": 125.435, "txt": "LÍNEA NO PASABA", "key": "PASABA"}, {"t0": 125.435, "t1": 126.24, "txt": "NADA.", "key": ""}, {"t0": 126.24, "t1": 127.605, "txt": "—LA CORRIENTE ESTÁ", "key": "CORRIENTE"}, {"t0": 127.605, "t1": 128.52, "txt": "NORMAL…", "key": "NORMAL"}, {"t0": 128.52, "t1": 129.545, "txt": "Y LA AGUJA", "key": "AGUJA"}, {"t0": 129.545, "t1": 130.805, "txt": "SE DISPARA.", "key": "DISPARA"}, {"t0": 130.805, "t1": 131.95, "txt": "ESTO NO PUEDE", "key": "PUEDE"}, {"t0": 131.95, "t1": 132.7, "txt": "SER.", "key": ""}, {"t0": 132.7, "t1": 134.635, "txt": "CAMBIARON LOS CABLES.", "key": "CAMBIARON"}, {"t0": 134.635, "t1": 136.385, "txt": "DESCONECTARON LA OFICINA", "key": "DESCONECTARON"}, {"t0": 136.385, "t1": 137.31, "txt": "DE LA RED", "key": ""}, {"t0": 137.31, "t1": 138.5, "txt": "Y TRAJERON UN", "key": "TRAJERON"}, {"t0": 138.5, "t1": 140.09, "txt": "GENERADOR PROPIO.", "key": "GENERADOR"}, {"t0": 140.09, "t1": 141.405, "txt": "NADA CAMBIÓ.", "key": "CAMBIÓ"}, {"t0": 141.405, "t1": 142.99, "txt": "ENTONCES LAS LÁMPARAS", "key": "ENTONCES"}, {"t0": 142.99, "t1": 144.465, "txt": "DEL TECHO EMPEZARON", "key": "EMPEZARON"}, {"t0": 144.465, "t1": 145.715, "txt": "A MOVERSE.", "key": "MOVERSE"}, {"t0": 145.715, "t1": 147.19, "txt": "SE BALANCEABAN COMO", "key": "BALANCEABAN"}, {"t0": 147.19, "t1": 148.39, "txt": "SI ALGUIEN LAS", "key": "ALGUIEN"}, {"t0": 148.39, "t1": 149.215, "txt": "EMPUJARA,", "key": "EMPUJARA"}, {"t0": 149.215, "t1": 150.305, "txt": "CADA VEZ MÁS", "key": ""}, {"t0": 150.305, "t1": 151.22, "txt": "FUERTE.", "key": "FUERTE"}, {"t0": 151.22, "t1": 152.31, "txt": "UN CUADRO DE", "key": "CUADRO"}, {"t0": 152.31, "t1": 153.455, "txt": "LA PARED GIRÓ", "key": "PARED"}, {"t0": 153.455, "t1": 155.06, "txt": "SOBRE SU CLAVO.", "key": "SOBRE"}, {"t0": 155.06, "t1": 156.26, "txt": "LOS CAJONES SE", "key": "CAJONES"}, {"t0": 156.26, "t1": 157.63, "txt": "ABRÍAN SOLOS.", "key": "ABRÍAN"}, {"t0": 157.63, "t1": 158.93, "txt": "Y UN ARCHIVADOR", "key": "ARCHIVADOR"}, {"t0": 158.93, "t1": 160.46, "txt": "PESADÍSIMO SE APARTÓ", "key": "PESADÍSIMO"}, {"t0": 160.46, "t1": 161.9, "txt": "DE LA PARED.", "key": "PARED"}, {"t0": 161.9, "t1": 163.16, "txt": "—SEÑOR ADAM…", "key": "SEÑOR"}, {"t0": 163.16, "t1": 164.47, "txt": "SE ESTÁ MOVIENDO", "key": "MOVIENDO"}, {"t0": 164.47, "t1": 165.62, "txt": "OTRA VEZ.", "key": ""}, {"t0": 165.62, "t1": 166.66, "txt": "—LO VEO.", "key": ""}, {"t0": 166.66, "t1": 167.7, "txt": "LO VEO.", "key": ""}, {"t0": 167.7, "t1": 169.01, "txt": "LA NOTICIA SALIÓ", "key": "NOTICIA"}, {"t0": 169.01, "t1": 170.375, "txt": "EN LOS PERIÓDICOS", "key": "PERIÓDICOS"}, {"t0": 170.375, "t1": 171.235, "txt": "Y EN LA", "key": ""}, {"t0": 171.235, "t1": 172.66, "txt": "REVISTA STERN.", "key": "REVISTA"}, {"t0": 172.66, "t1": 174.105, "txt": "LLEGARON POLICÍAS,", "key": "LLEGARON"}, {"t0": 174.105, "t1": 175.86, "txt": "LLEGARON REPORTEROS.", "key": "REPORTEROS"}, {"t0": 175.86, "t1": 177.335, "txt": "VARIOS CONTARON QUE", "key": "CONTARON"}, {"t0": 177.335, "t1": 178.81, "txt": "VIERON LAS LÁMPARAS", "key": "LÁMPARAS"}, {"t0": 178.81, "t1": 180.285, "txt": "BALANCEARSE CON SUS", "key": "BALANCEARSE"}, {"t0": 180.285, "t1": 181.455, "txt": "PROPIOS OJOS,", "key": "PROPIOS"}, {"t0": 181.455, "t1": 182.59, "txt": "Y UNA CÁMARA", "key": "CÁMARA"}, {"t0": 182.59, "t1": 183.835, "txt": "LLEGÓ A FILMAR", "key": "FILMAR"}, {"t0": 183.835, "t1": 185.605, "txt": "EL CUADRO GIRANDO.", "key": "GIRANDO"}, {"t0": 185.605, "t1": 187.19, "txt": "EN DICIEMBRE LLEGARON", "key": "DICIEMBRE"}, {"t0": 187.19, "t1": 188.445, "txt": "DOS FÍSICOS DEL", "key": "FÍSICOS"}, {"t0": 188.445, "t1": 190.18, "txt": "INSTITUTO MAX PLANCK,", "key": "INSTITUTO"}, {"t0": 190.18, "t1": 191.645, "txt": "FRIEDBERT KARGER Y", "key": "FRIEDBERT"}, {"t0": 191.645, "t1": 193.07, "txt": "GERHARD ZICHA.", "key": "GERHARD"}, {"t0": 193.07, "t1": 194.295, "txt": "MIDIERON TODO:", "key": "MIDIERON"}, {"t0": 194.295, "t1": 195.065, "txt": "VOLTAJE,", "key": "VOLTAJE"}, {"t0": 195.065, "t1": 196.055, "txt": "VIBRACIONES,", "key": "VIBRACIONES"}, {"t0": 196.055, "t1": 197.7, "txt": "CAMPOS MAGNÉTICOS.", "key": "MAGNÉTICOS"}, {"t0": 197.7, "t1": 199.27, "txt": "BUSCABAN UN FALLO,", "key": "BUSCABAN"}, {"t0": 199.27, "t1": 200.22, "txt": "UN TRUCO,", "key": "TRUCO"}, {"t0": 200.22, "t1": 202.085, "txt": "CUALQUIER EXPLICACIÓN.", "key": "EXPLICACIÓN"}, {"t0": 202.085, "t1": 203.45, "txt": "—LO HEMOS REVISADO", "key": "REVISADO"}, {"t0": 203.45, "t1": 204.255, "txt": "TODO.", "key": ""}, {"t0": 204.255, "t1": 205.895, "txt": "NO ENCONTRAMOS NINGUNA", "key": "ENCONTRAMOS"}, {"t0": 205.895, "t1": 207.265, "txt": "CAUSA FÍSICA.", "key": "FÍSICA"}, {"t0": 207.265, "t1": 208.52, "txt": "CON ELLOS LLEGÓ", "key": "ELLOS"}, {"t0": 208.52, "t1": 210.105, "txt": "EL PARAPSICÓLOGO HANS", "key": "PARAPSICÓLOGO"}, {"t0": 210.105, "t1": 210.82, "txt": "BENDER,", "key": "BENDER"}, {"t0": 210.82, "t1": 212.135, "txt": "DE FRIBURGO.", "key": "FRIBURGO"}, {"t0": 212.135, "t1": 213.435, "txt": "Y BENDER SEÑALÓ", "key": "BENDER"}, {"t0": 213.435, "t1": 214.635, "txt": "ALGO QUE NADIE", "key": "NADIE"}, {"t0": 214.635, "t1": 216.205, "txt": "HABÍA QUERIDO VER:", "key": "QUERIDO"}, {"t0": 216.205, "t1": 217.405, "txt": "LAS COSAS SOLO", "key": "COSAS"}, {"t0": 217.405, "t1": 218.825, "txt": "PASABAN EN HORARIO", "key": "PASABAN"}, {"t0": 218.825, "t1": 219.885, "txt": "DE OFICINA,", "key": "OFICINA"}, {"t0": 219.885, "t1": 221.58, "txt": "CUANDO ANNEMARIE ESTABA", "key": "ANNEMARIE"}, {"t0": 221.58, "t1": 222.33, "txt": "AHÍ.", "key": ""}, {"t0": 222.33, "t1": 223.955, "txt": "SEGÚN LOS TESTIGOS,", "key": "TESTIGOS"}, {"t0": 223.955, "t1": 225.485, "txt": "CUANDO ELLA CAMINABA", "key": "CAMINABA"}, {"t0": 225.485, "t1": 226.89, "txt": "POR EL PASILLO,", "key": "PASILLO"}, {"t0": 226.89, "t1": 228.145, "txt": "LAS LÁMPARAS DE", "key": "LÁMPARAS"}, {"t0": 228.145, "t1": 229.61, "txt": "ENCIMA EMPEZABAN A", "key": "EMPEZABAN"}, {"t0": 229.61, "t1": 230.58, "txt": "OSCILAR.", "key": "OSCILAR"}, {"t0": 230.58, "t1": 232.055, "txt": "—TODO EMPIEZA CUANDO", "key": "EMPIEZA"}, {"t0": 232.055, "t1": 233.315, "txt": "ELLA LLEGA.", "key": "LLEGA"}, {"t0": 233.315, "t1": 234.285, "txt": "Y TODO SE", "key": ""}, {"t0": 234.285, "t1": 235.65, "txt": "DETIENE CUANDO SE", "key": "DETIENE"}, {"t0": 235.65, "t1": 236.345, "txt": "VA.", "key": ""}, {"t0": 236.345, "t1": 237.82, "txt": "ANNEMARIE DECÍA QUE", "key": "ANNEMARIE"}, {"t0": 237.82, "t1": 239.335, "txt": "NO ENTENDÍA NADA,", "key": "ENTENDÍA"}, {"t0": 239.335, "t1": 240.37, "txt": "QUE ELLA NO", "key": ""}, {"t0": 240.37, "t1": 241.43, "txt": "HACÍA NADA,", "key": "HACÍA"}, {"t0": 241.43, "t1": 243.09, "txt": "QUE TENÍA MIEDO.", "key": "TENÍA"}, {"t0": 243.09, "t1": 244.4, "txt": "BENDER CREÍA QUE", "key": "BENDER"}, {"t0": 244.4, "t1": 245.545, "txt": "ERA UNA JOVEN", "key": "JOVEN"}, {"t0": 245.545, "t1": 247.17, "txt": "BAJO MUCHA TENSIÓN,", "key": "TENSIÓN"}, {"t0": 247.17, "t1": 248.14, "txt": "Y QUE ESA", "key": ""}, {"t0": 248.14, "t1": 248.91, "txt": "TENSIÓN,", "key": "TENSIÓN"}, {"t0": 248.91, "t1": 250.37, "txt": "DE ALGUNA FORMA,", "key": "ALGUNA"}, {"t0": 250.37, "t1": 252.03, "txt": "MOVÍA LAS COSAS.", "key": "MOVÍA"}, {"t0": 252.03, "t1": 253.01, "txt": "—YO NO TOCO", "key": ""}, {"t0": 253.01, "t1": 253.815, "txt": "NADA.", "key": ""}, {"t0": 253.815, "t1": 255.2, "txt": "SE LO JURO.", "key": ""}, {"t0": 255.2, "t1": 256.335, "txt": "A FINALES DE", "key": "FINALES"}, {"t0": 256.335, "t1": 257.645, "txt": "DICIEMBRE DE MIL", "key": "DICIEMBRE"}, {"t0": 257.645, "t1": 259.275, "txt": "NOVECIENTOS SESENTA Y", "key": "NOVECIENTOS"}, {"t0": 259.275, "t1": 259.935, "txt": "SIETE,", "key": "SIETE"}, {"t0": 259.935, "t1": 261.3, "txt": "ANNEMARIE DEJÓ EL", "key": "ANNEMARIE"}, {"t0": 261.3, "t1": 262.27, "txt": "TRABAJO.", "key": "TRABAJO"}, {"t0": 262.27, "t1": 263.13, "txt": "Y EN LA", "key": ""}, {"t0": 263.13, "t1": 264.55, "txt": "OFICINA DE SIGMUND", "key": "OFICINA"}, {"t0": 264.55, "t1": 265.155, "txt": "ADAM,", "key": ""}, {"t0": 265.155, "t1": 266.705, "txt": "TODO SE CALMÓ.", "key": "CALMÓ"}, {"t0": 266.705, "t1": 268.29, "txt": "LOS TELÉFONOS DEJARON", "key": "TELÉFONOS"}, {"t0": 268.29, "t1": 269.44, "txt": "DE SONAR.", "key": "SONAR"}, {"t0": 269.44, "t1": 270.695, "txt": "LAS LÁMPARAS SE", "key": "LÁMPARAS"}, {"t0": 270.695, "t1": 272.285, "txt": "QUEDARON QUIETAS.", "key": "QUEDARON"}, {"t0": 272.285, "t1": 273.595, "txt": "PERO LA HISTORIA", "key": "HISTORIA"}, {"t0": 273.595, "t1": 275.255, "txt": "TIENE OTRO LADO.", "key": "TIENE"}, {"t0": 275.255, "t1": 276.425, "txt": "AÑOS DESPUÉS,", "key": "DESPUÉS"}, {"t0": 276.425, "t1": 277.845, "txt": "UN LIBRO ESCÉPTICO", "key": "ESCÉPTICO"}, {"t0": 277.845, "t1": 279.595, "txt": "ASEGURÓ HABER ENCONTRADO", "key": "ENCONTRADO"}, {"t0": 279.595, "t1": 280.85, "txt": "HILOS DE NAILON", "key": "NAILON"}, {"t0": 280.85, "t1": 282.51, "txt": "EN LAS LÁMPARAS.", "key": "LÁMPARAS"}, {"t0": 282.51, "t1": 283.71, "txt": "EL FÍSICO JOHN", "key": "FÍSICO"}, {"t0": 283.71, "t1": 284.965, "txt": "TAYLOR DIJO QUE", "key": "TAYLOR"}, {"t0": 284.965, "t1": 286.165, "txt": "EL REGISTRO DE", "key": "REGISTRO"}, {"t0": 286.165, "t1": 287.475, "txt": "LA AGUJA PARECÍA", "key": "PARECÍA"}, {"t0": 287.475, "t1": 289.015, "txt": "HECHO A MANO.", "key": "HECHO"}, {"t0": 289.015, "t1": 290.315, "txt": "Y UN PERIODISTA", "key": "PERIODISTA"}, {"t0": 290.315, "t1": 291.955, "txt": "ESCÉPTICO ESCRIBIÓ QUE", "key": "ESCÉPTICO"}, {"t0": 291.955, "t1": 293.1, "txt": "UN POLICÍA LA", "key": "POLICÍA"}, {"t0": 293.1, "t1": 295.015, "txt": "HABRÍA SORPRENDIDO HACIENDO", "key": "SORPRENDIDO"}, {"t0": 295.015, "t1": 295.93, "txt": "TRAMPA.", "key": "TRAMPA"}, {"t0": 295.93, "t1": 297.405, "txt": "EL INFORME COMPLETO", "key": "COMPLETO"}, {"t0": 297.405, "t1": 299.12, "txt": "NUNCA SE PUBLICÓ.", "key": "PUBLICÓ"}, {"t0": 299.12, "t1": 300.125, "txt": "PARA UNOS,", "key": ""}, {"t0": 300.125, "t1": 301.05, "txt": "ES UNO DE", "key": ""}, {"t0": 301.05, "t1": 302.195, "txt": "LOS CASOS MÁS", "key": "CASOS"}, {"t0": 302.195, "t1": 303.615, "txt": "DOCUMENTADOS DE LA", "key": "DOCUMENTADOS"}, {"t0": 303.615, "t1": 304.64, "txt": "HISTORIA.", "key": "HISTORIA"}, {"t0": 304.64, "t1": 305.7, "txt": "PARA OTROS,", "key": "OTROS"}, {"t0": 305.7, "t1": 306.845, "txt": "UN ENGAÑO MUY", "key": "ENGAÑO"}, {"t0": 306.845, "t1": 308.105, "txt": "BIEN HECHO.", "key": "HECHO"}, {"t0": 308.105, "t1": 309.25, "txt": "¿TÚ QUÉ CREES", "key": "CREES"}, {"t0": 309.25, "t1": 310.285, "txt": "QUE PASÓ EN", "key": ""}, {"t0": 310.285, "t1": 311.6, "txt": "ESA OFICINA?", "key": "OFICINA"}, {"t0": 311.6, "t1": 312.965, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 312.965, "t1": 314.44, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 314.44, "t1": 315.095, "txt": "TERROR.", "key": "TERROR"}], "nota": "LIBRO «FALSCHE GEISTER, ECHTE SCHWINDLER?» · 1969\n«...encontramos hilos de nailon en las lámparas...»<br>Nunca se publicó el informe completo.\nLos escépticos"};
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

  // ---------- T14: oficina del abogado Sigmund Adam, Rosenheim 1967 ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const flash = new THREE.PointLight('#ffffff', 0, 9, 2); scene.add(flash);
  const adam = personaje({ adulto: true, piel: '#ecc09c', pelo: '#3a2a1c', ojos: '#3a2a1a', ropa: '#2a2e3a', peinado: 'corto', lentes: true });
  const anne = personaje({ adulto: true, piel: '#f2cdb0', pelo: '#9a6a32', ojos: '#3a5a7a', ropa: '#b84a4a', peinado: 'largo' });
  const brunner = personaje({ adulto: true, piel: '#e2b48e', pelo: '#5a4a3a', ojos: '#2a1a10', ropa: '#4a5a6a', peinado: 'corto', bigote: true });
  const karger = personaje({ adulto: true, piel: '#efc29e', pelo: '#2a1a10', ojos: '#3a4a2a', ropa: '#d8d4c8', peinado: 'corto', lentes: true, liso: true });
  const zicha = personaje({ adulto: true, piel: '#e6b48c', pelo: '#7a5a30', ojos: '#2a1a10', ropa: '#c8c8c0', peinado: 'corto', liso: true });
  const bender = personaje({ adulto: true, piel: '#e8bc98', pelo: '#b8b4ac', ojos: '#2a2a3a', ropa: '#5a4636', peinado: 'corto', lentes: true });
  const poli = personaje({ adulto: true, piel: '#e2b48e', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#3a5a3a', peinado: 'corto', gorra: true, liso: true });
  const repor = personaje({ adulto: true, piel: '#f0c4a0', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#6a5a3a', peinado: 'corto', bigote: true, liso: true });
  const todos = [adam, anne, brunner, karger, zicha, bender, poli, repor];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });

  // ---------- la oficina (mismo cuarto, otros muebles) ----------
  const ofi = new THREE.Group(); scene.add(ofi);
  const matMetal = fis({ color: '#7a8478', metalness: 0.5, roughness: 0.45 });
  const matNegro = fis({ color: '#141414', roughness: 0.3, clearcoat: 1 });
  const texPapel = lienzo(128, 160, (c, w, h) => { c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#556'; for (let y = 18; y < h - 10; y += 9) c.fillRect(12, y, 60 + rnd() * 50, 2); });
  const escritorio = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; ofi.add(g);
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.75), matMadera); top.position.y = 0.75; top.castShadow = true; top.receiveShadow = true; g.add(top);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.6, 0.04), matMadera); fr.position.set(0, 0.42, 0.35); g.add(fr);
    for (const sx of [-0.7, 0.7]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.7), matMadera); l.position.set(sx, 0.36, 0); g.add(l); }
    for (let i = 0; i < 3; i++) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.28), fis({ map: texPapel })); h.rotation.x = -Math.PI / 2; h.rotation.z = rnd() - 0.5; h.position.set(-0.45 + i * 0.05, 0.782 + i * 0.002, -0.1); g.add(h); }
    return g; };
  const esc1 = escritorio(-0.75, -1.5, 0), esc2 = escritorio(0.85, -0.9, -0.15);
  // máquina de escribir
  const maquina = new THREE.Group(); maquina.position.set(0.45, 0.78, 0.0); maquina.rotation.y = -0.4; esc1.add(maquina);
  { const b = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.35), matNegro); b.position.y = 0.06; maquina.add(b);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 16), matNegro); rod.rotation.z = Math.PI / 2; rod.position.set(0, 0.16, -0.12); maquina.add(rod);
    const hj = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.25), fis({ map: texPapel, side: THREE.DoubleSide })); hj.position.set(0, 0.28, -0.14); hj.rotation.x = -0.2; maquina.add(hj); }
  // teléfonos (4)
  const telefonos = [];
  const telefono = (padre, x, z, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0.78, z); g.rotation.y = ry; padre.add(g);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.24), matNegro); b.position.y = 0.045; b.scale.set(1, 1, 1); g.add(b);
    const disco = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.012, 24), fis({ color: '#d8d8d0', roughness: 0.4 })); disco.rotation.x = 1.1; disco.position.set(0, 0.08, 0.08); g.add(disco);
    const aur = new THREE.Group(); aur.position.set(0, 0.12, -0.02); g.add(aur);
    const mango = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.18, 6, 12), matNegro); mango.rotation.z = Math.PI / 2; aur.add(mango);
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 10), matNegro); c.scale.set(1, 0.6, 1); c.position.set(s * 0.11, -0.01, 0); aur.add(c); }
    telefonos.push(g); return g; };
  telefono(esc1, 0.55, 0.05, -0.3); telefono(esc1, -0.55, 0.15, 0.2); telefono(esc2, 0.5, 0.05, -0.2); telefono(esc2, -0.4, 0.1, 0.3);
  // auricular suelto (en la mano de Adam)
  const auricular = new THREE.Group(); scene.add(auricular); auricular.visible = false;
  { const mango = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.18, 6, 12), matNegro); auricular.add(mango);
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 10), matNegro); c.scale.set(1, 1, 0.6); c.position.set(0, s * 0.11, 0); auricular.add(c); } }
  // archivador metálico pesado
  const archivador = new THREE.Group(); archivador.position.set(-3.1, 0, 0.9); archivador.rotation.y = Math.PI / 2; ofi.add(archivador);
  const cajones = [];
  { const c = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 0.65), matMetal); c.position.y = 0.7; c.castShadow = true; archivador.add(c);
    for (let i = 0; i < 4; i++) { const cj = new THREE.Group(); cj.position.set(0, 0.2 + i * 0.33, 0.33); archivador.add(cj); cajones.push(cj);
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.29, 0.03), fis({ color: '#8a9488', metalness: 0.5, roughness: 0.4 })); cj.add(f);
      const ti = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 0.04), fis({ color: '#d8d8d0', metalness: 1, roughness: 0.2 })); ti.position.set(0, 0.06, 0.03); cj.add(ti);
      const et = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.05), fis({ color: '#f4f1e8' })); et.position.set(0, -0.03, 0.017); cj.add(et); } }
  // cuadro en la pared (gira sobre su clavo)
  const cuadro = new THREE.Group(); cuadro.position.set(-0.4, 2.5, -2.95); ofi.add(cuadro);
  { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.04), fis({ color: '#8a6a2a', metalness: 0.6, roughness: 0.35 })); m.position.y = -0.32; m.castShadow = true; cuadro.add(m);
    const lz = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.48), new THREE.MeshBasicMaterial({ map: lienzo(256, 180, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6a8ab8'); gr.addColorStop(1, '#d8c8a0'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#4a5a6a'; c.beginPath(); c.moveTo(0, 130); c.lineTo(60, 50); c.lineTo(110, 110); c.lineTo(170, 30); c.lineTo(256, 120); c.lineTo(256, 180); c.lineTo(0, 180); c.fill();
      c.fillStyle = '#f4f4f4'; c.beginPath(); c.moveTo(150, 55); c.lineTo(170, 30); c.lineTo(190, 55); c.fill(); c.fillStyle = '#3a5a2a'; c.fillRect(0, 150, w, 30); }) }));
    lz.position.set(0, -0.32, 0.022); cuadro.add(lz);
    const clavo = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), fis({ color: '#ccc', metalness: 1 })); clavo.position.z = 0.03; cuadro.add(clavo); }
  // lámparas colgantes del techo
  const lamparas = [];
  for (const [x, z] of [[-0.75, -1.5], [0.85, -0.9], [0.0, 0.9]]) { const piv = new THREE.Group(); piv.position.set(x, 4.8, z); ofi.add(piv);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.1), matNegro); cable.position.y = -1.05; piv.add(cable);
    const pant = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.26, 32, 1, true), fis({ color: '#e8d8a8', roughness: 0.5, side: THREE.DoubleSide, emissive: '#ffcc66', emissiveIntensity: 0.25 })); pant.position.y = -2.2; piv.add(pant);
    const foco = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff0c0' })); foco.position.y = -2.3; piv.add(foco);
    const luz = new THREE.PointLight('#ffd890', 4, 7, 1.6); luz.position.y = -2.35; piv.add(luz);
    const hilo = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 3.0), new THREE.MeshBasicMaterial({ color: '#f0f0ff', transparent: true, opacity: 0.8 }));
    hilo.position.set(0.9, -2.2, 0); hilo.rotation.z = Math.PI / 2.4; piv.add(hilo); hilo.visible = false;
    lamparas.push({ piv, pant, foco, luz, hilo }); }
  // registrador de corriente (aguja y tira de papel)
  const registro = new THREE.Group(); registro.position.set(2.2, 0, -2.4); ofi.add(registro);
  let tiraOff = 0;
  const cvTira = document.createElement('canvas'); cvTira.width = 512; cvTira.height = 128; const texTira = new THREE.CanvasTexture(cvTira); texTira.colorSpace = THREE.SRGBColorSpace;
  const pintaTira = (loco, t) => { const c = cvTira.getContext('2d'); c.fillStyle = '#f2eedc'; c.fillRect(0, 0, 512, 128);
    c.strokeStyle = 'rgba(200,60,60,0.35)'; c.lineWidth = 1; for (let x = 0; x < 512; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 128); c.stroke(); }
    c.strokeStyle = '#1a2a8a'; c.lineWidth = 3; c.beginPath();
    for (let x = 0; x < 512; x += 2) { const u = x + t * 120; const sp = loco ? Math.max(0, Math.sin(u * 0.013) * Math.sin(u * 0.041 + 1)) : 0; const y = 64 + Math.sin(u * 0.2) * 3 - sp * 55 * (Math.sin(u * 0.5) > 0 ? 1 : -1);
      x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); texTira.needsUpdate = true; };
  pintaTira(false, 0);
  { const mesaR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.8, 0.6), matMadera); mesaR.position.y = 0.4; registro.add(mesaR);
    const caja = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 0.4), fis({ color: '#3a4a3a', roughness: 0.5, metalness: 0.3 })); caja.position.y = 0.98; registro.add(caja);
    const tira = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.13), new THREE.MeshBasicMaterial({ map: texTira })); tira.position.set(0, 1.0, 0.202); registro.add(tira); }
  const aguja = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.16, 0.006), fis({ color: '#c02020' })); aguja.geometry.translate(0, 0.08, 0); aguja.position.set(0, 0.92, 0.21); registro.add(aguja);
  // instrumentos de los físicos
  const instr = new THREE.Group(); instr.position.set(0.3, 0, -0.3); ofi.add(instr); instr.visible = false;
  { const trip = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.1), matMetal); trip.position.y = 0.55; instr.add(trip);
    const osc = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.35), fis({ color: '#c8c0a8', roughness: 0.5 })); osc.position.y = 1.2; instr.add(osc);
    const pantO = new THREE.Mesh(new THREE.CircleGeometry(0.1, 24), new THREE.MeshBasicMaterial({ color: '#30ff80' })); pantO.position.set(0, 1.22, 0.176); instr.add(pantO); }
  // cámara de prensa (en la mano del reportero)
  const camara = new THREE.Group(); scene.add(camara); camara.visible = false;
  { const cb = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.1), matNegro); camara.add(cb);
    const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 16), matNegro); ob.rotation.x = Math.PI / 2; ob.position.z = 0.08; camara.add(ob);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.04), fis({ color: '#d8d8d8', metalness: 0.8 })); fl.position.set(0.04, 0.1, 0); camara.add(fl); }
  // bombilla que estalla: chispas
  const chispas = []; for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffe8a0' })); m.userData = { a: rnd() * 6.28, b: rnd() * 3.14, v: 0.6 + rnd() }; m.visible = false; scene.add(m); chispas.push(m); }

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
  const notaHTML = (cab, txt, firma) => `<div style="position:absolute;left:12%;right:12%;top:28%;background:#f4f1e8;padding:${k3 * 26}px;transform:rotate(-2deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:Maq;font-size:${k3 * 28}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">${cab}</div>${txt}<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 32}px;color:#1a2a6a">${firma}</div></div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const salaModo = (s) => { dorm.visible = false; sala.visible = false; ofi.visible = s === 'ofi'; };
  const E = ext.position;
  const NOTA = (D.nota || '').split('\n');
  // posiciones fijas en la oficina
  const sentarAnne = () => pon(anne, -0.75, 1.22, -2.1, 0);
  const sentarAdam = () => pon(adam, 0.95, 1.22, -1.45, -0.15);

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; flash.intensity = 0; luzPasillo.intensity = 3;
    ext.userData.auto.visible = false; ext.userData.luzSirena.intensity = 0; auricular.visible = false; camara.visible = false; instr.visible = false;
    chispas.forEach(m => m.visible = false); cuadro.rotation.z = 0; cajones.forEach(c => c.position.z = 0.33); archivador.position.set(-3.1, 0, 0.9); archivador.rotation.y = Math.PI / 2;
    telefonos.forEach(g => { g.rotation.x = 0; g.children[2].position.y = 0.12; });
    let swing = 0, parpadeo = false, hilos = false; maquina.visible = true;
    todos.forEach(p => p.brazos.forEach((b, j) => b.rotation.set(0, 0, (j ? -1 : 1) * 0.12)));
    const brazosMesa = (p) => p.brazos.forEach((b, j) => { b.rotation.x = -1.0; b.rotation.z = (j ? -1 : 1) * 0.15; });
    const suena = (fuerte) => telefonos.forEach((g, i) => { const on = Math.sin(t * 9) > -0.2; g.rotation.x = on ? Math.sin(t * 70 + i) * 0.06 * fuerte : 0; g.children[2].position.y = 0.12 + (on ? Math.abs(Math.sin(t * 60 + i)) * 0.02 * fuerte : 0); });
    switch (sh.n) {
      case 'gancho': case 'lamparas': case 'oficina': case 'luces': case 'telefonos': case 'calma': case 'esceptico': case 'cuadro': { salaModo('ofi');
        const gente = sh.n === 'calma' || sh.n === 'esceptico' || sh.n === 'cuadro' ? [] : [anne, adam]; mostrar(...gente); sentarAnne(); sentarAdam();
        const asus = sh.n === 'gancho' || sh.n === 'lamparas' || sh.n === 'luces';
        if (gente.length) { expre(anne, t, 0, { miedo: asus ? 1 : 0.35, mirar: asus ? [0.1, 0.7] : [0, -0.4], fase: 0 }); expre(adam, t, 0, { miedo: asus ? 0.95 : 0.3, mirar: asus ? [-0.2, 0.7] : [0, -0.3], fase: 1.3 });
          if (asus) { anne.abrir(0.4); adam.abrir(0.3); anne.cab.rotation.x = -0.3; adam.cab.rotation.x = -0.3; } else { brazosMesa(anne); anne.brazos.forEach((b, j) => b.rotation.x = -1.0 + Math.sin(t * 18 + j * 2) * 0.06); } }
        if (sh.n === 'gancho' || sh.n === 'lamparas') swing = 0.25 + 0.2 * Math.min(1, ti / 6);
        if (sh.n === 'luces') parpadeo = true;
        if (sh.n === 'esceptico') { hilos = true; swing = 0.12; }
        if (sh.n === 'telefonos') { suena(1); if (Math.sin(t * 9) > -0.2) extra = golpe('RIIING'); }
        if (sh.n === 'lamparas' || sh.n === 'cuadro') { cuadro.rotation.z = Math.sin(Math.min(1, ti / 4) * 2.2) * 2.1; cajones.forEach((c, i) => c.position.z = 0.33 + Math.max(0, Math.sin(t * 2 + i * 1.7)) * 0.35);
          archivador.position.z = 0.9 + Math.min(0.7, ti * 0.12); archivador.position.x = -3.1 + Math.min(0.4, ti * 0.07) + Math.sin(t * 40) * 0.004; }
        if (sh.n === 'luces' && ti > 2.0 && ti < 2.6) { chispas.forEach(m => { m.visible = true; const f = (ti % 3.5 - 2.0) * 2; const L = lamparas[0].foco.getWorldPosition(new THREE.Vector3());
            m.position.set(L.x + Math.cos(m.userData.a) * Math.sin(m.userData.b) * f * m.userData.v, L.y - f * f * 0.5 + Math.cos(m.userData.b) * f * 0.4, L.z + Math.sin(m.userData.a) * f * m.userData.v * 0.6); }); extra = golpe('¡PAM!'); }
        if (sh.n === 'oficina' || sh.n === 'telefonos') { cam.fov = vert ? 50 : 40; cam.position.set(0.1 - k * 0.3, 1.95, 4.6 - k * 0.6); cam.lookAt(0.05, 1.3, -1.4); }
        else if (sh.n === 'cuadro') { cam.fov = vert ? 40 : 32; cam.position.set(-0.4, 1.9, -0.2 - k * 0.3); cam.lookAt(-0.4, 2.2, -3); llave.intensity = 1.6; llave.position.set(-0.2, 2.4, -1.4); }
        else if (sh.n === 'calma') { cam.fov = vert ? 52 : 40; cam.position.set(1.2 - k * 0.6, 1.7, 4.4); cam.lookAt(-0.2, 1.4, -1.5); }
        else if (sh.n === 'esceptico') { cam.fov = vert ? 46 : 36; cam.position.set(-0.2, 1.3, 1.8 - k * 0.5); cam.lookAt(-0.8, 2.6, -1.0); if (k > 0.25 && NOTA[0]) extra = notaHTML(NOTA[0], NOTA[1] || '', NOTA[2] || ''); }
        else { cam.fov = vert ? 54 : 42; cam.position.set(0.05 + Math.sin(t * 0.3) * 0.3, 1.75, 4.2 - k * 0.6); cam.lookAt(0.05, 1.55, -1.4); llave.intensity = 1.4; llave.position.set(0, 1.8, 0.4); }
        break; }
      case 'ciudad': case 'final': { salaModo('x'); mostrar();
        if (sh.n === 'ciudad') { cam.fov = vert ? 50 : 40; cam.position.set(E.x - 1.5 + k * 1.5, 1.7, 9.5 - k * 1.5); cam.lookAt(E.x - 0.8, 2.6, -1); }
        else { cam.fov = vert ? 52 : 40; cam.position.set(E.x + 1.0 - k * 1.0, 1.6 + k * 1.2, 7.5 + k * 3.5); cam.lookAt(E.x - 1.6, 3.6, -1); }
        break; }
      case 'adam_tel': case 'adam2': case 'adam3': { salaModo('ofi'); mostrar(adam); sentarAdam(); swing = sh.n === 'adam3' ? 0.35 : 0;
        expre(adam, t, 0, { miedo: sh.n === 'adam2' ? 0.2 : 0.9, mirar: sh.n === 'adam3' ? [0.2, 0.5] : [0.3, 0], spk: 'A' }); if (sh.n === 'adam2') adam.enojo(0.8);
        if (sh.n === 'adam_tel') { adam.brazos[0].rotation.set(-2.5, 0, 0.6); auricular.visible = true; const h = adam.cab.getWorldPosition(new THREE.Vector3());
          const lado = new THREE.Vector3(Math.cos(adam.g.rotation.y), 0, -Math.sin(adam.g.rotation.y)); auricular.position.copy(h).addScaledVector(lado, 0.27).add(new THREE.Vector3(0, -0.05, 0.03)); auricular.rotation.set(0, adam.g.rotation.y, 0.25); }
        caraCam(adam, 1.85, 0.35, 30); break; }
      case 'factura': { salaModo('ofi'); mostrar(adam); sentarAdam(); expre(adam, t, 0, { miedo: 0.7, mirar: [0, -0.6] }); brazosMesa(adam);
        cam.fov = vert ? 44 : 34; cam.position.set(1.3, 1.75, 0.3 - k * 0.2); cam.lookAt(0.85, 0.85, -1.1);
        if (k > 0.15) extra = notaHTML('DEUTSCHE BUNDESPOST · FACTURA · ROSENHEIM 1967', '0119 HORA OFICIAL ... 1 llamada<br>0119 HORA OFICIAL ... 1 llamada<br>0119 HORA OFICIAL ... 1 llamada<br>0119 HORA OFICIAL ... 1 llamada<br>0119 HORA OFICIAL ... 1 llamada<br><b>TOTAL: cientos de llamadas</b>', 'Desp. Sigmund Adam'); break; }
      case 'tecnicos': { salaModo('ofi'); mostrar(brunner, adam); pon(brunner, -0.3, 1.62, -0.5, 0.3); sentarAdam(); suena(0.5);
        expre(brunner, t, 0, { miedo: 0.4, mirar: [-0.2, -0.5] }); expre(adam, t, 0, { miedo: 0.6, mirar: [-0.6, 0.1], fase: 1 }); brunner.brazos[1].rotation.set(-1.2, 0, -0.2);
        cam.fov = vert ? 48 : 38; cam.position.set(0.3, 1.75, 3.2 - k * 0.4); cam.lookAt(0.2, 1.2, -1.0); break; }
      case 'brunner': case 'generador': { salaModo('ofi'); mostrar(brunner, adam); pon(brunner, 1.45, 1.62, -2.15, 1.85); pon(adam, 0.55, 1.62, -1.1, 0.9); if (sh.n === 'generador') parpadeo = true;
        expre(brunner, t, 0, { miedo: 0.8, mirar: [0.6, -0.4] }); expre(adam, t, 0, { miedo: 0.8, mirar: [0.6, -0.2], fase: 1 }); brunner.brazos[0].rotation.set(-1.1, 0, 0.3);
        pintaTira(true, t); aguja.rotation.z = Math.sin(t * 9) * 0.7 * Math.max(0, Math.sin(t * 2.3)) + Math.sin(t * 31) * 0.05;
        if (sh.n === 'brunner' && sh.v % 2 === 1) { cam.fov = vert ? 30 : 24; cam.position.set(2.15, 1.15, -1.25); cam.lookAt(2.2, 0.98, -2.4); }
        else { cam.fov = vert ? 48 : 38; cam.position.set(0.9 + k * 0.2, 1.75, 1.6 - k * 0.3); cam.lookAt(1.7, 1.15, -2.2); }
        break; }
      case 'brunner_habla': { salaModo('ofi'); mostrar(brunner); pon(brunner, 2.0, 1.62, -1.6, -0.6); expre(brunner, t, 0, { miedo: 0.9, mirar: [0.3, 0], spk: 'B' });
        pintaTira(true, t); aguja.rotation.z = Math.sin(t * 9) * 0.7; caraCam(brunner, 1.85, 0.35, 30); break; }
      case 'anne_habla': case 'anne2': { salaModo('ofi'); mostrar(anne); sentarAnne(); maquina.visible = false; swing = sh.n === 'anne_habla' ? 0.35 : 0;
        expre(anne, t, 0, { miedo: 1, mirar: sh.n === 'anne_habla' ? [0.3, 0.4] : [0.4, 0.05], spk: 'S' }); caraCam(anne, 1.85, 0.35, 30); rojo.intensity = sh.n === 'anne2' ? 0.6 : 0; rojo.position.set(-1.0, 1.4, -1.0); break; }
      case 'anne_miedo': { salaModo('ofi'); mostrar(anne); sentarAnne(); expre(anne, t, 0, { miedo: 1, mirar: [Math.sin(t * 1.3) * 0.6, 0.2] }); anne.brazos.forEach((b, j) => { b.rotation.x = -1.3; b.rotation.z = (j ? -1 : 1) * 0.5; });
        cam.fov = vert ? 44 : 34; cam.position.set(-0.3, 1.6, 0.4 - k * 0.3); cam.lookAt(-0.75, 1.05, -2.0); rojo.intensity = 0.8; rojo.position.set(-1.0, 1.2, -1.2); break; }
      case 'prensa': { salaModo('ofi'); mostrar(poli, repor); pon(poli, -0.6, 1.62, 0.3, 0.3); pon(repor, 0.6, 1.62, 0.6, -0.2); swing = 0.3;
        [poli, repor].forEach((p, i) => { expre(p, t, 0, { miedo: 0.9, mirar: [0, 0.7], fase: i }); p.cab.rotation.x = -0.3; p.abrir(0.35); });
        repor.brazos.forEach((b, j) => { b.rotation.x = -2.0; b.rotation.z = (j ? 1 : -1) * 0.3; }); camara.visible = true; { const h = repor.cab.getWorldPosition(new THREE.Vector3()); camara.position.set(h.x, h.y + 0.05, h.z - 0.32); camara.rotation.set(0.5, Math.PI, 0); }
        if (ti % 2.2 < 0.12) flash.intensity = 30; flash.position.copy(camara.position);
        cam.fov = vert ? 52 : 40; cam.position.set(0.2, 1.3, 3.4 - k * 0.5); cam.lookAt(0, 1.9, -0.5); break; }
      case 'fisicos': { salaModo('ofi'); mostrar(karger, zicha); instr.visible = true; pon(karger, -0.4, 1.62, 0.5, 0.5); pon(zicha, 1.0, 1.62, 0.3, -0.6);
        expre(karger, t, 0, { miedo: 0.3, mirar: [0.5, -0.2] }); expre(zicha, t, 0, { miedo: 0.3, mirar: [-0.4, 0.4], fase: 1 }); karger.brazos[0].rotation.set(-1.2, 0, 0.3);
        cam.fov = vert ? 48 : 38; cam.position.set(0.3, 1.75, 3.8 - k * 0.4); cam.lookAt(0.3, 1.25, 0.0); break; }
      case 'karger_habla': { salaModo('ofi'); mostrar(karger); pon(karger, -0.4, 1.62, 0.5, 0.5); expre(karger, t, 0, { miedo: 0.5, mirar: [0.3, 0], spk: 'K' }); caraCam(karger, 1.85, 0.35, 30); break; }
      case 'bender': case 'pasillo': { salaModo('ofi'); mostrar(bender, anne); swing = sh.n === 'pasillo' ? 0.2 + 0.2 * k : 0.08;
        pon(bender, -0.2, 1.62, 1.8, 0.9); const ax = 1.2 - k * 1.6; pon(anne, ax, 1.62, 0.5, -Math.PI / 2); anne.g.position.y += Math.abs(Math.sin(t * 6)) * 0.03;
        anne.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 6 + j * 3.14) * 0.35);
        expre(bender, t, 0, { miedo: 0.4, mirar: [0.6, sh.n === 'pasillo' ? 0.5 : 0] }); expre(anne, t, 0, { miedo: 0.5, mirar: [0, 0], fase: 1 });
        cam.fov = vert ? 52 : 40; cam.position.set(0.15, 1.65, 4.4); cam.lookAt(0.3, 1.55, 0.8); llave.intensity = 2.2; llave.position.set(0.3, 2.2, 3.0); break; }
      case 'bender_habla': { salaModo('ofi'); mostrar(bender); pon(bender, -0.2, 1.62, 1.8, 0.7); expre(bender, t, 0, { miedo: 0.3, mirar: [0.3, 0], spk: 'H' }); caraCam(bender, 1.85, 0.35, 30); break; }
      case 'salida': { salaModo('ofi'); mostrar(anne); const ax = -0.5 + k * 3.4; pon(anne, ax, 1.62, 1.1, Math.PI / 2); anne.g.position.y += Math.abs(Math.sin(t * 6)) * 0.03;
        anne.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 6 + j * 3.14) * 0.35); expre(anne, t, 0, { miedo: 0.6, mirar: [0, -0.2] }); luzPasillo.intensity = 6;
        cam.fov = vert ? 50 : 40; cam.position.set(-1.6, 1.6, 3.6); cam.lookAt(1.6, 1.4, 0.8); break; }
    }
    // lámparas: balanceo, parpadeo, hilos
    lamparas.forEach((L, i) => { L.piv.rotation.x = Math.sin(t * 1.9 + i * 1.3) * swing; L.piv.rotation.z = Math.cos(t * 1.6 + i) * swing * 0.7; L.hilo.visible = hilos;
      const on = parpadeo ? (Math.sin(t * 23 + i * 5) + Math.sin(t * 7.3 + i)) > -0.4 : true; L.luz.intensity = on ? 4 : 0; L.foco.material.color.set(on ? '#fff0c0' : '#2a2a2a'); L.pant.material.emissiveIntensity = on ? 0.25 : 0; });
    if (parpadeo && lamparas.every(L => L.luz.intensity === 0)) luzPasillo.intensity = 0.5;
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
