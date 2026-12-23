// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 304.76, "segs": [{"spk": "N", "t0": 0.3, "dur": 37.305, "words": [[0.0, 0.395], [0.455, 0.795], [0.855, 1.085], [1.145, 1.54], [1.6, 1.885], [1.945, 2.23], [2.29, 2.85], [2.91, 3.14], [3.2, 3.705], [3.765, 4.27], [4.68, 4.9], [4.96, 5.41], [5.47, 5.7], [5.76, 6.155], [6.215, 6.435], [6.495, 6.725], [6.785, 7.18], [7.39, 7.73], [7.79, 8.515], [8.575, 9.025], [9.085, 9.305], [9.365, 9.595], [9.655, 10.38], [10.79, 11.295], [11.355, 11.585], [11.645, 11.93], [11.99, 12.33], [12.39, 12.95], [13.36, 13.92], [14.13, 14.635], [14.695, 15.2], [15.61, 15.84], [15.9, 16.46], [16.52, 17.025], [17.085, 17.48], [17.54, 17.935], [17.995, 18.225], [18.285, 18.505], [18.565, 19.015], [19.075, 19.305], [19.365, 19.815], [19.875, 20.105], [20.165, 20.56], [20.62, 21.125], [21.185, 21.635], [21.845, 22.075], [22.135, 22.365], [22.425, 22.985], [23.045, 23.275], [23.335, 23.565], [23.625, 24.13], [24.54, 24.825], [24.885, 25.28], [25.34, 25.79], [25.85, 26.07], [26.13, 26.415], [26.475, 26.87], [26.93, 27.38], [27.59, 27.82], [27.88, 28.385], [28.445, 28.95], [29.36, 29.81], [29.87, 30.32], [30.38, 30.72], [30.78, 31.12], [31.18, 31.41], [31.47, 31.92], [32.33, 32.55], [32.61, 33.005], [33.065, 33.405], [33.465, 33.805], [33.865, 34.26], [34.67, 34.9], [34.96, 35.3], [35.36, 35.7], [35.76, 36.155], [36.565, 36.85], [36.91, 37.305]]}, {"spk": "J", "t0": 38.015, "dur": 1.87, "words": [[0.0, 0.45], [0.51, 0.795], [0.855, 1.25], [1.31, 1.87]]}, {"spk": "M", "t0": 40.295, "dur": 1.705, "words": [[0.0, 0.505], [0.565, 0.85], [0.91, 1.305], [1.365, 1.705]]}, {"spk": "N", "t0": 42.41, "dur": 3.91, "words": [[0.0, 0.45], [0.51, 0.74], [0.8, 1.25], [1.31, 1.87], [2.08, 2.42], [2.48, 2.71], [2.77, 3.11], [3.17, 3.4], [3.46, 3.91]]}, {"spk": "M", "t0": 46.73, "dur": 4.5, "words": [[0.0, 0.285], [0.345, 0.795], [0.855, 1.075], [1.135, 1.53], [1.94, 2.28], [2.34, 2.735], [2.795, 3.08], [3.14, 3.37], [3.43, 3.935], [3.995, 4.5]]}, {"spk": "N", "t0": 51.64, "dur": 21.355, "words": [[0.0, 0.395], [0.455, 0.96], [1.37, 1.6], [1.66, 2.165], [2.225, 2.675], [2.735, 2.965], [3.025, 3.42], [3.48, 3.7], [3.76, 4.265], [4.475, 4.76], [4.82, 5.27], [5.33, 5.55], [5.61, 6.335], [6.395, 6.615], [6.675, 6.96], [7.02, 7.47], [7.88, 8.22], [8.28, 8.62], [8.68, 8.91], [8.97, 9.42], [9.83, 10.17], [10.23, 10.57], [10.63, 10.915], [10.975, 11.205], [11.265, 11.825], [12.035, 12.43], [12.49, 12.72], [12.78, 13.23], [13.64, 13.87], [13.93, 14.435], [14.645, 15.095], [15.155, 15.375], [15.435, 15.72], [15.78, 16.175], [16.235, 16.52], [16.58, 17.25], [17.31, 18.145], [18.355, 18.585], [18.645, 18.875], [18.935, 19.385], [19.445, 19.675], [19.735, 20.295], [20.505, 20.845], [20.905, 21.355]]}, {"spk": "M", "t0": 73.405, "dur": 2.455, "words": [[0.0, 0.395], [0.455, 0.85], [1.26, 1.655], [1.715, 1.945], [2.005, 2.455]]}, {"spk": "N", "t0": 76.27, "dur": 1.84, "words": [[0.0, 0.395], [0.455, 0.905], [1.115, 1.84]]}, {"spk": "J", "t0": 78.52, "dur": 4.005, "words": [[0.0, 0.45], [0.86, 1.2], [1.26, 1.49], [1.55, 1.835], [1.895, 2.29], [2.7, 2.93], [2.99, 3.22], [3.28, 4.005]]}, {"spk": "N", "t0": 82.935, "dur": 3.09, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 1.03], [1.09, 1.31], [1.37, 1.6], [1.66, 2.0], [2.06, 2.29], [2.35, 2.635], [2.695, 3.09]]}, {"spk": "M", "t0": 86.435, "dur": 4.155, "words": [[0.0, 0.395], [0.455, 0.74], [0.8, 1.305], [1.365, 1.76], [2.17, 2.39], [2.45, 2.68], [2.74, 2.97], [3.03, 3.48], [3.54, 4.155]]}, {"spk": "N", "t0": 91.0, "dur": 52.18, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 1.195], [1.405, 1.8], [1.86, 2.475], [2.535, 2.765], [2.825, 3.44], [3.5, 3.895], [3.955, 4.24], [4.3, 4.75], [5.16, 5.38], [5.44, 5.89], [5.95, 6.17], [6.23, 6.515], [6.575, 6.915], [6.975, 7.205], [7.265, 7.715], [7.925, 8.65], [9.06, 9.455], [9.515, 9.745], [9.805, 10.145], [10.205, 10.49], [10.55, 11.0], [11.41, 11.805], [11.865, 12.26], [12.32, 12.605], [12.665, 13.115], [13.525, 13.92], [13.98, 14.54], [14.6, 14.885], [14.945, 15.505], [15.915, 16.145], [16.205, 16.49], [16.55, 17.0], [17.41, 17.75], [17.81, 18.04], [18.1, 18.55], [18.61, 19.005], [19.065, 19.35], [19.41, 19.915], [20.125, 20.345], [20.405, 20.635], [20.695, 21.09], [21.15, 21.765], [21.825, 22.275], [22.335, 22.565], [22.625, 22.91], [23.32, 23.715], [23.775, 24.17], [24.23, 24.515], [24.575, 25.135], [25.195, 25.645], [25.705, 26.155], [26.365, 26.705], [26.765, 26.995], [27.055, 27.45], [27.86, 28.08], [28.14, 28.37], [28.43, 28.825], [28.885, 29.115], [29.175, 29.68], [29.74, 29.97], [30.03, 30.37], [30.43, 30.88], [30.94, 31.16], [31.22, 31.45], [31.51, 32.125], [32.335, 33.115], [33.175, 33.57], [33.78, 34.01], [34.07, 34.41], [34.47, 34.755], [34.815, 35.485], [35.545, 36.38], [36.79, 37.13], [37.19, 37.585], [37.645, 37.875], [37.935, 38.22], [38.28, 38.51], [38.57, 39.075], [39.485, 39.715], [39.775, 40.06], [40.12, 40.845], [40.905, 41.41], [41.47, 41.69], [41.75, 42.145], [42.355, 42.585], [42.645, 43.15], [43.21, 43.605], [43.665, 43.885], [43.945, 44.175], [44.235, 44.52], [44.58, 45.03], [45.09, 45.32], [45.38, 46.105], [46.315, 46.875], [46.935, 47.155], [47.215, 47.445], [47.505, 48.12], [48.53, 48.815], [48.875, 49.27], [49.33, 49.725], [49.785, 50.07], [50.13, 50.36], [50.42, 50.815], [50.875, 51.325], [51.385, 51.67], [51.73, 52.18]]}, {"spk": "T", "t0": 143.59, "dur": 3.35, "words": [[0.0, 0.34], [0.4, 0.85], [0.91, 1.13], [1.19, 1.475], [1.535, 1.93], [1.99, 2.22], [2.28, 2.785], [2.845, 3.35]]}, {"spk": "B", "t0": 147.35, "dur": 2.655, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 0.92], [0.98, 1.485], [1.545, 1.995], [2.205, 2.655]]}, {"spk": "N", "t0": 150.415, "dur": 12.105, "words": [[0.0, 0.34], [0.4, 0.96], [1.17, 1.675], [1.735, 2.185], [2.395, 2.625], [2.685, 3.08], [3.14, 3.37], [3.43, 4.1], [4.16, 4.5], [4.56, 4.955], [5.015, 5.3], [5.36, 5.865], [5.925, 6.145], [6.205, 6.49], [6.55, 6.945], [7.005, 7.4], [7.46, 7.69], [7.75, 7.98], [8.04, 8.545], [8.605, 9.11], [9.52, 9.915], [9.975, 10.26], [10.32, 11.045], [11.255, 11.595], [11.655, 12.105]]}, {"spk": "M", "t0": 162.93, "dur": 1.82, "words": [[0.0, 0.45], [0.86, 1.365], [1.425, 1.82]]}, {"spk": "N", "t0": 165.16, "dur": 7.555, "words": [[0.0, 0.395], [0.455, 0.905], [0.965, 1.185], [1.245, 1.805], [2.215, 2.435], [2.495, 2.725], [2.785, 3.29], [3.35, 3.8], [3.86, 4.31], [4.72, 5.005], [5.065, 5.625], [5.685, 6.245], [6.305, 6.535], [6.595, 6.825], [6.885, 7.555]]}, {"spk": "R", "t0": 173.125, "dur": 4.32, "words": [[0.0, 0.835], [1.245, 1.465], [1.525, 1.755], [1.815, 2.265], [2.325, 2.61], [2.67, 3.065], [3.125, 3.52], [3.58, 3.81], [3.87, 4.32]]}, {"spk": "N", "t0": 177.855, "dur": 125.41, "words": [[0.0, 0.23], [0.29, 0.74], [0.8, 1.03], [1.09, 1.375], [1.435, 2.16], [2.22, 2.725], [2.785, 3.005], [3.065, 3.46], [3.67, 3.9], [3.96, 4.41], [4.62, 4.85], [4.91, 5.36], [5.42, 5.815], [5.875, 6.095], [6.155, 6.385], [6.445, 7.005], [7.415, 7.81], [7.87, 8.155], [8.215, 8.61], [8.67, 8.9], [8.96, 9.41], [9.47, 10.03], [10.09, 10.31], [10.37, 10.655], [10.715, 11.11], [11.17, 11.455], [11.515, 12.24], [12.45, 12.79], [12.85, 13.08], [13.14, 13.7], [13.76, 14.21], [14.62, 14.85], [14.91, 15.415], [15.475, 15.76], [15.82, 16.215], [16.275, 16.505], [16.565, 17.125], [17.185, 17.405], [17.465, 17.915], [18.325, 18.72], [18.93, 19.325], [19.385, 19.835], [20.045, 20.33], [20.39, 20.95], [21.01, 21.515], [21.575, 22.19], [22.6, 22.82], [22.88, 23.11], [23.17, 23.4], [23.46, 23.855], [23.915, 24.31], [24.37, 24.82], [24.88, 25.495], [25.555, 25.775], [25.835, 26.12], [26.18, 26.575], [26.635, 27.25], [27.66, 27.89], [27.95, 28.62], [28.68, 28.965], [29.025, 29.255], [29.315, 30.095], [30.305, 30.535], [30.595, 31.045], [31.105, 31.5], [31.56, 32.065], [32.125, 32.575], [32.635, 32.865], [32.925, 33.32], [33.73, 34.015], [34.075, 34.415], [34.625, 35.13], [35.19, 35.585], [35.795, 36.19], [36.25, 36.645], [36.705, 37.155], [37.215, 37.61], [37.67, 37.9], [37.96, 38.355], [38.415, 38.635], [38.695, 39.09], [39.15, 39.49], [39.55, 40.165], [40.375, 40.935], [40.995, 41.28], [41.34, 41.845], [41.905, 42.135], [42.195, 42.48], [42.54, 42.99], [43.4, 43.62], [43.68, 43.965], [44.025, 44.75], [44.81, 45.425], [45.485, 46.045], [46.105, 46.775], [47.185, 47.47], [47.53, 47.925], [47.985, 48.215], [48.275, 48.725], [48.785, 49.07], [49.13, 49.36], [49.42, 49.925], [49.985, 50.435], [50.495, 50.725], [50.785, 51.51], [51.92, 52.535], [52.745, 52.975], [53.035, 53.54], [53.6, 53.82], [53.88, 54.385], [54.795, 55.015], [55.075, 55.305], [55.365, 55.595], [55.655, 56.27], [56.33, 56.56], [56.62, 57.015], [57.075, 57.525], [57.935, 58.165], [58.225, 58.51], [58.57, 59.075], [59.485, 59.715], [59.775, 60.005], [60.065, 60.515], [60.925, 61.32], [61.73, 61.96], [62.02, 62.8], [62.86, 63.365], [63.425, 63.82], [63.88, 64.275], [64.335, 64.555], [64.615, 65.065], [65.125, 65.465], [65.525, 65.865], [65.925, 66.43], [66.49, 66.72], [66.78, 67.505], [67.565, 67.905], [68.115, 68.51], [68.57, 68.8], [68.86, 69.31], [69.37, 69.875], [69.935, 70.495], [70.905, 71.465], [71.525, 71.81], [71.87, 72.1], [72.16, 72.39], [72.45, 73.01], [73.07, 73.465], [73.525, 73.81], [74.02, 74.58], [74.64, 74.87], [74.93, 75.325], [75.385, 76.0], [76.41, 76.86], [76.92, 77.205], [77.265, 77.66], [78.07, 78.465], [78.525, 78.755], [78.815, 79.21], [79.62, 80.125], [80.185, 80.58], [80.64, 80.925], [80.985, 81.27], [81.33, 81.615], [81.675, 82.07], [82.13, 82.415], [82.475, 82.87], [82.93, 83.16], [83.22, 83.45], [83.51, 84.125], [84.185, 84.415], [84.475, 84.76], [84.82, 85.215], [85.425, 85.765], [85.825, 86.165], [86.225, 86.565], [86.625, 87.02], [87.43, 87.715], [87.775, 88.445], [88.505, 88.9], [88.96, 89.245], [89.305, 89.535], [89.595, 89.88], [89.94, 90.445], [90.505, 90.79], [90.85, 91.3], [91.36, 91.59], [91.65, 91.99], [92.05, 92.28], [92.34, 92.735], [92.945, 93.285], [93.345, 93.795], [93.855, 94.47], [94.53, 94.76], [94.82, 95.71], [95.77, 96.385], [96.795, 97.135], [97.195, 97.48], [97.54, 97.825], [97.885, 98.28], [98.34, 98.845], [98.905, 99.3], [99.36, 99.59], [99.65, 100.155], [100.215, 100.445], [100.505, 101.01], [101.42, 101.705], [101.765, 102.325], [102.385, 102.78], [102.99, 103.22], [103.28, 103.785], [103.845, 104.35], [104.56, 104.845], [104.905, 105.245], [105.305, 105.59], [105.65, 105.88], [105.94, 106.445], [106.855, 107.075], [107.135, 107.42], [107.48, 107.985], [108.045, 108.275], [108.335, 108.675], [108.735, 108.965], [109.025, 109.255], [109.315, 109.71], [109.77, 110.22], [110.63, 110.915], [110.975, 111.26], [111.32, 111.55], [111.61, 112.06], [112.12, 112.405], [112.465, 112.97], [113.03, 113.26], [113.32, 113.715], [113.775, 114.06], [114.12, 114.35], [114.41, 114.915], [114.975, 115.48], [115.69, 115.91], [115.97, 116.475], [116.535, 116.765], [116.825, 117.165], [117.225, 117.62], [117.68, 118.075], [118.135, 118.355], [118.415, 118.7], [118.76, 119.155], [119.215, 119.5], [119.56, 120.285], [120.695, 120.98], [121.04, 121.655], [122.065, 122.625], [122.685, 123.025], [123.085, 123.37], [123.43, 124.045], [124.105, 124.555], [124.615, 124.845], [124.905, 125.41]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "AVENIDA ARCHER", "dur": 5.21, "v": 0, "t_ini": 0, "dur_tot": 5.21}, {"t": 5.21, "n": "auto_reja", "dur": 5.83, "v": 0, "t_ini": 5.21, "dur_tot": 5.83}, {"t": 11.04, "n": "salon", "cab": ["CHICAGO, EE. UU.", "FINALES DE LOS AÑOS 30"], "hora": "SÁBADO · NOCHE", "dur": 14.55, "v": 0, "t_ini": 11.04, "dur_tot": 14.55}, {"t": 15.89, "n": "salon", "hora": "SÁBADO · NOCHE", "dur": 14.55, "v": 1, "t_ini": 11.04, "dur_tot": 14.55}, {"t": 20.74, "n": "salon", "hora": "SÁBADO · NOCHE", "dur": 14.55, "v": 2, "t_ini": 11.04, "dur_tot": 14.55}, {"t": 25.59, "n": "mary_intro", "dur": 4.02, "v": 0, "t_ini": 25.59, "dur_tot": 4.02}, {"t": 29.61, "n": "baile", "dur": 3.705, "v": 0, "t_ini": 29.61, "dur_tot": 3.705}, {"t": 33.315, "n": "jerry_raro", "dur": 1.895, "v": 0, "t_ini": 33.315, "dur_tot": 1.895}, {"t": 35.21, "n": "manos", "dur": 2.705, "v": 0, "t_ini": 35.21, "dur_tot": 2.705}, {"t": 37.915, "n": "jerry_manos", "dur": 2.28, "v": 0, "t_ini": 37.915, "dur_tot": 2.28}, {"t": 40.195, "n": "mary_manos", "dur": 2.115, "v": 0, "t_ini": 40.195, "dur_tot": 2.115}, {"t": 42.31, "n": "fin_musica", "hora": "MADRUGADA", "dur": 4.32, "v": 0, "t_ini": 42.309999999999995, "dur_tot": 4.32}, {"t": 46.63, "n": "mary_pide", "dur": 4.91, "v": 0, "t_ini": 46.629999999999995, "dur_tot": 4.91}, {"t": 51.54, "n": "auto_ext", "dur": 3.075, "v": 0, "t_ini": 51.54, "dur_tot": 3.075}, {"t": 54.615, "n": "auto_alto", "cab": ["AVENIDA ARCHER", "AL SUROESTE DE CHICAGO"], "dur": 5.255, "v": 0, "t_ini": 54.615, "dur_tot": 5.255}, {"t": 59.87, "n": "interior", "dur": 2.985, "v": 0, "t_ini": 59.87, "dur_tot": 2.985}, {"t": 62.855, "n": "mary_ventana", "dur": 2.665, "v": 0, "t_ini": 62.855, "dur_tot": 2.665}, {"t": 65.52, "n": "rejas_pov", "cab": ["CEMENTERIO RESURRECTION", "JUSTICE, ILLINOIS"], "dur": 7.785, "v": 0, "t_ini": 65.52, "dur_tot": 7.785}, {"t": 69.412, "n": "rejas_pov", "dur": 7.785, "v": 1, "t_ini": 65.52, "dur_tot": 7.785}, {"t": 73.305, "n": "mary_grita", "dur": 2.865, "v": 0, "t_ini": 73.305, "dur_tot": 2.865}, {"t": 76.17, "n": "auto_frena", "dur": 2.25, "v": 0, "t_ini": 76.17, "dur_tot": 2.25}, {"t": 78.42, "n": "jerry_aqui", "dur": 4.415, "v": 0, "t_ini": 78.42, "dur_tot": 4.415}, {"t": 82.835, "n": "mary_mira", "dur": 3.5, "v": 0, "t_ini": 82.83500000000001, "dur_tot": 3.5}, {"t": 86.335, "n": "mary_baja", "dur": 4.565, "v": 0, "t_ini": 86.33500000000001, "dur_tot": 4.565}, {"t": 90.9, "n": "corre", "dur": 5.49, "v": 0, "t_ini": 90.9, "dur_tot": 5.49}, {"t": 96.39, "n": "desaparece", "dur": 4.365, "v": 0, "t_ini": 96.39, "dur_tot": 4.365}, {"t": 100.755, "n": "jerry_rejas", "dur": 3.72, "v": 0, "t_ini": 100.755, "dur_tot": 3.72}, {"t": 104.475, "n": "candado", "dur": 3.025, "v": 0, "t_ini": 104.475, "dur_tot": 3.025}, {"t": 107.5, "n": "jerry_nadie", "dur": 1.55, "v": 0, "t_ini": 107.5, "dur_tot": 1.55}, {"t": 109.05, "n": "cem_vacio", "dur": 5.675, "v": 0, "t_ini": 109.05, "dur_tot": 5.675}, {"t": 114.725, "n": "jerry_cuenta", "hora": "AÑOS DESPUÉS", "dur": 4.655, "v": 0, "t_ini": 114.725, "dur_tot": 4.655}, {"t": 119.38, "n": "nombre", "cab": ["RESURRECTION MARY", "LA MARY DEL CEMENTERIO"], "dur": 10.14, "v": 0, "t_ini": 119.38, "dur_tot": 10.14}, {"t": 124.45, "n": "nombre", "dur": 10.14, "v": 1, "t_ini": 119.38, "dur_tot": 10.14}, {"t": 129.52, "n": "taxi_ext", "hora": "1973", "dur": 5.665, "v": 0, "t_ini": 129.52, "dur_tot": 5.665}, {"t": 135.185, "n": "bar_ext", "hora": "1973", "dur": 2.08, "v": 0, "t_ini": 135.185, "dur_tot": 2.08}, {"t": 137.265, "n": "bar", "hora": "1973", "dur": 6.225, "v": 0, "t_ini": 137.265, "dur_tot": 6.225}, {"t": 143.49, "n": "taxista_pregunta", "dur": 3.76, "v": 0, "t_ini": 143.49, "dur_tot": 3.76}, {"t": 147.25, "n": "barman_responde", "dur": 3.065, "v": 0, "t_ini": 147.25, "dur_tot": 3.065}, {"t": 150.315, "n": "ralph", "cab": ["RALPH", "TAXISTA DE CHICAGO"], "dur": 5.41, "v": 0, "t_ini": 150.315, "dur_tot": 5.41}, {"t": 155.725, "n": "taxi_int", "dur": 4.16, "v": 0, "t_ini": 155.725, "dur_tot": 4.16}, {"t": 159.885, "n": "taxi_reja", "dur": 2.945, "v": 0, "t_ini": 159.885, "dur_tot": 2.945}, {"t": 162.83, "n": "mary_atras", "dur": 2.23, "v": 0, "t_ini": 162.83, "dur_tot": 2.23}, {"t": 165.06, "n": "ralph_voltea", "dur": 2.835, "v": 0, "t_ini": 165.06, "dur_tot": 2.835}, {"t": 167.895, "n": "asiento_vacio", "dur": 2.28, "v": 0, "t_ini": 167.895, "dur_tot": 2.28}, {"t": 170.175, "n": "periodico", "dur": 2.85, "v": 0, "t_ini": 170.175, "dur_tot": 2.85}, {"t": 173.025, "n": "ralph_habla", "dur": 4.73, "v": 0, "t_ini": 173.025, "dur_tot": 4.73}, {"t": 177.755, "n": "mary_reja", "hora": "AGOSTO · 1976", "dur": 4.96, "v": 0, "t_ini": 177.755, "dur_tot": 4.96}, {"t": 182.715, "n": "testigo", "hora": "AGOSTO · 1976", "dur": 2.505, "v": 0, "t_ini": 182.715, "dur_tot": 2.505}, {"t": 185.22, "n": "mary_reja", "hora": "AGOSTO · 1976", "dur": 8.405, "v": 0, "t_ini": 185.22, "dur_tot": 8.405}, {"t": 189.422, "n": "mary_reja", "hora": "AGOSTO · 1976", "dur": 8.405, "v": 1, "t_ini": 185.22, "dur_tot": 8.405}, {"t": 193.625, "n": "policia", "hora": "AGOSTO · 1976", "dur": 4.57, "v": 0, "t_ini": 193.625, "dur_tot": 4.57}, {"t": 198.195, "n": "barrotes", "dur": 3.07, "v": 0, "t_ini": 198.195, "dur_tot": 3.07}, {"t": 201.265, "n": "manos_metal", "dur": 5.855, "v": 0, "t_ini": 201.265, "dur_tot": 5.855}, {"t": 207.12, "n": "explicacion", "dur": 4.415, "v": 0, "t_ini": 207.12, "dur_tot": 4.415}, {"t": 211.535, "n": "curiosos", "dur": 10.295, "v": 0, "t_ini": 211.535, "dur_tot": 10.295}, {"t": 216.683, "n": "curiosos", "dur": 10.295, "v": 1, "t_ini": 211.535, "dur_tot": 10.295}, {"t": 221.83, "n": "conductores", "dur": 3.505, "v": 0, "t_ini": 221.83, "dur_tot": 3.505}, {"t": 225.335, "n": "cruce", "dur": 4.39, "v": 0, "t_ini": 225.335, "dur_tot": 4.39}, {"t": 229.725, "n": "frenan", "dur": 3.735, "v": 0, "t_ini": 229.725, "dur_tot": 3.735}, {"t": 233.46, "n": "nadie", "dur": 6.365, "v": 0, "t_ini": 233.46, "dur_tot": 6.365}, {"t": 239.825, "n": "crowe", "cab": ["RICHARD CROWE", "INVESTIGADOR DE CHICAGO"], "dur": 8.885, "v": 0, "t_ini": 239.825, "dur_tot": 8.885}, {"t": 244.267, "n": "crowe", "dur": 8.885, "v": 1, "t_ini": 239.825, "dur_tot": 8.885}, {"t": 248.71, "n": "testimonios", "dur": 5.505, "v": 0, "t_ini": 248.71, "dur_tot": 5.505}, {"t": 254.215, "n": "quien", "dur": 3.21, "v": 0, "t_ini": 254.215, "dur_tot": 3.21}, {"t": 257.425, "n": "cem_vacio", "dur": 8.155, "v": 0, "t_ini": 257.425, "dur_tot": 8.155}, {"t": 261.502, "n": "cem_vacio", "dur": 8.155, "v": 1, "t_ini": 257.425, "dur_tot": 8.155}, {"t": 265.58, "n": "auto_alto", "dur": 11.13, "v": 0, "t_ini": 265.58, "dur_tot": 11.13}, {"t": 271.145, "n": "auto_alto", "dur": 11.13, "v": 1, "t_ini": 265.58, "dur_tot": 11.13}, {"t": 276.71, "n": "mirada", "dur": 8.575, "v": 0, "t_ini": 276.71, "dur_tot": 8.575}, {"t": 280.998, "n": "mirada", "dur": 8.575, "v": 1, "t_ini": 276.71, "dur_tot": 8.575}, {"t": 285.285, "n": "auto_reja", "dur": 4.13, "v": 0, "t_ini": 285.285, "dur_tot": 4.13}, {"t": 289.415, "n": "final", "dur": 15.345, "v": 0, "t_ini": 289.415, "dur_tot": 15.345}, {"t": 294.53, "n": "final", "dur": 15.345, "v": 1, "t_ini": 289.415, "dur_tot": 15.345}, {"t": 299.645, "n": "final", "dur": 15.345, "v": 2, "t_ini": 289.415, "dur_tot": 15.345}], "subs": [{"t0": 0.3, "t1": 1.445, "txt": "BAILÓ TODA LA", "key": "BAILÓ"}, {"t0": 1.445, "t1": 2.59, "txt": "NOCHE CON UNA", "key": "NOCHE"}, {"t0": 2.59, "t1": 4.065, "txt": "MUCHACHA DE VESTIDO", "key": "MUCHACHA"}, {"t0": 4.065, "t1": 4.98, "txt": "BLANCO.", "key": "BLANCO"}, {"t0": 4.98, "t1": 6.06, "txt": "Y CUANDO LA", "key": "CUANDO"}, {"t0": 6.06, "t1": 7.085, "txt": "LLEVÓ A SU", "key": "LLEVÓ"}, {"t0": 7.085, "t1": 7.69, "txt": "CASA,", "key": ""}, {"t0": 7.69, "t1": 9.385, "txt": "ELLA DESAPARECIÓ FRENTE", "key": "DESAPARECIÓ"}, {"t0": 9.385, "t1": 11.09, "txt": "A UN CEMENTERIO.", "key": "CEMENTERIO"}, {"t0": 11.09, "t1": 12.29, "txt": "FINALES DE LOS", "key": "FINALES"}, {"t0": 12.29, "t1": 13.66, "txt": "AÑOS TREINTA.", "key": "TREINTA"}, {"t0": 13.66, "t1": 14.43, "txt": "CHICAGO,", "key": "CHICAGO"}, {"t0": 14.43, "t1": 15.91, "txt": "ESTADOS UNIDOS.", "key": "ESTADOS"}, {"t0": 15.91, "t1": 17.385, "txt": "UN MUCHACHO LLAMADO", "key": "MUCHACHO"}, {"t0": 17.385, "t1": 18.585, "txt": "JERRY PALUS VA", "key": "JERRY"}, {"t0": 18.585, "t1": 19.665, "txt": "A BAILAR UN", "key": "BAILAR"}, {"t0": 19.665, "t1": 20.92, "txt": "SÁBADO AL SALÓN", "key": "SÁBADO"}, {"t0": 20.92, "t1": 22.145, "txt": "LIBERTY GROVE,", "key": "LIBERTY"}, {"t0": 22.145, "t1": 23.345, "txt": "EN EL SUROESTE", "key": "SUROESTE"}, {"t0": 23.345, "t1": 24.84, "txt": "DE LA CIUDAD.", "key": "CIUDAD"}, {"t0": 24.84, "t1": 26.15, "txt": "ESA NOCHE CONOCE", "key": "CONOCE"}, {"t0": 26.15, "t1": 27.23, "txt": "A UNA JOVEN", "key": "JOVEN"}, {"t0": 27.23, "t1": 27.89, "txt": "RUBIA,", "key": "RUBIA"}, {"t0": 27.89, "t1": 29.66, "txt": "DE VESTIDO BLANCO.", "key": "VESTIDO"}, {"t0": 29.66, "t1": 31.08, "txt": "BAILAN JUNTOS CASI", "key": "BAILAN"}, {"t0": 31.08, "t1": 32.63, "txt": "TODA LA NOCHE.", "key": "NOCHE"}, {"t0": 32.63, "t1": 33.765, "txt": "Y JERRY NOTA", "key": "JERRY"}, {"t0": 33.765, "t1": 34.97, "txt": "ALGO RARO.", "key": ""}, {"t0": 34.97, "t1": 36.06, "txt": "SU PIEL ESTÁ", "key": ""}, {"t0": 36.06, "t1": 36.865, "txt": "FRÍA.", "key": ""}, {"t0": 36.865, "t1": 38.015, "txt": "MUY FRÍA.", "key": ""}, {"t0": 38.015, "t1": 39.325, "txt": "—TIENES LAS MANOS", "key": "TIENES"}, {"t0": 39.325, "t1": 40.295, "txt": "HELADAS.", "key": "HELADAS"}, {"t0": 40.295, "t1": 41.66, "txt": "—SIEMPRE LAS TENGO", "key": "SIEMPRE"}, {"t0": 41.66, "t1": 42.41, "txt": "ASÍ.", "key": ""}, {"t0": 42.41, "t1": 43.72, "txt": "CUANDO LA MÚSICA", "key": "CUANDO"}, {"t0": 43.72, "t1": 44.49, "txt": "TERMINA,", "key": "TERMINA"}, {"t0": 44.49, "t1": 45.58, "txt": "ELLA LE PIDE", "key": ""}, {"t0": 45.58, "t1": 46.73, "txt": "UN FAVOR.", "key": "FAVOR"}, {"t0": 46.73, "t1": 47.865, "txt": "—¿ME LLEVAS A", "key": "LLEVAS"}, {"t0": 47.865, "t1": 48.67, "txt": "CASA?", "key": ""}, {"t0": 48.67, "t1": 49.87, "txt": "PERO VAMOS POR", "key": "VAMOS"}, {"t0": 49.87, "t1": 51.64, "txt": "LA AVENIDA ARCHER.", "key": "AVENIDA"}, {"t0": 51.64, "t1": 53.01, "txt": "JERRY ACEPTA.", "key": "ACEPTA"}, {"t0": 53.01, "t1": 54.375, "txt": "LA AVENIDA ARCHER", "key": "AVENIDA"}, {"t0": 54.375, "t1": 55.4, "txt": "ES LARGA Y", "key": "LARGA"}, {"t0": 55.4, "t1": 56.115, "txt": "OSCURA,", "key": "OSCURA"}, {"t0": 56.115, "t1": 57.25, "txt": "CON CAMPOS Y", "key": "CAMPOS"}, {"t0": 57.25, "t1": 58.66, "txt": "CEMENTERIOS A LOS", "key": "CEMENTERIOS"}, {"t0": 58.66, "t1": 59.52, "txt": "LADOS.", "key": "LADOS"}, {"t0": 59.52, "t1": 60.61, "txt": "ELLA CASI NO", "key": ""}, {"t0": 60.61, "t1": 61.47, "txt": "HABLA.", "key": "HABLA"}, {"t0": 61.47, "t1": 62.615, "txt": "SOLO MIRA POR", "key": ""}, {"t0": 62.615, "t1": 63.675, "txt": "LA VENTANA,", "key": "VENTANA"}, {"t0": 63.675, "t1": 65.28, "txt": "HACIA LA NOCHE.", "key": "HACIA"}, {"t0": 65.28, "t1": 66.285, "txt": "DE PRONTO,", "key": "PRONTO"}, {"t0": 66.285, "t1": 67.42, "txt": "FRENTE A LAS", "key": "FRENTE"}, {"t0": 67.42, "t1": 68.95, "txt": "REJAS DEL CEMENTERIO", "key": "CEMENTERIO"}, {"t0": 68.95, "t1": 69.995, "txt": "RESURRECTION,", "key": "RESURRECTION"}, {"t0": 69.995, "t1": 71.085, "txt": "EN EL PUEBLO", "key": "PUEBLO"}, {"t0": 71.085, "t1": 72.145, "txt": "DE JUSTICE,", "key": "JUSTICE"}, {"t0": 72.145, "t1": 73.405, "txt": "ELLA GRITA.", "key": "GRITA"}, {"t0": 73.405, "t1": 74.665, "txt": "—¡PARA AQUÍ!", "key": ""}, {"t0": 74.665, "t1": 76.27, "txt": "¡PARA EL CARRO!", "key": "CARRO"}, {"t0": 76.27, "t1": 77.385, "txt": "JERRY FRENA,", "key": "JERRY"}, {"t0": 77.385, "t1": 78.52, "txt": "CONFUNDIDO.", "key": "CONFUNDIDO"}, {"t0": 78.52, "t1": 79.38, "txt": "—¿AQUÍ?", "key": ""}, {"t0": 79.38, "t1": 80.415, "txt": "AQUÍ NO HAY", "key": ""}, {"t0": 80.415, "t1": 81.22, "txt": "NADA.", "key": ""}, {"t0": 81.22, "t1": 82.935, "txt": "ES UN CEMENTERIO.", "key": "CEMENTERIO"}, {"t0": 82.935, "t1": 84.025, "txt": "ELLA LO MIRA", "key": ""}, {"t0": 84.025, "t1": 84.995, "txt": "Y LE DICE", "key": ""}, {"t0": 84.995, "t1": 86.435, "txt": "EN VOZ BAJA.", "key": ""}, {"t0": 86.435, "t1": 87.8, "txt": "—TENGO QUE BAJARME", "key": "BAJARME"}, {"t0": 87.8, "t1": 88.605, "txt": "AQUÍ.", "key": ""}, {"t0": 88.605, "t1": 89.465, "txt": "Y TÚ NO", "key": ""}, {"t0": 89.465, "t1": 91.0, "txt": "PUEDES SEGUIRME.", "key": "SEGUIRME"}, {"t0": 91.0, "t1": 92.405, "txt": "ABRE LA PUERTA,", "key": "PUERTA"}, {"t0": 92.405, "t1": 93.825, "txt": "CRUZA CORRIENDO LA", "key": "CORRIENDO"}, {"t0": 93.825, "t1": 95.3, "txt": "CARRETERA HACIA LAS", "key": "CARRETERA"}, {"t0": 95.3, "t1": 96.16, "txt": "REJAS…", "key": "REJAS"}, {"t0": 96.16, "t1": 97.23, "txt": "Y FRENTE A", "key": "FRENTE"}, {"t0": 97.23, "t1": 98.265, "txt": "LOS OJOS DE", "key": ""}, {"t0": 98.265, "t1": 98.925, "txt": "JERRY,", "key": "JERRY"}, {"t0": 98.925, "t1": 100.06, "txt": "DESAPARECE.", "key": "DESAPARECE"}, {"t0": 100.06, "t1": 101.205, "txt": "JERRY SE BAJA", "key": "JERRY"}, {"t0": 101.205, "t1": 102.41, "txt": "DEL CARRO.", "key": "CARRO"}, {"t0": 102.41, "t1": 103.665, "txt": "CORRE HASTA LAS", "key": "CORRE"}, {"t0": 103.665, "t1": 104.525, "txt": "REJAS.", "key": "REJAS"}, {"t0": 104.525, "t1": 105.945, "txt": "ESTÁN CERRADAS CON", "key": "CERRADAS"}, {"t0": 105.945, "t1": 106.915, "txt": "CANDADO.", "key": "CANDADO"}, {"t0": 106.915, "t1": 108.41, "txt": "NO HAY NADIE.", "key": "NADIE"}, {"t0": 108.41, "t1": 109.61, "txt": "SOLO EL VIENTO", "key": "VIENTO"}, {"t0": 109.61, "t1": 111.125, "txt": "ENTRE LAS TUMBAS,", "key": "TUMBAS"}, {"t0": 111.125, "t1": 112.15, "txt": "Y EL MOTOR", "key": "MOTOR"}, {"t0": 112.15, "t1": 113.625, "txt": "ENCENDIDO DETRÁS DE", "key": "ENCENDIDO"}, {"t0": 113.625, "t1": 114.32, "txt": "ÉL.", "key": ""}, {"t0": 114.32, "t1": 115.575, "txt": "JERRY CONTÓ ESA", "key": "JERRY"}, {"t0": 115.575, "t1": 117.365, "txt": "HISTORIA MUCHAS VECES,", "key": "HISTORIA"}, {"t0": 117.365, "t1": 118.86, "txt": "TODA SU VIDA.", "key": ""}, {"t0": 118.86, "t1": 119.885, "txt": "Y LA GENTE", "key": "GENTE"}, {"t0": 119.885, "t1": 121.03, "txt": "DE CHICAGO LE", "key": "CHICAGO"}, {"t0": 121.03, "t1": 122.22, "txt": "PUSO NOMBRE A", "key": "NOMBRE"}, {"t0": 122.22, "t1": 123.335, "txt": "LA MUCHACHA:", "key": "MUCHACHA"}, {"t0": 123.335, "t1": 124.78, "txt": "RESURRECTION MARY,", "key": "RESURRECTION"}, {"t0": 124.78, "t1": 125.815, "txt": "LA MARY DEL", "key": ""}, {"t0": 125.815, "t1": 127.79, "txt": "CEMENTERIO RESURRECTION.", "key": "RESURRECTION"}, {"t0": 127.79, "t1": 128.935, "txt": "PERO JERRY NO", "key": "JERRY"}, {"t0": 128.935, "t1": 130.485, "txt": "FUE EL ÚLTIMO.", "key": "ÚLTIMO"}, {"t0": 130.485, "t1": 131.905, "txt": "EN MIL NOVECIENTOS", "key": "NOVECIENTOS"}, {"t0": 131.905, "t1": 133.355, "txt": "SETENTA Y TRES,", "key": "SETENTA"}, {"t0": 133.355, "t1": 134.665, "txt": "UN TAXISTA ENTRÓ", "key": "TAXISTA"}, {"t0": 134.665, "t1": 135.58, "txt": "A UN BAR", "key": ""}, {"t0": 135.58, "t1": 137.315, "txt": "FRENTE AL CEMENTERIO,", "key": "CEMENTERIO"}, {"t0": 137.315, "t1": 138.505, "txt": "BUSCANDO A SU", "key": "BUSCANDO"}, {"t0": 138.505, "t1": 139.53, "txt": "PASAJERA.", "key": "PASAJERA"}, {"t0": 139.53, "t1": 140.785, "txt": "UNA JOVEN RUBIA", "key": "JOVEN"}, {"t0": 140.785, "t1": 141.875, "txt": "QUE SE HABÍA", "key": "HABÍA"}, {"t0": 141.875, "t1": 143.59, "txt": "BAJADO SIN PAGAR.", "key": "BAJADO"}, {"t0": 143.59, "t1": 144.78, "txt": "—¿VIO ENTRAR A", "key": "ENTRAR"}, {"t0": 144.78, "t1": 145.87, "txt": "UNA RUBIA DE", "key": "RUBIA"}, {"t0": 145.87, "t1": 147.35, "txt": "VESTIDO BLANCO?", "key": "VESTIDO"}, {"t0": 147.35, "t1": 148.33, "txt": "—AQUÍ NO HA", "key": ""}, {"t0": 148.33, "t1": 149.555, "txt": "ENTRADO NADIE,", "key": "ENTRADO"}, {"t0": 149.555, "t1": 150.415, "txt": "AMIGO.", "key": "AMIGO"}, {"t0": 150.415, "t1": 151.585, "txt": "OTRO TAXISTA,", "key": "TAXISTA"}, {"t0": 151.585, "t1": 152.81, "txt": "LLAMADO RALPH,", "key": "LLAMADO"}, {"t0": 152.81, "t1": 153.845, "txt": "LE CONTÓ AL", "key": "CONTÓ"}, {"t0": 153.845, "t1": 155.43, "txt": "PERIODISTA BILL GEIST", "key": "PERIODISTA"}, {"t0": 155.43, "t1": 156.62, "txt": "QUE RECOGIÓ A", "key": "RECOGIÓ"}, {"t0": 156.62, "t1": 157.875, "txt": "UNA JOVEN RUBIA", "key": "JOVEN"}, {"t0": 157.875, "t1": 159.02, "txt": "EN LA AVENIDA", "key": "AVENIDA"}, {"t0": 159.02, "t1": 159.935, "txt": "ARCHER.", "key": "ARCHER"}, {"t0": 159.935, "t1": 161.67, "txt": "CERCA DEL CEMENTERIO,", "key": "CEMENTERIO"}, {"t0": 161.67, "t1": 162.93, "txt": "ELLA GRITÓ.", "key": "GRITÓ"}, {"t0": 162.93, "t1": 163.79, "txt": "—¡AQUÍ!", "key": ""}, {"t0": 163.79, "t1": 165.16, "txt": "¡DÉJEME AQUÍ!", "key": "DÉJEME"}, {"t0": 165.16, "t1": 166.405, "txt": "RALPH VOLTEÓ A", "key": "VOLTEÓ"}, {"t0": 166.405, "t1": 167.375, "txt": "MIRARLA…", "key": "MIRARLA"}, {"t0": 167.375, "t1": 168.51, "txt": "Y EL ASIENTO", "key": "ASIENTO"}, {"t0": 168.51, "t1": 169.88, "txt": "ESTABA VACÍO.", "key": "ESTABA"}, {"t0": 169.88, "t1": 171.465, "txt": "SUS PALABRAS SALIERON", "key": "PALABRAS"}, {"t0": 171.465, "t1": 173.125, "txt": "EN EL PERIÓDICO.", "key": "PERIÓDICO"}, {"t0": 173.125, "t1": 174.37, "txt": "—¡DESAPARECIÓ!", "key": "DESAPARECIÓ"}, {"t0": 174.37, "t1": 175.45, "txt": "Y LA PUERTA", "key": "PUERTA"}, {"t0": 175.45, "t1": 176.705, "txt": "DEL CARRO NUNCA", "key": "CARRO"}, {"t0": 176.705, "t1": 177.855, "txt": "SE ABRIÓ.", "key": "ABRIÓ"}, {"t0": 177.855, "t1": 178.945, "txt": "EN AGOSTO DE", "key": "AGOSTO"}, {"t0": 178.945, "t1": 180.64, "txt": "MIL NOVECIENTOS SETENTA", "key": "NOVECIENTOS"}, {"t0": 180.64, "t1": 181.525, "txt": "Y SEIS,", "key": ""}, {"t0": 181.525, "t1": 182.475, "txt": "DE NOCHE,", "key": "NOCHE"}, {"t0": 182.475, "t1": 183.73, "txt": "UN HOMBRE LLAMÓ", "key": "HOMBRE"}, {"t0": 183.73, "t1": 185.27, "txt": "A LA POLICÍA.", "key": "POLICÍA"}, {"t0": 185.27, "t1": 186.525, "txt": "HABÍA UNA MUJER", "key": "HABÍA"}, {"t0": 186.525, "t1": 187.945, "txt": "DE BLANCO AGARRADA", "key": "AGARRADA"}, {"t0": 187.945, "t1": 189.025, "txt": "A LAS REJAS", "key": "REJAS"}, {"t0": 189.025, "t1": 190.305, "txt": "DEL CEMENTERIO,", "key": "CEMENTERIO"}, {"t0": 190.305, "t1": 191.615, "txt": "COMO SI QUISIERA", "key": "QUISIERA"}, {"t0": 191.615, "t1": 192.475, "txt": "SALIR.", "key": "SALIR"}, {"t0": 192.475, "t1": 193.675, "txt": "EL POLICÍA QUE", "key": "POLICÍA"}, {"t0": 193.675, "t1": 195.04, "txt": "LLEGÓ NO ENCONTRÓ", "key": "ENCONTRÓ"}, {"t0": 195.04, "t1": 196.18, "txt": "A NADIE.", "key": "NADIE"}, {"t0": 196.18, "t1": 196.785, "txt": "PERO,", "key": ""}, {"t0": 196.785, "t1": 197.9, "txt": "SEGÚN CONTÓ,", "key": "SEGÚN"}, {"t0": 197.9, "t1": 199.43, "txt": "DOS BARROTES ESTABAN", "key": "BARROTES"}, {"t0": 199.43, "t1": 200.455, "txt": "DOBLADOS.", "key": "DOBLADOS"}, {"t0": 200.455, "t1": 201.315, "txt": "Y EN EL", "key": ""}, {"t0": 201.315, "t1": 202.735, "txt": "METAL HABÍA MARCAS", "key": "MARCAS"}, {"t0": 202.735, "t1": 204.035, "txt": "PARECIDAS A DOS", "key": "PARECIDAS"}, {"t0": 204.035, "t1": 205.515, "txt": "MANOS PEQUEÑAS.", "key": "PEQUEÑAS"}, {"t0": 205.515, "t1": 206.88, "txt": "EL CEMENTERIO DIO", "key": "CEMENTERIO"}, {"t0": 206.88, "t1": 208.16, "txt": "SU EXPLICACIÓN:", "key": "EXPLICACIÓN"}, {"t0": 208.16, "t1": 209.415, "txt": "UN CAMIÓN HABÍA", "key": "CAMIÓN"}, {"t0": 209.415, "t1": 210.78, "txt": "CHOCADO CONTRA LA", "key": "CHOCADO"}, {"t0": 210.78, "t1": 211.585, "txt": "REJA.", "key": ""}, {"t0": 211.585, "t1": 212.48, "txt": "AUN ASÍ,", "key": ""}, {"t0": 212.48, "t1": 213.65, "txt": "DURANTE AÑOS,", "key": "DURANTE"}, {"t0": 213.65, "t1": 215.07, "txt": "MUCHA GENTE SIGUIÓ", "key": "SIGUIÓ"}, {"t0": 215.07, "t1": 216.27, "txt": "YENDO DE NOCHE", "key": "YENDO"}, {"t0": 216.27, "t1": 217.405, "txt": "A MIRAR ESOS", "key": "MIRAR"}, {"t0": 217.405, "t1": 218.23, "txt": "BARROTES,", "key": "BARROTES"}, {"t0": 218.23, "t1": 219.76, "txt": "BUSCANDO LAS HUELLAS", "key": "BUSCANDO"}, {"t0": 219.76, "t1": 221.255, "txt": "DE SUS MANOS.", "key": "MANOS"}, {"t0": 221.255, "t1": 222.665, "txt": "Y LOS CONDUCTORES", "key": "CONDUCTORES"}, {"t0": 222.665, "t1": 225.04, "txt": "SIGUIERON CONTANDO HISTORIAS.", "key": "SIGUIERON"}, {"t0": 225.04, "t1": 226.13, "txt": "UNA JOVEN DE", "key": "JOVEN"}, {"t0": 226.13, "t1": 227.275, "txt": "BLANCO QUE SE", "key": "BLANCO"}, {"t0": 227.275, "t1": 228.64, "txt": "CRUZABA FRENTE AL", "key": "CRUZABA"}, {"t0": 228.64, "t1": 229.775, "txt": "CEMENTERIO.", "key": "CEMENTERIO"}, {"t0": 229.775, "t1": 230.6, "txt": "FRENABAN,", "key": "FRENABAN"}, {"t0": 230.6, "t1": 231.735, "txt": "SE BAJABAN A", "key": "BAJABAN"}, {"t0": 231.735, "t1": 232.65, "txt": "AYUDAR…", "key": "AYUDAR"}, {"t0": 232.65, "t1": 233.51, "txt": "Y EN LA", "key": ""}, {"t0": 233.51, "t1": 234.93, "txt": "CARRETERA NO HABÍA", "key": "CARRETERA"}, {"t0": 234.93, "t1": 235.79, "txt": "NADIE.", "key": "NADIE"}, {"t0": 235.79, "t1": 237.34, "txt": "NI UNA HUELLA.", "key": "HUELLA"}, {"t0": 237.34, "t1": 238.78, "txt": "NI UN RUIDO.", "key": "RUIDO"}, {"t0": 238.78, "t1": 239.585, "txt": "NADA.", "key": ""}, {"t0": 239.585, "t1": 241.28, "txt": "EL INVESTIGADOR RICHARD", "key": "INVESTIGADOR"}, {"t0": 241.28, "t1": 242.47, "txt": "CROWE LLEGÓ A", "key": "CROWE"}, {"t0": 242.47, "t1": 243.78, "txt": "REUNIR UNAS TRES", "key": "REUNIR"}, {"t0": 243.78, "t1": 245.42, "txt": "DOCENAS DE TESTIMONIOS", "key": "TESTIMONIOS"}, {"t0": 245.42, "t1": 245.97, "txt": "ASÍ,", "key": ""}, {"t0": 245.97, "t1": 247.225, "txt": "SEGÚN EL DIARIO", "key": "DIARIO"}, {"t0": 247.225, "t1": 248.76, "txt": "CHICAGO TRIBUNE.", "key": "CHICAGO"}, {"t0": 248.76, "t1": 250.015, "txt": "PERSONAS QUE NO", "key": "PERSONAS"}, {"t0": 250.015, "t1": 251.38, "txt": "SE CONOCÍAN ENTRE", "key": "CONOCÍAN"}, {"t0": 251.38, "t1": 251.875, "txt": "SÍ,", "key": ""}, {"t0": 251.875, "t1": 253.24, "txt": "CONTANDO LA MISMA", "key": "CONTANDO"}, {"t0": 253.24, "t1": 254.265, "txt": "HISTORIA.", "key": "HISTORIA"}, {"t0": 254.265, "t1": 255.925, "txt": "¿QUIÉN ERA MARY?", "key": "QUIÉN"}, {"t0": 255.925, "t1": 257.475, "txt": "NADIE LO SABE.", "key": "NADIE"}, {"t0": 257.475, "t1": 258.84, "txt": "ALGUNOS CREEN QUE", "key": "ALGUNOS"}, {"t0": 258.84, "t1": 259.985, "txt": "FUE UNA JOVEN", "key": "JOVEN"}, {"t0": 259.985, "t1": 261.075, "txt": "QUE MURIÓ EN", "key": "MURIÓ"}, {"t0": 261.075, "t1": 262.33, "txt": "UN ACCIDENTE EN", "key": "ACCIDENTE"}, {"t0": 262.33, "t1": 263.28, "txt": "ESA ZONA,", "key": ""}, {"t0": 263.28, "t1": 264.48, "txt": "HACE CASI CIEN", "key": ""}, {"t0": 264.48, "t1": 265.285, "txt": "AÑOS.", "key": ""}, {"t0": 265.285, "t1": 266.815, "txt": "LOS ESCÉPTICOS DICEN", "key": "ESCÉPTICOS"}, {"t0": 266.815, "t1": 267.795, "txt": "QUE ES UNA", "key": ""}, {"t0": 267.795, "t1": 269.215, "txt": "LEYENDA QUE CRECIÓ", "key": "LEYENDA"}, {"t0": 269.215, "t1": 270.195, "txt": "DE BOCA EN", "key": ""}, {"t0": 270.195, "t1": 270.8, "txt": "BOCA,", "key": ""}, {"t0": 270.8, "t1": 272.385, "txt": "COMO TANTAS HISTORIAS", "key": "HISTORIAS"}, {"t0": 272.385, "t1": 274.65, "txt": "DE AUTOESTOPISTAS FANTASMA.", "key": "AUTOESTOPISTAS"}, {"t0": 274.65, "t1": 275.74, "txt": "PERO LOS QUE", "key": ""}, {"t0": 275.74, "t1": 277.215, "txt": "DICEN HABERLA VISTO", "key": "HABERLA"}, {"t0": 277.215, "t1": 278.36, "txt": "NO CAMBIAN SU", "key": "CAMBIAN"}, {"t0": 278.36, "t1": 279.275, "txt": "RELATO.", "key": "RELATO"}, {"t0": 279.275, "t1": 280.845, "txt": "UNA MUCHACHA FRÍA,", "key": "MUCHACHA"}, {"t0": 280.845, "t1": 282.415, "txt": "DE VESTIDO BLANCO,", "key": "VESTIDO"}, {"t0": 282.415, "t1": 283.505, "txt": "QUE PIDE QUE", "key": ""}, {"t0": 283.505, "t1": 284.71, "txt": "LA LLEVEN…", "key": "LLEVEN"}, {"t0": 284.71, "t1": 285.9, "txt": "Y QUE SIEMPRE", "key": "SIEMPRE"}, {"t0": 285.9, "t1": 286.88, "txt": "SE BAJA EN", "key": ""}, {"t0": 286.88, "t1": 288.485, "txt": "EL MISMO LUGAR.", "key": "MISMO"}, {"t0": 288.485, "t1": 289.465, "txt": "ASÍ QUE SI", "key": ""}, {"t0": 289.465, "t1": 290.885, "txt": "ALGUNA VEZ MANEJAS", "key": "MANEJAS"}, {"t0": 290.885, "t1": 291.975, "txt": "DE NOCHE POR", "key": "NOCHE"}, {"t0": 291.975, "t1": 293.545, "txt": "LA AVENIDA ARCHER,", "key": "AVENIDA"}, {"t0": 293.545, "t1": 294.68, "txt": "Y ALGUIEN TE", "key": "ALGUIEN"}, {"t0": 294.68, "t1": 295.99, "txt": "HACE SEÑAS JUNTO", "key": "SEÑAS"}, {"t0": 295.99, "t1": 297.07, "txt": "A LAS REJAS", "key": "REJAS"}, {"t0": 297.07, "t1": 298.55, "txt": "DEL CEMENTERIO…", "key": "CEMENTERIO"}, {"t0": 298.55, "t1": 299.92, "txt": "¿TÚ PARARÍAS?", "key": "PARARÍAS"}, {"t0": 299.92, "t1": 301.285, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 301.285, "t1": 302.76, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 302.76, "t1": 303.415, "txt": "TERROR.", "key": "TERROR"}], "nota": "«¡Desapareció! Y la puerta del carro nunca se abrió», contó Ralph, un taxista que recogió a una joven rubia en la avenida Archer, cerca del cementerio Resurrection."};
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

  // ---------- T10: Resurrection Mary · salón de baile, avenida Archer, cementerio, bar ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const fria = new THREE.PointLight('#7fb0ff', 0, 3, 2); scene.add(fria);
  const jerry = personaje({ adulto: true, piel: '#f0c4a0', pelo: '#3a2416', ojos: '#3a5a7a', ropa: '#2c3a5a', peinado: 'corto' });
  const mary = personaje({ adulto: true, piel: '#f4dccb', pelo: '#ecd08a', ojos: '#5a7ab0', ropa: '#f4f2ee', peinado: 'largo', liso: true });
  const taxista = personaje({ adulto: true, piel: '#e0b088', pelo: '#2a1a10', ojos: '#2a1a10', ropa: '#6a5a3a', peinado: 'corto', bigote: true });
  const barman = personaje({ adulto: true, piel: '#e9bc98', pelo: '#6a6a6a', ojos: '#3a2a1a', ropa: '#e8e4dc', peinado: 'corto', bigote: true, liso: true });
  const ralph = personaje({ adulto: true, piel: '#e6b48c', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#3a6a4a', peinado: 'corto', lentes: true });
  const poli = personaje({ adulto: true, piel: '#efc29e', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#1a2238', peinado: 'corto', gorra: true, liso: true });
  const crowe = personaje({ adulto: true, piel: '#efc8a8', pelo: '#7a7a7a', ojos: '#3a4a3a', ropa: '#5a3a2a', peinado: 'corto', lentes: true, bigote: true });
  const condu = personaje({ adulto: true, piel: '#d8a880', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#7a2a2a', peinado: 'corto' });
  const bai1 = personaje({ adulto: true, piel: '#e8b890', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#3a3226', peinado: 'corto' });
  const bai2 = personaje({ adulto: true, piel: '#f0c4a0', pelo: '#6a3a1a', ojos: '#3a2a1a', ropa: '#a03a4a', peinado: 'mono', liso: true });
  const bai3 = personaje({ adulto: true, piel: '#e2b48e', pelo: '#1a1a1a', ojos: '#2a1a10', ropa: '#4a4a52', peinado: 'corto', bigote: true });
  const bai4 = personaje({ adulto: true, piel: '#f2c8a6', pelo: '#b07a3a', ojos: '#2a4a3a', ropa: '#3a7a8a', peinado: 'mono', liso: true });
  const todos = [jerry, mary, taxista, barman, ralph, poli, crowe, condu, bai1, bai2, bai3, bai4];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; p.g.traverse(o => { const m = o.material; if (m && m.sheen > 0 && m.sheenColor && m.sheenColor.r > 0.99 && m.sheenColor.g > 0.99) m.sheen = 0.2; }); });
  // falda del vestido blanco de Mary (y de las bailarinas)
  const falda = (p, col) => { const f = new THREE.Mesh(new THREE.CylinderGeometry(p.R * 0.62, p.R * 1.25, 0.75, 32, 1, true), fis({ color: col, roughness: 0.8, sheen: 1, sheenColor: new THREE.Color('#ffffff'), side: THREE.DoubleSide }));
    f.position.y = -p.R * 2.2 - 0.62; f.castShadow = true; p.g.add(f); return f; };
  falda(mary, '#f6f4f0'); falda(bai2, '#a03a4a'); falda(bai4, '#3a7a8a');
  // Mary puede volverse transparente (desaparecer)
  let opMary = 1;
  const fantasma = (a) => { if (Math.abs(a - opMary) < 0.001) return; const cambia = (a < 1) !== (opMary < 1); opMary = a;
    mary.g.traverse(o => { if (!o.material) return; o.material.transparent = a < 1 || o.material.userData.tr === true; if (o.material.userData.op0 === undefined) { o.material.userData.op0 = o.material.opacity; o.material.userData.tr = o.material.transparent && a >= 1; }
      o.material.opacity = o.material.userData.op0 * a; o.material.depthWrite = a > 0.98; if (cambia) o.material.needsUpdate = true; }); };
  mary.g.traverse(o => { if (o.material) { o.material.userData.op0 = o.material.opacity; o.material.userData.tr = o.material.transparent; } });
  const linterna = new THREE.SpotLight('#fff4d8', 0, 12, 0.28, 0.5, 1.5); scene.add(linterna, linterna.target);

  // ---------- autos ----------
  const mkAuto = (col, techoCol, extra) => { const a = new THREE.Group(); scene.add(a); a.visible = false;
    const mc = fis({ color: col, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }), cromo = fis({ color: '#d8d8d8', metalness: 1, roughness: 0.2 });
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.62, 1.8), mc); cuerpo.position.y = 0.72; cuerpo.castShadow = true; a.add(cuerpo);
    const capo = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.4, 24, 1, false, 0, Math.PI), mc); capo.rotation.z = Math.PI / 2; capo.rotation.x = Math.PI / 2; capo.position.set(1.55, 1.03, 0); capo.scale.set(1, 1, 0.35); a.add(capo);
    const techo = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.07, 1.66), fis({ color: techoCol, roughness: 0.35, clearcoat: 1 })); techo.position.set(-0.35, 1.78, 0); a.add(techo); a.userData.techo = techo;
    const vid = fis({ color: '#0a1420', roughness: 0.05, transparent: true, opacity: 0.28, side: THREE.DoubleSide });
    const vs = []; for (const [w, h, x, z, ry] of [[1.9, 0.72, -0.35, 0.84, 0], [1.9, 0.72, -0.35, -0.84, 0], [1.6, 0.72, 0.66, 0, Math.PI / 2], [1.6, 0.72, -1.36, 0, Math.PI / 2]]) {
      const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), vid); v.position.set(x, 1.4, z); v.rotation.y = ry; a.add(v); vs.push(v); }
    a.userData.vidrios = vs;
    const pil = []; for (const [x, z] of [[0.64, 0.8], [0.64, -0.8], [-1.34, 0.8], [-1.34, -0.8], [-0.35, 0.82], [-0.35, -0.82]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.74, 0.07), mc); p.position.set(x, 1.41, z); a.add(p); pil.push(p); }
    a.userData.pilares = pil;
    const asM = fis({ color: '#5a2a1a', roughness: 0.8 });
    for (const x of [0.0, -1.0]) { const as = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 1.5), asM); as.position.set(x, 1.0, 0); a.add(as);
      const re = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.4, 1.5), asM); re.position.set(x - 0.3, 1.2, 0); a.add(re); }
    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.02, 8, 24), fis({ color: '#111' })); volante.position.set(0.45, 1.12, -0.4); volante.rotation.y = Math.PI / 2; volante.rotation.x = 0.4; a.add(volante);
    for (const [x, z] of [[-1.35, 0.86], [1.35, 0.86], [-1.35, -0.86], [1.35, -0.86]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 24), fis({ color: '#111', roughness: 0.8 })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.36, z); a.add(r);
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.25, 16), cromo); t.rotation.x = Math.PI / 2; t.position.set(x, 0.36, z); a.add(t); }
    for (const x of [2.22, -2.22]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 1.86), cromo); p.position.set(x, 0.5, 0); a.add(p); }
    for (const z of [0.6, -0.6]) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff2c0' })); f.position.set(2.2, 0.85, z); a.add(f);
      const tr = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshBasicMaterial({ color: '#ff2020' })); tr.position.set(-2.22, 0.85, z); a.add(tr); }
    const faros = new THREE.SpotLight('#fff0c8', 0, 30, 0.5, 0.5, 1.2); faros.position.set(2.3, 0.85, 0); faros.target.position.set(12, 0, 0); a.add(faros, faros.target); a.userData.faros = faros;
    if (extra) extra(a);
    return a; };
  const auto = mkAuto('#7a2226', '#2a1a1a');
  const taxi = mkAuto('#e8b81a', '#e8b81a', a => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.3), new THREE.MeshBasicMaterial({ map: lienzo(128, 48, (c) => { c.fillStyle = '#fff6c0'; c.fillRect(0, 0, 128, 48); c.fillStyle = '#111'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('TAXI', 64, 36); }) })); c.position.set(-0.35, 1.9, 0); a.add(c); a.userData.cartel = c; });
  const patrulla = mkAuto('#f0f0f2', '#1b2d6a', a => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.6), new THREE.MeshBasicMaterial({ color: '#ff2a2a' })); s.position.set(-0.35, 1.9, 0); a.add(s); a.userData.sirena = s;
    const l = new THREE.PointLight('#ff2a2a', 0, 12, 2); l.position.set(-0.35, 2.3, 0); a.add(l); a.userData.luz = l; });
  const autos = [auto, taxi, patrulla];
  const ponAuto = (a, x, z, ry = 0, techo = true) => { a.visible = true; a.position.set(x, 0, z); a.rotation.set(0, ry, 0); a.userData.techo.visible = techo; a.userData.vidrios.forEach(v => v.visible = techo); a.userData.pilares.forEach(v => v.visible = techo); if (a.userData.cartel) a.userData.cartel.visible = techo; if (a.userData.sirena) a.userData.sirena.visible = techo; };
  // asiento: lado -1 = conductor, +1 = copiloto; fila 0 adelante, 1 atrás. Devuelve posición mundial.
  const asientoA = (a, lado, fila = 0) => { const v = new THREE.Vector3(fila ? -1.05 : -0.02, 1.48, lado * 0.4); return a.localToWorld(v); };
  const carCam = (p, a, lado, fov = 34, ff = 1.45, ss = 0.85) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const f = new THREE.Vector3(Math.cos(a.rotation.y), 0, -Math.sin(a.rotation.y)); const sd = new THREE.Vector3(Math.sin(a.rotation.y), 0, Math.cos(a.rotation.y)).multiplyScalar(lado);
    cam.fov = vert ? fov : fov * 0.8; cam.position.copy(h).addScaledVector(f, ff).addScaledVector(sd, ss).add(new THREE.Vector3(0, 0.08, 0)); cam.lookAt(h.x, h.y - 0.12, h.z);
    llave.position.copy(h).addScaledVector(f, 0.8).addScaledVector(sd, 0.4).add(new THREE.Vector3(0, 0.4, 0)); llave.intensity = 2.2; };
  const sentar = (p, a, lado, fila = 0, giro = 0) => { a.updateMatrixWorld(); const v = asientoA(a, lado, fila); p.g.visible = true; p.g.position.copy(v); p.g.rotation.set(0, a.rotation.y + Math.PI / 2 + giro, 0); };

  // ---------- AVENIDA ARCHER + CEMENTERIO RESURRECTION ----------
  const via = new THREE.Group(); via.position.set(-90, 0, 0); scene.add(via); const V = via.position;
  { const pasto = new THREE.Mesh(new THREE.PlaneGeometry(200, 90), fis({ color: '#1a2418', roughness: 1 })); pasto.rotation.x = -Math.PI / 2; pasto.position.y = 0.01; pasto.receiveShadow = true; via.add(pasto);
    const asf = lienzo(512, 64, (c, w, h) => { c.fillStyle = '#2a2b2e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(255,255,255,${rnd() * 0.06})`; c.fillRect(rnd() * w, rnd() * h, 2, 2); }
      c.fillStyle = '#d8c060'; for (let x = 0; x < w; x += 64) c.fillRect(x, h / 2 - 2, 36, 4); });
    asf.wrapS = THREE.RepeatWrapping; asf.repeat.set(25, 1);
    const ruta = new THREE.Mesh(new THREE.PlaneGeometry(200, 7), fis({ map: asf, roughness: 0.7 })); ruta.rotation.x = -Math.PI / 2; ruta.position.set(0, 0.03, 2.5); ruta.receiveShadow = true; via.add(ruta);
    const piedra = lienzo(512, 256, (c, w, h) => { c.fillStyle = '#5a564e'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = -40; x < w; x += 80) { const l = 70 + rnd() * 40; c.fillStyle = `rgb(${l},${l * 0.96},${l * 0.9})`; c.fillRect(x + (y / 32 % 2) * 40 + 2, y + 2, 76, 28); } });
    piedra.wrapS = THREE.RepeatWrapping; piedra.repeat.set(4, 1);
    for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(30, 1.6, 0.5), fis({ map: piedra, roughness: 0.9 })); m.position.set(s * 17.2, 0.8, -2.2); m.castShadow = true; m.receiveShadow = true; via.add(m);
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.0, 0.8), fis({ map: piedra, roughness: 0.9 })); col.position.set(s * 2.4, 1.5, -2.2); col.castShadow = true; via.add(col);
      const bola = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), fis({ color: '#6a665e', roughness: 0.9 })); bola.position.set(s * 2.4, 3.3, -2.2); via.add(bola); }
    // reja de hierro (dos hojas) con arco y letrero
    const hierro = fis({ color: '#141414', metalness: 0.7, roughness: 0.45 });
    const reja = new THREE.Group(); reja.position.set(0, 0, -2.2); via.add(reja);
    for (let x = -1.95; x <= 1.96; x += 0.15) { if (Math.abs(x - 0.45) < 0.01 || Math.abs(x - 0.6) < 0.01) continue; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.5, 8), hierro); b.position.set(x, 1.25, 0); reja.add(b);
      const pu = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 8), hierro); pu.position.set(x, 2.55, 0); reja.add(pu); }
    for (const y of [0.25, 1.2, 2.3]) { const h = new THREE.Mesh(new THREE.BoxGeometry(3.95, 0.05, 0.05), hierro); h.position.set(0, y, 0); reja.add(h); }
    const arco = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.05, 8, 40, Math.PI), hierro); arco.position.set(0, 2.6, 0); arco.scale.y = 0.35; reja.add(arco);
    const letrero = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.36), new THREE.MeshBasicMaterial({ transparent: true, map: lienzo(512, 72, (c, w, h) => { c.fillStyle = '#d8d0b8'; c.font = 'bold 52px serif'; c.textAlign = 'center'; c.fillText('RESURRECTION', w / 2, 56); }) }));
    letrero.position.set(0, 2.95, 0.02); reja.add(letrero);
    // dos barrotes normales / doblados (1976)
    const barN = new THREE.Group(), barD = new THREE.Group(); reja.add(barN, barD);
    for (const x of [0.45, 0.6]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.5, 8), hierro); b.position.set(x, 1.25, 0); barN.add(b);
      const cur = new THREE.CatmullRomCurve3([new THREE.Vector3(x, 0, 0), new THREE.Vector3(x, 0.8, 0), new THREE.Vector3(x + (x < 0.5 ? -0.12 : 0.12), 1.25, 0.18), new THREE.Vector3(x, 1.7, 0), new THREE.Vector3(x, 2.5, 0)]);
      barD.add(new THREE.Mesh(new THREE.TubeGeometry(cur, 40, 0.022, 8), hierro)); }
    const texMano = lienzo(128, 160, (c, w, h) => { c.fillStyle = 'rgba(230,240,255,0.95)'; c.shadowColor = '#bcd8ff'; c.shadowBlur = 14; c.beginPath(); c.ellipse(64, 112, 28, 34, 0, 0, 7); c.fill();
      for (const [x, y, r, l] of [[42, 58, 0.18, 30], [56, 50, 0.06, 34], [70, 50, -0.04, 34], [84, 58, -0.14, 30], [98, 96, -0.9, 24]]) { c.save(); c.translate(x, y); c.rotate(r); c.beginPath(); c.ellipse(0, 0, 7, l, 0, 0, 7); c.fill(); c.restore(); } });
    const manos = new THREE.Group(); reja.add(manos);
    for (const [x, y, s] of [[0.42, 1.32, -1], [0.63, 1.3, 1]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.14), new THREE.MeshBasicMaterial({ map: texMano, transparent: true, depthWrite: false, toneMapped: false })); m.position.set(x, y, 0.2); m.scale.x = s; manos.add(m); }
    via.userData = { reja, barN, barD, manos };
    const candado = new THREE.Group(); candado.position.set(0, 1.12, 0.06); reja.add(candado);
    { const cu = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 0.05), fis({ color: '#8a7a4a', metalness: 0.9, roughness: 0.35 })); candado.add(cu);
      const ar = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 20, Math.PI), fis({ color: '#aaa', metalness: 1, roughness: 0.2 })); ar.position.y = 0.065; candado.add(ar);
      const cad = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 30), fis({ color: '#777', metalness: 1, roughness: 0.3 })); cad.scale.y = 0.4; cad.position.y = 0.06; candado.add(cad); }
    // lápidas y cruces
    const mLap = fis({ color: '#8a877e', roughness: 0.95 });
    for (let i = 0; i < 70; i++) { const x = -15 + rnd() * 30, z = -4.5 - rnd() * 18; if (Math.abs(x) < 1.6 && z > -9) continue; const lp = new THREE.Group(); lp.position.set(x, 0, z); lp.rotation.y = (rnd() - 0.5) * 0.3; via.add(lp);
      if (i % 4 === 0) { const a1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.12), mLap); a1.position.y = 0.55; lp.add(a1); const a2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.12), mLap); a2.position.y = 0.8; lp.add(a2); }
      else { const h = 0.6 + rnd() * 0.5; const c = new THREE.Mesh(new THREE.BoxGeometry(0.55, h, 0.14), mLap); c.position.y = h / 2; c.castShadow = true; lp.add(c); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.14, 20, 1, false, 0, Math.PI), mLap); t.rotation.set(Math.PI / 2, Math.PI / 2, 0); t.rotation.order = 'YXZ'; t.position.y = h; t.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); lp.add(t); } }
    // árboles secos y postes a lo largo de la avenida
    const mTr = fis({ color: '#2a2018', roughness: 1 }), mHo = fis({ color: '#16220f', roughness: 1 });
    for (let x = -95; x < 95; x += 7) { for (const z of [-8 - rnd() * 6, 10 + rnd() * 8]) { if (Math.abs(x) < 16 && z < 0) continue; const tr = new THREE.Group(); tr.position.set(x + rnd() * 3, 0, z); via.add(tr);
        const tt = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 3, 8), mTr); tt.position.y = 1.5; tr.add(tt); const co = new THREE.Mesh(new THREE.SphereGeometry(1.5 + rnd(), 12, 10), mHo); co.position.y = 3.6; co.scale.y = 1.2; tr.add(co); }
      if (Math.round(x) % 14 === 0) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 6, 8), fis({ color: '#3a2c20', roughness: 1 })); p.position.set(x, 3, 6.6); via.add(p);
        const tv = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.4), fis({ color: '#3a2c20' })); tv.position.set(x, 5.6, 6.6); via.add(tv); } }
    // farol junto a la reja
    const pf = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 4.2), fis({ color: '#1e2226', metalness: 0.6, roughness: 0.5 })); pf.position.set(4.5, 2.1, -1.2); via.add(pf);
    const ff = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); ff.position.set(4.5, 4.2, -1.2); via.add(ff);
    const farol = new THREE.SpotLight('#ffbf80', 45, 14, 0.8, 0.6, 1.4); farol.position.set(V.x + 4.5, 4.1, -1.2); farol.target.position.set(V.x + 1, 0, 0); farol.castShadow = true; scene.add(farol, farol.target);
    const lunaV = new THREE.DirectionalLight('#8fa8e8', 1.8); lunaV.position.set(V.x - 10, 14, 12); lunaV.target.position.set(V.x, 0, -4); scene.add(lunaV, lunaV.target);
    const cielo = new THREE.Mesh(new THREE.CylinderGeometry(80, 80, 60, 48, 1, true), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: lienzo(1024, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#03060f'); gr.addColorStop(0.75, '#16223e'); gr.addColorStop(1, '#2a3554'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff'; for (let i = 0; i < 300; i++) c.fillRect(rnd() * w, rnd() * h * 0.7, 1, 1); c.fillStyle = '#eef2ff'; c.shadowColor = '#cfe0ff'; c.shadowBlur = 20; c.beginPath(); c.arc(w * 0.25, 70, 12, 0, 7); c.fill(); }) }));
    cielo.position.y = 20; via.add(cielo);
    // niebla baja
    const texNie = lienzo(128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(200,210,235,0.35)'); g.addColorStop(1, 'rgba(200,210,235,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
    const nieblas = []; for (let i = 0; i < 26; i++) { const n = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.2), new THREE.MeshBasicMaterial({ map: texNie, transparent: true, depthWrite: false, opacity: 0.8 })); n.position.set(-14 + rnd() * 28, 0.6 + rnd() * 0.5, -3 - rnd() * 16); n.userData.x0 = n.position.x; n.userData.f = rnd() * 6; via.add(n); nieblas.push(n); }
    via.userData.nieblas = nieblas;
    // bar frente al cementerio
    const bar = new THREE.Group(); bar.position.set(9, 0, 9); bar.rotation.y = Math.PI; via.add(bar);
    { const f = new THREE.Mesh(new THREE.BoxGeometry(7, 3.4, 5), fis({ color: '#4a3a30', roughness: 0.9 })); f.position.set(0, 1.7, -2.5); bar.add(f);
      const ve = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), new THREE.MeshBasicMaterial({ color: '#ffb060' })); ve.position.set(-1.6, 1.5, 0.01); bar.add(ve);
      const ne = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.6), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, map: lienzo(256, 96, (c, w, h) => { c.shadowColor = '#ff3060'; c.shadowBlur = 16; c.strokeStyle = '#ff6a90'; c.lineWidth = 6; c.font = 'bold 70px sans-serif'; c.textAlign = 'center'; c.strokeText('BAR', w / 2, 74); }) }));
      ne.position.set(1.2, 2.6, 0.02); bar.add(ne); const lb = new THREE.PointLight('#ff6080', 4, 6, 2); lb.position.set(1.2, 2.4, 0.8); bar.add(lb); }
  }

  // ---------- SALÓN DE BAILE LIBERTY GROVE ----------
  const salon = new THREE.Group(); salon.position.set(0, 0, 70); scene.add(salon); const SA = salon.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), fis({ map: madera, roughness: 0.25, clearcoat: 0.8 })); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; salon.add(p);
    const mp = fis({ color: '#5a1a22', roughness: 0.85 });
    const pf = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), mp); pf.position.set(0, 3, -5); salon.add(pf);
    for (const s of [-1, 1]) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), mp); pl.position.set(s * 7, 3, 2); pl.rotation.y = -s * Math.PI / 2; salon.add(pl); }
    const pt = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), mp); pt.position.set(0, 3, 9); pt.rotation.y = Math.PI; salon.add(pt);
    const ins = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.66), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, map: lienzo(512, 100, (c, w, h) => { c.shadowColor = '#ffcc60'; c.shadowBlur = 18; c.fillStyle = '#ffe2a0'; c.font = 'bold 70px serif'; c.textAlign = 'center'; c.fillText('LIBERTY GROVE', w / 2, 75); }) }));
    ins.position.set(0, 4.3, -4.95); salon.add(ins);
    const esc = new THREE.Mesh(new THREE.BoxGeometry(6, 0.5, 2), fis({ color: '#3a2216', roughness: 0.6 })); esc.position.set(0, 0.25, -4); salon.add(esc);
    const piano = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 0.6), fis({ color: '#0a0a0a', roughness: 0.2, clearcoat: 1 })); piano.position.set(-1.6, 1.1, -4.3); salon.add(piano);
    const bombo = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 24), fis({ color: '#d8c8a0' })); bombo.rotation.x = Math.PI / 2; bombo.position.set(1.5, 0.95, -4.2); salon.add(bombo);
    const focos = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 14; j++) { const x = -6.5 + j; const z = -3 + i * 2.6; const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: ['#ffd070', '#ff8070', '#80d0ff', '#ffe0a0'][(i + j) % 4], toneMapped: false })); b.position.set(x, 4.2 - Math.sin(j / 13 * Math.PI) * 0.6, z); salon.add(b); focos.push(b); }
    for (const [x, z, c] of [[-3, -1, '#ffb070'], [3, 1, '#ff8a90'], [0, 4, '#ffd8a0']]) { const l = new THREE.PointLight(c, 7, 10, 2); l.position.set(x, 3.6, z); salon.add(l); }
    const sp = new THREE.SpotLight('#fff0d0', 40, 14, 0.4, 0.6, 1.3); sp.position.set(SA.x, 5.5, SA.z + 2); sp.target.position.set(SA.x, 0, SA.z); sp.castShadow = true; scene.add(sp, sp.target); salon.userData.sp = sp; }

  // ---------- BAR (interior, 1973) ----------
  const bari = new THREE.Group(); bari.position.set(0, 0, -70); scene.add(bari); const BA = bari.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), fis({ color: '#3a2a20', roughness: 0.8 })); p.rotation.x = -Math.PI / 2; bari.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), fis({ color: '#4a5a4a', roughness: 0.9 })); pa.position.set(0, 2.5, -2.5); bari.add(pa);
    const mos = new THREE.Mesh(new THREE.BoxGeometry(5, 1.1, 0.7), matMadera); mos.position.set(0, 0.55, -0.6); bari.add(mos);
    const tope = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.06, 0.85), fis({ color: '#2a1408', roughness: 0.2, clearcoat: 1 })); tope.position.set(0, 1.12, -0.6); bari.add(tope);
    for (const y of [1.6, 2.2]) { const est = new THREE.Mesh(new THREE.BoxGeometry(4, 0.05, 0.3), matMadera); est.position.set(0, y, -2.35); bari.add(est);
      for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.3, 10), fis({ color: ['#3a6a2a', '#7a3a1a', '#c8a050', '#2a4a6a'][i % 4], transmission: 0.3, roughness: 0.1 })); b.position.set(-1.8 + i * 0.27, y + 0.17, -2.3); bari.add(b); } }
    const ne = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.45), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, map: lienzo(256, 96, (c, w, h) => { c.shadowColor = '#40a0ff'; c.shadowBlur = 16; c.strokeStyle = '#80c8ff'; c.lineWidth = 6; c.font = 'bold 64px sans-serif'; c.textAlign = 'center'; c.strokeText('BEER', w / 2, 70); }) }));
    ne.position.set(1.6, 3.0, -2.48); bari.add(ne);
    const l1 = new THREE.PointLight('#ffc080', 6, 8, 2); l1.position.set(-0.5, 2.8, 0.5); bari.add(l1); const l2 = new THREE.PointLight('#60a0ff', 2, 5, 2); l2.position.set(1.6, 2.8, -1.8); bari.add(l2); }

  // ---------- OFICINA del investigador ----------
  const ofi = new THREE.Group(); ofi.position.set(40, 0, -70); scene.add(ofi); const OF = ofi.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#3a3430', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; ofi.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#6a5a48', roughness: 0.9 })); pa.position.set(0, 2.5, -2); ofi.add(pa);
    const tab = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.6), fis({ color: '#a08060', roughness: 1 })); tab.position.set(0, 2.0, -1.98); ofi.add(tab);
    for (let i = 0; i < 36; i++) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.2), fis({ color: i % 5 ? '#f4f1e8' : '#f0e0a0' })); h.position.set(-1.3 + (i % 9) * 0.32 + (rnd() - 0.5) * 0.05, 2.6 - Math.floor(i / 9) * 0.36, -1.96); h.rotation.z = (rnd() - 0.5) * 0.2; ofi.add(h); }
    const esc = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.9), matMadera); esc.position.set(0, 0.75, 0); ofi.add(esc);
    for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.01, 0.3), fis({ color: '#f4f1e8' })); h.position.set(-0.5 + (i % 3) * 0.04, 0.79 + i * 0.012, -0.1 + rnd() * 0.05); h.rotation.y = rnd() * 0.4; ofi.add(h); }
    const lamp = new THREE.PointLight('#ffd8a0', 5, 5, 2); lamp.position.set(0.6, 1.5, 0.3); ofi.add(lamp); }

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
  const notaHTML = (txt) => `<div style="position:absolute;left:10%;right:10%;top:27%;background:#ece6d6;padding:${k3 * 24}px;transform:rotate(-2deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:serif;color:#1a1a1a;line-height:1.25"><div style="font-family:Osw;font-weight:700;font-size:${k3 * 40}px;border-bottom:3px solid #1a1a1a;text-align:center;letter-spacing:2px">CHICAGO</div>` +
    `<div style="font-family:Osw;font-weight:700;font-size:${k3 * 30}px;margin:10px 0 6px">TAXISTA: «LA JOVEN DESAPARECIÓ DE MI AUTO»</div><div style="font-size:${k3 * 24}px">${txt}</div></div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.enojo((miedo + Math.sin(t * 6) * 0.03) * 0.95); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const brazosAbajo = (p) => p.brazos.forEach((b, j) => { b.rotation.set(0, 0, (j ? 1 : -1) * 0.25); });
  // pareja bailando alrededor de un centro (x, z)
  const bailar = (a, b, x, z, t, fase = 0, r = 0.42) => { const an = t * 0.9 + fase; const ca = Math.cos(an), sa = Math.sin(an);
    pon(a, x + ca * r, 1.62 + Math.abs(Math.sin(t * 4 + fase)) * 0.03, z + sa * r, Math.atan2(-ca, -sa)); pon(b, x - ca * r, 1.62 + Math.abs(Math.sin(t * 4 + fase + 1)) * 0.03, z - sa * r, Math.atan2(ca, sa));
    a.brazos[0].rotation.set(-1.2, 0, -0.5); a.brazos[1].rotation.set(-0.9, 0, 0.3); b.brazos[0].rotation.set(-1.2, 0, 0.5); b.brazos[1].rotation.set(-0.9, 0, -0.3); };
  const salaModo = (s) => { dorm.visible = s === 'dorm'; sala.visible = s === 'sala'; };
  const U = via.userData;

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; fria.intensity = 0; linterna.intensity = 0; luzPasillo.intensity = 0;
    salaModo('x'); autos.forEach(a => { a.visible = false; a.userData.faros.intensity = 0; }); patrulla.userData.luz.intensity = 0;
    U.barN.visible = true; U.barD.visible = false; U.manos.visible = false; fantasma(1); todos.forEach(brazosAbajo);
    U.nieblas.forEach(n => { n.position.x = n.userData.x0 + Math.sin(t * 0.15 + n.userData.f) * 1.5; n.lookAt(cam.position.x, n.position.y + V.y, cam.position.z); });
    const G = new THREE.Vector3(V.x, 0, V.z - 2.2);   // centro de la reja
    switch (sh.n) {
      case 'gancho': case 'quien': case 'nombre': case 'mirada': { mostrar(mary); pon(mary, G.x + 0.4, 1.66, G.z - 2.5, 0);
        expre(mary, t, 0, { miedo: 0.15, mirar: [0, 0.05] }); fria.intensity = 2; fria.position.set(G.x + 0.4, 1.3, G.z - 1.3); if (sh.n !== 'mirada') fantasma(0.88 + Math.sin(t * 3) * 0.06);
        if (sh.n === 'mirada') { caraCam(mary, 1.85 - k * 0.3, 0.1, 30); llave.intensity = 1.2; llave.color.set('#9fc0ff'); }
        else { llave.color.set('#bcd0ff'); cam.fov = vert ? 44 : 34; const z0 = sh.n === 'quien' ? 6 : 8; cam.position.set(G.x + 0.8 - k * 0.3, 1.5, G.z + z0 - k * 2.5); cam.lookAt(G.x + 0.3, 1.4, G.z - 2); }
        break; }
      case 'auto_reja': case 'final': case 'rejas_pov': { ponAuto(auto, sh.n === 'rejas_pov' ? V.x - 10 + k * 7 : V.x - 1.5, V.z + 1.4); auto.userData.faros.intensity = 60;
        if (sh.n === 'final') { mostrar(mary); pon(mary, G.x - 1.2, 1.66, G.z + 0.9, -0.9); expre(mary, t, 0, { miedo: 0.1 }); mary.brazos[1].rotation.set(-2.4 + Math.sin(t * 3) * 0.3, 0, 0.3); fantasma(0.9);
          cam.fov = vert ? 46 : 36; cam.position.set(V.x - 12 + k * 6, 1.5, V.z + 1.4); cam.lookAt(G.x - 1, 1.3, G.z + 0.5); auto.visible = false; }
        else if (sh.n === 'rejas_pov') { mostrar(); cam.fov = vert ? 50 : 40; cam.position.set(auto.position.x + 0.6, 1.45, V.z + 1.2); cam.lookAt(G.x, 1.4, G.z); auto.visible = false; }
        else { mostrar(); cam.fov = vert ? 50 : 40; cam.position.set(V.x + 6 - k * 1.5, 2.2, V.z + 9); cam.lookAt(V.x - 0.5, 1.2, V.z - 1); }
        break; }
      case 'salon': case 'baile': case 'fin_musica': case 'jerry_cuenta': {
        const fin = sh.n === 'fin_musica' || sh.n === 'jerry_cuenta'; mostrar(jerry, mary, ...(fin ? [] : [bai1, bai2, bai3, bai4]));
        if (!fin) { bailar(jerry, mary, SA.x, SA.z + 0.5, t); bailar(bai1, bai2, SA.x - 2.6, SA.z - 1.0, t, 2); bailar(bai3, bai4, SA.x + 2.5, SA.z + 1.6, t, 4); }
        else { pon(jerry, SA.x - 0.5, 1.62, SA.z + 1, 0.5); pon(mary, SA.x + 0.5, 1.66, SA.z + 1, -0.5); }
        [jerry, mary, bai1, bai2, bai3, bai4].forEach((p, i) => expre(p, t, 0, { miedo: 0.1, mirar: [0, 0], fase: i }));
        if (sh.n === 'salon') { cam.fov = vert ? 54 : 44; cam.position.set(SA.x + 2 - k * 3, 2.6, SA.z + 7.5); cam.lookAt(SA.x, 1.8, SA.z - 1); }
        else if (sh.n === 'baile') { cam.fov = vert ? 40 : 32; const a = t * 0.2; cam.position.set(SA.x + Math.sin(a) * 3.2, 1.8, SA.z + 0.5 + Math.cos(a) * 3.2); cam.lookAt(SA.x, 1.4, SA.z + 0.5); }
        else if (sh.n === 'manos') { const h = mary.brazos[0].children[1].getWorldPosition(new THREE.Vector3()); cam.fov = vert ? 30 : 24; cam.position.set(h.x + 0.8, h.y + 0.25, h.z + 0.9); cam.lookAt(h.x, h.y, h.z); fria.intensity = 1.5; fria.position.set(h.x, h.y + 0.3, h.z + 0.3); }
        else if (sh.n === 'mary_intro') { mary.g.rotation.y += 0; expre(mary, t, 0, { miedo: 0.05, mirar: [0.1, 0] }); caraCam(mary, 1.9 - k * 0.2, 0.3, 30); }
        else if (sh.n === 'jerry_raro') { expre(jerry, t, 0, { miedo: 0.8, mirar: [0, -0.3] }); caraCam(jerry, 1.85, 0.3, 30); }
        else if (sh.n === 'jerry_cuenta') { mostrar(jerry); pon(jerry, SA.x, 1.62, SA.z + 2, 0); expre(jerry, t, 0, { miedo: 0.7, mirar: [0.3, 0] }); caraCam(jerry, 1.85, 0.35, 30); }
        else { cam.fov = vert ? 40 : 32; cam.position.set(SA.x + 0.2, 1.7, SA.z + 4.5 - k * 0.6); cam.lookAt(SA.x, 1.4, SA.z + 1); }
        break; }
      case 'jerry_manos': case 'mary_manos': case 'mary_pide': case 'mary_intro': case 'jerry_raro': case 'manos': {
        if (sh.n === 'mary_intro' || sh.n === 'jerry_raro') { mostrar(jerry, mary, bai1, bai2); bailar(bai1, bai2, SA.x - 1.5, SA.z - 1.5, t, 2); expre(bai1, t, 0, { miedo: 0.1 }); expre(bai2, t, 0, { miedo: 0.1, fase: 2 }); }
        else mostrar(jerry, mary); pon(jerry, SA.x - 0.55, 1.62, SA.z + 1, 0.45); pon(mary, SA.x + 0.55, 1.66, SA.z + 1, -0.45);
        jerry.brazos[1].rotation.set(-1.0, 0, 0.4); mary.brazos[0].rotation.set(-1.0, 0, -0.4);
        expre(jerry, t, 0, { miedo: sh.n === 'jerry_raro' ? 0.9 : 0.5, mirar: [0.4, 0], spk: 'J' }); expre(mary, t, 0, { miedo: 0.05, mirar: [-0.3, 0.05], spk: 'M', fase: 1 });
        if (sh.n === 'jerry_raro') { caraCam(jerry, 1.85, -0.3, 30); break; }
        if (sh.n === 'manos') { pon(jerry, SA.x - 0.3, 1.62, SA.z + 1, 0.6); pon(mary, SA.x + 0.3, 1.66, SA.z + 1, -0.6); mary.g.updateMatrixWorld(true); jerry.brazos[1].rotation.set(-1.1, 0, 0.75); mary.brazos[0].rotation.set(-1.1, 0, -0.75); const h = mary.brazos[0].children[1].getWorldPosition(new THREE.Vector3()); cam.fov = vert ? 40 : 30; cam.position.set(SA.x, 1.35, SA.z + 3.0 - k * 0.3); cam.lookAt(SA.x, 1.15, SA.z + 1.1); fria.intensity = 2.5; fria.position.set(h.x, h.y + 0.3, h.z + 0.4); break; } if (sh.n === 'mary_intro') { caraCam(mary, 2.0 - k * 0.2, 0.3, 30); break; }
        caraCam(sh.n === 'jerry_manos' ? jerry : mary, 1.9, sh.n === 'jerry_manos' ? -0.35 : 0.35, 30); break; }
      case 'auto_ext': case 'auto_alto': case 'conductores': { const x = V.x - 70 + ti * 4.5 + (sh.n === 'auto_alto' ? 20 : 0); ponAuto(auto, x, V.z + 1.4); auto.userData.faros.intensity = 70; mostrar();
        if (sh.n !== 'conductores') { sentar(jerry, auto, -1); sentar(mary, auto, 1); } else sentar(condu, auto, -1);
        auto.position.y = Math.sin(t * 9) * 0.01;
        if (sh.n === 'auto_alto') { cam.fov = vert ? 55 : 45; cam.position.set(x - 6, 9, V.z + 12); cam.lookAt(x + 4, 0, V.z - 2); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(x + 7, 1.2, V.z + 6.5); cam.lookAt(x + 0.5, 1.0, V.z + 1.4); }
        break; }
      case 'interior': case 'mary_ventana': case 'mary_grita': case 'jerry_aqui': case 'mary_mira': case 'mary_baja': { const anda = sh.n === 'interior' || sh.n === 'mary_ventana';
        const x = anda ? V.x - 40 + ti * 4.5 : V.x - 1.5; ponAuto(auto, x, V.z + 1.4, 0, false); auto.userData.faros.intensity = 60; mostrar(); sentar(jerry, auto, -1); sentar(mary, auto, 1);
        jerry.brazos.forEach(b => b.rotation.set(-1.25, 0, 0));
        const voltea = sh.n === 'mary_mira' || sh.n === 'mary_baja' ? -0.6 : sh.n === 'mary_grita' ? -0.2 : 0; mary.g.rotation.y += voltea; if (sh.n === 'jerry_aqui') jerry.g.rotation.y += 0.5;
        expre(jerry, t, 0, { miedo: sh.n === 'jerry_aqui' ? 0.8 : 0.3, mirar: [sh.n === 'interior' ? 0 : 0.5, 0], spk: 'J' });
        expre(mary, t, 0, { miedo: sh.n === 'mary_grita' ? 1 : 0.05, mirar: sh.n === 'mary_ventana' || sh.n === 'interior' ? [0.8, 0] : [-0.4, 0], spk: 'M', fase: 1 });
        
        if (sh.n === 'interior') { cam.fov = vert ? 52 : 42; const p = auto.localToWorld(new THREE.Vector3(2.5, 1.62, 0)); cam.position.copy(p); cam.lookAt(auto.localToWorld(new THREE.Vector3(-0.4, 1.1, 0))); llave.position.copy(auto.localToWorld(new THREE.Vector3(1.2, 1.8, 0))); llave.intensity = 1.6; }
        else if (sh.n === 'mary_baja') { carCam(mary, auto, 1, 30); llave.intensity = 0.6; fria.intensity = 2.5; fria.position.copy(mary.g.position).add(new THREE.Vector3(0.4, -0.5, 0)); }
        else if (sh.n === 'jerry_aqui') carCam(jerry, auto, -1); else carCam(mary, auto, 1);
        break; }
      case 'auto_frena': { ponAuto(auto, V.x - 1.5 - Math.max(0, 1 - ti * 0.8) * 4, V.z + 1.4); auto.userData.faros.intensity = 60; mostrar(); sentar(jerry, auto, -1); sentar(mary, auto, 1);
        auto.rotation.z = -Math.max(0, 0.03 - ti * 0.02); cam.fov = vert ? 46 : 36; cam.position.set(V.x + 4, 1.3, V.z + 7); cam.lookAt(V.x - 1.5, 1.0, V.z + 1); break; }
      case 'corre': case 'desaparece': { ponAuto(auto, V.x - 2.5, V.z + 4.2); auto.userData.faros.intensity = 60; mostrar(mary, jerry); sentar(jerry, auto, -1); expre(jerry, t, 0, { miedo: 1, mirar: [0.5, 0.1] }); jerry.abrir(0.4);
        const kk = sh.n === 'corre' ? k : 1; pon(mary, V.x + 0.3 + kk * 0.1, 1.66 + Math.abs(Math.sin(t * 8)) * 0.05 * (sh.n === 'corre'), V.z + 5.2 - kk * 6.6, Math.PI);
        mary.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 8 + j * 3) * 0.6); expre(mary, t, 0, { miedo: 0.1 });
        if (sh.n === 'desaparece') { const a = Math.max(0, 1 - ti / 2.2); const fl = ti < 2.2 && Math.sin(ti * 40) > 0.3 ? 0.4 : 1; fantasma(a * fl); mary.g.visible = a > 0.02; if (ti > 2.0 && ti < 2.4) extra = golpe('¡SE ESFUMÓ!'); fria.intensity = 3 * a; fria.position.set(G.x + 0.4, 1.5, G.z + 1); }
        cam.fov = vert ? 46 : 36; cam.position.set(V.x + 4.5, 1.6, V.z + 7.5); cam.lookAt(V.x - 0.3, 1.2, V.z + 0.8); break; }
      case 'jerry_rejas': case 'candado': case 'jerry_nadie': case 'cem_vacio': { ponAuto(auto, V.x - 2.5, V.z + 4.2); auto.userData.faros.intensity = 60; mostrar(jerry);
        pon(jerry, G.x + 0.2 + (sh.n === 'jerry_rejas' ? (1 - k) * -1.5 : 0), 1.62, G.z + 0.7 + (sh.n === 'jerry_rejas' ? (1 - k) * 2.5 : 0), Math.PI + Math.sin(t * 0.8) * 0.5);
        expre(jerry, t, 0, { miedo: 1, mirar: [Math.sin(t * 1.3) * 0.7, 0] }); jerry.brazos[1].rotation.set(-1.4, 0, 0.2);
        if (sh.n === 'candado') { cam.fov = vert ? 26 : 20; cam.position.set(G.x + 0.25, 1.2, G.z + 0.9 - k * 0.2); cam.lookAt(G.x, 1.12, G.z); jerry.g.visible = false; llave.intensity = 1.5; llave.position.set(G.x + 0.3, 1.5, G.z + 0.8); }
        else if (sh.n === 'jerry_nadie') { jerry.g.rotation.y = Math.sin(t * 0.8) * 0.6; caraCam(jerry, 1.85, 0.3, 30); }
        else if (sh.n === 'cem_vacio') { jerry.g.visible = false; cam.fov = vert ? 50 : 40; cam.position.set(G.x - 1 + k, 2.4 + k * 0.5, G.z - 5); cam.lookAt(G.x, 1.0, G.z + 4); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(G.x + 1.0, 1.8, G.z + 7.5); cam.lookAt((jerry.g.position.x + G.x) / 2, 1.3, (jerry.g.position.z + G.z) / 2); }
        break; }
      case 'taxi_ext': case 'taxi_reja': { const x = sh.n === 'taxi_reja' ? V.x - 14 + ti * 4 : V.x - 60 + ti * 5; ponAuto(taxi, x, V.z + 3.6, 0); taxi.userData.faros.intensity = 70; mostrar(); sentar(ralph, taxi, -1);
        if (sh.n === 'taxi_reja') { sentar(mary, taxi, 1, 1); fantasma(0.95); cam.fov = vert ? 48 : 38; cam.position.set(G.x + 6, 1.4, V.z + 0.3); cam.lookAt(x, 1.2, V.z + 3.6); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(x + 8, 1.3, V.z + 9); cam.lookAt(x, 1.0, V.z + 3.6); }
        break; }
      case 'bar_ext': { ponAuto(taxi, V.x + 4, V.z + 6.2, Math.PI); mostrar(); cam.fov = vert ? 50 : 40; cam.position.set(V.x + 2 + k, 1.6, V.z - 0.5); cam.lookAt(V.x + 8, 1.6, V.z + 9); break; }
      case 'bar': case 'taxista_pregunta': case 'barman_responde': { mostrar(taxista, barman); pon(taxista, BA.x - 0.5, 1.62, BA.z + 0.5, Math.PI - 0.5); pon(barman, BA.x + 0.3, 1.62, BA.z - 1.4, 0.2);
        expre(taxista, t, 0, { miedo: 0.6, mirar: [-0.3, 0], spk: 'T' }); expre(barman, t, 0, { miedo: 0.2, mirar: [0.3, 0], spk: 'B', fase: 1 }); barman.enojo(-0.3); barman.brazos[1].rotation.set(-0.9, 0, 0);
        if (sh.n === 'bar') { cam.fov = vert ? 46 : 36; cam.position.set(BA.x + 1.2 - k * 0.5, 1.8, BA.z + 3.6); cam.lookAt(BA.x - 0.4, 1.4, BA.z - 0.4); }
        else caraCam(sh.n === 'taxista_pregunta' ? taxista : barman, 1.85, 0.35, 30);
        break; }
      case 'ralph': case 'taxi_int': case 'mary_atras': case 'ralph_voltea': case 'asiento_vacio': case 'ralph_habla': {
        const x = V.x - 30 + ti * 4.5; ponAuto(taxi, x, V.z + 3.6, 0, false); taxi.userData.faros.intensity = 60; mostrar(ralph, mary); sentar(ralph, taxi, -1); sentar(mary, taxi, 1, 1);
        ralph.brazos.forEach(b => b.rotation.set(-1.25, 0, 0)); const vacio = sh.n === 'asiento_vacio' || sh.n === 'ralph_habla'; mary.g.visible = !vacio && sh.n !== 'ralph'; if (sh.n === 'taxi_int') fantasma(0.92);
        if (sh.n === 'ralph_voltea' || sh.n === 'ralph_habla') ralph.g.rotation.y += 0.9 * Math.min(1, ti * 2);
        expre(ralph, t, 0, { miedo: sh.n === 'ralph' || sh.n === 'taxi_int' ? 0.2 : 1, mirar: [sh.n === 'ralph_voltea' ? 0.6 : 0, 0], spk: 'R' }); if (sh.n === 'ralph_habla') ralph.abrir(Math.max(0.35, habla('R', t)));
        expre(mary, t, 0, { miedo: 0.6, mirar: [0, 0], spk: 'M', fase: 1 });
        if (sh.n === 'taxi_int') { cam.fov = vert ? 54 : 44; const p = taxi.localToWorld(new THREE.Vector3(2.7, 2.2, 0)); cam.position.copy(p); cam.lookAt(taxi.localToWorld(new THREE.Vector3(-0.7, 1.2, 0.1))); llave.intensity = 1.6; llave.position.copy(taxi.localToWorld(new THREE.Vector3(1.2, 1.8, 0))); }
        else if (sh.n === 'asiento_vacio') { cam.fov = vert ? 44 : 34; const p = taxi.localToWorld(new THREE.Vector3(0.4, 2.0, 0.2)); cam.position.copy(p); cam.lookAt(taxi.localToWorld(new THREE.Vector3(-1.1, 1.0, 0.4))); llave.intensity = 3.5; llave.position.copy(taxi.localToWorld(new THREE.Vector3(-0.5, 1.9, 0.4))); fria.intensity = 3; fria.position.copy(taxi.localToWorld(new THREE.Vector3(-1.0, 1.4, 0.4))); if (ti < 0.4) extra = golpe('¡VACÍO!'); }
        else if (sh.n === 'mary_atras') { carCam(mary, taxi, 1, 38, 1.0, 1.25); fria.intensity = 2; fria.position.copy(mary.g.position).add(new THREE.Vector3(0.5, -0.3, 0)); }
        else carCam(ralph, taxi, -1);
        break; }
      case 'periodico': { mostrar(); ponAuto(taxi, V.x - 1, V.z + 3.6, 0); cam.fov = vert ? 46 : 36; cam.position.set(V.x + 4, 1.4, V.z + 9); cam.lookAt(V.x - 1, 1, V.z + 3); if (k > 0.1) extra = notaHTML(D.nota); break; }
      case 'mary_reja': case 'testigo': { mostrar(mary); pon(mary, G.x + 0.5, 1.66, G.z - 0.3, 0); expre(mary, t, 0, { miedo: 0.9, mirar: [0, 0] }); mary.brazos.forEach((b, j) => b.rotation.set(-2.2, 0, (j ? -1 : 1) * 0.2)); fantasma(0.85);
        fria.intensity = 2.5; fria.position.set(G.x + 0.5, 1.6, G.z + 0.6);
        if (sh.n === 'testigo') { mostrar(mary, condu); pon(condu, V.x - 4, 1.62, V.z + 4.6, Math.PI * 0.85); expre(condu, t, 0, { miedo: 1, mirar: [0, 0] }); condu.abrir(0.3); ponAuto(auto, V.x - 6, V.z + 3.6); auto.userData.faros.intensity = 50;
          cam.fov = vert ? 46 : 36; cam.position.set(V.x - 2.6, 1.75, V.z + 7.8); cam.lookAt(G.x, 1.4, G.z); }
        else { cam.fov = vert ? 40 : 32; cam.position.set(G.x + 1.2 - k * 0.4, 1.6, G.z + 4.5 - k * 1.2); cam.lookAt(G.x + 0.5, 1.5, G.z); }
        break; }
      case 'policia': case 'barrotes': case 'manos_metal': case 'explicacion': case 'curiosos': { ponAuto(patrulla, V.x - 5, V.z + 4.2); patrulla.userData.faros.intensity = 40;
        patrulla.userData.luz.intensity = sh.n === 'curiosos' || sh.n === 'explicacion' ? 0 : 8 + Math.sin(t * 14) * 8; patrulla.userData.sirena.material.color.set(Math.sin(t * 14) > 0 ? '#ff2a2a' : '#3a0a0a');
        const rotos = sh.n !== 'policia' || k > 0.4; U.barN.visible = !rotos; U.barD.visible = rotos; U.manos.visible = sh.n === 'manos_metal' || sh.n === 'barrotes';
        mostrar(poli); pon(poli, G.x + 0.6, 1.62, G.z + 2.4, Math.PI + 0.3); expre(poli, t, 0, { miedo: 0.8, mirar: [-0.2, 0] }); poli.brazos[1].rotation.set(-1.3, 0, -0.2);
        linterna.intensity = 30; linterna.position.copy(poli.g.position).add(new THREE.Vector3(0.2, -0.4, -0.3)); linterna.target.position.set(G.x + 0.52 + Math.sin(t) * 0.15, 1.3, G.z);
        if (sh.n === 'curiosos') { mostrar(bai1, bai3, condu); patrulla.visible = false; [bai1, bai3, condu].forEach((p, i) => { pon(p, G.x - 0.8 + i * 1.0, 1.62, G.z + 1.4 + (i % 2) * 0.5, Math.PI); p.brazos[1].rotation.set(-1.2, 0, 0); });
          linterna.position.set(G.x, 1.4, G.z + 2); cam.fov = vert ? 46 : 36; cam.position.set(G.x + 0.4, 1.9, G.z + 5.5); cam.lookAt(G.x + 0.3, 1.3, G.z); }
        else if (sh.n === 'barrotes' || sh.n === 'manos_metal') { poli.g.visible = sh.n === 'barrotes'; cam.fov = vert ? (sh.n === 'manos_metal' ? 22 : 32) : 26; cam.position.set(G.x + 0.55 + (sh.n === 'barrotes' ? 0.5 : 0.05), 1.35, G.z + (sh.n === 'manos_metal' ? 1.5 : 1.6) - k * 0.2); cam.lookAt(G.x + 0.52, 1.3, G.z + 0.1);
          if (sh.n === 'manos_metal' && ti < 0.35) extra = golpe('¡MANOS!'); }
        else if (sh.n === 'explicacion') { cam.fov = vert ? 48 : 38; cam.position.set(G.x + 3, 2.2, G.z + 6 - k); cam.lookAt(G.x + 0.3, 1.2, G.z); linterna.intensity = 0; poli.g.visible = false; }
        else { cam.fov = vert ? 46 : 36; cam.position.set(G.x - 1.5 + k * 0.5, 1.7, G.z + 6.5); cam.lookAt(G.x + 0.3, 1.3, G.z); }
        break; }
      case 'cruce': case 'frenan': case 'nadie': { const x = sh.n === 'cruce' ? V.x - 22 + ti * 3 : V.x - 12; ponAuto(auto, x, V.z + 1.4); auto.userData.faros.intensity = 75; sentar(condu, auto, -1); mostrar(condu);
        if (sh.n === 'cruce') { mostrar(mary); const c = Math.min(1, ti / dur); pon(mary, x + 7, 1.66, V.z + 5 - c * 6, Math.PI); mary.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 6 + j * 3) * 0.4); expre(mary, t, 0, { miedo: 0.1 }); fantasma(0.85);
          cam.fov = vert ? 44 : 34; cam.position.set(x - 1.5, 1.6, V.z + 1.4); cam.lookAt(x + 7, 1.2, V.z + 1.5); auto.visible = false; }
        else { pon(condu, x + 3, 1.62, V.z + 1.5, Math.PI / 2 + Math.sin(t * 0.9) * 0.8); expre(condu, t, 0, { miedo: 1, mirar: [Math.sin(t) * 0.6, 0] });
          if (sh.n === 'frenan') caraCam(condu, 1.85, 0.3, 30); else { condu.g.visible = ti < 0.01; cam.fov = vert ? 50 : 40; cam.position.set(x + 2, 1.4, V.z + 1.4); cam.lookAt(x + 14, 1.0, V.z + 1.4); } }
        break; }
      case 'crowe': case 'testimonios': { mostrar(crowe); pon(crowe, OF.x, 1.35, OF.z + 0.6, Math.PI); expre(crowe, t, 0, { miedo: 0.4, mirar: [0, -0.3] }); crowe.brazos.forEach(b => b.rotation.x = -1.0);
        if (sh.n === 'crowe') { crowe.g.rotation.y = 0; crowe.g.position.z = OF.z + 0.9; caraCam(crowe, 1.95, 0.35, 30, 0.06, 0.02); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(OF.x + 0.8, 1.9, OF.z + 3.2 - k * 0.6); cam.lookAt(OF.x, 1.8, OF.z - 1.9); }
        break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.7; else if (sh.v % 3 === 2) { cam.fov *= 0.85; cam.position.y += 0.18; cam.position.x += 0.25; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
