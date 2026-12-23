// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 304.06, "segs": [{"spk": "N", "t0": 0.3, "dur": 70.325, "words": [[0.0, 0.34], [0.4, 1.015], [1.075, 1.635], [1.695, 2.145], [2.205, 2.49], [2.55, 2.78], [2.84, 3.345], [3.405, 3.91], [4.32, 4.54], [4.6, 4.94], [5.0, 5.56], [5.62, 6.015], [6.075, 6.295], [6.355, 6.585], [6.645, 6.985], [7.045, 7.55], [7.61, 7.84], [7.9, 8.35], [8.41, 8.63], [8.69, 8.975], [9.035, 9.375], [9.435, 9.72], [9.78, 10.12], [10.18, 10.52], [10.58, 11.03], [11.44, 11.78], [11.84, 12.07], [12.13, 12.36], [12.42, 12.705], [12.765, 13.27], [13.33, 13.56], [13.62, 14.235], [14.645, 14.985], [15.045, 15.275], [15.335, 15.785], [15.845, 16.075], [16.135, 16.53], [16.59, 16.82], [16.88, 17.165], [17.225, 17.95], [18.01, 18.515], [18.575, 18.795], [18.855, 19.25], [19.46, 19.69], [19.75, 20.365], [20.575, 20.86], [20.92, 21.37], [21.43, 21.99], [22.05, 22.335], [22.395, 22.68], [22.74, 22.97], [23.03, 23.425], [23.485, 23.99], [24.2, 24.43], [24.49, 24.995], [25.405, 25.625], [25.685, 25.97], [26.03, 26.37], [26.43, 26.935], [26.995, 27.28], [27.34, 27.57], [27.63, 28.08], [28.14, 28.59], [28.65, 28.88], [28.94, 29.39], [29.45, 29.67], [29.73, 29.96], [30.02, 30.36], [30.42, 30.65], [30.71, 30.94], [31.0, 31.725], [32.135, 32.365], [32.425, 32.985], [33.045, 33.55], [33.61, 33.83], [33.89, 34.56], [34.77, 35.055], [35.115, 35.73], [35.94, 36.16], [36.22, 36.45], [36.51, 36.905], [36.965, 37.415], [37.825, 38.11], [38.17, 38.565], [38.625, 38.855], [38.915, 39.365], [39.425, 39.93], [39.99, 40.21], [40.27, 40.61], [40.67, 40.955], [41.015, 41.245], [41.305, 41.755], [41.815, 42.265], [42.325, 42.83], [43.24, 43.47], [43.53, 43.925], [43.985, 44.215], [44.275, 44.67], [44.73, 45.18], [45.24, 45.69], [46.1, 46.495], [46.555, 47.06], [47.12, 47.405], [47.465, 47.97], [48.18, 48.685], [48.745, 49.305], [49.515, 49.735], [49.795, 50.135], [50.195, 50.645], [50.705, 51.1], [51.16, 51.665], [51.725, 51.955], [52.015, 52.465], [52.675, 52.905], [52.965, 53.47], [53.53, 53.925], [53.985, 54.215], [54.275, 54.78], [54.99, 55.385], [55.445, 55.665], [55.725, 55.955], [56.015, 56.355], [56.415, 56.645], [56.705, 57.32], [57.73, 58.125], [58.185, 58.745], [58.805, 59.365], [59.575, 59.86], [59.92, 60.425], [60.485, 60.715], [60.775, 61.28], [61.34, 61.57], [61.63, 62.08], [62.49, 62.83], [62.89, 63.34], [63.4, 63.96], [64.02, 64.47], [64.53, 64.76], [64.82, 65.215], [65.425, 65.985], [66.195, 66.81], [67.22, 67.45], [67.51, 67.795], [67.855, 68.085], [68.145, 68.595], [69.005, 69.235], [69.295, 69.58], [69.64, 69.87], [69.93, 70.325]]}, {"spk": "L", "t0": 71.035, "dur": 1.89, "words": [[0.0, 0.45], [0.86, 1.2], [1.26, 1.49], [1.55, 1.89]]}, {"spk": "K", "t0": 73.335, "dur": 2.07, "words": [[0.0, 0.23], [0.29, 0.575], [0.985, 1.215], [1.275, 1.505], [1.565, 2.07]]}, {"spk": "N", "t0": 75.815, "dur": 32.375, "words": [[0.0, 0.285], [0.345, 0.685], [0.745, 0.975], [1.035, 1.815], [1.875, 2.38], [2.44, 2.89], [3.3, 3.53], [3.59, 3.93], [3.99, 4.44], [4.5, 5.005], [5.215, 5.885], [6.095, 6.435], [6.495, 6.725], [6.785, 7.4], [7.46, 8.02], [8.08, 8.31], [8.37, 8.875], [9.285, 9.57], [9.63, 10.08], [10.14, 10.645], [10.855, 11.14], [11.2, 11.54], [11.6, 12.05], [12.11, 12.615], [12.825, 13.165], [13.225, 13.785], [14.195, 14.415], [14.475, 14.76], [14.82, 15.215], [15.625, 15.91], [15.97, 16.31], [16.37, 16.93], [17.14, 17.59], [17.8, 18.085], [18.145, 18.485], [18.545, 18.995], [19.055, 19.725], [20.135, 20.365], [20.425, 20.655], [20.715, 21.11], [21.32, 21.88], [22.09, 22.485], [22.545, 22.775], [22.835, 23.175], [23.235, 23.74], [23.95, 24.29], [24.35, 24.57], [24.63, 25.245], [25.655, 25.875], [25.935, 26.55], [26.76, 27.155], [27.215, 27.445], [27.505, 28.01], [28.22, 28.45], [28.51, 29.07], [29.13, 29.47], [29.53, 29.76], [29.82, 30.27], [30.33, 30.945], [31.355, 31.575], [31.635, 31.92], [31.98, 32.375]]}, {"spk": "V", "t0": 108.6, "dur": 2.11, "words": [[0.0, 0.285], [0.345, 0.575], [0.635, 1.14], [1.55, 2.11]]}, {"spk": "N", "t0": 111.12, "dur": 14.5, "words": [[0.0, 0.56], [0.62, 1.235], [1.295, 1.58], [1.64, 2.035], [2.095, 2.545], [2.955, 3.185], [3.245, 3.75], [3.81, 4.205], [4.265, 4.715], [4.775, 4.995], [5.055, 5.285], [5.345, 5.685], [5.745, 5.975], [6.035, 6.32], [6.38, 6.995], [7.405, 7.91], [7.97, 8.53], [8.74, 9.41], [9.82, 10.05], [10.11, 10.56], [10.77, 11.165], [11.225, 11.675], [11.735, 11.965], [12.025, 12.475], [12.685, 12.97], [13.03, 13.315], [13.375, 13.825], [13.885, 14.5]]}, {"spk": "M", "t0": 126.03, "dur": 2.565, "words": [[0.0, 0.34], [0.4, 0.795], [1.205, 1.655], [1.715, 2.0], [2.06, 2.565]]}, {"spk": "L", "t0": 129.005, "dur": 5.71, "words": [[0.0, 0.395], [0.605, 1.0], [1.06, 1.455], [1.865, 2.26], [2.32, 2.715], [2.925, 3.32], [3.38, 3.885], [4.295, 4.635], [4.695, 5.09], [5.15, 5.71]]}, {"spk": "N", "t0": 135.125, "dur": 77.875, "words": [[0.0, 0.395], [0.455, 0.85], [0.91, 1.195], [1.255, 1.98], [2.39, 2.73], [2.79, 3.075], [3.135, 3.53], [3.59, 3.985], [4.045, 4.33], [4.39, 4.62], [4.68, 5.185], [5.245, 5.465], [5.525, 5.81], [5.87, 6.155], [6.215, 6.5], [6.56, 7.065], [7.125, 7.52], [7.93, 8.16], [8.22, 8.78], [8.84, 9.06], [9.12, 9.57], [9.98, 10.32], [10.38, 10.61], [10.67, 11.12], [11.18, 11.795], [11.855, 12.25], [12.31, 12.54], [12.6, 12.995], [13.405, 13.635], [13.845, 14.24], [14.3, 14.75], [14.96, 15.19], [15.25, 15.59], [15.65, 16.155], [16.215, 16.5], [16.56, 17.065], [17.125, 17.63], [17.69, 17.92], [17.98, 18.21], [18.27, 18.665], [19.075, 19.305], [19.365, 19.65], [19.71, 20.05], [20.11, 20.615], [20.675, 21.07], [21.13, 21.36], [21.42, 21.98], [22.04, 22.27], [22.33, 22.835], [23.245, 23.475], [23.535, 23.93], [23.99, 24.385], [24.595, 24.825], [24.885, 25.445], [25.505, 25.955], [26.015, 26.245], [26.305, 26.645], [26.705, 26.935], [26.995, 27.39], [27.8, 28.305], [28.365, 28.815], [28.875, 29.27], [29.33, 29.725], [29.785, 30.345], [30.405, 31.02], [31.08, 31.31], [31.37, 31.6], [31.66, 32.165], [32.575, 32.97], [33.03, 33.535], [33.595, 33.88], [33.94, 34.225], [34.285, 34.68], [34.74, 35.19], [35.25, 35.535], [35.595, 36.155], [36.215, 36.665], [36.725, 37.285], [37.345, 37.685], [37.745, 38.14], [38.2, 38.43], [38.49, 38.995], [39.405, 39.69], [39.75, 40.31], [40.37, 40.6], [40.66, 41.22], [41.63, 41.86], [41.92, 42.48], [42.54, 42.77], [42.83, 43.225], [43.635, 43.865], [43.925, 44.485], [44.545, 44.775], [44.835, 45.23], [45.64, 45.87], [45.93, 46.435], [46.495, 46.725], [46.785, 47.345], [47.555, 47.785], [47.845, 48.515], [48.575, 48.97], [49.03, 49.26], [49.32, 49.88], [49.94, 50.28], [50.34, 50.57], [50.63, 51.135], [51.195, 51.59], [52.0, 52.505], [52.565, 52.96], [53.02, 53.745], [53.955, 54.185], [54.245, 54.805], [54.865, 55.15], [55.21, 55.605], [55.665, 55.895], [55.955, 56.46], [56.67, 56.89], [56.95, 57.235], [57.295, 57.635], [57.695, 58.31], [58.37, 59.095], [59.155, 59.605], [59.665, 59.885], [59.945, 60.285], [60.345, 60.575], [60.635, 61.03], [61.44, 62.0], [62.06, 62.29], [62.35, 62.8], [63.01, 63.295], [63.355, 63.64], [63.7, 64.15], [64.21, 64.825], [65.235, 65.465], [65.525, 65.92], [65.98, 66.485], [66.545, 66.995], [67.405, 67.745], [67.805, 68.09], [68.15, 68.49], [68.55, 69.055], [69.115, 69.345], [69.405, 69.8], [69.86, 70.31], [70.37, 70.875], [70.935, 71.155], [71.215, 71.445], [71.505, 71.845], [71.905, 72.575], [72.635, 73.085], [73.145, 73.485], [73.545, 73.83], [73.89, 74.175], [74.235, 74.63], [74.69, 75.305], [75.365, 75.595], [75.655, 76.27], [76.68, 77.02], [77.08, 77.31], [77.37, 77.875]]}, {"spk": "M", "t0": 213.41, "dur": 4.565, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.195], [1.255, 1.815], [1.875, 2.105], [2.165, 2.67], [3.08, 3.31], [3.37, 3.655], [3.715, 3.945], [4.005, 4.565]]}, {"spk": "N", "t0": 218.385, "dur": 84.18, "words": [[0.0, 0.395], [0.455, 1.015], [1.075, 1.305], [1.365, 1.925], [1.985, 2.215], [2.275, 3.165], [3.225, 3.455], [3.515, 4.13], [4.54, 4.77], [4.83, 5.28], [5.34, 5.57], [5.63, 6.025], [6.085, 6.315], [6.375, 6.99], [7.2, 7.43], [7.49, 8.215], [8.275, 8.495], [8.555, 8.785], [8.845, 9.79], [10.2, 10.485], [10.545, 10.94], [11.0, 11.285], [11.345, 11.685], [11.745, 12.305], [12.365, 12.595], [12.655, 12.94], [13.0, 13.45], [13.66, 13.88], [13.94, 14.335], [14.395, 14.68], [14.74, 15.245], [15.305, 15.535], [15.595, 16.1], [16.16, 16.61], [16.67, 17.065], [17.125, 17.355], [17.415, 17.975], [18.035, 18.595], [19.005, 19.345], [19.405, 19.69], [19.75, 20.09], [20.15, 20.71], [21.12, 21.35], [21.41, 21.695], [21.755, 22.48], [22.54, 23.045], [23.105, 23.325], [23.385, 23.835], [24.045, 24.275], [24.335, 24.895], [24.955, 25.35], [25.41, 25.695], [25.755, 26.59], [26.65, 27.21], [27.62, 27.85], [27.91, 28.58], [28.64, 28.925], [28.985, 29.27], [29.33, 29.56], [29.62, 29.96], [30.02, 30.525], [30.585, 31.255], [31.465, 31.915], [31.975, 32.48], [32.69, 33.195], [33.255, 33.815], [34.225, 34.445], [34.505, 34.79], [34.85, 35.135], [35.195, 35.81], [35.87, 36.705], [36.765, 37.215], [37.275, 37.495], [37.555, 37.785], [37.845, 38.295], [38.355, 38.64], [38.7, 39.205], [39.415, 39.755], [39.815, 40.32], [40.38, 40.61], [40.67, 41.12], [41.33, 41.56], [41.62, 41.905], [41.965, 42.36], [42.42, 42.98], [43.04, 43.6], [44.01, 44.24], [44.3, 44.75], [44.81, 45.095], [45.155, 45.44], [45.5, 46.28], [46.34, 46.79], [46.85, 47.135], [47.195, 47.59], [47.65, 48.21], [48.27, 48.83], [48.89, 49.12], [49.18, 49.465], [49.525, 50.03], [50.44, 50.725], [50.785, 51.235], [51.445, 51.895], [52.105, 52.555], [52.615, 53.175], [53.235, 53.52], [53.58, 53.81], [53.87, 54.32], [54.38, 54.6], [54.66, 55.22], [55.28, 55.51], [55.57, 56.02], [56.23, 56.845], [56.905, 57.3], [57.36, 57.59], [57.65, 58.045], [58.455, 58.74], [58.8, 59.69], [59.75, 60.035], [60.095, 60.71], [60.77, 61.0], [61.06, 61.4], [61.46, 62.075], [62.135, 62.42], [62.48, 62.765], [62.825, 63.44], [63.65, 63.88], [63.94, 64.225], [64.285, 64.9], [64.96, 65.52], [65.58, 65.8], [65.86, 66.365], [66.425, 66.82], [66.88, 67.44], [67.85, 68.19], [68.25, 68.535], [68.595, 69.1], [69.16, 69.445], [69.505, 69.9], [69.96, 70.3], [70.36, 70.755], [70.815, 71.035], [71.095, 71.655], [72.065, 72.46], [72.52, 72.86], [73.07, 73.575], [73.635, 73.865], [73.925, 74.21], [74.27, 74.61], [74.67, 74.9], [74.96, 75.19], [75.25, 75.975], [76.385, 76.67], [76.73, 77.015], [77.075, 77.47], [77.53, 77.815], [77.875, 78.27], [78.33, 78.89], [78.95, 79.345], [79.405, 79.625], [79.685, 79.97], [80.03, 80.425], [80.835, 81.395], [81.455, 81.795], [81.855, 82.14], [82.2, 82.815], [82.875, 83.325], [83.385, 83.615], [83.675, 84.18]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "20-01-1996", "dur": 11.69, "v": 0, "t_ini": 0, "dur_tot": 11.69}, {"t": 5.845, "n": "gancho", "hora": "20-01-1996", "dur": 11.69, "v": 1, "t_ini": 0, "dur_tot": 11.69}, {"t": 11.69, "n": "ciudad", "cab": ["VARGINHA, MINAS GERAIS", "BRASIL · ENERO 1996"], "dur": 14.99, "v": 0, "t_ini": 11.69, "dur_tot": 14.99}, {"t": 16.687, "n": "ciudad", "dur": 14.99, "v": 1, "t_ini": 11.69, "dur_tot": 14.99}, {"t": 21.683, "n": "ciudad", "dur": 14.99, "v": 2, "t_ini": 11.69, "dur_tot": 14.99}, {"t": 26.68, "n": "estudio", "dur": 5.995, "v": 0, "t_ini": 26.68, "dur_tot": 5.995}, {"t": 32.675, "n": "presenta", "cab": ["LILIANE · VALQUÍRIA · KÁTIA", "LAS TESTIGOS"], "dur": 11.105, "v": 0, "t_ini": 32.675, "dur_tot": 11.105}, {"t": 38.227, "n": "presenta", "dur": 11.105, "v": 1, "t_ini": 32.675, "dur_tot": 11.105}, {"t": 43.78, "n": "tormenta", "hora": "3:30 PM", "dur": 8.485, "v": 0, "t_ini": 43.78, "dur_tot": 8.485}, {"t": 48.023, "n": "tormenta", "hora": "3:30 PM", "dur": 8.485, "v": 1, "t_ini": 43.78, "dur_tot": 8.485}, {"t": 52.265, "n": "atajo", "hora": "3:30 PM", "dur": 8.76, "v": 0, "t_ini": 52.265, "dur_tot": 8.76}, {"t": 56.645, "n": "atajo", "hora": "3:30 PM", "dur": 8.76, "v": 1, "t_ini": 52.265, "dur_tot": 8.76}, {"t": 61.025, "n": "liliane_ve", "dur": 4.65, "v": 0, "t_ini": 61.025, "dur_tot": 4.65}, {"t": 65.675, "n": "criatura_lejos", "dur": 2.72, "v": 0, "t_ini": 65.675, "dur_tot": 2.72}, {"t": 68.395, "n": "liliane_ve", "dur": 2.54, "v": 0, "t_ini": 68.395, "dur_tot": 2.54}, {"t": 70.935, "n": "lili_habla", "dur": 2.3, "v": 0, "t_ini": 70.935, "dur_tot": 2.3}, {"t": 73.235, "n": "katia_habla", "dur": 2.48, "v": 0, "t_ini": 73.235, "dur_tot": 2.48}, {"t": 75.715, "n": "criatura_cerca", "dur": 9.68, "v": 0, "t_ini": 75.715, "dur_tot": 9.68}, {"t": 80.555, "n": "criatura_cerca", "dur": 9.68, "v": 1, "t_ini": 75.715, "dur_tot": 9.68}, {"t": 85.395, "n": "cuernos", "dur": 5.19, "v": 0, "t_ini": 85.395, "dur_tot": 5.19}, {"t": 90.585, "n": "ojos", "dur": 5.895, "v": 0, "t_ini": 90.585, "dur_tot": 5.895}, {"t": 96.48, "n": "olor", "dur": 5.22, "v": 0, "t_ini": 96.48, "dur_tot": 5.22}, {"t": 101.7, "n": "gira", "hora": "3:41 PM", "dur": 6.8, "v": 0, "t_ini": 101.7, "dur_tot": 6.8}, {"t": 108.5, "n": "valq_grita", "dur": 2.52, "v": 0, "t_ini": 108.5, "dur_tot": 2.52}, {"t": 111.02, "n": "corren", "dur": 5.395, "v": 0, "t_ini": 111.02000000000001, "dur_tot": 5.395}, {"t": 116.415, "n": "puerta", "dur": 4.765, "v": 0, "t_ini": 116.415, "dur_tot": 4.765}, {"t": 121.18, "n": "madre_ve", "cab": ["LUIZA HELENA DA SILVA", "LA MADRE"], "dur": 4.75, "v": 0, "t_ini": 121.18, "dur_tot": 4.75}, {"t": 125.93, "n": "madre_habla", "dur": 2.975, "v": 0, "t_ini": 125.93, "dur_tot": 2.975}, {"t": 128.905, "n": "lili_casa", "dur": 6.12, "v": 0, "t_ini": 128.905, "dur_tot": 6.12}, {"t": 135.025, "n": "madre_duda", "dur": 4.73, "v": 0, "t_ini": 135.025, "dur_tot": 4.73}, {"t": 139.755, "n": "madre_terreno", "hora": "5:10 PM", "dur": 5.99, "v": 0, "t_ini": 139.755, "dur_tot": 5.99}, {"t": 145.745, "n": "aplastada", "dur": 9.04, "v": 0, "t_ini": 145.745, "dur_tot": 9.04}, {"t": 150.265, "n": "aplastada", "dur": 9.04, "v": 1, "t_ini": 145.745, "dur_tot": 9.04}, {"t": 154.785, "n": "ciudad", "dur": 10.075, "v": 0, "t_ini": 154.785, "dur_tot": 10.075}, {"t": 159.822, "n": "ciudad", "dur": 10.075, "v": 1, "t_ini": 154.785, "dur_tot": 10.075}, {"t": 164.86, "n": "camion", "dur": 5.81, "v": 0, "t_ini": 164.86, "dur_tot": 5.81}, {"t": 170.67, "n": "bomberos", "dur": 5.065, "v": 0, "t_ini": 170.67, "dur_tot": 5.065}, {"t": 175.735, "n": "negaron", "dur": 6.125, "v": 0, "t_ini": 175.735, "dur_tot": 6.125}, {"t": 181.86, "n": "tv", "hora": "01-02-1996", "dur": 6.235, "v": 0, "t_ini": 181.86, "dur_tot": 6.235}, {"t": 188.095, "n": "estudio", "dur": 9.33, "v": 0, "t_ini": 188.095, "dur_tot": 9.33}, {"t": 192.76, "n": "estudio", "dur": 9.33, "v": 1, "t_ini": 188.095, "dur_tot": 9.33}, {"t": 197.425, "n": "chicas_tv", "dur": 3.175, "v": 0, "t_ini": 197.425, "dur_tot": 3.175}, {"t": 200.6, "n": "madre_habla2", "dur": 3.025, "v": 0, "t_ini": 200.6, "dur_tot": 3.025}, {"t": 203.625, "n": "trajes", "dur": 8.82, "v": 0, "t_ini": 203.625, "dur_tot": 8.82}, {"t": 208.035, "n": "trajes", "dur": 8.82, "v": 1, "t_ini": 203.625, "dur_tot": 8.82}, {"t": 212.445, "n": "madre_firme", "dur": 0.865, "v": 0, "t_ini": 212.445, "dur_tot": 0.865}, {"t": 213.31, "n": "madre_habla2", "dur": 4.975, "v": 0, "t_ini": 213.31, "dur_tot": 4.975}, {"t": 218.285, "n": "plaza", "cab": ["VARGINHA", "HOY"], "dur": 14.79, "v": 0, "t_ini": 218.285, "dur_tot": 14.79}, {"t": 223.215, "n": "plaza", "dur": 14.79, "v": 1, "t_ini": 218.285, "dur_tot": 14.79}, {"t": 228.145, "n": "plaza", "dur": 14.79, "v": 2, "t_ini": 218.285, "dur_tot": 14.79}, {"t": 233.075, "n": "parada", "dur": 5.41, "v": 0, "t_ini": 233.075, "dur_tot": 5.41}, {"t": 238.485, "n": "informe", "hora": "1997", "dur": 19.265, "v": 0, "t_ini": 238.485, "dur_tot": 19.265}, {"t": 243.301, "n": "informe", "hora": "1997", "dur": 19.265, "v": 1, "t_ini": 238.485, "dur_tot": 19.265}, {"t": 248.118, "n": "informe", "hora": "1997", "dur": 19.265, "v": 2, "t_ini": 238.485, "dur_tot": 19.265}, {"t": 252.934, "n": "informe", "hora": "1997", "dur": 19.265, "v": 3, "t_ini": 238.485, "dur_tot": 19.265}, {"t": 257.75, "n": "muro_lluvia", "dur": 20.68, "v": 0, "t_ini": 257.75, "dur_tot": 20.68}, {"t": 262.92, "n": "muro_lluvia", "dur": 20.68, "v": 1, "t_ini": 257.75, "dur_tot": 20.68}, {"t": 268.09, "n": "muro_lluvia", "dur": 20.68, "v": 2, "t_ini": 257.75, "dur_tot": 20.68}, {"t": 273.26, "n": "muro_lluvia", "dur": 20.68, "v": 3, "t_ini": 257.75, "dur_tot": 20.68}, {"t": 278.43, "n": "chicas_tv", "dur": 9.865, "v": 0, "t_ini": 278.43, "dur_tot": 9.865}, {"t": 283.363, "n": "chicas_tv", "dur": 9.865, "v": 1, "t_ini": 278.43, "dur_tot": 9.865}, {"t": 288.295, "n": "ojos2", "dur": 3.01, "v": 0, "t_ini": 288.295, "dur_tot": 3.01}, {"t": 291.305, "n": "tres_hoy", "dur": 3.415, "v": 0, "t_ini": 291.305, "dur_tot": 3.415}, {"t": 294.72, "n": "pregunta", "dur": 4.45, "v": 0, "t_ini": 294.72, "dur_tot": 4.45}, {"t": 299.17, "n": "final", "dur": 4.89, "v": 0, "t_ini": 299.17, "dur_tot": 4.89}], "subs": [{"t0": 0.3, "t1": 1.995, "txt": "TRES MUCHACHAS CORTARON", "key": "MUCHACHAS"}, {"t0": 1.995, "t1": 3.14, "txt": "CAMINO POR UN", "key": "CAMINO"}, {"t0": 3.14, "t1": 4.62, "txt": "TERRENO BALDÍO…", "key": "TERRENO"}, {"t0": 4.62, "t1": 5.92, "txt": "Y ALGO AGACHADO", "key": "AGACHADO"}, {"t0": 5.92, "t1": 6.945, "txt": "JUNTO A UN", "key": "JUNTO"}, {"t0": 6.945, "t1": 8.2, "txt": "MURO LEVANTÓ LA", "key": "LEVANTÓ"}, {"t0": 8.2, "t1": 9.335, "txt": "CABEZA Y LAS", "key": "CABEZA"}, {"t0": 9.335, "t1": 10.48, "txt": "MIRÓ CON UNOS", "key": ""}, {"t0": 10.48, "t1": 11.74, "txt": "OJOS ROJOS.", "key": "ROJOS"}, {"t0": 11.74, "t1": 12.72, "txt": "ESTO NO ES", "key": ""}, {"t0": 12.72, "t1": 13.92, "txt": "UNA LEYENDA DE", "key": "LEYENDA"}, {"t0": 13.92, "t1": 14.945, "txt": "INTERNET.", "key": "INTERNET"}, {"t0": 14.945, "t1": 16.145, "txt": "PASÓ EL VEINTE", "key": "VEINTE"}, {"t0": 16.145, "t1": 17.18, "txt": "DE ENERO DE", "key": "ENERO"}, {"t0": 17.18, "t1": 18.875, "txt": "MIL NOVECIENTOS NOVENTA", "key": "NOVECIENTOS"}, {"t0": 18.875, "t1": 19.76, "txt": "Y SEIS,", "key": ""}, {"t0": 19.76, "t1": 20.875, "txt": "EN VARGINHA,", "key": "VARGINHA"}, {"t0": 20.875, "t1": 22.35, "txt": "UNA CIUDAD CAFETERA", "key": "CAFETERA"}, {"t0": 22.35, "t1": 23.33, "txt": "DEL SUR DE", "key": ""}, {"t0": 23.33, "t1": 24.5, "txt": "MINAS GERAIS,", "key": "GERAIS"}, {"t0": 24.5, "t1": 25.705, "txt": "EN BRASIL.", "key": "BRASIL"}, {"t0": 25.705, "t1": 26.73, "txt": "Y LAS TRES", "key": ""}, {"t0": 26.73, "t1": 27.93, "txt": "JÓVENES QUE LO", "key": "JÓVENES"}, {"t0": 27.93, "t1": 29.24, "txt": "VIERON DIERON SU", "key": "VIERON"}, {"t0": 29.24, "t1": 30.32, "txt": "NOMBRE Y SU", "key": "NOMBRE"}, {"t0": 30.32, "t1": 31.3, "txt": "CARA EN LA", "key": ""}, {"t0": 31.3, "t1": 32.435, "txt": "TELEVISIÓN.", "key": "TELEVISIÓN"}, {"t0": 32.435, "t1": 33.91, "txt": "SE LLAMABAN LILIANE", "key": "LLAMABAN"}, {"t0": 33.91, "t1": 35.07, "txt": "Y VALQUÍRIA,", "key": "VALQUÍRIA"}, {"t0": 35.07, "t1": 36.24, "txt": "DOS HERMANAS,", "key": "HERMANAS"}, {"t0": 36.24, "t1": 37.265, "txt": "Y SU AMIGA", "key": "AMIGA"}, {"t0": 37.265, "t1": 38.125, "txt": "KÁTIA.", "key": "KÁTIA"}, {"t0": 38.125, "t1": 39.215, "txt": "ESA TARDE DE", "key": "TARDE"}, {"t0": 39.215, "t1": 40.57, "txt": "SÁBADO VOLVÍAN A", "key": "VOLVÍAN"}, {"t0": 40.57, "t1": 41.605, "txt": "CASA POR EL", "key": ""}, {"t0": 41.605, "t1": 43.54, "txt": "BARRIO JARDIM ANDERE.", "key": "BARRIO"}, {"t0": 43.54, "t1": 44.575, "txt": "EL CIELO SE", "key": "CIELO"}, {"t0": 44.575, "t1": 46.4, "txt": "HABÍA PUESTO NEGRO.", "key": "PUESTO"}, {"t0": 46.4, "t1": 47.765, "txt": "HABÍA LLOVIDO CON", "key": "LLOVIDO"}, {"t0": 47.765, "t1": 48.48, "txt": "FUERZA,", "key": "FUERZA"}, {"t0": 48.48, "t1": 49.815, "txt": "INCLUSO GRANIZO,", "key": "INCLUSO"}, {"t0": 49.815, "t1": 51.005, "txt": "Y PARA LLEGAR", "key": "LLEGAR"}, {"t0": 51.005, "t1": 52.315, "txt": "ANTES TOMARON UN", "key": "TOMARON"}, {"t0": 52.315, "t1": 52.975, "txt": "ATAJO:", "key": "ATAJO"}, {"t0": 52.975, "t1": 54.285, "txt": "UN TERRENO LLENO", "key": "TERRENO"}, {"t0": 54.285, "t1": 55.29, "txt": "DE MALEZA,", "key": "MALEZA"}, {"t0": 55.29, "t1": 56.315, "txt": "JUNTO A UN", "key": "JUNTO"}, {"t0": 56.315, "t1": 58.03, "txt": "MURO DE LADRILLO.", "key": "LADRILLO"}, {"t0": 58.03, "t1": 59.875, "txt": "SEGÚN CONTARON DESPUÉS,", "key": "CONTARON"}, {"t0": 59.875, "t1": 61.075, "txt": "FUE LILIANE LA", "key": "LILIANE"}, {"t0": 61.075, "t1": 62.79, "txt": "PRIMERA EN VERLO.", "key": "PRIMERA"}, {"t0": 62.79, "t1": 64.32, "txt": "ALGO ESTABA AGACHADO", "key": "AGACHADO"}, {"t0": 64.32, "t1": 65.725, "txt": "CONTRA EL MURO,", "key": "CONTRA"}, {"t0": 65.725, "t1": 66.495, "txt": "INMÓVIL,", "key": "INMÓVIL"}, {"t0": 66.495, "t1": 67.52, "txt": "ENCOGIDO.", "key": "ENCOGIDO"}, {"t0": 67.52, "t1": 68.445, "txt": "NO ERA UN", "key": ""}, {"t0": 68.445, "t1": 69.305, "txt": "PERRO.", "key": "PERRO"}, {"t0": 69.305, "t1": 70.23, "txt": "NO ERA UN", "key": ""}, {"t0": 70.23, "t1": 71.035, "txt": "NIÑO.", "key": ""}, {"t0": 71.035, "t1": 71.895, "txt": "—KÁTIA…", "key": "KÁTIA"}, {"t0": 71.895, "t1": 73.335, "txt": "¿QUÉ ES ESO?", "key": ""}, {"t0": 73.335, "t1": 74.32, "txt": "—NO SÉ.", "key": ""}, {"t0": 74.32, "t1": 75.815, "txt": "NO TE MUEVAS.", "key": "MUEVAS"}, {"t0": 75.815, "t1": 76.85, "txt": "LAS TRES LO", "key": ""}, {"t0": 76.85, "t1": 79.115, "txt": "DESCRIBIERON SIEMPRE IGUAL.", "key": "DESCRIBIERON"}, {"t0": 79.115, "t1": 80.315, "txt": "LA PIEL MARRÓN", "key": "MARRÓN"}, {"t0": 80.315, "t1": 81.03, "txt": "OSCURA,", "key": "OSCURA"}, {"t0": 81.03, "t1": 81.91, "txt": "BRILLANTE,", "key": "BRILLANTE"}, {"t0": 81.91, "t1": 83.275, "txt": "COMO SI ESTUVIERA", "key": "ESTUVIERA"}, {"t0": 83.275, "t1": 85.1, "txt": "CUBIERTA DE ACEITE.", "key": "CUBIERTA"}, {"t0": 85.1, "t1": 86.67, "txt": "UNA CABEZA GRANDE,", "key": "CABEZA"}, {"t0": 86.67, "t1": 87.925, "txt": "CON TRES BULTOS", "key": "BULTOS"}, {"t0": 87.925, "t1": 88.64, "txt": "ENCIMA,", "key": "ENCIMA"}, {"t0": 88.64, "t1": 90.01, "txt": "COMO CUERNOS.", "key": "CUERNOS"}, {"t0": 90.01, "t1": 91.44, "txt": "Y LOS OJOS.", "key": ""}, {"t0": 91.44, "t1": 92.955, "txt": "DOS OJOS ENORMES,", "key": "ENORMES"}, {"t0": 92.955, "t1": 93.615, "txt": "ROJOS,", "key": "ROJOS"}, {"t0": 93.615, "t1": 94.87, "txt": "SIN NADA BLANCO", "key": "BLANCO"}, {"t0": 94.87, "t1": 95.95, "txt": "ALREDEDOR.", "key": "ALREDEDOR"}, {"t0": 95.95, "t1": 97.135, "txt": "EN EL AIRE,", "key": ""}, {"t0": 97.135, "t1": 97.905, "txt": "DIJERON,", "key": "DIJERON"}, {"t0": 97.905, "t1": 99.05, "txt": "HABÍA UN OLOR", "key": "HABÍA"}, {"t0": 99.05, "t1": 99.765, "txt": "FUERTE,", "key": "FUERTE"}, {"t0": 99.765, "t1": 101.47, "txt": "COMO A AMONÍACO.", "key": "AMONÍACO"}, {"t0": 101.47, "t1": 102.575, "txt": "Y ENTONCES,", "key": "ENTONCES"}, {"t0": 102.575, "t1": 104.035, "txt": "SEGÚN SU RELATO,", "key": "RELATO"}, {"t0": 104.035, "t1": 105.345, "txt": "LA CRIATURA GIRÓ", "key": "CRIATURA"}, {"t0": 105.345, "t1": 107.17, "txt": "LA CABEZA DESPACIO…", "key": "DESPACIO"}, {"t0": 107.17, "t1": 108.6, "txt": "Y LAS MIRÓ.", "key": ""}, {"t0": 108.6, "t1": 110.15, "txt": "—¡ES EL DIABLO!", "key": "DIABLO"}, {"t0": 110.15, "t1": 111.12, "txt": "¡CORRAN!", "key": "CORRAN"}, {"t0": 111.12, "t1": 112.76, "txt": "SALIERON CORRIENDO SIN", "key": "CORRIENDO"}, {"t0": 112.76, "t1": 114.075, "txt": "MIRAR ATRÁS.", "key": "MIRAR"}, {"t0": 114.075, "t1": 115.385, "txt": "NO PARARON HASTA", "key": "PARARON"}, {"t0": 115.385, "t1": 116.465, "txt": "LLEGAR A LA", "key": "LLEGAR"}, {"t0": 116.465, "t1": 117.5, "txt": "CASA DE LAS", "key": ""}, {"t0": 117.5, "t1": 118.525, "txt": "HERMANAS.", "key": "HERMANAS"}, {"t0": 118.525, "t1": 119.86, "txt": "ESTABAN PÁLIDAS,", "key": "ESTABAN"}, {"t0": 119.86, "t1": 120.94, "txt": "TEMBLANDO.", "key": "TEMBLANDO"}, {"t0": 120.94, "t1": 121.89, "txt": "LA MADRE,", "key": "MADRE"}, {"t0": 121.89, "t1": 123.145, "txt": "LUIZA HELENA DA", "key": "HELENA"}, {"t0": 123.145, "t1": 123.805, "txt": "SILVA,", "key": "SILVA"}, {"t0": 123.805, "t1": 125.005, "txt": "LAS VIO ENTRAR", "key": "ENTRAR"}, {"t0": 125.005, "t1": 126.03, "txt": "LLORANDO.", "key": "LLORANDO"}, {"t0": 126.03, "t1": 127.235, "txt": "—¿QUÉ PASÓ?", "key": ""}, {"t0": 127.235, "t1": 129.005, "txt": "¿QUIÉN LAS ASUSTÓ?", "key": "ASUSTÓ"}, {"t0": 129.005, "t1": 129.61, "txt": "—MAMÁ,", "key": ""}, {"t0": 129.61, "t1": 130.87, "txt": "VIMOS ALGO.", "key": "VIMOS"}, {"t0": 130.87, "t1": 131.93, "txt": "TENÍA PIEL,", "key": "TENÍA"}, {"t0": 131.93, "t1": 133.3, "txt": "TENÍA BRAZOS…", "key": "BRAZOS"}, {"t0": 133.3, "t1": 135.125, "txt": "PERO TENÍA CUERNOS.", "key": "CUERNOS"}, {"t0": 135.125, "t1": 136.38, "txt": "LUIZA PENSÓ QUE", "key": "LUIZA"}, {"t0": 136.38, "t1": 137.515, "txt": "EXAGERABAN.", "key": "EXAGERABAN"}, {"t0": 137.515, "t1": 138.715, "txt": "PERO ESA MISMA", "key": "MISMA"}, {"t0": 138.715, "t1": 139.805, "txt": "TARDE FUE AL", "key": "TARDE"}, {"t0": 139.805, "t1": 140.995, "txt": "TERRENO A VER", "key": "TERRENO"}, {"t0": 140.995, "t1": 142.25, "txt": "CON SUS PROPIOS", "key": "PROPIOS"}, {"t0": 142.25, "t1": 143.055, "txt": "OJOS.", "key": ""}, {"t0": 143.055, "t1": 144.245, "txt": "NO ENCONTRÓ A", "key": "ENCONTRÓ"}, {"t0": 144.245, "t1": 145.105, "txt": "NADIE.", "key": "NADIE"}, {"t0": 145.105, "t1": 146.305, "txt": "SOLO LA MALEZA", "key": "MALEZA"}, {"t0": 146.305, "t1": 147.725, "txt": "APLASTADA JUNTO AL", "key": "APLASTADA"}, {"t0": 147.725, "t1": 148.53, "txt": "MURO…", "key": ""}, {"t0": 148.53, "t1": 148.97, "txt": "Y,", "key": ""}, {"t0": 148.97, "t1": 150.085, "txt": "SEGÚN CONTÓ,", "key": "SEGÚN"}, {"t0": 150.085, "t1": 151.34, "txt": "UN OLOR EXTRAÑO", "key": "EXTRAÑO"}, {"t0": 151.34, "t1": 152.815, "txt": "QUE TODAVÍA FLOTABA", "key": "TODAVÍA"}, {"t0": 152.815, "t1": 154.2, "txt": "EN EL AIRE.", "key": ""}, {"t0": 154.2, "t1": 155.235, "txt": "LO QUE VINO", "key": ""}, {"t0": 155.235, "t1": 156.545, "txt": "DESPUÉS NADIE EN", "key": "DESPUÉS"}, {"t0": 156.545, "t1": 158.37, "txt": "VARGINHA LO OLVIDA.", "key": "VARGINHA"}, {"t0": 158.37, "t1": 159.72, "txt": "EN POCOS DÍAS,", "key": "POCOS"}, {"t0": 159.72, "t1": 161.14, "txt": "LA HISTORIA CORRIÓ", "key": "HISTORIA"}, {"t0": 161.14, "t1": 162.12, "txt": "DE BOCA EN", "key": ""}, {"t0": 162.12, "t1": 162.925, "txt": "BOCA.", "key": ""}, {"t0": 162.925, "t1": 164.455, "txt": "VECINOS DECÍAN HABER", "key": "VECINOS"}, {"t0": 164.455, "t1": 166.205, "txt": "VISTO CAMIONES MILITARES", "key": "MILITARES"}, {"t0": 166.205, "t1": 167.7, "txt": "EN EL BARRIO.", "key": "BARRIO"}, {"t0": 167.7, "t1": 169.065, "txt": "OTROS JURABAN QUE", "key": "JURABAN"}, {"t0": 169.065, "t1": 170.375, "txt": "ESA MISMA MAÑANA", "key": "MAÑANA"}, {"t0": 170.375, "t1": 171.85, "txt": "LOS BOMBEROS HABÍAN", "key": "BOMBEROS"}, {"t0": 171.85, "t1": 173.325, "txt": "ATRAPADO ALGO ENTRE", "key": "ATRAPADO"}, {"t0": 173.325, "t1": 174.53, "txt": "LA MALEZA.", "key": "MALEZA"}, {"t0": 174.53, "t1": 175.785, "txt": "LOS BOMBEROS LO", "key": "BOMBEROS"}, {"t0": 175.785, "t1": 176.755, "txt": "NEGARON.", "key": "NEGARON"}, {"t0": 176.755, "t1": 177.955, "txt": "EL HOSPITAL LO", "key": "HOSPITAL"}, {"t0": 177.955, "t1": 178.76, "txt": "NEGÓ.", "key": ""}, {"t0": 178.76, "t1": 179.96, "txt": "EL EJÉRCITO LO", "key": "EJÉRCITO"}, {"t0": 179.96, "t1": 180.765, "txt": "NEGÓ.", "key": ""}, {"t0": 180.765, "t1": 181.91, "txt": "EL PRIMERO DE", "key": "PRIMERO"}, {"t0": 181.91, "t1": 182.68, "txt": "FEBRERO,", "key": "FEBRERO"}, {"t0": 182.68, "t1": 184.155, "txt": "LA TELEVISORA LOCAL", "key": "TELEVISORA"}, {"t0": 184.155, "t1": 185.465, "txt": "TV ALTEROSA SACÓ", "key": "ALTEROSA"}, {"t0": 185.465, "t1": 187.125, "txt": "LA PRIMERA NOTA.", "key": "PRIMERA"}, {"t0": 187.125, "t1": 189.08, "txt": "DESPUÉS LLEGÓ FANTÁSTICO,", "key": "FANTÁSTICO"}, {"t0": 189.08, "t1": 190.335, "txt": "EL PROGRAMA MÁS", "key": "PROGRAMA"}, {"t0": 190.335, "t1": 191.795, "txt": "VISTO DE BRASIL,", "key": "BRASIL"}, {"t0": 191.795, "t1": 192.82, "txt": "Y LAS TRES", "key": ""}, {"t0": 192.82, "t1": 194.79, "txt": "MUCHACHAS APARECIERON FRENTE", "key": "APARECIERON"}, {"t0": 194.79, "t1": 195.76, "txt": "A TODO EL", "key": ""}, {"t0": 195.76, "t1": 196.565, "txt": "PAÍS.", "key": ""}, {"t0": 196.565, "t1": 198.135, "txt": "CONTARON LO MISMO,", "key": "CONTARON"}, {"t0": 198.135, "t1": 199.335, "txt": "CON LAS MISMAS", "key": "MISMAS"}, {"t0": 199.335, "t1": 200.36, "txt": "PALABRAS.", "key": "PALABRAS"}, {"t0": 200.36, "t1": 201.67, "txt": "LA MADRE TAMBIÉN", "key": "TAMBIÉN"}, {"t0": 201.67, "t1": 202.53, "txt": "HABLÓ.", "key": "HABLÓ"}, {"t0": 202.53, "t1": 203.675, "txt": "DIJO QUE UNOS", "key": ""}, {"t0": 203.675, "t1": 204.985, "txt": "HOMBRES DE TRAJE", "key": "HOMBRES"}, {"t0": 204.985, "t1": 206.34, "txt": "HABÍAN LLEGADO A", "key": "LLEGADO"}, {"t0": 206.34, "t1": 207.76, "txt": "SU CASA OFRECIENDO", "key": "OFRECIENDO"}, {"t0": 207.76, "t1": 209.015, "txt": "DINERO PARA QUE", "key": "DINERO"}, {"t0": 209.015, "t1": 210.49, "txt": "SUS HIJAS CAMBIARAN", "key": "CAMBIARAN"}, {"t0": 210.49, "t1": 211.805, "txt": "LA HISTORIA.", "key": "HISTORIA"}, {"t0": 211.805, "t1": 213.41, "txt": "ELLA NO ACEPTÓ.", "key": "ACEPTÓ"}, {"t0": 213.41, "t1": 214.665, "txt": "—MIS HIJAS ESTÁN", "key": "HIJAS"}, {"t0": 214.665, "t1": 216.49, "txt": "DICIENDO LA VERDAD.", "key": "DICIENDO"}, {"t0": 216.49, "t1": 217.415, "txt": "YO DOY MI", "key": ""}, {"t0": 217.415, "t1": 218.385, "txt": "PALABRA.", "key": "PALABRA"}, {"t0": 218.385, "t1": 219.75, "txt": "DESDE ENTONCES LO", "key": "ENTONCES"}, {"t0": 219.75, "t1": 221.61, "txt": "LLAMARON EL EXTRATERRESTRE", "key": "EXTRATERRESTRE"}, {"t0": 221.61, "t1": 222.925, "txt": "DE VARGINHA.", "key": "VARGINHA"}, {"t0": 222.925, "t1": 224.015, "txt": "LA CIUDAD SE", "key": "CIUDAD"}, {"t0": 224.015, "t1": 225.585, "txt": "LLENÓ DE CURIOSOS,", "key": "CURIOSOS"}, {"t0": 225.585, "t1": 226.94, "txt": "DE PERIODISTAS Y", "key": "PERIODISTAS"}, {"t0": 226.94, "t1": 228.585, "txt": "DE INVESTIGADORES.", "key": "INVESTIGADORES"}, {"t0": 228.585, "t1": 229.73, "txt": "HOY TIENE UNA", "key": "TIENE"}, {"t0": 229.73, "t1": 231.04, "txt": "NAVE ESPACIAL EN", "key": "ESPACIAL"}, {"t0": 231.04, "t1": 232.045, "txt": "UNA PLAZA,", "key": "PLAZA"}, {"t0": 232.045, "t1": 233.125, "txt": "Y HASTA LAS", "key": "HASTA"}, {"t0": 233.125, "t1": 234.545, "txt": "PARADAS DE AUTOBÚS", "key": "PARADAS"}, {"t0": 234.545, "t1": 235.8, "txt": "TIENEN FORMA DE", "key": "TIENEN"}, {"t0": 235.8, "t1": 237.39, "txt": "PLATILLO VOLADOR.", "key": "PLATILLO"}, {"t0": 237.39, "t1": 238.535, "txt": "PERO HAY OTRA", "key": ""}, {"t0": 238.535, "t1": 239.505, "txt": "VERSIÓN.", "key": "VERSIÓN"}, {"t0": 239.505, "t1": 240.925, "txt": "EN MIL NOVECIENTOS", "key": "NOVECIENTOS"}, {"t0": 240.925, "t1": 242.43, "txt": "NOVENTA Y SIETE,", "key": "NOVENTA"}, {"t0": 242.43, "t1": 243.795, "txt": "EL EJÉRCITO ABRIÓ", "key": "EJÉRCITO"}, {"t0": 243.795, "t1": 246.005, "txt": "UNA INVESTIGACIÓN MILITAR.", "key": "INVESTIGACIÓN"}, {"t0": 246.005, "t1": 247.37, "txt": "SU CONCLUSIÓN FUE", "key": "CONCLUSIÓN"}, {"t0": 247.37, "t1": 248.405, "txt": "QUE NO HUBO", "key": ""}, {"t0": 248.405, "t1": 249.85, "txt": "NINGUNA OPERACIÓN,", "key": "OPERACIÓN"}, {"t0": 249.85, "t1": 251.075, "txt": "NINGÚN CAMIÓN,", "key": "NINGÚN"}, {"t0": 251.075, "t1": 252.61, "txt": "NINGUNA CAPTURA.", "key": "NINGUNA"}, {"t0": 252.61, "t1": 253.58, "txt": "Y QUE LAS", "key": ""}, {"t0": 253.58, "t1": 255.66, "txt": "MUCHACHAS PROBABLEMENTE VIERON", "key": "PROBABLEMENTE"}, {"t0": 255.66, "t1": 256.74, "txt": "A UN HOMBRE", "key": "HOMBRE"}, {"t0": 256.74, "t1": 257.8, "txt": "DEL BARRIO,", "key": "BARRIO"}, {"t0": 257.8, "t1": 259.055, "txt": "LUIZ ANTÔNIO DE", "key": "ANTÔNIO"}, {"t0": 259.055, "t1": 259.715, "txt": "PAULA,", "key": "PAULA"}, {"t0": 259.715, "t1": 260.805, "txt": "AL QUE TODOS", "key": "TODOS"}, {"t0": 260.805, "t1": 262.395, "txt": "LLAMABAN MUDINHO.", "key": "LLAMABAN"}, {"t0": 262.395, "t1": 263.54, "txt": "UN HOMBRE CON", "key": "HOMBRE"}, {"t0": 263.54, "t1": 265.235, "txt": "UNA DISCAPACIDAD MENTAL", "key": "DISCAPACIDAD"}, {"t0": 265.235, "t1": 266.655, "txt": "QUE SOLÍA QUEDARSE", "key": "QUEDARSE"}, {"t0": 266.655, "t1": 267.91, "txt": "AGACHADO EN LAS", "key": "AGACHADO"}, {"t0": 267.91, "t1": 268.825, "txt": "CALLES.", "key": "CALLES"}, {"t0": 268.825, "t1": 269.83, "txt": "ESA TARDE,", "key": "TARDE"}, {"t0": 269.83, "t1": 270.49, "txt": "DICEN,", "key": "DICEN"}, {"t0": 270.49, "t1": 271.965, "txt": "ESTABA EMPAPADO POR", "key": "EMPAPADO"}, {"t0": 271.965, "t1": 273.045, "txt": "LA LLUVIA Y", "key": "LLUVIA"}, {"t0": 273.045, "t1": 274.615, "txt": "CUBIERTO DE BARRO,", "key": "CUBIERTO"}, {"t0": 274.615, "t1": 276.035, "txt": "REFUGIADO JUNTO AL", "key": "REFUGIADO"}, {"t0": 276.035, "t1": 276.84, "txt": "MURO.", "key": ""}, {"t0": 276.84, "t1": 278.48, "txt": "LOS INVESTIGADORES QUE", "key": "INVESTIGADORES"}, {"t0": 278.48, "t1": 279.845, "txt": "SIGUIERON EL CASO", "key": "SIGUIERON"}, {"t0": 279.845, "t1": 281.21, "txt": "RESPONDEN CON UNA", "key": "RESPONDEN"}, {"t0": 281.21, "t1": 282.035, "txt": "PREGUNTA:", "key": "PREGUNTA"}, {"t0": 282.035, "t1": 283.345, "txt": "SI LAS MUCHACHAS", "key": "MUCHACHAS"}, {"t0": 283.345, "t1": 284.81, "txt": "CONOCÍAN A MUDINHO", "key": "CONOCÍAN"}, {"t0": 284.81, "t1": 286.235, "txt": "DESDE SIEMPRE…", "key": "SIEMPRE"}, {"t0": 286.235, "t1": 287.545, "txt": "¿POR QUÉ DIJERON", "key": "DIJERON"}, {"t0": 287.545, "t1": 288.745, "txt": "QUE TENÍA OJOS", "key": "TENÍA"}, {"t0": 288.745, "t1": 290.45, "txt": "ROJOS Y CUERNOS?", "key": "CUERNOS"}, {"t0": 290.45, "t1": 291.455, "txt": "HASTA HOY,", "key": "HASTA"}, {"t0": 291.455, "t1": 292.655, "txt": "NINGUNA DE LAS", "key": "NINGUNA"}, {"t0": 292.655, "t1": 293.635, "txt": "TRES SE HA", "key": ""}, {"t0": 293.635, "t1": 294.77, "txt": "RETRACTADO.", "key": "RETRACTADO"}, {"t0": 294.77, "t1": 295.915, "txt": "¿TÚ QUÉ CREES", "key": "CREES"}, {"t0": 295.915, "t1": 297.335, "txt": "QUE HABÍA AGACHADO", "key": "AGACHADO"}, {"t0": 297.335, "t1": 298.415, "txt": "JUNTO A ESE", "key": "JUNTO"}, {"t0": 298.415, "t1": 299.22, "txt": "MURO?", "key": ""}, {"t0": 299.22, "t1": 300.585, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 300.585, "t1": 302.06, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 302.06, "t1": 302.715, "txt": "TERROR.", "key": "TERROR"}], "nota": "No se encontraron indicios de operación militar. Las testigos posiblemente vieron a un hombre del barrio, mojado por la lluvia, agachado junto al muro."};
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

  // ---------- T23: Varginha (Brasil, 1996) — terreno baldío, calle, casa, estudio de TV, plaza, oficina ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const lili = personaje({ piel: '#c99a72', pelo: '#1a100a', ojos: '#3a2210', ropa: '#d0507a', peinado: 'largo', liso: true });
  const valq = personaje({ piel: '#c4946c', pelo: '#22140c', ojos: '#3a2210', ropa: '#e8b830', peinado: 'coletas', liso: true });
  const katia = personaje({ adulto: true, piel: '#b98660', pelo: '#120a06', ojos: '#2a1808', ropa: '#3f86b0', peinado: 'largo', liso: true });
  const madre = personaje({ adulto: true, piel: '#c08e66', pelo: '#2a1a12', ojos: '#3a2a1a', ropa: '#7a4a6a', peinado: 'mono' });
  const traje1 = personaje({ adulto: true, piel: '#e0b48e', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#16161a', peinado: 'corto', lentes: true, liso: true });
  const traje2 = personaje({ adulto: true, piel: '#d8a882', pelo: '#2a1a10', ojos: '#2a1a10', ropa: '#16161a', peinado: 'corto', lentes: true, liso: true });
  const militar = personaje({ adulto: true, piel: '#d6a47c', pelo: '#2a2420', ojos: '#2a1a10', ropa: '#4a5a32', peinado: 'corto', bigote: true, liso: true });
  const hombre = personaje({ adulto: true, piel: '#a87850', pelo: '#2a1a10', ojos: '#2a1a10', ropa: '#5a4a3a', peinado: 'corto', liso: true });
  const todos = [lili, valq, katia, madre, traje1, traje2, militar, hombre];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  const chicas = [lili, valq, katia];
  // quitar el número 284 de la casa del exterior
  ext.traverse(o => { if (o.geometry && o.geometry.parameters && o.geometry.parameters.width === 0.5 && o.geometry.parameters.height === 0.2) o.visible = false; });

  // ===== terreno baldío con muro de ladrillo =====
  const ter = new THREE.Group(); ter.position.set(0, 0, 80); scene.add(ter); const TP = ter.position;
  const ladrT = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#5a3a2a'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 26) for (let x = -52; x < w; x += 52) { const o = (y / 26) % 2 ? 26 : 0, l = 130 + rnd() * 50; c.fillStyle = `rgb(${l},${l * 0.5},${l * 0.34})`; c.fillRect(x + o + 2, y + 2, 48, 22); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(10,10,8,${0.1 + rnd() * 0.25})`; c.fillRect(rnd() * w, 0, 2 + rnd() * 6, h * (0.3 + rnd() * 0.7)); } });
  ladrT.wrapS = ladrT.wrapT = THREE.RepeatWrapping; ladrT.repeat.set(4, 1);
  { const suelo = new THREE.Mesh(new THREE.PlaneGeometry(30, 24), fis({ color: '#2c2418', roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.2 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; ter.add(suelo);
    const muro = new THREE.Mesh(new THREE.BoxGeometry(14, 2.3, 0.22), fis({ map: ladrT, roughness: 0.8 })); muro.position.set(0, 1.15, -1.6); muro.castShadow = true; muro.receiveShadow = true; ter.add(muro);
    const cielo = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ fog: false, map: lienzo(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0c0f16'); gr.addColorStop(0.7, '#2a3240'); gr.addColorStop(1, '#3a4250'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(0,0,0,${0.15 + rnd() * 0.2})`; c.beginPath(); c.ellipse(rnd() * w, rnd() * h * 0.6, 20 + rnd() * 40, 6 + rnd() * 10, 0, 0, 7); c.fill(); } }) }));
    cielo.position.set(0, 9, -12); ter.add(cielo);
    // casas del fondo, detrás del muro
    for (let i = 0; i < 6; i++) { const cs = new THREE.Mesh(new THREE.BoxGeometry(2.6 + rnd() * 1.5, 2.5 + rnd() * 2, 3), fis({ color: ['#c8b89a', '#a8b8c0', '#d0a080', '#b0a890'][i % 4], roughness: 0.9 })); cs.position.set(-7 + i * 2.9, 1.6, -5.5); ter.add(cs);
      const vn = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffc070' : '#1a2230' })); vn.position.set(-7 + i * 2.9, 2.6, -3.98); ter.add(vn); }
  }
  // maleza (con una zona aplastada junto al muro)
  const BLADES = 1400, geoB = new THREE.ConeGeometry(0.025, 1, 4); geoB.translate(0, 0.5, 0);
  const maleza = new THREE.InstancedMesh(geoB, fis({ color: '#3f5a26', roughness: 0.6 }), BLADES); ter.add(maleza);
  { const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color(); let n = 0;
    while (n < BLADES) { const x = -6 + rnd() * 12, z = -1.45 + rnd() * 6;
      if (z > 0.75 && z < 1.7 && x > -2.5) continue;                   // camino por donde caminan
      if (x > 0.6 && x < 2.8 && z > -0.3 && z < 0.75 && rnd() < 0.85) continue;
      const cerca = Math.hypot(x + 0.3, z + 1.1) < 0.6;                // zona aplastada donde estaba "eso"
      e.set((rnd() - 0.5) * (cerca ? 2.6 : 0.5), rnd() * 6, (rnd() - 0.5) * (cerca ? 2.6 : 0.5)); q.setFromEuler(e);
      const h = cerca ? 0.25 : 0.35 + rnd() * 0.65; m4.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1 + rnd(), h, 1 + rnd())); maleza.setMatrixAt(n, m4);
      col.setHSL(0.2 + rnd() * 0.08, 0.35 + rnd() * 0.2, 0.15 + rnd() * 0.15); maleza.setColorAt(n, col); n++; } }
  // lluvia sobre el terreno
  const mkLluvia = (cx, cz, sx, sz, n) => { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) { const x = cx + (rnd() - 0.5) * sx, y = rnd() * 9, z = cz + (rnd() - 0.5) * sz; p.set([x, y, z, x - 0.02, y - 0.35, z], i * 6); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#9ab0d0', transparent: true, opacity: 0.45 })); scene.add(l); return l; };
  const lluviaT = mkLluvia(TP.x, TP.z + 1.5, 14, 10, 1400);
  const lluviaE = mkLluvia(60, 4, 16, 12, 1000);
  const tormenta = new THREE.DirectionalLight('#8a9ab8', 0.9); tormenta.position.set(TP.x + 4, 8, TP.z + 6); tormenta.target.position.set(TP.x, 0, TP.z - 1); tormenta.castShadow = true; scene.add(tormenta, tormenta.target);
  const rayo = new THREE.DirectionalLight('#dfe8ff', 0); rayo.position.set(TP.x - 3, 10, TP.z + 4); rayo.target.position.set(TP.x, 0, TP.z - 1); scene.add(rayo, rayo.target);
  const relleT = new THREE.PointLight('#a0b0d0', 3, 9, 1.5); relleT.position.set(TP.x + 1.5, 2.2, TP.z + 2.5); scene.add(relleT);

  // ===== la criatura =====
  const bicho = new THREE.Group(); ter.add(bicho); bicho.position.set(-0.3, 0, -1.12);
  const matB = fis({ color: '#33200f', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.5, sheenColor: new THREE.Color('#a07050') });
  const bCab = new THREE.Group(); bCab.position.set(0, 0.98, 0.04); bicho.add(bCab);
  { const tronco = new THREE.Mesh(new THREE.SphereGeometry(0.3, 48, 32), matB); tronco.scale.set(0.72, 1.25, 0.66); tronco.position.y = 0.5; tronco.castShadow = true; bicho.add(tronco);
    for (const s of [-1, 1]) { const rod = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.35, 8, 16), matB); rod.position.set(s * 0.16, 0.42, 0.22); rod.rotation.x = -0.6; bicho.add(rod);
      const br = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.42, 8, 16), matB); br.position.set(s * 0.25, 0.55, 0.2); br.rotation.set(-1.2, 0, s * 0.35); bicho.add(br);
      const mano = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), matB); mano.position.set(s * 0.14, 0.45, 0.42); bicho.add(mano);
      const pie = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), matB); pie.scale.set(0.9, 0.5, 1.5); pie.position.set(s * 0.16, 0.04, 0.12); bicho.add(pie); }
    const cr = new THREE.Mesh(new THREE.SphereGeometry(0.25, 64, 48), matB); cr.scale.set(1.0, 1.22, 1.0); cr.castShadow = true; bCab.add(cr);
    for (const x of [-0.11, 0, 0.11]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 16), matB); b.scale.set(0.8, 1.3, 0.8); b.position.set(x, 0.23 - Math.abs(x) * 0.3, -0.02); bCab.add(b); }
    for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.075, 32, 24), new THREE.MeshBasicMaterial({ color: '#ff1a0c', toneMapped: false })); o.scale.set(1.15, 0.6, 0.6); o.rotation.z = s * -0.35; o.position.set(s * 0.1, 0.02, 0.215); bCab.add(o);
    }
    const boca = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.008, 0.01), new THREE.MeshBasicMaterial({ color: '#1a0a05' })); boca.position.set(0, -0.1, 0.25); bCab.add(boca); }
  const ojoLuz = new THREE.PointLight('#ff2010', 0, 0.01, 2); ojoLuz.visible = false; bCab.add(ojoLuz); ojoLuz.position.set(0, 0, 0.4);

  // ===== camión militar y camión de bomberos (en la calle del exterior) =====
  const camion = (color) => { const g = new THREE.Group(); const m = fis({ color, roughness: 0.6, clearcoat: 0.3 });
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 2.0), m); cab.position.set(2.0, 1.25, 0); g.add(cab);
    const caja = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.9, 2.1), m); caja.position.set(-0.4, 1.45, 0); g.add(caja);
    const vid = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), fis({ color: '#0a0e14', roughness: 0.05, clearcoat: 1 })); vid.rotation.y = Math.PI / 2; vid.position.set(2.71, 1.55, 0); g.add(vid);
    for (const [x, z] of [[1.9, 1.0], [-1.3, 1.0], [1.9, -1.0], [-1.3, -1.0]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 20), fis({ color: '#111' })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.42, z); g.add(r); }
    const faro = new THREE.SpotLight('#fff0c0', 30, 14, 0.4, 0.5, 1.5); faro.position.set(2.8, 0.9, 0); faro.target.position.set(8, 0, 0); g.add(faro, faro.target);
    g.visible = false; scene.add(g); return g; };
  const camMil = camion('#3e4a2a'), camBom = camion('#a8201a');
  const luzBom = new THREE.PointLight('#ff2020', 0, 10, 2); scene.add(luzBom);

  // ===== tele de la sala con la noticia =====
  const pantN = tv.children[1]; pantN.material = new THREE.MeshBasicMaterial({ toneMapped: false, map: lienzo(320, 240, (c, w, h) => { c.fillStyle = '#1a3a6a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#c81818'; c.fillRect(0, h - 64, w, 64); c.fillStyle = '#fff'; c.font = 'bold 30px sans-serif'; c.textAlign = 'center'; c.fillText('VARGINHA · MG', w / 2, h - 22);
    for (let i = 0; i < 3; i++) { const x = 70 + i * 90; c.fillStyle = '#2a1a10'; c.beginPath(); c.ellipse(x, 90, 30, 34, 0, 0, 7); c.fill(); c.fillStyle = '#c99a72'; c.beginPath(); c.ellipse(x, 96, 24, 28, 0, 0, 7); c.fill();
      c.fillStyle = ['#d0507a', '#e8b830', '#3f86b0'][i]; c.fillRect(x - 32, 128, 64, 50); } }) });
  const brilloTV = new THREE.PointLight('#6a9aff', 0, 4, 2); brilloTV.position.set(2.2, 0.9, -1.8); sala.add(brilloTV);

  // ===== estudio de TV =====
  const est = new THREE.Group(); est.position.set(0, 0, -120); scene.add(est); const EP = est.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), fis({ color: '#22242c', roughness: 0.3, clearcoat: 0.6 })); p.rotation.x = -Math.PI / 2; est.add(p);
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ toneMapped: false, map: lienzo(900, 450, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#0a1a4a'); gr.addColorStop(1, '#3a1a5a'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(w / 2, h * 1.4, 80 + i * 30, 0, 7); c.stroke(); }
      c.fillStyle = '#fff'; c.font = 'bold 70px sans-serif'; c.textAlign = 'center'; c.fillText('VARGINHA', w / 2, 150); c.fillStyle = '#f2b430'; c.font = 'bold 40px sans-serif'; c.fillText('MINAS GERAIS · 1996', w / 2, 210); }) }));
    fondo.position.set(0, 2.25, -2.2); est.add(fondo);
    const banco = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.45, 0.6), fis({ color: '#d8d8e0', roughness: 0.3, clearcoat: 1 })); banco.position.set(0, 0.22, 0.9); est.add(banco);
    const l1 = new THREE.SpotLight('#fff4e0', 40, 12, 0.6, 0.5, 1.2); l1.position.set(1.5, 4, 4); l1.target.position.set(0, 1, -0.3); est.add(l1, l1.target);
    const l2 = new THREE.PointLight('#8aa8ff', 4, 8, 2); l2.position.set(-2, 2.5, 1); est.add(l2); }

  // ===== plaza de Varginha con la nave =====
  const pla = new THREE.Group(); pla.position.set(0, 0, -80); scene.add(pla); const PP = pla.position;
  const matNave = fis({ color: '#c8ccd4', metalness: 0.9, roughness: 0.25, clearcoat: 1 });
  const nave = new THREE.Group(); nave.position.set(0, 2.4, -1.5); pla.add(nave);
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(30, 24), fis({ color: '#5a5a5e', roughness: 0.8 })); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; pla.add(p);
    const cielo = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ fog: false, map: lienzo(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#141a3a'); gr.addColorStop(0.6, '#6a4a7a'); gr.addColorStop(1, '#e08a5a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }) }));
    cielo.position.set(0, 8, -12); pla.add(cielo);
    const disco = new THREE.Mesh(new THREE.SphereGeometry(1.6, 64, 32), matNave); disco.scale.set(1, 0.22, 1); nave.add(disco);
    const cup = new THREE.Mesh(new THREE.SphereGeometry(0.7, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), fis({ color: '#9ad8ff', transmission: 0.6, roughness: 0.05, thickness: 0.1 })); cup.position.y = 0.2; nave.add(cup);
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, lu = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffde5a' : '#5affb0', toneMapped: false })); lu.position.set(Math.cos(a) * 1.45, -0.05, Math.sin(a) * 1.45); nave.add(lu); }
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.4, 2.2, 24), fis({ color: '#888', roughness: 0.5 })); ped.position.set(0, 1.1, -1.5); pla.add(ped);
    const parada = new THREE.Group(); parada.position.set(3.6, 0, 1.2); pla.add(parada); pla.userData.parada = parada;
    const tp = new THREE.Mesh(new THREE.SphereGeometry(1.2, 48, 24), matNave); tp.scale.set(1, 0.18, 1); tp.position.y = 2.3; parada.add(tp);
    for (const x of [-0.6, 0.6]) { const pt = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2), matNave); pt.position.set(x, 1.1, 0); parada.add(pt); }
    const bk = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.4), matMadera); bk.position.set(0, 0.5, 0); parada.add(bk);
    const sol = new THREE.DirectionalLight('#ffb880', 1.6); sol.position.set(PP.x + 6, 6, PP.z + 6); sol.target.position.set(PP.x, 0, PP.z); sol.castShadow = true; scene.add(sol, sol.target);
    const lPla = new THREE.PointLight('#9ad8ff', 3, 6, 2); lPla.position.set(0, 1.2, -0.5); pla.add(lPla); }

  // ===== oficina de la investigación militar =====
  const ofi = new THREE.Group(); ofi.position.set(0, 0, -160); scene.add(ofi); const OP = ofi.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#3a3a3e', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; ofi.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#6a7058', roughness: 0.9 })); pa.position.set(0, 2.5, -2); ofi.add(pa);
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), fis({ color: '#1a6a2a', roughness: 0.8 })); ban.position.set(0, 2.3, -1.98); ofi.add(ban);
    const rom = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), fis({ color: '#e8c820' })); rom.position.set(0, 2.3, -1.97); rom.rotation.z = Math.PI / 4; rom.scale.set(0.7, 0.7, 1); ofi.add(rom);
    const esc = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.8), matMadera); esc.position.set(0, 0.75, 0); ofi.add(esc);
    for (let i = 0; i < 5; i++) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.3), fis({ color: '#f0ece0' })); h.position.set(-0.5 + i * 0.05, 0.79 + i * 0.02, 0.1); h.rotation.y = i * 0.1; ofi.add(h); }
    const sello = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.3), new THREE.MeshBasicMaterial({ map: lienzo(220, 300, (c, w, h) => { c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#333'; for (let y = 40; y < h - 20; y += 16) c.fillRect(16, y, w - 32 - rnd() * 60, 5);
      c.strokeStyle = '#b01a1a'; c.lineWidth = 5; c.strokeRect(40, 120, 140, 50); c.fillStyle = '#b01a1a'; c.font = 'bold 24px sans-serif'; c.textAlign = 'center'; c.fillText('ARCHIVADO', 110, 155); }) }));
    sello.rotation.x = -Math.PI / 2; sello.position.set(0.3, 0.785, 0.1); ofi.add(sello);
    const lamp = new THREE.PointLight('#ffd8a0', 4, 5, 2); lamp.position.set(0.5, 1.6, 0.4); ofi.add(lamp); }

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
    `font-family:Maq;font-size:${k3 * 28}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">INVESTIGACIÓN MILITAR · EJÉRCITO DE BRASIL · 1997</div>${txt}<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 26}px;color:#1a2a6a">(resumen de la conclusión)</div></div>`;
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
  const VER = Math.atan2(-1.8, -2.35);          // las chicas miran hacia la criatura
  const T = (x, y, z) => new THREE.Vector3(TP.x + x, y, TP.z + z);
  const look = (v) => cam.lookAt(v.x, v.y, v.z);

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; brilloTV.intensity = 0; luzBom.intensity = 0; luzPasillo.intensity = 3;
    lluviaT.visible = false; lluviaE.visible = false; camMil.visible = false; camBom.visible = false; bicho.visible = true;
    bicho.rotation.y = -0.9; bCab.rotation.set(0.15, 0, 0); ojoLuz.intensity = 0;
    const fl = t % 7.3; rayo.intensity = (fl < 0.1 || (fl > 0.22 && fl < 0.3)) ? 5 : 0;
    const llT = () => { lluviaT.visible = true; lluviaT.position.y = -((t * 9) % 3); };
    const llE = () => { lluviaE.visible = true; lluviaE.position.y = -((t * 9) % 3); };
    const caminan = (vel, x0 = 2.0) => { [lili, valq, katia].forEach((p, i) => { pon(p, TP.x + x0 - k * vel + i * 0.7, i === 2 ? 1.62 : 1.22, TP.z + 1.15 + (i - 1) * 0.12, -Math.PI / 2); p.g.position.y += Math.abs(Math.sin(t * 6 + i)) * 0.03;
      expre(p, t, 0, { miedo: 0.3, mirar: [0.1, 0], fase: i }); }); };
    const plantadas = (miedo = 1) => { pon(lili, TP.x + 1.4, 1.22, TP.z + 1.0, VER); pon(valq, TP.x + 2.0, 1.22, TP.z + 1.35, VER); pon(katia, TP.x + 2.4, 1.62, TP.z + 0.85, VER);
      chicas.forEach((p, i) => { expre(p, t, 0, { miedo, mirar: [0, -0.15], fase: i }); p.abrir(0.3 * miedo); }); };
    switch (sh.n) {
      // ---------- terreno ----------
      case 'gancho': case 'criatura_lejos': case 'final': case 'pregunta': { salaModo('x'); llT();
        if (sh.n === 'gancho') { mostrar(lili, valq, katia); plantadas(1); const g = Math.min(1, Math.max(0, (ti - 2.5) / 1.5)); bicho.rotation.y = -0.9 + g * 1.55; ojoLuz.intensity = g * 1.5;
          cam.fov = vert ? 50 : 40; cam.position.set(TP.x + 0.1 + k * 0.3, 1.9, TP.z + 4.4 - k * 0.6); look(T(0.9, 0.8, -0.3)); cam.position.z += 0.8; }
        else if (sh.n === 'criatura_lejos') { mostrar(); plantadas(0.8); cam.fov = vert ? 36 : 28; cam.position.set(TP.x + 2.2, 1.45, TP.z + 2.4 - k * 0.3); look(T(-0.3, 0.7, -1.1)); }
        else { mostrar(); bicho.visible = sh.n === 'final'; if (sh.n === 'final') { bicho.rotation.y = 0.65; ojoLuz.intensity = 1.5; }
          cam.fov = vert ? 50 : 40; cam.position.set(TP.x + 2.5 - k * 1.0, 1.4 + k * 0.4, TP.z + 4.5 - k * 1.5); look(T(-0.3, 0.9, -1.2)); }
        break; }
      case 'tormenta': { salaModo('x'); llT(); mostrar(); bicho.visible = false; rayo.intensity = (ti % 2.6 < 0.12) ? 6 : 0; if (ti % 2.6 < 0.08) extra = '';
        cam.fov = vert ? 56 : 44; cam.position.set(TP.x + 2.0, 1.0, TP.z + 5.5); cam.lookAt(TP.x - 1, 4.5 + k * 0.5, TP.z - 8); break; }
      case 'atajo': { salaModo('x'); llT(); mostrar(lili, valq, katia); bicho.visible = false; caminan(2.0);
        cam.fov = vert ? 48 : 38; cam.position.set(TP.x + 2.0 - k * 2.0, 1.6, TP.z + 4.6); look(T(2.6 - k * 2.0, 1.0, 1.1)); break; }
      case 'liliane_ve': { salaModo('x'); llT(); mostrar(lili, valq, katia); plantadas(0.9); expre(lili, t, 0, { miedo: 1, mirar: [0, -0.2] }); lili.abrir(0.35); caraCam(lili, 2.2, 0.35, 32); break; }
      case 'lili_habla': { salaModo('x'); llT(); mostrar(lili, valq, katia); plantadas(0.9); expre(lili, t, 0, { miedo: 1, mirar: [-0.2, -0.15], spk: 'L' }); caraCam(lili, 2.2, 0.3, 30); break; }
      case 'katia_habla': { salaModo('x'); llT(); mostrar(lili, valq, katia); plantadas(0.9); expre(katia, t, 0, { miedo: 0.9, mirar: [0.2, -0.15], spk: 'K' }); caraCam(katia, 1.85, 0.3, 30); break; }
      case 'valq_grita': { salaModo('x'); llT(); mostrar(lili, valq, katia); plantadas(1); expre(valq, t, 0, { miedo: 1, mirar: [0, -0.1], spk: 'V' }); valq.abrir(Math.max(0.5, habla('V', t)));
        valq.brazos.forEach((b, j) => { b.rotation.x = -1.5; b.rotation.z = (j ? 1 : -1) * 0.15; }); caraCam(valq, 2.2, 0.3, 32); llave.intensity = 4; rayo.intensity = ti < 0.15 ? 6 : rayo.intensity;
        cam.position.x += Math.sin(t * 60) * 0.006; break; }
      case 'olor': { salaModo('x'); llT(); mostrar(lili, valq, katia); plantadas(1); chicas.forEach(p => { p.brazos[0].rotation.set(-2.5, 0, 0.5); p.abrir(0.05); }); llave.intensity = 3.5; llave.position.copy(T(1.0, 2.0, 0.1));
        cam.fov = vert ? 44 : 34; const c0 = T(0.5, 1.45, -0.3); cam.position.set(c0.x + k * 0.2, c0.y, c0.z); look(T(1.9, 1.05, 1.05)); break; }
      case 'criatura_cerca': case 'cuernos': case 'ojos': case 'gira': case 'ojos2': { salaModo('x'); llT(); mostrar();
        const H0 = bCab.getWorldPosition(new THREE.Vector3());
        if (sh.n === 'criatura_cerca') { bCab.rotation.y = Math.sin(t * 0.8) * 0.15; cam.fov = vert ? 40 : 32; cam.position.set(TP.x + 1.3 - k * 0.3, 1.1, TP.z + 0.9 - k * 0.3); look(T(-0.3, 0.7, -1.1)); }
        else if (sh.n === 'cuernos') { bicho.rotation.y = -0.2; cam.fov = vert ? 34 : 28; const h = bCab.getWorldPosition(new THREE.Vector3()); cam.position.set(h.x + 0.7, h.y + 0.55, h.z + 1.3 - k * 0.2); cam.lookAt(h.x, h.y + 0.05, h.z); }
        else if (sh.n === 'ojos' || sh.n === 'ojos2') { bicho.rotation.y = 0.65; bCab.rotation.x = 0; ojoLuz.intensity = 2; const h = bCab.getWorldPosition(new THREE.Vector3()); const d = new THREE.Vector3(Math.sin(0.65), 0, Math.cos(0.65));
          cam.fov = vert ? 30 : 24; cam.position.copy(h).addScaledVector(d, 1.9 - k * 0.4).add(new THREE.Vector3(0, 0.03, 0)); cam.lookAt(h.x, h.y, h.z); llave.intensity = 0.8; llave.position.copy(h).addScaledVector(d, 0.8).add(new THREE.Vector3(0, 0.5, 0)); }
        else { const g = Math.min(1, Math.max(0, ti / 2.2)); const e = g * g * (3 - 2 * g); bicho.rotation.y = -0.9 + e * 1.55; bCab.rotation.x = 0.15 - e * 0.15; ojoLuz.intensity = e * 2.5;
          cam.fov = vert ? 34 : 26; cam.position.set(TP.x + 1.2, 1.25, TP.z + 1.0); look(T(-0.3, 0.85, -1.1)); if (ti > 2.2 && ti < 2.5) extra = golpe('¡!'); }
        break; }
      case 'madre_terreno': case 'aplastada': { salaModo('x'); llT(); bicho.visible = false;
        if (sh.n === 'madre_terreno') { mostrar(madre); pon(madre, TP.x + 1.6 - k * 0.6, 1.6, TP.z + 1.1, VER); expre(madre, t, 0, { miedo: 0.6, mirar: [0, -0.3] });
          cam.fov = vert ? 46 : 36; cam.position.set(TP.x + 3.4, 1.6, TP.z + 3.4); look(T(0.3, 0.9, -0.6)); }
        else { mostrar(); cam.fov = vert ? 36 : 28; cam.position.set(TP.x + 0.3, 1.2 - k * 0.2, TP.z + 0.4); look(T(-0.3, 0.1, -1.1)); }
        break; }
      case 'muro_lluvia': { salaModo('x'); llT(); bicho.visible = false; mostrar(hombre); pon(hombre, TP.x - 0.3, 1.05, TP.z - 1.05, 0.4); expre(hombre, t, 0, { miedo: 0.5, mirar: [0, -0.6] });
        hombre.cab.rotation.x = 0.45; hombre.brazos.forEach((b, j) => { b.rotation.x = -1.3; b.rotation.z = (j ? -1 : 1) * 0.5; });
        cam.fov = vert ? 40 : 32; cam.position.set(TP.x + 2.6 - k * 0.5, 1.5, TP.z + 3.0 - k * 0.4); look(T(-0.3, 0.7, -1.1)); break; }
      // ---------- calle / casa ----------
      case 'ciudad': case 'presenta': case 'corren': case 'puerta': case 'tres_hoy': { salaModo('x'); llE();
        if (sh.n === 'ciudad') { mostrar(); cam.fov = vert ? 52 : 40; cam.position.set(E.x + 3.0 - k * 1.5, 1.6 + k * 0.6, 11 - k * 2.5); cam.lookAt(E.x - 0.8, 3.0, -1); }
        else if (sh.n === 'presenta' || sh.n === 'tres_hoy') { mostrar(lili, valq, katia); const hoy = sh.n === 'tres_hoy';
          pon(lili, E.x - 0.7, 1.22, 3.2, 0.1); pon(valq, E.x + 0.1, 1.22, 3.3, -0.1); pon(katia, E.x + 0.9, 1.62, 3.1, -0.2);
          chicas.forEach((p, i) => expre(p, t, 0, { miedo: hoy ? 0.5 : 0.1, mirar: [0, 0.1], fase: i }));
          cam.fov = vert ? 50 : 40; cam.position.set(E.x + 0.1, 1.5, 7.4 - k * 0.6); cam.lookAt(E.x + 0.1, 1.2, 3.0); }
        else if (sh.n === 'corren') { mostrar(lili, valq, katia); chicas.forEach((p, i) => { pon(p, E.x + 2.5 - k * 7 + i * 0.8, (i === 2 ? 1.62 : 1.22) + Math.abs(Math.sin(t * 11 + i)) * 0.08, 3.0 + (i - 1) * 0.25, -Math.PI / 2);
            expre(p, t, 0, { miedo: 1, mirar: [0, 0], fase: i }); p.abrir(0.5); p.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 11 + j * 3.1) * 0.9); });
          cam.fov = vert ? 46 : 36; cam.position.set(E.x + 3.6 - k * 7, 1.4, 7.0); cam.lookAt(E.x + 3.3 - k * 7, 1.1, 3.0); }
        else { mostrar(lili, valq, katia, madre); pon(madre, E.x - 1.6, 1.6, 0.6, 0); expre(madre, t, 0, { miedo: 0.9, mirar: [0, -0.1] });
          pon(lili, E.x - 2.2, 1.22, 1.7, Math.PI); pon(valq, E.x - 1.4, 1.22, 1.9, Math.PI); pon(katia, E.x - 0.6, 1.62, 1.8, Math.PI + 0.3); chicas.forEach((p, i) => expre(p, t, 0, { miedo: 1, fase: i }));
          cam.fov = vert ? 46 : 36; cam.position.set(E.x - 0.6, 1.9, 6.0 - k * 0.6); cam.lookAt(E.x - 1.5, 1.3, 1.0); }
        break; }
      case 'camion': case 'bomberos': { salaModo('x'); llE(); mostrar(); const c = sh.n === 'camion' ? camMil : camBom; c.visible = true; c.position.set(E.x - 3.5 + k * 3, 0, 5.6);
        if (sh.n === 'bomberos') { luzBom.intensity = 5 + Math.sin(t * 14) * 5; luzBom.position.set(c.position.x - 0.4, 2.8, 5.6); }
        cam.fov = vert ? 50 : 40; cam.position.set(E.x + 3.0, 1.3, 11.5); cam.lookAt(E.x - 3.0 + k * 3, 1.3, 5.6); break; }
      case 'trajes': { salaModo('x'); mostrar(traje1, traje2, madre); pon(madre, E.x - 1.6, 1.6, 0.4, 0); expre(madre, t, 0, { miedo: 0.6, mirar: [0, 0.1] }); madre.enojo(0.3);
        pon(traje1, E.x - 2.2, 1.62, 1.6, Math.PI + 0.2); pon(traje2, E.x - 1.0, 1.62, 1.7, Math.PI - 0.2); [traje1, traje2].forEach((p, i) => expre(p, t, 0, { miedo: 0, mirar: [0, 0], fase: i }));
        cam.fov = vert ? 44 : 34; cam.position.set(E.x - 1.0 + k * 0.4, 1.9, 5.2); cam.lookAt(E.x - 1.6, 1.4, 0.8); break; }
      // ---------- sala ----------
      case 'madre_ve': case 'madre_habla': case 'madre_duda': case 'madre_firme': case 'lili_casa': { salaModo('sala'); mostrar(madre, lili);
        pon(madre, -1.0, 1.6, -0.4, 0.5); pon(lili, 0.4, 1.22, 0.5, -1.9); rojo.intensity = 0.6; rojo.position.set(-0.5, 1.4, 0.4);
        expre(madre, t, 0, { miedo: sh.n === 'madre_firme' ? 0.2 : 0.9, mirar: [0.4, 0], spk: 'M' }); if (sh.n === 'madre_firme') madre.enojo(0.4);
        expre(lili, t, 0, { miedo: 1, mirar: [-0.2, 0.1], spk: 'L' });
        if (sh.n === 'lili_casa') caraCam(lili, 2.2, 0.35, 30);
        else if (sh.n === 'madre_ve') { cam.fov = vert ? 46 : 36; cam.position.set(1.6, 1.6, 2.4 - k * 0.4); cam.lookAt(-0.4, 1.3, -0.1); }
        else caraCam(madre, 1.85, 0.35, 30);
        break; }
      case 'madre_habla2': { salaModo('x'); mostrar(madre); pon(madre, EP.x + 0.9, 1.3, EP.z - 0.1, -0.25); expre(madre, t, 0, { miedo: 0.2, mirar: [0.3, 0.05], spk: 'M' }); madre.enojo(0.35); caraCam(madre, 1.85, 0.35, 30); break; }
      case 'tv': { salaModo('sala'); mostrar(); brilloTV.intensity = 2.5 + Math.sin(t * 13) * 0.4; cam.fov = vert ? 40 : 30; cam.position.set(1.4 + k * 0.2, 1.05, -0.6 - k * 0.3); cam.lookAt(2.2, 0.77, -2.2); break; }
      // ---------- estudio ----------
      case 'estudio': case 'chicas_tv': { salaModo('x'); mostrar(lili, valq, katia); pon(lili, EP.x - 0.8, 1.02, EP.z - 0.1, 0.1); pon(valq, EP.x, 1.02, EP.z - 0.1, 0); pon(katia, EP.x + 0.8, 1.3, EP.z - 0.1, -0.1);
        chicas.forEach((p, i) => { expre(p, t, 0, { miedo: 0.4, mirar: [0, 0.05], fase: i }); p.abrir(i === Math.floor(t / 1.8) % 3 ? 0.15 + 0.2 * Math.abs(Math.sin(t * 9)) : 0.02); });
        if (sh.n === 'estudio') { cam.fov = vert ? 50 : 40; cam.position.set(EP.x + 0.3 - k * 0.6, 1.5, EP.z + 5.6 - k * 0.5); cam.lookAt(EP.x, 1.25, EP.z - 0.3); }
        else caraCam([lili, valq, katia][Math.floor(ti / 2.5) % 3], 2.0, 0.3, 32);
        break; }
      // ---------- plaza ----------
      case 'plaza': case 'parada': { salaModo('x'); mostrar(); bicho.visible = false; nave.rotation.y = t * 0.2; nave.position.y = 2.4 + Math.sin(t * 1.3) * 0.03;
        if (sh.n === 'plaza') { cam.fov = vert ? 50 : 40; cam.position.set(PP.x + 3.5 - k * 2, 1.4 + k * 0.6, PP.z + 6.5 - k * 1.5); cam.lookAt(PP.x, 2.2, PP.z - 1.5); }
        else { cam.fov = vert ? 42 : 34; cam.position.set(PP.x + 1.2, 1.5, PP.z + 4.6 - k * 0.6); cam.lookAt(PP.x + 3.6, 1.6, PP.z + 1.2); }
        break; }
      // ---------- oficina ----------
      case 'informe': case 'negaron': { salaModo('x'); mostrar(militar); pon(militar, OP.x, 1.35, OP.z - 0.6, 0); expre(militar, t, 0, { miedo: 0.1, mirar: [0, -0.4] }); militar.enojo(0.2);
        militar.brazos.forEach(b => b.rotation.x = -1.0); if (sh.n === 'informe' && k > 0.25) extra = notaHTML(D.nota);
        cam.fov = vert ? 44 : 34; cam.position.set(OP.x + 1.2, 1.6, OP.z + 1.8 - k * 0.3); cam.lookAt(OP.x, 1.0, OP.z - 0.2); break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
