// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 300.24, "segs": [{"spk": "N", "t0": 0.3, "dur": 86.29, "words": [[0.0, 0.23], [0.29, 0.575], [0.635, 1.085], [1.295, 1.8], [1.86, 2.09], [2.15, 2.6], [2.66, 2.89], [2.95, 3.29], [3.35, 3.745], [3.955, 4.24], [4.3, 4.64], [4.7, 4.93], [4.99, 5.385], [5.445, 5.95], [6.01, 6.24], [6.3, 6.53], [6.59, 7.04], [7.45, 7.68], [7.74, 7.97], [8.03, 8.425], [8.485, 8.705], [8.765, 9.38], [9.79, 10.24], [10.3, 10.585], [10.645, 10.985], [11.045, 11.55], [11.61, 12.335], [12.745, 12.965], [13.025, 13.255], [13.315, 13.6], [13.66, 14.0], [14.06, 14.565], [14.625, 14.855], [14.915, 15.145], [15.205, 15.6], [15.66, 15.88], [15.94, 16.17], [16.23, 16.79], [17.0, 17.505], [17.565, 17.85], [17.91, 18.47], [18.88, 19.605], [19.815, 20.32], [20.38, 20.61], [20.67, 21.065], [21.475, 21.87], [21.93, 22.16], [22.22, 22.505], [22.565, 23.29], [23.35, 23.855], [23.915, 24.135], [24.195, 24.7], [25.11, 25.615], [25.675, 25.96], [26.02, 26.525], [26.585, 26.815], [26.875, 27.49], [27.55, 27.77], [27.83, 28.115], [28.175, 28.57], [28.63, 29.08], [29.14, 29.36], [29.42, 29.76], [29.82, 30.105], [30.165, 30.615], [31.025, 31.255], [31.315, 31.93], [31.99, 32.275], [32.335, 32.675], [32.735, 32.965], [33.025, 33.475], [33.535, 33.985], [34.045, 34.495], [34.905, 35.245], [35.305, 35.59], [35.65, 36.1], [36.31, 36.595], [36.655, 37.215], [37.625, 37.845], [37.905, 38.135], [38.195, 38.755], [39.165, 39.45], [39.51, 39.85], [39.91, 40.635], [41.045, 41.55], [41.61, 41.895], [41.955, 42.515], [42.725, 43.01], [43.07, 43.3], [43.36, 43.755], [43.815, 44.375], [44.585, 45.145], [45.205, 45.545], [45.605, 45.835], [45.895, 46.4], [46.81, 47.03], [47.09, 47.32], [47.38, 47.885], [48.095, 48.325], [48.385, 48.615], [48.675, 49.07], [49.28, 49.565], [49.625, 50.075], [50.135, 50.64], [50.7, 51.095], [51.155, 51.385], [51.445, 51.675], [51.735, 52.185], [52.245, 52.465], [52.525, 52.755], [52.815, 53.21], [53.27, 53.72], [53.78, 54.23], [54.29, 54.52], [54.58, 55.03], [55.44, 55.945], [56.005, 56.345], [56.405, 56.635], [56.695, 57.09], [57.15, 57.435], [57.495, 57.89], [57.95, 58.235], [58.295, 58.855], [59.265, 59.55], [59.61, 60.115], [60.175, 60.845], [61.255, 61.485], [61.545, 62.105], [62.515, 62.965], [63.025, 63.255], [63.315, 63.765], [64.175, 64.405], [64.465, 64.805], [64.865, 65.535], [65.945, 66.175], [66.235, 66.465], [66.525, 67.085], [67.295, 67.635], [67.695, 67.925], [67.985, 68.27], [68.33, 68.67], [68.73, 68.96], [69.02, 69.305], [69.365, 69.76], [69.82, 70.435], [70.645, 71.04], [71.1, 71.385], [71.445, 71.785], [71.845, 72.075], [72.135, 72.475], [72.535, 72.875], [72.935, 73.33], [73.74, 74.08], [74.14, 74.645], [74.705, 75.1], [75.16, 75.445], [75.505, 76.065], [76.475, 76.87], [76.93, 77.38], [77.44, 77.67], [77.73, 78.235], [78.445, 78.84], [78.9, 79.12], [79.18, 79.85], [79.91, 80.47], [80.88, 81.275], [81.335, 81.895], [81.955, 82.185], [82.245, 82.475], [82.535, 82.985], [83.045, 83.265], [83.325, 83.555], [83.615, 83.9], [83.96, 84.575], [84.985, 85.325], [85.385, 85.835], [85.895, 86.29]]}, {"spk": "M", "t0": 87.0, "dur": 2.275, "words": [[0.0, 0.285], [0.345, 0.96], [1.37, 1.82], [1.88, 2.275]]}, {"spk": "N", "t0": 89.685, "dur": 25.045, "words": [[0.0, 0.23], [0.29, 0.85], [0.91, 1.47], [1.88, 2.11], [2.17, 2.51], [2.57, 2.8], [2.86, 3.475], [3.885, 4.225], [4.285, 4.515], [4.575, 5.08], [5.49, 5.775], [5.835, 6.505], [6.915, 7.42], [7.48, 7.71], [7.77, 8.275], [8.335, 8.62], [8.68, 9.24], [9.45, 9.68], [9.74, 10.3], [10.36, 10.59], [10.65, 10.935], [10.995, 11.39], [11.45, 11.735], [11.795, 12.3], [12.36, 12.59], [12.65, 12.88], [12.94, 13.335], [13.395, 13.615], [13.675, 13.905], [13.965, 14.415], [14.475, 14.705], [14.765, 14.995], [15.055, 15.505], [15.715, 15.935], [15.995, 16.225], [16.285, 16.735], [16.795, 17.08], [17.14, 17.645], [18.055, 18.56], [18.62, 19.015], [19.075, 19.295], [19.355, 19.75], [19.81, 20.315], [20.725, 21.23], [21.29, 21.52], [21.58, 22.085], [22.495, 23.055], [23.115, 23.345], [23.405, 23.855], [23.915, 24.31], [24.37, 24.59], [24.65, 25.045]]}, {"spk": "M", "t0": 115.14, "dur": 3.02, "words": [[0.0, 0.56], [0.62, 1.015], [1.425, 1.655], [1.715, 2.165], [2.225, 2.51], [2.57, 3.02]]}, {"spk": "N", "t0": 118.57, "dur": 5.58, "words": [[0.0, 0.45], [0.51, 0.74], [0.8, 1.085], [1.145, 1.595], [1.655, 1.94], [2.0, 2.34], [2.4, 2.795], [2.855, 3.085], [3.145, 3.705], [3.765, 3.995], [4.055, 4.56], [4.62, 4.85], [4.91, 5.58]]}, {"spk": "M", "t0": 124.56, "dur": 5.47, "words": [[0.0, 0.615], [0.675, 0.895], [0.955, 1.24], [1.3, 1.64], [1.7, 1.93], [1.99, 2.22], [2.28, 2.785], [3.195, 3.535], [3.595, 3.99], [4.4, 4.905], [4.965, 5.47]]}, {"spk": "P", "t0": 130.44, "dur": 2.99, "words": [[0.0, 0.67], [0.88, 1.33], [1.74, 2.135], [2.195, 2.48], [2.54, 2.99]]}, {"spk": "N", "t0": 133.84, "dur": 13.92, "words": [[0.0, 0.285], [0.345, 0.85], [0.91, 1.47], [1.53, 1.815], [1.875, 2.105], [2.165, 2.56], [2.62, 2.85], [2.91, 3.415], [3.825, 4.495], [4.555, 4.785], [4.845, 5.295], [5.355, 5.64], [5.7, 5.985], [6.045, 6.715], [7.125, 7.355], [7.415, 7.81], [7.87, 8.32], [8.38, 8.72], [8.93, 9.16], [9.22, 9.45], [9.51, 9.96], [10.37, 10.93], [11.34, 11.68], [11.74, 11.97], [12.03, 12.425], [12.835, 13.065], [13.125, 13.355], [13.415, 13.92]]}, {"spk": "M", "t0": 148.17, "dur": 3.67, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 1.085], [1.495, 1.78], [1.84, 2.18], [2.24, 2.525], [2.585, 2.925], [2.985, 3.215], [3.275, 3.67]]}, {"spk": "P", "t0": 152.25, "dur": 2.345, "words": [[0.0, 0.45], [0.86, 1.2], [1.26, 1.49], [1.55, 1.835], [1.895, 2.345]]}, {"spk": "N", "t0": 155.005, "dur": 64.98, "words": [[0.0, 0.285], [0.345, 0.905], [0.965, 1.195], [1.255, 1.76], [1.82, 2.215], [2.275, 2.725], [3.135, 3.53], [3.59, 3.93], [3.99, 4.33], [4.39, 4.73], [5.14, 5.37], [5.43, 5.99], [6.05, 6.665], [6.725, 7.01], [7.07, 7.52], [7.58, 8.415], [8.825, 9.385], [9.445, 9.84], [9.9, 10.185], [10.245, 10.86], [11.07, 11.3], [11.36, 11.59], [11.65, 12.1], [12.16, 12.38], [12.44, 12.67], [12.73, 13.015], [13.075, 13.47], [13.53, 14.145], [14.555, 14.785], [14.845, 15.57], [15.63, 16.08], [16.14, 16.37], [16.43, 16.66], [16.72, 17.39], [17.8, 18.03], [18.09, 18.375], [18.435, 19.105], [19.165, 19.395], [19.455, 19.685], [19.745, 20.195], [20.605, 20.835], [20.895, 21.18], [21.24, 21.58], [21.64, 22.09], [22.15, 22.38], [22.44, 22.67], [22.73, 23.125], [23.535, 23.755], [23.815, 24.045], [24.105, 24.39], [24.45, 25.01], [25.22, 25.67], [25.73, 26.345], [26.555, 27.06], [27.12, 27.625], [27.685, 27.905], [27.965, 28.47], [28.53, 29.035], [29.095, 29.6], [29.66, 29.88], [29.94, 30.225], [30.285, 30.625], [30.685, 31.135], [31.195, 31.415], [31.475, 31.98], [32.04, 32.325], [32.385, 32.835], [33.245, 33.75], [33.81, 34.205], [34.265, 34.715], [34.775, 35.005], [35.065, 35.68], [36.09, 36.43], [36.49, 36.995], [37.055, 37.34], [37.4, 37.63], [37.69, 38.14], [38.55, 38.78], [38.84, 39.455], [39.515, 39.745], [39.805, 40.09], [40.15, 40.875], [40.935, 41.44], [41.5, 41.72], [41.78, 42.12], [42.33, 42.945], [43.005, 43.345], [43.405, 43.965], [44.175, 44.405], [44.465, 44.915], [44.975, 45.48], [45.54, 45.825], [45.885, 46.335], [46.395, 46.845], [46.905, 47.135], [47.195, 47.59], [47.65, 47.935], [47.995, 48.225], [48.285, 48.68], [48.74, 49.245], [49.655, 50.05], [50.11, 50.56], [50.77, 51.055], [51.115, 51.51], [51.57, 51.965], [52.025, 52.42], [52.48, 53.095], [53.155, 53.605], [53.665, 53.885], [53.945, 54.175], [54.235, 54.685], [55.095, 55.315], [55.375, 55.77], [55.83, 56.115], [56.175, 56.57], [56.63, 56.86], [56.92, 57.15], [57.21, 57.605], [57.665, 58.17], [58.23, 58.735], [58.795, 59.015], [59.075, 59.36], [59.42, 59.815], [60.225, 60.675], [60.885, 61.115], [61.175, 61.515], [61.575, 61.795], [61.855, 62.085], [62.145, 62.76], [62.82, 63.16], [63.22, 63.615], [63.675, 64.125], [64.185, 64.47], [64.53, 64.98]]}, {"spk": "I", "t0": 220.395, "dur": 1.765, "words": [[0.0, 0.45], [0.86, 1.31], [1.37, 1.765]]}, {"spk": "N", "t0": 222.57, "dur": 76.17, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.195], [1.605, 1.835], [1.895, 2.18], [2.24, 2.69], [3.1, 3.385], [3.445, 3.95], [4.01, 4.23], [4.29, 4.52], [4.58, 5.14], [5.55, 6.055], [6.115, 6.675], [6.885, 7.115], [7.175, 7.735], [7.795, 8.025], [8.085, 8.755], [8.815, 9.21], [9.42, 9.815], [9.875, 10.435], [10.645, 11.04], [11.1, 11.44], [11.5, 11.73], [11.79, 12.24], [12.45, 12.735], [12.795, 13.19], [13.25, 13.645], [13.705, 14.375], [14.585, 15.035], [15.095, 15.325], [15.385, 15.78], [15.84, 16.07], [16.13, 16.36], [16.42, 16.815], [17.225, 17.445], [17.505, 17.735], [17.795, 18.355], [18.565, 18.795], [18.855, 19.25], [19.31, 19.705], [20.115, 20.51], [20.57, 20.79], [20.85, 21.08], [21.14, 21.535], [21.595, 21.815], [21.875, 22.095], [22.155, 22.385], [22.445, 23.005], [23.415, 23.975], [24.035, 24.265], [24.325, 24.61], [24.67, 25.175], [25.235, 25.455], [25.515, 25.91], [25.97, 26.255], [26.315, 26.875], [27.285, 27.625], [27.685, 28.025], [28.235, 28.63], [29.04, 29.27], [29.33, 29.67], [29.73, 30.125], [30.185, 30.58], [30.64, 31.2], [31.26, 31.545], [31.605, 31.835], [31.895, 32.18], [32.24, 32.965], [33.025, 33.53], [33.59, 33.81], [33.87, 34.32], [34.53, 34.76], [34.82, 35.105], [35.165, 35.56], [35.62, 36.125], [36.335, 36.565], [36.625, 37.075], [37.135, 37.365], [37.425, 37.82], [37.88, 38.11], [38.17, 38.51], [38.57, 38.79], [38.85, 39.135], [39.195, 39.59], [39.65, 39.935], [39.995, 40.28], [40.34, 40.56], [40.62, 41.125], [41.185, 41.415], [41.475, 41.76], [41.82, 42.49], [42.9, 43.24], [43.3, 43.86], [44.07, 44.41], [44.47, 44.865], [44.925, 45.155], [45.215, 45.5], [45.56, 45.79], [45.85, 46.135], [46.195, 46.865], [47.275, 47.56], [47.62, 48.29], [48.35, 48.745], [48.805, 49.09], [49.15, 49.38], [49.44, 50.0], [50.21, 50.44], [50.5, 51.115], [51.175, 51.395], [51.455, 51.74], [51.8, 52.305], [52.365, 52.65], [52.71, 53.27], [53.33, 53.78], [53.84, 54.345], [54.405, 54.625], [54.685, 55.41], [55.82, 56.16], [56.22, 56.615], [56.675, 56.905], [56.965, 57.415], [57.475, 58.035], [58.095, 58.38], [58.44, 58.725], [58.785, 59.015], [59.075, 59.36], [59.42, 60.035], [60.095, 60.435], [60.495, 61.275], [61.685, 61.97], [62.03, 62.315], [62.375, 62.605], [62.665, 63.115], [63.175, 63.46], [63.52, 63.915], [63.975, 64.205], [64.265, 64.66], [64.72, 65.005], [65.065, 65.295], [65.355, 65.805], [65.865, 66.095], [66.155, 66.495], [66.555, 66.95], [67.36, 67.58], [67.64, 67.925], [67.985, 68.435], [68.495, 69.0], [69.06, 69.51], [69.57, 69.79], [69.85, 70.135], [70.195, 70.645], [71.055, 71.34], [71.4, 71.63], [71.69, 72.415], [72.825, 73.385], [73.445, 73.785], [73.845, 74.13], [74.19, 74.805], [74.865, 75.315], [75.375, 75.605], [75.665, 76.17]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "11:52 PM", "cab": ["COLINA DE BLUE BELL", "KENT, INGLATERRA"], "dur": 10.04, "v": 0, "t_ini": 0, "dur_tot": 10.04}, {"t": 5.02, "n": "gancho", "hora": "11:52 PM", "dur": 10.04, "v": 1, "t_ini": 0, "dur_tot": 10.04}, {"t": 10.04, "n": "maneja", "dur": 9.09, "v": 0, "t_ini": 10.04, "dur_tot": 9.09}, {"t": 14.585, "n": "maneja", "dur": 9.09, "v": 1, "t_ini": 10.04, "dur_tot": 9.09}, {"t": 19.13, "n": "paisaje", "cab": ["KENT, INGLATERRA", "JULIO DE 1974"], "dur": 6.23, "v": 0, "t_ini": 19.13, "dur_tot": 6.23}, {"t": 25.36, "n": "maneja", "dur": 5.915, "v": 0, "t_ini": 25.36, "dur_tot": 5.915}, {"t": 31.275, "n": "viaje", "dur": 8.14, "v": 0, "t_ini": 31.275, "dur_tot": 8.14}, {"t": 35.345, "n": "viaje", "dur": 8.14, "v": 1, "t_ini": 31.275, "dur_tot": 8.14}, {"t": 39.415, "n": "cansado", "hora": "11:58 PM", "dur": 7.645, "v": 0, "t_ini": 39.415, "dur_tot": 7.645}, {"t": 43.237, "n": "cansado", "hora": "11:58 PM", "dur": 7.645, "v": 1, "t_ini": 39.415, "dur_tot": 7.645}, {"t": 47.06, "n": "aparece", "dur": 8.63, "v": 0, "t_ini": 47.06, "dur_tot": 8.63}, {"t": 51.375, "n": "aparece", "dur": 8.63, "v": 1, "t_ini": 47.06, "dur_tot": 8.63}, {"t": 55.69, "n": "freno", "golpe": 62.815, "dur": 8.735, "v": 0, "t_ini": 55.69, "dur_tot": 8.735}, {"t": 60.057, "n": "freno", "golpe": 62.815, "dur": 8.735, "v": 1, "t_ini": 55.69, "dur_tot": 8.735}, {"t": 64.425, "n": "se_baja", "dur": 9.565, "v": 0, "t_ini": 64.425, "dur_tot": 9.565}, {"t": 69.207, "n": "se_baja", "dur": 9.565, "v": 1, "t_ini": 64.425, "dur_tot": 9.565}, {"t": 73.99, "n": "nina", "dur": 12.96, "v": 0, "t_ini": 73.99, "dur_tot": 12.96}, {"t": 78.31, "n": "nina", "dur": 12.96, "v": 1, "t_ini": 73.99, "dur_tot": 12.96}, {"t": 82.63, "n": "nina", "dur": 12.96, "v": 2, "t_ini": 73.99, "dur_tot": 12.96}, {"t": 86.95, "n": "pregunta", "dur": 4.565, "v": 0, "t_ini": 86.95, "dur_tot": 4.565}, {"t": 91.515, "n": "nina_mira", "dur": 5.035, "v": 0, "t_ini": 91.515, "dur_tot": 5.035}, {"t": 96.55, "n": "manta", "dur": 11.14, "v": 0, "t_ini": 96.55, "dur_tot": 11.14}, {"t": 102.12, "n": "manta", "dur": 11.14, "v": 1, "t_ini": 96.55, "dur_tot": 11.14}, {"t": 107.69, "n": "pide_ayuda", "dur": 7.4, "v": 0, "t_ini": 107.69, "dur_tot": 7.4}, {"t": 115.09, "n": "esperame", "dur": 3.43, "v": 0, "t_ini": 115.09, "dur_tot": 3.43}, {"t": 118.52, "n": "rapido", "hora": "12:20 AM", "dur": 4.055, "v": 0, "t_ini": 118.52, "dur_tot": 4.055}, {"t": 122.575, "n": "comisaria", "cab": ["ROCHESTER", "ESTACIÓN DE POLICÍA"], "dur": 1.935, "v": 0, "t_ini": 122.575, "dur_tot": 1.935}, {"t": 124.51, "n": "declara", "dur": 5.88, "v": 0, "t_ini": 124.51, "dur_tot": 5.88}, {"t": 130.39, "n": "tranquilo", "dur": 3.4, "v": 0, "t_ini": 130.39, "dur_tot": 3.4}, {"t": 133.79, "n": "suben", "dur": 3.825, "v": 0, "t_ini": 133.79, "dur_tot": 3.825}, {"t": 137.615, "n": "linternas", "dur": 3.3, "v": 0, "t_ini": 137.615, "dur_tot": 3.3}, {"t": 140.915, "n": "manta_vacia", "golpe": 146.675, "dur": 7.205, "v": 0, "t_ini": 140.915, "dur_tot": 7.205}, {"t": 148.12, "n": "la_deje", "dur": 4.08, "v": 0, "t_ini": 148.12, "dur_tot": 4.08}, {"t": 152.2, "n": "no_hay", "dur": 2.755, "v": 0, "t_ini": 152.2, "dur_tot": 2.755}, {"t": 154.955, "n": "se_miran", "dur": 5.14, "v": 0, "t_ini": 154.955, "dur_tot": 5.14}, {"t": 160.095, "n": "perros", "alba": 1, "hora": "5:40 AM", "dur": 9.415, "v": 0, "t_ini": 160.095, "dur_tot": 9.415}, {"t": 164.803, "n": "perros", "alba": 1, "hora": "5:40 AM", "dur": 9.415, "v": 1, "t_ini": 160.095, "dur_tot": 9.415}, {"t": 169.51, "n": "sin_sangre", "alba": 1, "dur": 8.98, "v": 0, "t_ini": 169.51, "dur_tot": 8.98}, {"t": 174.0, "n": "sin_sangre", "alba": 1, "dur": 8.98, "v": 1, "t_ini": 169.51, "dur_tot": 8.98}, {"t": 178.49, "n": "informe", "dur": 9.71, "v": 0, "t_ini": 178.49, "dur_tot": 9.71}, {"t": 183.345, "n": "informe", "dur": 9.71, "v": 1, "t_ini": 178.49, "dur_tot": 9.71}, {"t": 188.2, "n": "maurice_piensa", "dur": 5.305, "v": 0, "t_ini": 188.2, "dur_tot": 5.305}, {"t": 193.505, "n": "ian", "cab": ["IAN SHARPE", "NOVIEMBRE DE 1992"], "dur": 12.22, "v": 0, "t_ini": 193.505, "dur_tot": 12.22}, {"t": 199.615, "n": "ian", "dur": 12.22, "v": 1, "t_ini": 193.505, "dur_tot": 12.22}, {"t": 205.725, "n": "mujer_aparece", "dur": 9.455, "v": 0, "t_ini": 205.725, "dur_tot": 9.455}, {"t": 210.452, "n": "mujer_aparece", "dur": 9.455, "v": 1, "t_ini": 205.725, "dur_tot": 9.455}, {"t": 215.18, "n": "arrodilla", "dur": 5.165, "v": 0, "t_ini": 215.18, "dur_tot": 5.165}, {"t": 220.345, "n": "hola", "dur": 2.175, "v": 0, "t_ini": 220.345, "dur_tot": 2.175}, {"t": 222.52, "n": "debajo", "dur": 5.55, "v": 0, "t_ini": 222.52, "dur_tot": 5.55}, {"t": 228.07, "n": "chris", "cab": ["CHRIS DAWKINS", "SEMANAS DESPUÉS"], "dur": 9.035, "v": 0, "t_ini": 228.07, "dur_tot": 9.035}, {"t": 232.588, "n": "chris", "dur": 9.035, "v": 1, "t_ini": 228.07, "dur_tot": 9.035}, {"t": 237.105, "n": "freno_ian", "golpe": 240.07500000000002, "dur": 5.53, "v": 0, "t_ini": 237.105, "dur_tot": 5.53}, {"t": 242.635, "n": "buscan", "dur": 8.925, "v": 0, "t_ini": 242.635, "dur_tot": 8.925}, {"t": 247.097, "n": "buscan", "dur": 8.925, "v": 1, "t_ini": 242.635, "dur_tot": 8.925}, {"t": 251.56, "n": "novia", "cab": ["LA NOVIA DE 1965", "COLINA DE BLUE BELL"], "dur": 13.86, "v": 0, "t_ini": 251.56, "dur_tot": 13.86}, {"t": 256.18, "n": "novia", "dur": 13.86, "v": 1, "t_ini": 251.56, "dur_tot": 13.86}, {"t": 260.8, "n": "novia", "dur": 13.86, "v": 2, "t_ini": 251.56, "dur_tot": 13.86}, {"t": 265.42, "n": "novia_lejos", "dur": 12.92, "v": 0, "t_ini": 265.42, "dur_tot": 12.92}, {"t": 269.727, "n": "novia_lejos", "dur": 12.92, "v": 1, "t_ini": 265.42, "dur_tot": 12.92}, {"t": 274.033, "n": "novia_lejos", "dur": 12.92, "v": 2, "t_ini": 265.42, "dur_tot": 12.92}, {"t": 278.34, "n": "nadie_explica", "dur": 5.865, "v": 0, "t_ini": 278.34, "dur_tot": 5.865}, {"t": 284.205, "n": "figura_final", "dur": 11.14, "v": 0, "t_ini": 284.205, "dur_tot": 11.14}, {"t": 289.775, "n": "figura_final", "dur": 11.14, "v": 1, "t_ini": 284.205, "dur_tot": 11.14}, {"t": 295.345, "n": "final", "dur": 4.895, "v": 0, "t_ini": 295.345, "dur_tot": 4.895}], "subs": [{"t0": 0.3, "t1": 1.595, "txt": "SI UNA NOCHE,", "key": "NOCHE"}, {"t0": 1.595, "t1": 2.96, "txt": "BAJANDO LA COLINA", "key": "BAJANDO"}, {"t0": 2.96, "t1": 4.255, "txt": "DE BLUE BELL,", "key": ""}, {"t0": 4.255, "t1": 5.29, "txt": "UNA NIÑA SE", "key": ""}, {"t0": 5.29, "t1": 6.6, "txt": "CRUZA DELANTE DE", "key": "DELANTE"}, {"t0": 6.6, "t1": 7.75, "txt": "TU CARRO…", "key": "CARRO"}, {"t0": 7.75, "t1": 8.785, "txt": "NO TE BAJES", "key": "BAJES"}, {"t0": 8.785, "t1": 10.09, "txt": "A BUSCARLA.", "key": "BUSCARLA"}, {"t0": 10.09, "t1": 11.345, "txt": "PORQUE ESO HIZO", "key": "PORQUE"}, {"t0": 11.345, "t1": 13.045, "txt": "MAURICE GOODENOUGH.", "key": "GOODENOUGH"}, {"t0": 13.045, "t1": 13.96, "txt": "Y LO QUE", "key": ""}, {"t0": 13.96, "t1": 15.215, "txt": "PASÓ DESPUÉS SE", "key": "DESPUÉS"}, {"t0": 15.215, "t1": 16.24, "txt": "LO CONTÓ A", "key": "CONTÓ"}, {"t0": 16.24, "t1": 17.3, "txt": "LA POLICÍA,", "key": "POLICÍA"}, {"t0": 17.3, "t1": 19.18, "txt": "PALABRA POR PALABRA.", "key": "PALABRA"}, {"t0": 19.18, "t1": 20.115, "txt": "INGLATERRA,", "key": "INGLATERRA"}, {"t0": 20.115, "t1": 21.775, "txt": "CONDADO DE KENT.", "key": "CONDADO"}, {"t0": 21.775, "t1": 22.865, "txt": "JULIO DE MIL", "key": "JULIO"}, {"t0": 22.865, "t1": 24.495, "txt": "NOVECIENTOS SETENTA Y", "key": "NOVECIENTOS"}, {"t0": 24.495, "t1": 25.41, "txt": "CUATRO.", "key": "CUATRO"}, {"t0": 25.41, "t1": 26.885, "txt": "MAURICE ERA ALBAÑIL", "key": "MAURICE"}, {"t0": 26.885, "t1": 28.13, "txt": "EN ROCHESTER Y", "key": "ROCHESTER"}, {"t0": 28.13, "t1": 29.44, "txt": "ESA NOCHE VOLVÍA", "key": "VOLVÍA"}, {"t0": 29.44, "t1": 30.465, "txt": "A CASA MUY", "key": ""}, {"t0": 30.465, "t1": 31.325, "txt": "TARDE.", "key": "TARDE"}, {"t0": 31.325, "t1": 32.635, "txt": "LA CARRETERA QUE", "key": "CARRETERA"}, {"t0": 32.635, "t1": 33.835, "txt": "BAJA LA COLINA", "key": "COLINA"}, {"t0": 33.835, "t1": 35.205, "txt": "ESTABA VACÍA.", "key": "ESTABA"}, {"t0": 35.205, "t1": 36.61, "txt": "SOLO SUS FAROS,", "key": "FAROS"}, {"t0": 36.61, "t1": 37.925, "txt": "LOS ÁRBOLES…", "key": "ÁRBOLES"}, {"t0": 37.925, "t1": 39.465, "txt": "Y LA NEBLINA.", "key": "NEBLINA"}, {"t0": 39.465, "t1": 41.345, "txt": "ERA CASI MEDIANOCHE.", "key": "MEDIANOCHE"}, {"t0": 41.345, "t1": 43.025, "txt": "MAURICE IBA CANSADO,", "key": "MAURICE"}, {"t0": 43.025, "t1": 44.115, "txt": "CON LA RADIO", "key": "RADIO"}, {"t0": 44.115, "t1": 44.885, "txt": "APAGADA,", "key": "APAGADA"}, {"t0": 44.885, "t1": 46.195, "txt": "PENSANDO SOLO EN", "key": "PENSANDO"}, {"t0": 46.195, "t1": 47.11, "txt": "LLEGAR.", "key": "LLEGAR"}, {"t0": 47.11, "t1": 48.395, "txt": "Y DE PRONTO,", "key": "PRONTO"}, {"t0": 48.395, "t1": 49.58, "txt": "DE LA NADA,", "key": ""}, {"t0": 49.58, "t1": 51.0, "txt": "UNA FIGURA PEQUEÑA", "key": "PEQUEÑA"}, {"t0": 51.0, "t1": 52.035, "txt": "SALIÓ DE LA", "key": "SALIÓ"}, {"t0": 52.035, "t1": 53.115, "txt": "ORILLA Y SE", "key": "ORILLA"}, {"t0": 53.115, "t1": 54.59, "txt": "QUEDÓ PARADA FRENTE", "key": "PARADA"}, {"t0": 54.59, "t1": 55.74, "txt": "AL CARRO.", "key": "CARRO"}, {"t0": 55.74, "t1": 56.995, "txt": "MAURICE PISÓ EL", "key": "MAURICE"}, {"t0": 56.995, "t1": 58.25, "txt": "FRENO CON TODAS", "key": "FRENO"}, {"t0": 58.25, "t1": 59.565, "txt": "SUS FUERZAS.", "key": "FUERZAS"}, {"t0": 59.565, "t1": 61.555, "txt": "LAS LLANTAS CHILLARON.", "key": "CHILLARON"}, {"t0": 61.555, "t1": 62.815, "txt": "NO ALCANZÓ.", "key": "ALCANZÓ"}, {"t0": 62.815, "t1": 64.475, "txt": "SINTIÓ EL GOLPE.", "key": "SINTIÓ"}, {"t0": 64.475, "t1": 66.245, "txt": "SE BAJÓ TEMBLANDO.", "key": "TEMBLANDO"}, {"t0": 66.245, "t1": 67.595, "txt": "EN EL ASFALTO,", "key": "ASFALTO"}, {"t0": 67.595, "t1": 68.63, "txt": "BAJO LA LUZ", "key": ""}, {"t0": 68.63, "t1": 69.665, "txt": "ROJA DE LAS", "key": ""}, {"t0": 69.665, "t1": 70.945, "txt": "LUCES TRASERAS,", "key": "TRASERAS"}, {"t0": 70.945, "t1": 72.145, "txt": "HABÍA UNA NIÑA", "key": "HABÍA"}, {"t0": 72.145, "t1": 73.235, "txt": "DE UNOS DIEZ", "key": ""}, {"t0": 73.235, "t1": 74.04, "txt": "AÑOS.", "key": ""}, {"t0": 74.04, "t1": 75.46, "txt": "PELO CASTAÑO HASTA", "key": "CASTAÑO"}, {"t0": 75.46, "t1": 76.775, "txt": "LOS HOMBROS.", "key": "HOMBROS"}, {"t0": 76.775, "t1": 78.03, "txt": "BLUSA BLANCA DE", "key": "BLANCA"}, {"t0": 78.03, "t1": 78.745, "txt": "ENCAJE,", "key": "ENCAJE"}, {"t0": 78.745, "t1": 80.21, "txt": "FALDA Y CALCETINES", "key": "CALCETINES"}, {"t0": 80.21, "t1": 81.18, "txt": "BLANCOS.", "key": "BLANCOS"}, {"t0": 81.18, "t1": 82.545, "txt": "TENÍA RASPONES EN", "key": "RASPONES"}, {"t0": 82.545, "t1": 83.625, "txt": "LA FRENTE Y", "key": "FRENTE"}, {"t0": 83.625, "t1": 85.285, "txt": "EN LAS RODILLAS…", "key": "RODILLAS"}, {"t0": 85.285, "t1": 87.0, "txt": "PERO ESTABA VIVA.", "key": "ESTABA"}, {"t0": 87.0, "t1": 88.37, "txt": "—¿ME ESCUCHAS?", "key": "ESCUCHAS"}, {"t0": 88.37, "t1": 89.685, "txt": "¿ESTÁS BIEN?", "key": "ESTÁS"}, {"t0": 89.685, "t1": 91.565, "txt": "LE PREGUNTÓ MAURICE.", "key": "PREGUNTÓ"}, {"t0": 91.565, "t1": 92.545, "txt": "LA NIÑA NO", "key": ""}, {"t0": 92.545, "t1": 93.57, "txt": "CONTESTÓ.", "key": "CONTESTÓ"}, {"t0": 93.57, "t1": 95.175, "txt": "SOLO LO MIRABA.", "key": "MIRABA"}, {"t0": 95.175, "t1": 96.6, "txt": "SIN PARPADEAR.", "key": "PARPADEAR"}, {"t0": 96.6, "t1": 98.02, "txt": "MAURICE LA LEVANTÓ", "key": "MAURICE"}, {"t0": 98.02, "t1": 99.135, "txt": "CON CUIDADO,", "key": "CUIDADO"}, {"t0": 99.135, "t1": 100.335, "txt": "LA ENVOLVIÓ EN", "key": "ENVOLVIÓ"}, {"t0": 100.335, "t1": 101.48, "txt": "UNA MANTA QUE", "key": "MANTA"}, {"t0": 101.48, "t1": 102.625, "txt": "LLEVABA EN EL", "key": "LLEVABA"}, {"t0": 102.625, "t1": 103.65, "txt": "CARRO Y LA", "key": "CARRO"}, {"t0": 103.65, "t1": 104.74, "txt": "ACOSTÓ EN EL", "key": "ACOSTÓ"}, {"t0": 104.74, "t1": 105.4, "txt": "PASTO,", "key": "PASTO"}, {"t0": 105.4, "t1": 106.48, "txt": "A LA ORILLA", "key": "ORILLA"}, {"t0": 106.48, "t1": 107.74, "txt": "DEL CAMINO.", "key": "CAMINO"}, {"t0": 107.74, "t1": 109.04, "txt": "INTENTÓ PARAR A", "key": "INTENTÓ"}, {"t0": 109.04, "t1": 110.41, "txt": "OTROS CARROS.", "key": "CARROS"}, {"t0": 110.41, "t1": 112.18, "txt": "NINGUNO SE DETUVO.", "key": "NINGUNO"}, {"t0": 112.18, "t1": 113.6, "txt": "ENTONCES SE AGACHÓ", "key": "ENTONCES"}, {"t0": 113.6, "t1": 115.14, "txt": "JUNTO A ELLA.", "key": "JUNTO"}, {"t0": 115.14, "t1": 116.565, "txt": "—ESPÉRAME AQUÍ.", "key": "ESPÉRAME"}, {"t0": 116.565, "t1": 117.71, "txt": "YA VUELVO CON", "key": "VUELVO"}, {"t0": 117.71, "t1": 118.57, "txt": "AYUDA.", "key": "AYUDA"}, {"t0": 118.57, "t1": 119.715, "txt": "MANEJÓ LO MÁS", "key": "MANEJÓ"}, {"t0": 119.715, "t1": 120.97, "txt": "RÁPIDO QUE PUDO", "key": "RÁPIDO"}, {"t0": 120.97, "t1": 122.335, "txt": "HASTA LA ESTACIÓN", "key": "ESTACIÓN"}, {"t0": 122.335, "t1": 123.48, "txt": "DE POLICÍA DE", "key": "POLICÍA"}, {"t0": 123.48, "t1": 124.56, "txt": "ROCHESTER.", "key": "ROCHESTER"}, {"t0": 124.56, "t1": 125.86, "txt": "—ATROPELLÉ A UNA", "key": "ATROPELLÉ"}, {"t0": 125.86, "t1": 126.84, "txt": "NIÑA EN LA", "key": ""}, {"t0": 126.84, "t1": 127.755, "txt": "COLINA.", "key": "COLINA"}, {"t0": 127.755, "t1": 128.96, "txt": "ESTÁ VIVA.", "key": ""}, {"t0": 128.96, "t1": 130.44, "txt": "¡VENGAN RÁPIDO!", "key": "VENGAN"}, {"t0": 130.44, "t1": 131.32, "txt": "—TRANQUILO,", "key": "TRANQUILO"}, {"t0": 131.32, "t1": 132.18, "txt": "SEÑOR.", "key": "SEÑOR"}, {"t0": 132.18, "t1": 133.84, "txt": "VAMOS CON USTED.", "key": "VAMOS"}, {"t0": 133.84, "t1": 135.37, "txt": "LOS AGENTES SUBIERON", "key": "SUBIERON"}, {"t0": 135.37, "t1": 136.46, "txt": "CON ÉL HASTA", "key": "HASTA"}, {"t0": 136.46, "t1": 137.665, "txt": "LA COLINA.", "key": "COLINA"}, {"t0": 137.665, "t1": 139.195, "txt": "ILUMINARON LA ORILLA", "key": "ILUMINARON"}, {"t0": 139.195, "t1": 140.965, "txt": "CON SUS LINTERNAS.", "key": "LINTERNAS"}, {"t0": 140.965, "t1": 142.22, "txt": "LA MANTA SEGUÍA", "key": "SEGUÍA"}, {"t0": 142.22, "t1": 142.77, "txt": "AHÍ,", "key": ""}, {"t0": 142.77, "t1": 144.21, "txt": "EN EL PASTO.", "key": "PASTO"}, {"t0": 144.21, "t1": 145.18, "txt": "DOBLADA.", "key": "DOBLADA"}, {"t0": 145.18, "t1": 146.675, "txt": "PERO LA NIÑA…", "key": ""}, {"t0": 146.675, "t1": 148.17, "txt": "YA NO ESTABA.", "key": "ESTABA"}, {"t0": 148.17, "t1": 149.665, "txt": "—AQUÍ LA DEJÉ.", "key": ""}, {"t0": 149.665, "t1": 150.755, "txt": "¡LE JURO QUE", "key": ""}, {"t0": 150.755, "t1": 152.25, "txt": "AQUÍ LA DEJÉ!", "key": ""}, {"t0": 152.25, "t1": 153.11, "txt": "—SEÑOR…", "key": "SEÑOR"}, {"t0": 153.11, "t1": 154.145, "txt": "AQUÍ NO HAY", "key": ""}, {"t0": 154.145, "t1": 155.005, "txt": "NADIE.", "key": "NADIE"}, {"t0": 155.005, "t1": 156.26, "txt": "LOS POLICÍAS SE", "key": "POLICÍAS"}, {"t0": 156.26, "t1": 158.14, "txt": "MIRARON ENTRE ELLOS.", "key": "MIRARON"}, {"t0": 158.14, "t1": 159.395, "txt": "NADIE DIJO NADA", "key": "NADIE"}, {"t0": 159.395, "t1": 160.145, "txt": "MÁS.", "key": ""}, {"t0": 160.145, "t1": 161.73, "txt": "AL AMANECER VOLVIERON", "key": "VOLVIERON"}, {"t0": 161.73, "t1": 163.83, "txt": "CON PERROS RASTREADORES.", "key": "RASTREADORES"}, {"t0": 163.83, "t1": 165.25, "txt": "BUSCARON ENTRE LOS", "key": "BUSCARON"}, {"t0": 165.25, "t1": 166.075, "txt": "ARBUSTOS,", "key": "ARBUSTOS"}, {"t0": 166.075, "t1": 167.165, "txt": "EN EL BOSQUE", "key": "BOSQUE"}, {"t0": 167.165, "t1": 168.08, "txt": "Y EN LAS", "key": ""}, {"t0": 168.08, "t1": 169.56, "txt": "CASAS CERCANAS.", "key": "CERCANAS"}, {"t0": 169.56, "t1": 171.145, "txt": "NO ENCONTRARON SANGRE", "key": "ENCONTRARON"}, {"t0": 171.145, "t1": 172.805, "txt": "EN LA CARRETERA.", "key": "CARRETERA"}, {"t0": 172.805, "t1": 174.17, "txt": "NI UNA ABOLLADURA", "key": "ABOLLADURA"}, {"t0": 174.17, "t1": 175.61, "txt": "EN EL CARRO.", "key": "CARRO"}, {"t0": 175.61, "t1": 176.645, "txt": "NI UNA SOLA", "key": ""}, {"t0": 176.645, "t1": 177.735, "txt": "HUELLA DE LA", "key": "HUELLA"}, {"t0": 177.735, "t1": 178.54, "txt": "NIÑA.", "key": ""}, {"t0": 178.54, "t1": 179.455, "txt": "Y LO MÁS", "key": ""}, {"t0": 179.455, "t1": 180.225, "txt": "EXTRAÑO:", "key": "EXTRAÑO"}, {"t0": 180.225, "t1": 181.56, "txt": "NINGÚN HOSPITAL,", "key": "HOSPITAL"}, {"t0": 181.56, "t1": 182.97, "txt": "NINGUNA ESCUELA Y", "key": "NINGUNA"}, {"t0": 182.97, "t1": 184.665, "txt": "NINGUNA FAMILIA REPORTÓ", "key": "NINGUNA"}, {"t0": 184.665, "t1": 185.69, "txt": "A UNA NIÑA", "key": ""}, {"t0": 185.69, "t1": 187.045, "txt": "HERIDA O PERDIDA", "key": "PERDIDA"}, {"t0": 187.045, "t1": 188.25, "txt": "ESA NOCHE.", "key": "NOCHE"}, {"t0": 188.25, "t1": 189.78, "txt": "MAURICE NUNCA CAMBIÓ", "key": "MAURICE"}, {"t0": 189.78, "t1": 191.095, "txt": "SU HISTORIA.", "key": "HISTORIA"}, {"t0": 191.095, "t1": 192.405, "txt": "PERO TAMPOCO FUE", "key": "TAMPOCO"}, {"t0": 192.405, "t1": 193.555, "txt": "EL ÚNICO.", "key": "ÚNICO"}, {"t0": 193.555, "t1": 194.81, "txt": "EN NOVIEMBRE DE", "key": "NOVIEMBRE"}, {"t0": 194.81, "t1": 196.505, "txt": "MIL NOVECIENTOS NOVENTA", "key": "NOVECIENTOS"}, {"t0": 196.505, "t1": 197.335, "txt": "Y DOS,", "key": ""}, {"t0": 197.335, "t1": 199.18, "txt": "DIECIOCHO AÑOS DESPUÉS,", "key": "DIECIOCHO"}, {"t0": 199.18, "t1": 200.545, "txt": "UN CHOFER LLAMADO", "key": "LLAMADO"}, {"t0": 200.545, "t1": 201.91, "txt": "IAN SHARPE BAJABA", "key": "SHARPE"}, {"t0": 201.91, "t1": 203.0, "txt": "DE NOCHE POR", "key": "NOCHE"}, {"t0": 203.0, "t1": 204.66, "txt": "LA MISMA COLINA.", "key": "COLINA"}, {"t0": 204.66, "t1": 205.775, "txt": "SEGÚN CONTÓ,", "key": "SEGÚN"}, {"t0": 205.775, "t1": 207.03, "txt": "UNA MUJER JOVEN", "key": "MUJER"}, {"t0": 207.03, "t1": 208.67, "txt": "SALIÓ CORRIENDO FRENTE", "key": "CORRIENDO"}, {"t0": 208.67, "t1": 210.1, "txt": "A SU CARRO…", "key": "CARRO"}, {"t0": 210.1, "t1": 211.18, "txt": "Y ANTES DEL", "key": "ANTES"}, {"t0": 211.18, "t1": 212.215, "txt": "GOLPE SE LE", "key": "GOLPE"}, {"t0": 212.215, "t1": 213.8, "txt": "QUEDÓ MIRANDO DIRECTO", "key": "MIRANDO"}, {"t0": 213.8, "t1": 215.23, "txt": "A LOS OJOS.", "key": ""}, {"t0": 215.23, "t1": 215.89, "txt": "FRENÓ,", "key": "FRENÓ"}, {"t0": 215.89, "t1": 216.86, "txt": "SE BAJÓ Y", "key": ""}, {"t0": 216.86, "t1": 218.225, "txt": "SE ARRODILLÓ PARA", "key": "ARRODILLÓ"}, {"t0": 218.225, "t1": 219.535, "txt": "MIRAR DEBAJO DEL", "key": "DEBAJO"}, {"t0": 219.535, "t1": 220.395, "txt": "CARRO.", "key": "CARRO"}, {"t0": 220.395, "t1": 221.255, "txt": "—¿HOLA?", "key": ""}, {"t0": 221.255, "t1": 222.57, "txt": "¿DÓNDE ESTÁ?", "key": "DÓNDE"}, {"t0": 222.57, "t1": 224.175, "txt": "NO HABÍA NADIE.", "key": "HABÍA"}, {"t0": 224.175, "t1": 225.67, "txt": "NI UNA MARCA.", "key": "MARCA"}, {"t0": 225.67, "t1": 226.86, "txt": "FUE DIRECTO A", "key": "DIRECTO"}, {"t0": 226.86, "t1": 228.12, "txt": "LA POLICÍA.", "key": "POLICÍA"}, {"t0": 228.12, "t1": 229.455, "txt": "SEMANAS DESPUÉS,", "key": "SEMANAS"}, {"t0": 229.455, "t1": 230.655, "txt": "UN MUCHACHO DE", "key": "MUCHACHO"}, {"t0": 230.655, "t1": 231.99, "txt": "DIECINUEVE AÑOS,", "key": "DIECINUEVE"}, {"t0": 231.99, "t1": 233.215, "txt": "CHRIS DAWKINS,", "key": "DAWKINS"}, {"t0": 233.215, "t1": 234.36, "txt": "CONTÓ CASI LO", "key": "CONTÓ"}, {"t0": 234.36, "t1": 235.02, "txt": "MISMO:", "key": "MISMO"}, {"t0": 235.02, "t1": 236.275, "txt": "UNA MUJER CRUZÓ", "key": "MUJER"}, {"t0": 236.275, "t1": 237.155, "txt": "CORRIENDO,", "key": "CORRIENDO"}, {"t0": 237.155, "t1": 238.41, "txt": "SINTIÓ EL GOLPE", "key": "SINTIÓ"}, {"t0": 238.41, "t1": 239.795, "txt": "EN EL CAPÓ…", "key": ""}, {"t0": 239.795, "t1": 241.135, "txt": "Y AL BAJARSE,", "key": "BAJARSE"}, {"t0": 241.135, "t1": 242.685, "txt": "NO HABÍA NADA.", "key": "HABÍA"}, {"t0": 242.685, "t1": 243.71, "txt": "LLAMÓ A SU", "key": "LLAMÓ"}, {"t0": 243.71, "t1": 244.725, "txt": "PADRE Y A", "key": "PADRE"}, {"t0": 244.725, "t1": 245.985, "txt": "LA POLICÍA.", "key": "POLICÍA"}, {"t0": 245.985, "t1": 247.24, "txt": "BUSCARON EN LAS", "key": "BUSCARON"}, {"t0": 247.24, "t1": 248.54, "txt": "CUNETAS Y ENTRE", "key": "CUNETAS"}, {"t0": 248.54, "t1": 249.855, "txt": "LOS ÁRBOLES.", "key": "ÁRBOLES"}, {"t0": 249.855, "t1": 250.805, "txt": "OTRA VEZ,", "key": ""}, {"t0": 250.805, "t1": 251.61, "txt": "NADA.", "key": ""}, {"t0": 251.61, "t1": 252.755, "txt": "EN KENT MUCHA", "key": "MUCHA"}, {"t0": 252.755, "t1": 254.175, "txt": "GENTE RECUERDA QUE", "key": "RECUERDA"}, {"t0": 254.175, "t1": 255.595, "txt": "EN MIL NOVECIENTOS", "key": "NOVECIENTOS"}, {"t0": 255.595, "t1": 257.1, "txt": "SESENTA Y CINCO,", "key": "SESENTA"}, {"t0": 257.1, "t1": 258.19, "txt": "EN ESA MISMA", "key": "MISMA"}, {"t0": 258.19, "t1": 258.905, "txt": "COLINA,", "key": "COLINA"}, {"t0": 258.905, "t1": 259.995, "txt": "UN CHOQUE LE", "key": "CHOQUE"}, {"t0": 259.995, "t1": 261.14, "txt": "QUITÓ LA VIDA", "key": "QUITÓ"}, {"t0": 261.14, "t1": 262.22, "txt": "A UNA JOVEN", "key": "JOVEN"}, {"t0": 262.22, "t1": 263.19, "txt": "QUE IBA A", "key": ""}, {"t0": 263.19, "t1": 264.39, "txt": "CASARSE AL DÍA", "key": "CASARSE"}, {"t0": 264.39, "t1": 265.47, "txt": "SIGUIENTE.", "key": "SIGUIENTE"}, {"t0": 265.47, "t1": 266.64, "txt": "PARA ALGUNOS,", "key": "ALGUNOS"}, {"t0": 266.64, "t1": 267.785, "txt": "ELLA NUNCA SE", "key": "NUNCA"}, {"t0": 267.785, "t1": 268.765, "txt": "FUE DE ESA", "key": ""}, {"t0": 268.765, "t1": 269.845, "txt": "CARRETERA.", "key": "CARRETERA"}, {"t0": 269.845, "t1": 271.375, "txt": "LOS ESCÉPTICOS DICEN", "key": "ESCÉPTICOS"}, {"t0": 271.375, "t1": 272.78, "txt": "QUE LA NEBLINA,", "key": "NEBLINA"}, {"t0": 272.78, "t1": 274.025, "txt": "EL CANSANCIO Y", "key": "CANSANCIO"}, {"t0": 274.025, "t1": 275.28, "txt": "UNA LEYENDA MUY", "key": "LEYENDA"}, {"t0": 275.28, "t1": 276.975, "txt": "CONOCIDA PUEDEN ENGAÑAR", "key": "CONOCIDA"}, {"t0": 276.975, "t1": 278.39, "txt": "A CUALQUIERA.", "key": "CUALQUIERA"}, {"t0": 278.39, "t1": 279.535, "txt": "PERO NADIE HA", "key": "NADIE"}, {"t0": 279.535, "t1": 281.01, "txt": "PODIDO EXPLICAR QUÉ", "key": "EXPLICAR"}, {"t0": 281.01, "t1": 281.99, "txt": "FUE LO QUE", "key": ""}, {"t0": 281.99, "t1": 284.255, "txt": "GOLPEARON ESOS CONDUCTORES.", "key": "CONDUCTORES"}, {"t0": 284.255, "t1": 285.235, "txt": "ASÍ QUE SI", "key": ""}, {"t0": 285.235, "t1": 286.545, "txt": "ALGUNA VEZ BAJAS", "key": "ALGUNA"}, {"t0": 286.545, "t1": 287.635, "txt": "DE NOCHE POR", "key": "NOCHE"}, {"t0": 287.635, "t1": 288.725, "txt": "LA COLINA DE", "key": "COLINA"}, {"t0": 288.725, "t1": 289.93, "txt": "BLUE BELL…", "key": ""}, {"t0": 289.93, "t1": 291.065, "txt": "Y UNA FIGURA", "key": "FIGURA"}, {"t0": 291.065, "t1": 292.42, "txt": "APARECE FRENTE A", "key": "APARECE"}, {"t0": 292.42, "t1": 293.625, "txt": "TUS FAROS…", "key": "FAROS"}, {"t0": 293.625, "t1": 295.395, "txt": "¿TÚ TE DETENDRÍAS?", "key": "DETENDRÍAS"}, {"t0": 295.395, "t1": 296.76, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 296.76, "t1": 298.235, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 298.235, "t1": 298.89, "txt": "TERROR.", "key": "TERROR"}], "nota": "...atropellé a una niña en la colina de Blue Bell. La envolví en una manta y la dejé en el pasto. Cuando volvimos, solo estaba la manta."};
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

  // ---------- T9: colina de Blue Bell (Kent), carretera de noche, comisaría de Rochester ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 5, 2); scene.add(rojo);
  const azul = new THREE.PointLight('#3a7bff', 0, 12, 2); scene.add(azul);
  const maurice = personaje({ adulto: true, piel: '#e6b48c', pelo: '#4a3222', ojos: '#3a2a1a', ropa: '#6a5a3a', peinado: 'corto', bigote: true });
  const nina = personaje({ piel: '#f0d2bc', pelo: '#6a4224', ojos: '#3a2a1a', ropa: '#f4f1ea', peinado: 'largo', liso: true });
  const agente = personaje({ adulto: true, piel: '#efc29e', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#16213a', peinado: 'corto', gorra: true, liso: true });
  const agente2 = personaje({ adulto: true, piel: '#e2b48e', pelo: '#2a1a10', ojos: '#2a3a4a', ropa: '#16213a', peinado: 'corto', gorra: true, liso: true });
  const ian = personaje({ adulto: true, piel: '#f0c8a6', pelo: '#2a2420', ojos: '#2a3a5a', ropa: '#3a4a6a', peinado: 'corto', lentes: true });
  const chris = personaje({ adulto: true, piel: '#f2cca8', pelo: '#a0703a', ojos: '#3a5a3a', ropa: '#8a2a2a', peinado: 'corto' });
  const mujer = personaje({ adulto: true, piel: '#ece8e4', pelo: '#1e1410', ojos: '#202020', ropa: '#f4f4f2', peinado: 'largo', liso: true });
  mujer.g.traverse(o => { if (o.isMesh && o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.72; if (o.material.emissive) { o.material.emissive.set('#8a9ab8'); o.material.emissiveIntensity = 0.35; } } });
  const todos = [maurice, nina, agente, agente2, ian, chris, mujer];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  const linterna = new THREE.SpotLight('#fff4d8', 0, 12, 0.3, 0.5, 1.5); linterna.castShadow = true; scene.add(linterna, linterna.target);
  const linterna2 = new THREE.SpotLight('#fff4d8', 0, 12, 0.3, 0.5, 1.5); scene.add(linterna2, linterna2.target);

  // ---------- la carretera de la colina ----------
  const ruta = new THREE.Group(); ruta.position.set(-60, 0, 0); scene.add(ruta); const RX = ruta.position.x;
  { const pasto = new THREE.Mesh(new THREE.PlaneGeometry(60, 140), fis({ color: '#1c2a1c', roughness: 1 })); pasto.rotation.x = -Math.PI / 2; pasto.receiveShadow = true; ruta.add(pasto);
    const texAsf = lienzo(256, 1024, (c, w, h) => { c.fillStyle = '#2a2c30'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 4000; i++) { const l = 30 + rnd() * 40; c.fillStyle = `rgb(${l},${l},${l + 4})`; c.fillRect(rnd() * w, rnd() * h, 2, 2); }
      c.fillStyle = '#e8e2c8'; for (let y = 0; y < h; y += 128) c.fillRect(w / 2 - 4, y, 8, 64); c.fillRect(8, 0, 6, h); c.fillRect(w - 14, 0, 6, h); });
    texAsf.wrapS = texAsf.wrapT = THREE.RepeatWrapping; texAsf.repeat.set(1, 14);
    const asf = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 140), fis({ map: texAsf, roughness: 0.75, clearcoat: 0.2 })); asf.rotation.x = -Math.PI / 2; asf.position.y = 0.01; asf.receiveShadow = true; ruta.add(asf);
    const matTronco = fis({ color: '#2a1c12', roughness: 1 }), matHoja = [fis({ color: '#14301c', roughness: 0.9 }), fis({ color: '#1a3a22', roughness: 0.9 }), fis({ color: '#102818', roughness: 0.9 })];
    for (let i = 0; i < 150; i++) { const s = i % 2 ? 1 : -1, x = s * (5.0 + rnd() * 14), z = -68 + rnd() * 136, h = 3 + rnd() * 3;
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, h * 0.4, 8), matTronco); tr.position.set(x, h * 0.2, z); ruta.add(tr);
      const co = new THREE.Mesh(i % 3 ? new THREE.ConeGeometry(0.9 + rnd() * 0.6, h, 10) : new THREE.SphereGeometry(1.1 + rnd() * 0.6, 12, 10), matHoja[i % 3]); co.position.set(x, h * 0.4 + (i % 3 ? h * 0.45 : 0.9), z); co.castShadow = true; ruta.add(co); }
    for (let i = 0; i < 60; i++) { const s = i % 2 ? 1 : -1; const b = new THREE.Mesh(new THREE.SphereGeometry(0.35 + rnd() * 0.3, 10, 8), matHoja[i % 3]); b.position.set(s * (3.8 + rnd() * 1.5), 0.2, -60 + rnd() * 120); b.scale.y = 0.7; ruta.add(b); }
    const cieloR = new THREE.Mesh(new THREE.PlaneGeometry(200, 60), new THREE.MeshBasicMaterial({ fog: false, map: lienzo(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#050916'); gr.addColorStop(1, '#1a2848'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff'; for (let i = 0; i < 90; i++) c.fillRect(rnd() * w, rnd() * h * 0.6, 1, 1); c.fillStyle = '#eef2ff'; c.shadowColor = '#cfe0ff'; c.shadowBlur = 12; c.beginPath(); c.arc(70, 28, 9, 0, 7); c.fill(); }) }));
    cieloR.position.set(0, 18, -70); ruta.add(cieloR); ruta.userData.cielo = cieloR;
    const cieloR2 = cieloR.clone(); cieloR2.position.set(0, 18, 70); cieloR2.rotation.y = Math.PI; ruta.add(cieloR2);
    const lunaR = new THREE.DirectionalLight('#8fa8e8', 0.9); lunaR.position.set(RX - 10, 14, -20); lunaR.target.position.set(RX, 0, 0); scene.add(lunaR, lunaR.target);
    // neblina baja
    const nieblas = []; const texNie = lienzo(128, 128, (c, w, h) => { const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(200,210,230,0.5)'); gr.addColorStop(1, 'rgba(200,210,230,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
    for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.2), new THREE.MeshBasicMaterial({ map: texNie, transparent: true, opacity: 0.35, depthWrite: false })); m.position.set(-8 + rnd() * 16, 0.5 + rnd() * 0.7, -60 + rnd() * 120); m.userData.v = 0.2 + rnd() * 0.4; ruta.add(m); nieblas.push(m); }
    ruta.userData.nieblas = nieblas; }
  // manta en el pasto
  const manta = new THREE.Group(); ruta.add(manta); manta.position.set(4.1, 0, 0.5);
  const texManta = lienzo(256, 256, (c, w, h) => { c.fillStyle = '#7a5a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(30,60,40,0.7)'; c.lineWidth = 10; for (let x = 0; x < w; x += 48) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); c.beginPath(); c.moveTo(0, x); c.lineTo(w, x); c.stroke(); }
    c.strokeStyle = 'rgba(220,200,160,0.5)'; c.lineWidth = 3; for (let x = 20; x < w; x += 48) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); c.beginPath(); c.moveTo(0, x); c.lineTo(w, x); c.stroke(); } });
  const matManta = fis({ map: texManta, roughness: 1, sheen: 1, sheenColor: new THREE.Color('#e0c8a0') });
  const mantaPlana = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, 1.5), matManta); mantaPlana.position.y = 0.04; mantaPlana.receiveShadow = true; manta.add(mantaPlana);
  const mantaBulto = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.9, 8, 16), matManta); mantaBulto.rotation.x = Math.PI / 2; mantaBulto.position.set(0, 0.24, 0.35); mantaBulto.scale.set(1.1, 1, 0.75); mantaBulto.castShadow = true; manta.add(mantaBulto);
  // carros
  const carro = (color, poli) => { const g = new THREE.Group(); ruta.add(g);
    const mc = fis({ color, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1, metalness: 0.2 }), mv = fis({ color: '#a8c0e0', transparent: true, opacity: 0.18, roughness: 0.02, clearcoat: 1 });
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.6, 3.9), mc); cuerpo.position.y = 0.55; cuerpo.castShadow = true; g.add(cuerpo);
    const techo = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.07, 1.6), mc); techo.position.set(0, 1.56, -0.25); g.add(techo);
    for (const [x, z] of [[-0.74, 0.55], [0.74, 0.55], [-0.74, -1.05], [0.74, -1.05]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.08), mc); p.position.set(x, 1.2, z); p.rotation.x = z > 0 ? -0.35 : 0.3; g.add(p); }
    const para = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.78), mv); para.position.set(0, 1.2, 0.6); para.rotation.x = -0.35; g.add(para);
    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 24), fis({ color: '#111', roughness: 0.5 })); volante.position.set(-0.4, 0.86, 0.42); volante.rotation.x = -1.0; g.add(volante);
    for (const [x, z] of [[-0.78, 1.25], [0.78, 1.25], [-0.78, -1.25], [0.78, -1.25]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 20), fis({ color: '#111', roughness: 0.8 })); r.rotation.z = Math.PI / 2; r.position.set(x, 0.32, z); g.add(r); }
    const faroM = new THREE.MeshBasicMaterial({ color: '#fff6d8' }), colaM = new THREE.MeshBasicMaterial({ color: '#ff2020' });
    for (const x of [-0.55, 0.55]) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.13, 20), faroM); f.position.set(x, 0.62, 1.952); g.add(f);
      const c = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.12), colaM); c.position.set(x, 0.66, -1.952); c.rotation.y = Math.PI; g.add(c); }
    if (poli) { const fr = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.12, 3.92), fis({ color: '#1b3a9a', roughness: 0.4 })); fr.position.y = 0.6; g.add(fr);
      const sir = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.25), new THREE.MeshBasicMaterial({ color: '#3a7bff' })); sir.position.set(0, 1.66, -0.25); g.add(sir); g.userData.sir = sir; }
    g.visible = false; return g; };
  const carM = carro('#2f4a3a'), carP = carro('#e8e8ea', true), carI = carro('#7a1a1a');
  const carros = [carM, carP, carI];
  const faros = new THREE.SpotLight('#fff2d0', 0, 40, 0.42, 0.45, 1.2); faros.castShadow = true; scene.add(faros, faros.target);
  const faros2 = new THREE.SpotLight('#fff2d0', 0, 40, 0.42, 0.45, 1.2); scene.add(faros2, faros2.target);
  const L = (car, x, y, z) => { car.updateMatrixWorld(); return car.localToWorld(new THREE.Vector3(x, y, z)); };
  const encender = (car, luz = faros, cola = true) => { luz.intensity = 90; luz.position.copy(L(car, 0, 0.7, 2.0)); luz.target.position.copy(L(car, 0, 0, 14));
    if (cola) { rojo.intensity = 3; rojo.position.copy(L(car, 0, 0.8, -2.5)); } };
  const ponCarro = (car, x, z, ry = 0) => { car.visible = true; car.position.set(x - RX, 0, z); car.rotation.set(0, ry, 0); };
  const W2 = (car, x, y, z) => L(car, x, y, z);       // punto del carro en el mundo
  // perros rastreadores
  const perro = () => { const g = new THREE.Group(); const m = fis({ color: '#5a3a1e', roughness: 0.9, sheen: 1, sheenColor: new THREE.Color('#c8a070') });
    const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.5, 8, 12), m); c.rotation.x = Math.PI / 2; c.position.y = 0.45; g.add(c);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), m); k.position.set(0, 0.62, 0.42); g.add(k);
    const ho = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.12, 6, 8), m); ho.rotation.x = Math.PI / 2; ho.position.set(0, 0.56, 0.56); g.add(ho);
    for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), m); o.scale.set(0.5, 1.4, 1); o.position.set(s * 0.12, 0.6, 0.38); g.add(o); }
    for (const [x, z] of [[-0.1, 0.25], [0.1, 0.25], [-0.1, -0.25], [0.1, -0.25]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.36), m); p.position.set(x, 0.18, z); g.add(p); }
    g.visible = false; ruta.add(g); return g; };
  const perros = [perro(), perro()];
  // comisaría de Rochester
  const comisaria = new THREE.Group(); comisaria.position.set(0, 0, -40); scene.add(comisaria);
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#3a3a3e', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; comisaria.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#8a8a78', roughness: 0.9 })); pa.position.set(0, 2.5, -2); comisaria.add(pa);
    const cartel = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshBasicMaterial({ map: lienzo(512, 128, (c, w, h) => { c.fillStyle = '#16213a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 64px sans-serif'; c.textAlign = 'center'; c.fillText('POLICE', w / 2, 88); }) }));
    cartel.position.set(0, 2.3, -1.98); comisaria.add(cartel);
    const esc = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.8), matMadera); esc.position.set(0, 0.75, 0); comisaria.add(esc);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.7, 0.05), matMadera); fr.position.set(0, 0.38, 0.38); comisaria.add(fr);
    const maq = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.3), fis({ color: '#2a2a2a', roughness: 0.3, clearcoat: 1 })); maq.position.set(0.4, 0.85, 0.05); comisaria.add(maq);
    const tel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.18), fis({ color: '#111', roughness: 0.3, clearcoat: 1 })); tel.position.set(-0.5, 0.83, 0); comisaria.add(tel);
    const hoja = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.26), fis({ color: '#f4f1e8' })); hoja.position.set(0, 0.79, 0.1); hoja.rotation.x = -Math.PI / 2; comisaria.add(hoja);
    const lamp = new THREE.PointLight('#ffd8a0', 5, 6, 2); lamp.position.set(0.5, 1.8, 0.6); comisaria.add(lamp); }
  const C0 = comisaria.position;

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
    `font-family:Maq;font-size:${k3 * 28}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">DECLARACIÓN · POLICÍA DE ROCHESTER · JULIO 1974</div>${txt}<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 32}px;color:#1a2a6a">M. Goodenough</div></div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${txt}</div>`;
  const destello = (a) => `<div style="position:absolute;inset:0;background:rgba(255,255,255,${a})"></div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const salaModo = (s) => { dorm.visible = s === 'dorm'; sala.visible = s === 'sala'; };
  const brazosNormal = (p) => p.brazos.forEach((b, j) => b.rotation.set(0, 0, (j ? 1 : -1) * 0.25));
  const alVolante = (p, car) => { const s = W2(car, -0.4, 1.2, -0.15); pon(p, s.x, s.y, s.z, car.rotation.y); p.brazos.forEach(b => b.rotation.set(-1.25, 0, 0)); };
  const fondoNoche = new THREE.Color('#05070d'), fondoAlba = new THREE.Color('#2a3650'), nieblaNoche = new THREE.Color('#0a1020'), nieblaAlba = new THREE.Color('#5a6680');
  const camaraManejo = (car, k, lado = 1) => { const a = W2(car, lado * 3.2, 1.6, -4.5 + k * 1.5), b = W2(car, 0, 0.8, 2.5); cam.fov = vert ? 50 : 40; cam.position.copy(a); cam.lookAt(b); };
  const pov = (car, k) => { const a = W2(car, -0.4, 1.3, 0.2), b = W2(car, -0.2, 0.9, 12); cam.fov = vert ? 58 : 46; cam.position.copy(a); cam.lookAt(b); };

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; azul.intensity = 0; linterna.intensity = 0; linterna2.intensity = 0; faros.intensity = 0; faros2.intensity = 0;
    carros.forEach(c => c.visible = false); perros.forEach(p => p.visible = false); manta.visible = false; mantaBulto.visible = false;
    todos.forEach(p => { brazosNormal(p); p.g.rotation.set(0, 0, 0); });
    const alba = !!sh.alba; scene.background.copy(alba ? fondoAlba : fondoNoche); scene.fog.color.copy(alba ? nieblaAlba : nieblaNoche); scene.fog.density = alba ? 0.03 : 0.045;
    ruta.userData.nieblas.forEach(m => { m.position.x = ((m.position.x + 8 + 0.016 * m.userData.v) % 16) - 8; m.quaternion.copy(cam.quaternion); });
    salaModo('x');
    const R = (x, y, z) => new THREE.Vector3(RX + x, y, z);
    const linternas = (a, b, tx, ty, tz) => { linterna.intensity = 30; linterna.position.copy(a.g.position).add(new THREE.Vector3(0, -0.4, 0.2)); linterna.target.position.set(tx + Math.sin(t) * 0.4, ty, tz);
      a.brazos[1].rotation.set(-1.2, 0, -0.2);
      if (b) { linterna2.intensity = 24; linterna2.position.copy(b.g.position).add(new THREE.Vector3(0, -0.4, 0.2)); linterna2.target.position.set(tx - Math.sin(t * 0.8) * 0.5, ty, tz + 0.4); b.brazos[1].rotation.set(-1.2, 0, -0.2); } };
    const sirena = () => { azul.intensity = 8 + Math.sin(t * 14) * 8; azul.position.copy(W2(carP, 0, 2.2, -0.25)); carP.userData.sir.material.color.set(Math.sin(t * 14) > 0 ? '#3a7bff' : '#0a1a40'); };
    switch (sh.n) {
      case 'gancho': case 'final': { // carro bajando la colina, figura en la carretera
        const z = -24 + k * 10; ponCarro(carM, RX - 1.3, z); encender(carM); mostrar(sh.n === 'gancho' || k > 0.5 ? nina : null); pon(nina, RX - 1.2, 1.22, z + 13, Math.PI);
        expre(nina, t, 0, { miedo: 0.1, mirar: [0, 0] }); nina.parpado(0); const zg = z + 13;
        cam.fov = vert ? 46 : 36; cam.position.set(RX - 0.4 + k * 0.2, 1.15, zg + 3.6); cam.lookAt(RX - 1.2, 1.0, zg - 6); break; }
      case 'paisaje': case 'colina': case 'nadie_explica': { const z = -30 + k * 14; ponCarro(carM, RX - 1.3, z); encender(carM); mostrar();
        cam.fov = vert ? 55 : 44; cam.position.set(RX + 7 - k * 2, 7 + k * 1.5, z + 16); cam.lookAt(RX - 1, 0.5, z + 2);
        if (sh.n === 'nadie_explica') { carM.visible = false; faros.intensity = 0; rojo.intensity = 0; cam.position.set(RX + 2, 4 + k, 18 - k * 4); cam.lookAt(RX, 0.6, -10); } break; }
      case 'maneja': case 'cansado': case 'maurice_piensa': { const z = -10 + ti * 6; ponCarro(carM, RX - 1.3, z); encender(carM); mostrar(maurice); alVolante(maurice, carM);
        expre(maurice, t, 0, { miedo: sh.n === 'maurice_piensa' ? 0.7 : 0.2, mirar: [0, 0] }); if (sh.n === 'cansado') maurice.parpado(0.45 + Math.max(0, Math.sin(t * 2)) * 0.4);
        if (sh.n === 'maurice_piensa') { carM.visible = false; faros.intensity = 0; rojo.intensity = 0; pon(maurice, RX + 4.6, 1.62, 1.2, -1.0); maurice.parpado(parp(t, 0)); caraCam(maurice, 1.85, 0.35, 30); break; }
        caraCam(maurice, 2.0, 0.3, 30); llave.intensity = 1.6; break; }
      case 'viaje': case 'rapido': { const z = -20 + ti * (sh.n === 'rapido' ? 12 : 6); ponCarro(carM, RX - 1.3, z); encender(carM); mostrar(maurice); alVolante(maurice, carM); expre(maurice, t, 0, { miedo: sh.n === 'rapido' ? 1 : 0.2 });
        camaraManejo(carM, k, sh.n === 'rapido' ? -1 : 1); break; }
      case 'aparece': case 'mujer_aparece': case 'figura_final': { const z = -8 + k * 3.5; ponCarro(sh.n === 'mujer_aparece' ? carI : carM, RX - 1.3, z); const car = sh.n === 'mujer_aparece' ? carI : carM; encender(car, faros, false);
        const fig = sh.n === 'mujer_aparece' || sh.n === 'figura_final' ? mujer : nina; mostrar(fig); pon(fig, RX - 1.25, fig === nina ? 1.22 : 1.62, z + 9 - k * 1.5, Math.PI);
        expre(fig, t, 0, { miedo: 0.05, mirar: [0, 0.05] }); fig.parpado(0); pov(car, k);
        if (sh.n === 'figura_final' && k > 0.85) extra = destello((k - 0.85) * 5); break; }
      case 'freno': case 'freno_ian': { const car = sh.n === 'freno' ? carM : carI; const fr = Math.min(1, ti / 1.6), z = -6 + (1 - Math.pow(1 - fr, 2)) * 3.5;
        ponCarro(car, RX - 1.3, z); car.rotation.x = -0.03 * (1 - fr); encender(car); mostrar(); cam.fov = vert ? 42 : 34;
        cam.position.set(RX + 2.6 + Math.sin(t * 60) * 0.02 * (fr < 1), 1.1, z + 6.5); cam.lookAt(RX - 1.3, 0.6, z + 0.5);
        if (sh.golpe && t >= sh.golpe && t < sh.golpe + 0.5) { extra = golpe('¡PUM!') + destello(0.5 - (t - sh.golpe)); cam.position.y += Math.sin(t * 90) * 0.04; } break; }
      case 'se_baja': { ponCarro(carM, RX - 1.3, -2.5); rojo.intensity = 4; rojo.position.copy(W2(carM, 0, 0.8, -2.8)); faros.intensity = 0;
        mostrar(maurice, nina); pon(maurice, RX - 0.6 + Math.min(0.6, ti * 0.3), 1.62, -5.0, Math.PI + 0.4); expre(maurice, t, 0, { miedo: 1, mirar: [0, -0.5] });
        pon(nina, RX - 1.4, 0.62, -6.4, 0.2); expre(nina, t, 0, { miedo: 0.3, mirar: [0, 0.2] }); nina.parpado(0);
        cam.fov = vert ? 46 : 36; cam.position.set(RX + 2.2, 1.5, -9.5 + k * 0.5); cam.lookAt(RX - 1.0, 0.8, -4.8); break; }
      case 'nina': case 'nina_mira': { mostrar(nina); pon(nina, RX - 1.4, 0.62, -6.4, 0.2); rojo.intensity = 3; rojo.position.set(RX - 1.0, 0.9, -4.8);
        expre(nina, t, 0, { miedo: 0.2, mirar: [0.15, 0.25] }); nina.parpado(sh.n === 'nina_mira' ? 0 : parp(t, 1)); caraCam(nina, sh.n === 'nina_mira' ? 1.6 : 2.2, 0.3, 30, 0.0, -0.1);
        if (sh.n === 'nina_mira') { llave.intensity = 1.2; cam.fov *= 1 - k * 0.25; } break; }
      case 'pregunta': case 'esperame': { mostrar(maurice); const ag = sh.n === 'esperame'; pon(maurice, ag ? RX + 3.4 : RX - 1.0, 1.15, ag ? 0.4 : -5.6, ag ? 1.2 : Math.PI + 0.6);
        maurice.brazos.forEach(b => b.rotation.set(-0.9, 0, 0)); expre(maurice, t, 0, { miedo: 1, mirar: [0.3, -0.3], spk: 'M' }); rojo.intensity = ag ? 0 : 2.5; rojo.position.set(RX - 1.2, 0.9, -4.6);
        caraCam(maurice, 1.85, 0.35, 30); break; }
      case 'manta': case 'acuesta': { manta.visible = true; mantaBulto.visible = false; mostrar(maurice, nina); ponCarro(carM, RX - 1.3, -2.5); rojo.intensity = 3; rojo.position.copy(W2(carM, 0, 0.8, -2.8));
        pon(nina, RX + 4.1, 0.25, 0.1, 0); nina.g.rotation.x = -Math.PI / 2; mantaBulto.visible = true; nina.parpado(0); nina.mirar(0, 0.4); nina.abrir(0.02);
        pon(maurice, RX + 3.3, 1.05, 0.5, 1.3); maurice.brazos.forEach(b => b.rotation.set(-1.0, 0, 0)); expre(maurice, t, 0, { miedo: 0.9, mirar: [0.3, -0.6] });
        cam.fov = vert ? 44 : 34; cam.position.set(RX + 2.4 + k * 0.3, 1.9, 3.4); cam.lookAt(RX + 3.9, 0.5, 0.4); break; }
      case 'pide_ayuda': { mostrar(maurice); manta.visible = true; mantaBulto.visible = true; const z2 = -30 + ti * 9; ponCarro(carI, RX + 1.3, z2); encender(carI, faros2, false);
        pon(maurice, RX + 0.6, 1.62, 1.5, -0.9); llave.intensity = 2; llave.position.set(RX + 2, 2.2, 3); expre(maurice, t, 0, { miedo: 1, mirar: [0.3, 0] }); maurice.brazos[0].rotation.set(-2.6 + Math.sin(t * 9) * 0.4, 0, -0.3); maurice.brazos[1].rotation.set(-2.4 + Math.sin(t * 9 + 1) * 0.4, 0, 0.3);
        cam.fov = vert ? 50 : 40; cam.position.set(RX + 3.0, 1.6, 5.0); cam.lookAt(RX + 0.2, 1.2, -0.5); break; }
      case 'comisaria': case 'declara': case 'tranquilo': { mostrar(maurice, agente); pon(maurice, C0.x - 0.2, 1.62, C0.z + 1.3, Math.PI); pon(agente, C0.x + 0.1, 1.35, C0.z - 0.5, 0);
        expre(maurice, t, 0, { miedo: 1, mirar: [0, 0], spk: 'M' }); expre(agente, t, 1, { miedo: 0.3, mirar: [0, 0], spk: 'P', fase: 1 }); agente.brazos.forEach(b => b.rotation.set(-0.9, 0, 0));
        maurice.brazos.forEach((b, j) => b.rotation.set(-0.8 - Math.abs(Math.sin(t * 3 + j)) * 0.4, 0, 0));
        if (sh.n === 'comisaria') { cam.fov = vert ? 46 : 36; cam.position.set(C0.x + 5.5 - k * 0.4, 1.7, C0.z + 0.45); cam.lookAt(C0.x - 0.1, 1.25, C0.z + 0.4); llave.intensity = 2; llave.position.set(C0.x + 1.5, 2.2, C0.z + 1); }
        else if (sh.n === 'declara') { maurice.g.rotation.y = Math.PI + 1.2; caraCam(maurice, 1.85, -0.35, 30); }
        else { maurice.g.visible = false; caraCam(agente, 1.85, 0.35, 30); } break; }
      case 'suben': { ponCarro(carP, RX + 1.2, 6 + (1 - k) * 8, Math.PI); ponCarro(carM, RX - 1.3, -2.5); sirena(); encender(carP, faros2, false);
        mostrar(agente, agente2, maurice); pon(maurice, RX + 2.3, 1.62, 3.0, 2.2); pon(agente, RX + 2.8, 1.62, 3.6 + (1 - k) * 2, 2.8); pon(agente2, RX + 3.6, 1.62, 3.0 + (1 - k) * 2, 2.6);
        [maurice, agente, agente2].forEach((p, i) => expre(p, t, 0, { miedo: i ? 0.3 : 1, mirar: [0, 0], fase: i }));
        cam.fov = vert ? 50 : 40; cam.position.set(RX - 2.6, 2.3, -3.5); cam.lookAt(RX + 2.0, 1.0, 5.0); llave.intensity = 2; llave.position.set(RX + 1, 2.4, 0.5); break; }
      case 'linternas': case 'manta_vacia': case 'se_miran': { manta.visible = true; mantaBulto.visible = false; ponCarro(carP, RX + 1.2, 6, Math.PI); sirena();
        mostrar(agente, agente2, maurice); pon(agente, RX + 2.6, 1.62, 2.3, 2.6); pon(agente2, RX + 3.0, 1.62, -1.6, 0.4); pon(maurice, RX + 2.0, 1.62, 0.4, 1.6);
        linternas(agente, agente2, RX + 4.1, 0.1, 0.5);
        [agente, agente2, maurice].forEach((p, i) => expre(p, t, 0, { miedo: i === 2 ? 1 : 0.5, mirar: [0, -0.5], fase: i }));
        if (sh.n === 'linternas') { cam.fov = vert ? 48 : 38; cam.position.set(RX + 7.4, 2.1, 1.0 - k * 0.5); cam.lookAt(RX + 2.8, 0.9, 0.6); llave.intensity = 2.4; llave.position.set(RX + 4.5, 2.4, 0.8); }
        else if (sh.n === 'manta_vacia') { cam.fov = vert ? 42 : 34; cam.position.set(RX + 2.5, 1.7 - k * 0.3, 2.8); cam.lookAt(RX + 4.1, 0.05, 0.4); if (t > (sh.golpe || 1e9) && t < sh.golpe + 0.4) extra = golpe('¡NO ESTABA!'); }
        else { maurice.g.visible = false; pon(agente, RX + 2.9, 1.62, 1.1, 3.0); pon(agente2, RX + 3.1, 1.62, -0.3, -0.14); agente.mirar(0.2, 0); agente2.mirar(-0.2, 0); linterna.intensity = 0; linterna2.intensity = 0;
          cam.fov = vert ? 42 : 34; cam.position.set(RX + 7.6, 1.7, 0.4); cam.lookAt(RX + 3.0, 1.4, 0.4); llave.intensity = 2.2; llave.position.set(RX + 4.5, 2.2, 0.4); } break; }
      case 'la_deje': case 'no_hay': { manta.visible = true; sirena(); ponCarro(carP, RX + 1.2, 6, Math.PI);
        const p = sh.n === 'la_deje' ? maurice : agente; mostrar(p); pon(p, RX + 2.6, 1.62, 0.8, sh.n === 'la_deje' ? 2.0 : 1.4);
        expre(p, t, 0, { miedo: sh.n === 'la_deje' ? 1 : 0.6, mirar: [0.2, 0], spk: sh.n === 'la_deje' ? 'M' : 'P' }); if (sh.n === 'la_deje') p.brazos[0].rotation.set(-1.4 + Math.sin(t * 5) * 0.2, 0, 0);
        caraCam(p, 1.85, 0.35, 30); break; }
      case 'perros': { manta.visible = true; mostrar(agente, agente2); pon(agente, RX + 6 + k * 1.5, 1.62, -2 + k * 2, 1.2); pon(agente2, RX + 8 - k, 1.62, 3 - k, 2.0);
        perros.forEach((d, i) => { d.visible = true; d.position.set(6.8 + i * 1.3 + k * 1.5, 0, -1.2 + i * 2.4 - k); d.rotation.y = 1.2 + Math.sin(t * 2 + i) * 0.4; d.position.y = Math.abs(Math.sin(t * 8 + i)) * 0.05; });
        [agente, agente2].forEach((p, i) => { expre(p, t, 0, { miedo: 0.3, mirar: [0, -0.3], fase: i }); p.g.position.y += Math.abs(Math.sin(t * 6 + i)) * 0.03; });
        cam.fov = vert ? 50 : 40; cam.position.set(RX + 4.0, 2.0, 5.0); cam.lookAt(RX + 7.5, 0.7, 0.5); break; }
      case 'sin_sangre': { ponCarro(carM, RX - 1.3, -2.5); mostrar(agente); pon(agente, RX - 0.2, 1.62, 0.6, Math.PI + 0.7); linternas(agente, null, RX - 1.3, 0.6, -0.6); expre(agente, t, 0, { miedo: 0.5, mirar: [0, -0.5] });
        cam.fov = vert ? 46 : 36; cam.position.set(RX + 1.2, 1.5, 3.2 - k * 0.3); cam.lookAt(RX - 1.0, 0.6, -0.8); break; }
      case 'informe': { mostrar(agente); pon(agente, C0.x + 0.1, 1.35, C0.z - 0.5, 0); expre(agente, t, 0, { miedo: 0.4, mirar: [0, -0.4] }); agente.brazos.forEach(b => b.rotation.set(-1.0, 0, 0));
        if (k > 0.2 && D.nota) extra = notaHTML(D.nota);
        cam.fov = vert ? 44 : 34; cam.position.set(C0.x + 1.0, 1.7, C0.z + 1.8 - k * 0.3); cam.lookAt(C0.x, 1.0, C0.z); break; }
      case 'ian': case 'chris': { const p = sh.n === 'ian' ? ian : chris; const car = sh.n === 'ian' ? carI : carM; const z = -10 + ti * 6; ponCarro(car, RX - 1.3, z); encender(car); mostrar(p); alVolante(p, car);
        expre(p, t, 0, { miedo: 0.15 }); caraCam(p, 2.0, 0.3, 30); llave.intensity = 1.6; break; }
      case 'arrodilla': case 'debajo': { ponCarro(carI, RX - 1.3, -2.5); encender(carI); mostrar(ian);
        if (sh.n === 'arrodilla') { pon(ian, RX - 1.3, 0.95, 0.9, Math.PI + 1.3); expre(ian, t, 0, { miedo: 1, mirar: [0, -0.6] }); ian.brazos.forEach(b => b.rotation.set(-0.6, 0, 0)); ian.cab.rotation.x = 0.4;
          cam.fov = vert ? 46 : 36; cam.position.set(RX - 3.4, 1.1, 1.6 - k * 0.3); cam.lookAt(RX - 1.3, 0.7, 0.6); llave.intensity = 2; llave.position.set(RX - 2.4, 1.8, 1.4); }
        else { ian.g.visible = false; cam.fov = vert ? 60 : 48; cam.position.set(RX - 1.0, 0.16, 1.9); cam.lookAt(RX - 1.3, 0.14, -3.0); } break; }
      case 'hola': { ponCarro(carI, RX - 1.3, -2.5); encender(carI); mostrar(ian); pon(ian, RX + 0.3, 1.62, 0.8, Math.PI + 1.2); expre(ian, t, 0, { miedo: 1, mirar: [Math.sin(t * 1.4) * 0.6, 0], spk: 'I' }); caraCam(ian, 1.85, 0.35, 30); break; }
      case 'buscan': { mostrar(chris, agente); ponCarro(carM, RX - 1.3, -2.5); ponCarro(carP, RX + 1.2, 10, Math.PI); sirena(); encender(carM);
        pon(chris, RX + 3.6, 1.62, -1.0, 1.0); pon(agente, RX + 4.4, 1.62, 1.6, 2.0); linternas(agente, chris, RX + 6.5, 0.3, 0.2);
        [chris, agente].forEach((p, i) => expre(p, t, 0, { miedo: i ? 0.4 : 1, mirar: [0.3, -0.2], fase: i }));
        cam.fov = vert ? 50 : 40; cam.position.set(RX + 0.4, 2.0, 5.6 - k * 0.5); cam.lookAt(RX + 4.4, 0.9, -0.2); break; }
      case 'novia': case 'novia_lejos': { mostrar(mujer); const lejos = sh.n === 'novia_lejos'; pon(mujer, RX - 0.3, 1.62 + Math.sin(t * 1.3) * 0.03, lejos ? -12 : -3, 0.2);
        expre(mujer, t, 0, { miedo: 0.15, mirar: [0, 0] }); mujer.parpado(0.15);
        mujer.g.traverse(o => { if (o.isMesh && o.material) o.material.opacity = lejos ? 0.72 * (1 - k * 0.85) : 0.72; });
        if (lejos) { cam.fov = vert ? 48 : 38; cam.position.set(RX + 1.5, 1.6, 6 - k * 2); cam.lookAt(RX - 0.3, 1.3, -12); }
        else caraCam(mujer, 2.6 - k * 0.6, 0.2, 32, 0.0, -0.25); break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.8; else if (sh.v % 3 === 2) { cam.fov *= 0.9; cam.position.y += 0.12; cam.position.x += 0.18; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
