// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 290.31, "segs": [{"spk": "N", "t0": 0.3, "dur": 63.525, "words": [[0.0, 0.23], [0.29, 0.96], [1.17, 1.62], [1.68, 1.965], [2.025, 2.53], [2.59, 2.82], [2.88, 3.44], [3.5, 3.73], [3.79, 4.35], [4.56, 4.79], [4.85, 5.41], [5.47, 5.92], [5.98, 6.2], [6.26, 6.655], [6.715, 7.11], [7.52, 7.97], [8.03, 8.315], [8.375, 8.88], [8.94, 9.17], [9.23, 9.845], [10.055, 10.285], [10.345, 10.74], [10.8, 11.195], [11.255, 11.815], [12.225, 12.455], [12.515, 12.965], [13.025, 13.31], [13.37, 13.6], [13.66, 13.945], [14.005, 14.4], [14.46, 15.13], [15.19, 15.585], [15.795, 16.015], [16.075, 16.305], [16.365, 16.76], [16.82, 17.105], [17.165, 17.395], [17.455, 17.96], [18.37, 18.6], [18.66, 19.055], [19.115, 19.455], [19.515, 20.02], [20.43, 20.825], [20.885, 21.555], [21.615, 21.955], [22.015, 22.245], [22.305, 22.535], [22.595, 23.375], [23.585, 23.815], [23.875, 24.325], [24.735, 24.965], [25.025, 25.31], [25.37, 26.095], [26.155, 26.66], [26.72, 26.94], [27.0, 27.395], [27.455, 28.07], [28.13, 28.36], [28.42, 28.65], [28.71, 29.05], [29.11, 29.34], [29.4, 29.96], [30.02, 30.25], [30.31, 30.54], [30.6, 31.27], [31.33, 32.165], [32.375, 32.605], [32.665, 32.95], [33.01, 33.405], [33.465, 33.97], [34.03, 34.315], [34.375, 35.155], [35.565, 35.85], [35.91, 36.305], [36.365, 36.595], [36.655, 37.16], [37.22, 37.45], [37.51, 38.18], [38.24, 38.69], [38.75, 38.98], [39.04, 39.655], [40.065, 40.35], [40.41, 41.025], [41.235, 41.795], [42.205, 42.425], [42.485, 43.045], [43.105, 43.61], [43.67, 43.9], [43.96, 44.41], [44.82, 45.05], [45.11, 45.67], [45.73, 46.125], [46.185, 46.8], [47.21, 47.605], [47.665, 47.895], [47.955, 48.35], [48.41, 48.97], [49.38, 49.72], [49.78, 50.01], [50.07, 50.465], [50.525, 50.975], [51.035, 51.485], [51.545, 51.765], [51.825, 52.055], [52.115, 52.62], [52.83, 53.445], [53.505, 53.79], [53.85, 54.245], [54.305, 54.525], [54.585, 54.98], [55.04, 55.71], [56.12, 56.46], [56.52, 56.75], [56.81, 57.535], [57.945, 58.23], [58.29, 58.795], [58.855, 59.085], [59.145, 59.705], [59.765, 60.38], [60.59, 60.81], [60.87, 61.1], [61.16, 61.61], [61.67, 62.12], [62.18, 63.015], [63.075, 63.525]]}, {"spk": "R", "t0": 64.235, "dur": 1.305, "words": [[0.0, 0.34], [0.4, 0.905], [0.965, 1.305]]}, {"spk": "N", "t0": 65.95, "dur": 6.99, "words": [[0.0, 0.395], [0.455, 1.125], [1.535, 1.875], [1.935, 2.495], [2.705, 2.935], [2.995, 3.225], [3.285, 3.68], [3.74, 3.97], [4.03, 4.48], [4.54, 4.77], [4.83, 5.39], [5.45, 5.735], [5.795, 6.08], [6.14, 6.48], [6.54, 6.99]]}, {"spk": "R", "t0": 73.15, "dur": 1.665, "words": [[0.0, 0.23], [0.29, 0.52], [0.58, 0.92], [0.98, 1.21], [1.27, 1.665]]}, {"spk": "N", "t0": 75.225, "dur": 75.17, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 0.92], [0.98, 1.21], [1.27, 1.72], [2.13, 2.415], [2.475, 3.035], [3.095, 3.38], [3.44, 3.835], [3.895, 4.125], [4.185, 4.58], [4.64, 5.2], [5.26, 5.49], [5.55, 6.22], [6.28, 6.785], [6.845, 7.24], [7.3, 7.97], [8.18, 8.575], [8.635, 8.865], [8.925, 9.43], [9.49, 10.105], [10.315, 10.71], [10.77, 11.165], [11.225, 11.455], [11.515, 12.02], [12.23, 12.735], [12.795, 13.08], [13.14, 13.37], [13.43, 13.88], [14.09, 14.485], [14.545, 14.775], [14.835, 15.34], [15.4, 15.62], [15.68, 16.075], [16.135, 16.42], [16.48, 16.71], [16.77, 17.385], [17.445, 17.665], [17.725, 17.955], [18.015, 18.465], [18.525, 18.975], [19.385, 19.78], [19.84, 20.125], [20.185, 20.69], [20.75, 20.98], [21.04, 21.71], [21.77, 22.0], [22.06, 22.4], [22.46, 22.68], [22.74, 23.135], [23.195, 23.425], [23.485, 23.715], [23.775, 24.28], [24.34, 24.79], [24.85, 25.465], [25.525, 25.81], [25.87, 26.21], [26.27, 26.665], [26.725, 27.395], [27.805, 28.145], [28.205, 28.435], [28.495, 29.0], [29.06, 29.29], [29.35, 29.69], [29.75, 29.98], [30.04, 30.655], [31.065, 31.285], [31.345, 31.74], [31.8, 32.36], [32.57, 32.8], [32.86, 33.09], [33.15, 33.545], [33.605, 34.11], [34.32, 34.66], [34.72, 34.95], [35.01, 35.515], [35.575, 36.135], [36.195, 36.48], [36.54, 37.045], [37.455, 38.015], [38.075, 38.36], [38.42, 38.65], [38.71, 39.435], [39.495, 39.89], [40.1, 40.44], [40.5, 41.06], [41.12, 41.79], [42.0, 42.56], [42.62, 42.85], [42.91, 43.305], [43.365, 43.585], [43.645, 44.205], [44.265, 44.485], [44.545, 44.83], [44.89, 45.175], [45.235, 45.63], [45.69, 45.975], [46.035, 46.485], [46.545, 47.05], [47.46, 47.68], [47.74, 48.355], [48.415, 48.645], [48.705, 48.99], [49.05, 49.555], [49.615, 49.845], [49.905, 50.52], [50.93, 51.325], [51.385, 52.0], [52.21, 52.44], [52.5, 52.95], [53.16, 53.39], [53.45, 54.01], [54.07, 54.3], [54.36, 54.7], [54.76, 54.99], [55.05, 55.665], [56.075, 56.58], [56.64, 57.145], [57.205, 57.545], [57.605, 58.055], [58.115, 58.345], [58.405, 58.965], [59.025, 59.42], [59.48, 59.765], [59.825, 60.22], [60.28, 60.73], [60.79, 61.185], [61.595, 61.825], [61.885, 62.28], [62.34, 62.56], [62.62, 63.07], [63.13, 63.525], [63.585, 63.87], [63.93, 64.215], [64.275, 64.67], [64.73, 64.96], [65.02, 65.58], [65.64, 65.925], [65.985, 66.27], [66.33, 66.78], [67.19, 67.42], [67.48, 68.15], [68.36, 68.645], [68.705, 69.155], [69.365, 69.65], [69.71, 70.325], [70.385, 70.67], [70.73, 71.235], [71.295, 71.635], [71.695, 71.915], [71.975, 72.26], [72.32, 72.715], [72.775, 73.225], [73.285, 73.68], [73.74, 74.025], [74.085, 74.315], [74.375, 74.715], [74.775, 75.17]]}, {"spk": "A", "t0": 150.805, "dur": 2.925, "words": [[0.0, 0.23], [0.29, 0.52], [0.58, 0.865], [0.925, 1.375], [1.785, 2.125], [2.185, 2.47], [2.53, 2.925]]}, {"spk": "N", "t0": 154.14, "dur": 45.82, "words": [[0.0, 0.56], [0.62, 1.125], [1.335, 1.785], [1.845, 2.075], [2.135, 2.42], [2.48, 2.93], [3.14, 3.59], [3.65, 3.935], [3.995, 4.225], [4.285, 4.79], [4.85, 5.08], [5.14, 5.37], [5.43, 5.88], [5.94, 6.39], [6.45, 6.9], [6.96, 7.465], [7.525, 7.975], [8.035, 8.255], [8.315, 8.875], [8.935, 9.165], [9.225, 9.73], [9.79, 10.075], [10.135, 10.585], [10.645, 10.875], [10.935, 11.495], [11.905, 12.355], [12.415, 12.92], [13.13, 13.415], [13.475, 13.87], [13.93, 14.215], [14.275, 14.725], [14.785, 15.015], [15.075, 15.36], [15.42, 15.87], [16.08, 16.42], [16.48, 16.765], [16.825, 17.055], [17.115, 17.565], [17.625, 17.855], [17.915, 18.2], [18.26, 18.655], [18.715, 18.945], [19.005, 19.29], [19.35, 19.745], [19.805, 20.035], [20.095, 20.6], [21.01, 21.23], [21.29, 21.575], [21.635, 22.195], [22.255, 22.54], [22.6, 23.105], [23.165, 23.56], [23.62, 23.84], [23.9, 24.13], [24.19, 24.64], [24.7, 25.205], [25.265, 25.55], [25.61, 25.84], [25.9, 26.515], [26.575, 27.08], [27.14, 27.425], [27.485, 27.88], [27.94, 28.225], [28.285, 28.845], [29.055, 29.275], [29.335, 29.62], [29.68, 29.91], [29.97, 30.53], [30.59, 31.04], [31.1, 31.495], [31.555, 32.115], [32.325, 32.72], [32.78, 33.01], [33.07, 33.355], [33.415, 33.865], [34.275, 34.495], [34.555, 34.95], [35.01, 35.405], [35.465, 35.75], [35.81, 36.535], [36.945, 37.175], [37.235, 37.465], [37.525, 38.03], [38.09, 38.595], [38.805, 39.09], [39.15, 39.655], [39.715, 40.11], [40.17, 40.565], [40.625, 40.855], [40.915, 41.31], [41.37, 41.6], [41.66, 42.275], [42.335, 42.785], [42.845, 43.13], [43.19, 43.53], [43.59, 43.82], [43.88, 44.11], [44.17, 44.62], [44.68, 44.91], [44.97, 45.2], [45.26, 45.82]]}, {"spk": "K", "t0": 200.37, "dur": 2.2, "words": [[0.0, 0.56], [0.77, 1.165], [1.225, 1.455], [1.515, 1.745], [1.805, 2.2]]}, {"spk": "N", "t0": 202.98, "dur": 30.34, "words": [[0.0, 0.23], [0.29, 0.795], [0.855, 1.085], [1.145, 1.43], [1.49, 1.94], [2.0, 2.34], [2.4, 3.07], [3.28, 3.5], [3.56, 3.79], [3.85, 4.08], [4.14, 4.535], [4.595, 5.045], [5.455, 5.85], [5.91, 6.69], [6.75, 6.98], [7.04, 7.6], [7.66, 8.165], [8.225, 8.455], [8.515, 8.91], [8.97, 9.585], [9.795, 10.08], [10.14, 10.48], [10.54, 10.88], [11.09, 11.32], [11.38, 12.05], [12.26, 12.655], [12.715, 12.935], [12.995, 13.28], [13.34, 13.735], [13.795, 14.08], [14.14, 14.425], [14.485, 14.88], [14.94, 15.225], [15.285, 15.9], [16.31, 16.54], [16.6, 16.83], [16.89, 17.34], [17.4, 17.63], [17.69, 18.085], [18.145, 18.595], [18.655, 18.995], [19.205, 19.49], [19.55, 20.055], [20.115, 20.62], [20.68, 21.075], [21.135, 21.365], [21.425, 21.875], [22.285, 22.57], [22.63, 22.915], [22.975, 23.37], [23.43, 23.65], [23.71, 23.995], [24.055, 24.285], [24.345, 24.74], [24.8, 25.085], [25.145, 25.375], [25.435, 25.94], [26.15, 26.71], [26.92, 27.315], [27.375, 27.605], [27.665, 28.06], [28.12, 28.405], [28.465, 29.08], [29.49, 29.72], [29.78, 30.34]]}, {"spk": "M", "t0": 233.73, "dur": 1.415, "words": [[0.0, 0.285], [0.345, 1.015], [1.075, 1.415]]}, {"spk": "D", "t0": 235.555, "dur": 0.85, "words": [[0.0, 0.23], [0.29, 0.85]]}, {"spk": "N", "t0": 236.815, "dur": 52.0, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.14], [1.2, 1.485], [1.545, 1.775], [1.835, 2.065], [2.125, 2.52], [2.93, 3.16], [3.22, 3.78], [3.84, 4.125], [4.185, 4.58], [4.64, 5.145], [5.205, 5.49], [5.55, 5.78], [5.84, 6.07], [6.13, 6.58], [6.64, 6.98], [7.04, 7.49], [7.55, 7.835], [7.895, 8.235], [8.295, 8.58], [8.64, 9.09], [9.15, 9.71], [9.92, 10.37], [10.43, 10.66], [10.72, 11.115], [11.175, 11.405], [11.465, 11.695], [11.755, 12.205], [12.615, 12.955], [13.015, 13.3], [13.36, 13.81], [13.87, 14.1], [14.16, 14.5], [14.56, 14.955], [15.365, 15.65], [15.71, 16.38], [16.44, 17.055], [17.115, 17.4], [17.46, 17.745], [17.805, 18.42], [18.48, 18.71], [18.77, 19.055], [19.115, 19.345], [19.405, 19.745], [19.805, 20.2], [20.41, 20.915], [20.975, 21.26], [21.32, 21.77], [21.83, 22.115], [22.175, 22.405], [22.465, 22.805], [22.865, 23.095], [23.155, 23.605], [23.815, 24.265], [24.325, 24.61], [24.67, 24.9], [24.96, 25.355], [25.415, 25.7], [25.76, 26.045], [26.105, 26.61], [26.82, 27.49], [27.55, 28.0], [28.06, 28.345], [28.405, 28.91], [29.12, 29.34], [29.4, 29.63], [29.69, 30.305], [30.365, 30.595], [30.655, 31.05], [31.11, 31.615], [31.675, 31.905], [31.965, 32.635], [33.045, 33.275], [33.335, 33.73], [33.79, 34.13], [34.19, 34.42], [34.48, 34.93], [35.34, 35.68], [35.74, 36.08], [36.14, 36.59], [36.65, 37.045], [37.105, 37.665], [37.725, 37.955], [38.015, 38.41], [38.47, 39.085], [39.295, 39.8], [39.86, 40.31], [40.52, 40.75], [40.81, 41.37], [41.43, 41.825], [41.885, 42.28], [42.69, 42.91], [42.97, 43.255], [43.465, 43.97], [44.03, 44.26], [44.32, 44.715], [44.775, 45.005], [45.065, 45.68], [45.74, 45.97], [46.03, 46.26], [46.32, 46.77], [46.83, 47.445], [47.505, 47.735], [47.795, 48.245], [48.655, 49.215], [49.275, 49.615], [49.675, 49.96], [50.02, 50.635], [50.695, 51.145], [51.205, 51.435], [51.495, 52.0]]}], "shots": [{"t": 0.0, "n": "pal_ext", "hora": "DE MADRUGADA", "cab": ["PALACIO DE CARONDELET", "QUITO · ECUADOR"], "dur": 4.81, "v": 0, "t_ini": 0.0, "dur_tot": 4.81}, {"t": 4.81, "n": "asc_sube", "hora": "DE MADRUGADA", "dur": 2.96, "v": 0, "t_ini": 4.81, "dur_tot": 2.96}, {"t": 7.77, "n": "asc_abre", "hora": "DE MADRUGADA", "dur": 4.705, "v": 0, "t_ini": 7.77, "dur_tot": 4.705}, {"t": 12.475, "n": "rene_cerca", "hora": "", "dur": 6.145, "v": 0, "t_ini": 12.475, "dur_tot": 6.145}, {"t": 18.62, "n": "rene_presenta", "hora": "", "cab": ["RENÉ ZURITA", "19 AÑOS EN LA PRESIDENCIA"], "dur": 6.365, "v": 0, "t_ini": 18.62, "dur_tot": 6.365}, {"t": 24.985, "n": "pal_ext2", "hora": "1997", "cab": ["RESIDENCIA PRESIDENCIAL", "ÁREA DE SERVICIO"], "dur": 10.83, "v": 0, "t_ini": 24.985, "dur_tot": 10.83}, {"t": 30.4, "n": "pal_ext2", "hora": "1997", "dur": 10.83, "v": 1, "t_ini": 24.985, "dur_tot": 10.83}, {"t": 35.815, "n": "pasillo", "hora": "1997", "dur": 6.64, "v": 0, "t_ini": 35.815, "dur_tot": 6.64}, {"t": 42.455, "n": "rene_oye", "hora": "1997", "dur": 2.615, "v": 0, "t_ini": 42.455, "dur_tot": 2.615}, {"t": 45.07, "n": "asc_sube", "hora": "1997", "dur": 4.56, "v": 0, "t_ini": 45.07, "dur_tot": 4.56}, {"t": 49.63, "n": "rene_espera", "hora": "1997", "dur": 6.74, "v": 0, "t_ini": 49.63, "dur_tot": 6.74}, {"t": 56.37, "n": "ding", "hora": "1997", "dur": 1.825, "v": 0, "t_ini": 56.37, "dur_tot": 1.825}, {"t": 58.195, "n": "asc_abre", "hora": "1997", "rene": 1, "dur": 5.99, "v": 0, "t_ini": 58.195, "dur_tot": 5.99}, {"t": 64.185, "n": "rene_habla", "hora": "1997", "dur": 1.715, "v": 0, "t_ini": 64.185, "dur_tot": 1.715}, {"t": 65.9, "n": "asc_vacio", "hora": "1997", "dur": 1.535, "v": 0, "t_ini": 65.9, "dur_tot": 1.535}, {"t": 67.435, "n": "nota", "hora": "", "dur": 5.665, "v": 0, "t_ini": 67.435, "dur_tot": 5.665}, {"t": 73.1, "n": "rene_habla2", "hora": "", "dur": 2.075, "v": 0, "t_ini": 73.1, "dur_tot": 2.075}, {"t": 75.175, "n": "guardias", "hora": "RONDA NOCTURNA", "dur": 8.18, "v": 0, "t_ini": 75.175, "dur_tot": 8.18}, {"t": 79.265, "n": "guardias", "hora": "RONDA NOCTURNA", "dur": 8.18, "v": 1, "t_ini": 75.175, "dur_tot": 8.18}, {"t": 83.355, "n": "guardias_miedo", "hora": "RONDA NOCTURNA", "dur": 7.5, "v": 0, "t_ini": 83.355, "dur_tot": 7.5}, {"t": 87.105, "n": "guardias_miedo", "hora": "RONDA NOCTURNA", "dur": 7.5, "v": 1, "t_ini": 83.355, "dur_tot": 7.5}, {"t": 90.855, "n": "luces", "hora": "RONDA NOCTURNA", "dur": 3.705, "v": 0, "t_ini": 90.855, "dur_tot": 3.705}, {"t": 94.56, "n": "pal_ext3", "hora": "", "dur": 8.42, "v": 0, "t_ini": 94.56, "dur_tot": 8.42}, {"t": 98.77, "n": "pal_ext3", "hora": "", "dur": 8.42, "v": 1, "t_ini": 94.56, "dur_tot": 8.42}, {"t": 102.98, "n": "calle", "hora": "", "cab": ["HOSPICIO SAN LÁZARO", "CALLE AMBATO · QUITO"], "dur": 9.65, "v": 0, "t_ini": 102.98, "dur_tot": 9.65}, {"t": 107.805, "n": "calle", "hora": "", "dur": 9.65, "v": 1, "t_ini": 102.98, "dur_tot": 9.65}, {"t": 112.63, "n": "hospicio_fachada", "hora": "", "dur": 10.005, "v": 0, "t_ini": 112.63, "dur_tot": 10.005}, {"t": 117.632, "n": "hospicio_fachada", "hora": "", "dur": 10.005, "v": 1, "t_ini": 112.63, "dur_tot": 10.005}, {"t": 122.635, "n": "puerta", "hora": "AÑOS 90", "dur": 8.615, "v": 0, "t_ini": 122.635, "dur_tot": 8.615}, {"t": 126.943, "n": "puerta", "hora": "AÑOS 90", "dur": 8.615, "v": 1, "t_ini": 122.635, "dur_tot": 8.615}, {"t": 131.25, "n": "adriana", "hora": "", "cab": ["ADRIANA HIDROBO", "VECINA DEL HOSPICIO"], "dur": 7.855, "v": 0, "t_ini": 131.25, "dur_tot": 7.855}, {"t": 135.178, "n": "adriana", "hora": "", "dur": 7.855, "v": 1, "t_ini": 131.25, "dur_tot": 7.855}, {"t": 139.105, "n": "monja", "hora": "DE NOCHE", "dur": 3.26, "v": 0, "t_ini": 139.105, "dur_tot": 3.26}, {"t": 142.365, "n": "adriana_miedo", "hora": "", "dur": 8.39, "v": 0, "t_ini": 142.365, "dur_tot": 8.39}, {"t": 146.56, "n": "adriana_miedo", "hora": "", "dur": 8.39, "v": 1, "t_ini": 142.365, "dur_tot": 8.39}, {"t": 150.755, "n": "adriana_habla", "hora": "", "dur": 3.335, "v": 0, "t_ini": 150.755, "dur_tot": 3.335}, {"t": 154.09, "n": "leonidas", "hora": "DE NOCHE", "cab": ["LEONIDAS TACURI", "VECINO DE SAN ROQUE"], "dur": 6.96, "v": 0, "t_ini": 154.09, "dur_tot": 6.96}, {"t": 161.05, "n": "leonidas_oye", "hora": "DE NOCHE", "dur": 4.945, "v": 0, "t_ini": 161.05, "dur_tot": 4.945}, {"t": 165.995, "n": "carmen", "hora": "", "cab": ["CARMEN IBARRA", "TIENDA EN LA CALLE"], "dur": 9.105, "v": 0, "t_ini": 165.995, "dur_tot": 9.105}, {"t": 170.548, "n": "carmen", "hora": "", "dur": 9.105, "v": 1, "t_ini": 165.995, "dur_tot": 9.105}, {"t": 175.1, "n": "durmientes", "hora": "DE MADRUGADA", "dur": 8.045, "v": 0, "t_ini": 175.1, "dur_tot": 8.045}, {"t": 179.123, "n": "durmientes", "hora": "DE MADRUGADA", "dur": 8.045, "v": 1, "t_ini": 175.1, "dur_tot": 8.045}, {"t": 183.145, "n": "golpes", "hora": "DE MADRUGADA", "dur": 5.22, "v": 0, "t_ini": 183.145, "dur_tot": 5.22}, {"t": 188.365, "n": "hosp", "hora": "MADRUGADA", "cab": ["HOSPITAL EUGENIO ESPEJO", "QUITO"], "dur": 8.57, "v": 0, "t_ini": 188.365, "dur_tot": 8.57}, {"t": 192.65, "n": "hosp", "hora": "MADRUGADA", "dur": 8.57, "v": 1, "t_ini": 188.365, "dur_tot": 8.57}, {"t": 196.935, "n": "nina_llega", "hora": "MADRUGADA", "dur": 3.385, "v": 0, "t_ini": 196.935, "dur_tot": 3.385}, {"t": 200.32, "n": "nina_habla", "hora": "MADRUGADA", "dur": 2.61, "v": 0, "t_ini": 200.32, "dur_tot": 2.61}, {"t": 202.93, "n": "doctora_gira", "hora": "MADRUGADA", "dur": 5.455, "v": 0, "t_ini": 202.93, "dur_tot": 5.455}, {"t": 208.385, "n": "hosp_vacio", "hora": "MADRUGADA", "dur": 10.855, "v": 0, "t_ini": 208.385, "dur_tot": 10.855}, {"t": 213.812, "n": "hosp_vacio", "hora": "MADRUGADA", "dur": 10.855, "v": 1, "t_ini": 208.385, "dur_tot": 10.855}, {"t": 219.24, "n": "centro", "hora": "DE NOCHE", "cab": ["CENTRO DE SALUD N.º 1", "QUITO"], "dur": 5.975, "v": 0, "t_ini": 219.24, "dur_tot": 5.975}, {"t": 225.215, "n": "corredor_fondo", "hora": "DE NOCHE", "dur": 7.205, "v": 0, "t_ini": 225.215, "dur_tot": 7.205}, {"t": 232.42, "n": "medicas", "hora": "DE NOCHE", "dur": 1.26, "v": 0, "t_ini": 232.42, "dur_tot": 1.26}, {"t": 233.68, "n": "medica_habla", "hora": "DE NOCHE", "dur": 1.825, "v": 0, "t_ini": 233.68, "dur_tot": 1.825}, {"t": 235.505, "n": "doctora2_habla", "hora": "DE NOCHE", "dur": 1.26, "v": 0, "t_ini": 235.505, "dur_tot": 1.26}, {"t": 236.765, "n": "corredor_fondo", "hora": "DE NOCHE", "dur": 2.93, "v": 0, "t_ini": 236.765, "dur_tot": 2.93}, {"t": 239.695, "n": "tercer_piso", "hora": "DE NOCHE", "dur": 9.685, "v": 0, "t_ini": 239.695, "dur_tot": 9.685}, {"t": 244.537, "n": "tercer_piso", "hora": "DE NOCHE", "dur": 9.685, "v": 1, "t_ini": 239.695, "dur_tot": 9.685}, {"t": 249.38, "n": "pal_ext", "hora": "", "dur": 7.795, "v": 0, "t_ini": 249.38, "dur_tot": 7.795}, {"t": 253.278, "n": "pal_ext", "hora": "", "dur": 7.795, "v": 1, "t_ini": 249.38, "dur_tot": 7.795}, {"t": 257.175, "n": "pasillo", "hora": "", "dur": 6.41, "v": 0, "t_ini": 257.175, "dur_tot": 6.41}, {"t": 263.585, "n": "asc_sube", "hora": "", "dur": 8.52, "v": 0, "t_ini": 263.585, "dur_tot": 8.52}, {"t": 267.845, "n": "asc_sube", "hora": "", "dur": 8.52, "v": 1, "t_ini": 263.585, "dur_tot": 8.52}, {"t": 272.105, "n": "rene_cerca", "hora": "", "dur": 3.955, "v": 0, "t_ini": 272.105, "dur_tot": 3.955}, {"t": 276.06, "n": "asc_abre", "hora": "", "dur": 3.395, "v": 0, "t_ini": 276.06, "dur_tot": 3.395}, {"t": 279.455, "n": "final", "hora": "", "dur": 10.855, "v": 0, "t_ini": 279.455, "dur_tot": 10.855}, {"t": 284.882, "n": "final", "hora": "", "dur": 10.855, "v": 1, "t_ini": 279.455, "dur_tot": 10.855}], "subs": [{"t0": 0.3, "t1": 1.47, "txt": "DE MADRUGADA,", "key": "MADRUGADA"}, {"t0": 1.47, "t1": 2.89, "txt": "DENTRO DEL PALACIO", "key": "PALACIO"}, {"t0": 2.89, "t1": 4.09, "txt": "DE GOBIERNO DE", "key": "GOBIERNO"}, {"t0": 4.09, "t1": 4.86, "txt": "ECUADOR,", "key": "ECUADOR"}, {"t0": 4.86, "t1": 6.28, "txt": "UN ASCENSOR EMPEZÓ", "key": "ASCENSOR"}, {"t0": 6.28, "t1": 7.82, "txt": "A SUBIR SOLO.", "key": "SUBIR"}, {"t0": 7.82, "t1": 9.24, "txt": "CUANDO LAS PUERTAS", "key": "PUERTAS"}, {"t0": 9.24, "t1": 10.355, "txt": "SE ABRIERON,", "key": "ABRIERON"}, {"t0": 10.355, "t1": 11.555, "txt": "NO HABÍA NADIE", "key": "HABÍA"}, {"t0": 11.555, "t1": 12.525, "txt": "ADENTRO.", "key": "ADENTRO"}, {"t0": 12.525, "t1": 13.67, "txt": "EL HOMBRE QUE", "key": "HOMBRE"}, {"t0": 13.67, "t1": 14.76, "txt": "LO VIO SIGUE", "key": "SIGUE"}, {"t0": 14.76, "t1": 16.095, "txt": "TRABAJANDO ALLÍ,", "key": "TRABAJANDO"}, {"t0": 16.095, "t1": 17.12, "txt": "Y LO CONTÓ", "key": "CONTÓ"}, {"t0": 17.12, "t1": 18.67, "txt": "CON SU NOMBRE.", "key": "NOMBRE"}, {"t0": 18.67, "t1": 19.815, "txt": "SE LLAMA RENÉ", "key": "LLAMA"}, {"t0": 19.815, "t1": 20.73, "txt": "ZURITA.", "key": "ZURITA"}, {"t0": 20.73, "t1": 22.315, "txt": "LLEVA DIECINUEVE AÑOS", "key": "DIECINUEVE"}, {"t0": 22.315, "t1": 23.885, "txt": "EN LA PRESIDENCIA,", "key": "PRESIDENCIA"}, {"t0": 23.885, "t1": 25.035, "txt": "EN QUITO.", "key": "QUITO"}, {"t0": 25.035, "t1": 26.455, "txt": "EN MIL NOVECIENTOS", "key": "NOVECIENTOS"}, {"t0": 26.455, "t1": 27.755, "txt": "NOVENTA Y SIETE", "key": "NOVENTA"}, {"t0": 27.755, "t1": 29.01, "txt": "TRABAJABA EN EL", "key": "TRABAJABA"}, {"t0": 29.01, "t1": 30.32, "txt": "ÁREA DE SERVICIO", "key": "SERVICIO"}, {"t0": 30.32, "t1": 31.63, "txt": "DE LA RESIDENCIA", "key": "RESIDENCIA"}, {"t0": 31.63, "t1": 32.675, "txt": "PRESIDENCIAL,", "key": "PRESIDENCIAL"}, {"t0": 32.675, "t1": 33.765, "txt": "EL ALA DONDE", "key": "DONDE"}, {"t0": 33.765, "t1": 35.865, "txt": "DUERMEN LOS PRESIDENTES.", "key": "PRESIDENTES"}, {"t0": 35.865, "t1": 36.955, "txt": "ESA NOCHE EL", "key": "NOCHE"}, {"t0": 36.955, "t1": 38.54, "txt": "PALACIO DE CARONDELET", "key": "CARONDELET"}, {"t0": 38.54, "t1": 40.365, "txt": "ESTABA EN SILENCIO.", "key": "SILENCIO"}, {"t0": 40.365, "t1": 41.535, "txt": "LOS PASILLOS,", "key": "PASILLOS"}, {"t0": 41.535, "t1": 42.505, "txt": "OSCUROS.", "key": "OSCUROS"}, {"t0": 42.505, "t1": 43.97, "txt": "Y ENTONCES ESCUCHÓ", "key": "ENTONCES"}, {"t0": 43.97, "t1": 45.12, "txt": "EL MOTOR.", "key": "MOTOR"}, {"t0": 45.12, "t1": 46.485, "txt": "EL ASCENSOR VENÍA", "key": "ASCENSOR"}, {"t0": 46.485, "t1": 47.51, "txt": "SUBIENDO.", "key": "SUBIENDO"}, {"t0": 47.51, "t1": 48.71, "txt": "NADIE LO HABÍA", "key": "NADIE"}, {"t0": 48.71, "t1": 49.68, "txt": "LLAMADO.", "key": "LLAMADO"}, {"t0": 49.68, "t1": 50.825, "txt": "RENÉ SE QUEDÓ", "key": "QUEDÓ"}, {"t0": 50.825, "t1": 52.125, "txt": "QUIETO FRENTE A", "key": "QUIETO"}, {"t0": 52.125, "t1": 53.13, "txt": "LA PUERTA,", "key": "PUERTA"}, {"t0": 53.13, "t1": 54.605, "txt": "ESPERANDO VER SALIR", "key": "ESPERANDO"}, {"t0": 54.605, "t1": 56.42, "txt": "A ALGÚN COMPAÑERO.", "key": "COMPAÑERO"}, {"t0": 56.42, "t1": 58.245, "txt": "SONÓ LA CAMPANILLA.", "key": "CAMPANILLA"}, {"t0": 58.245, "t1": 59.445, "txt": "LAS PUERTAS SE", "key": "PUERTAS"}, {"t0": 59.445, "t1": 60.89, "txt": "ABRIERON DESPACIO,", "key": "ABRIERON"}, {"t0": 60.89, "t1": 61.97, "txt": "Y LA CABINA", "key": "CABINA"}, {"t0": 61.97, "t1": 64.235, "txt": "ESTABA COMPLETAMENTE VACÍA.", "key": "COMPLETAMENTE"}, {"t0": 64.235, "t1": 65.95, "txt": "—¿HAY ALGUIEN AHÍ?", "key": "ALGUIEN"}, {"t0": 65.95, "t1": 67.485, "txt": "NADIE RESPONDIÓ.", "key": "RESPONDIÓ"}, {"t0": 67.485, "t1": 68.655, "txt": "AÑOS DESPUÉS,", "key": "DESPUÉS"}, {"t0": 68.655, "t1": 69.69, "txt": "SE LO CONTÓ", "key": "CONTÓ"}, {"t0": 69.69, "t1": 70.78, "txt": "AL DIARIO EL", "key": "DIARIO"}, {"t0": 70.78, "t1": 72.09, "txt": "COMERCIO CON UNA", "key": "COMERCIO"}, {"t0": 72.09, "t1": 73.15, "txt": "SOLA FRASE:", "key": "FRASE"}, {"t0": 73.15, "t1": 74.13, "txt": "—SE ME HELÓ", "key": ""}, {"t0": 74.13, "t1": 75.225, "txt": "EL ALMA.", "key": ""}, {"t0": 75.225, "t1": 76.205, "txt": "RENÉ NO ES", "key": ""}, {"t0": 76.205, "t1": 77.355, "txt": "EL ÚNICO.", "key": "ÚNICO"}, {"t0": 77.355, "t1": 78.665, "txt": "LOS GUARDIAS QUE", "key": "GUARDIAS"}, {"t0": 78.665, "t1": 79.865, "txt": "HACEN LA RONDA", "key": "HACEN"}, {"t0": 79.865, "t1": 81.505, "txt": "NOCTURNA EN CARONDELET", "key": "CARONDELET"}, {"t0": 81.505, "t1": 83.405, "txt": "CUENTAN COSAS PARECIDAS:", "key": "PARECIDAS"}, {"t0": 83.405, "t1": 84.715, "txt": "VOCES EN SALONES", "key": "SALONES"}, {"t0": 84.715, "t1": 85.54, "txt": "CERRADOS,", "key": "CERRADOS"}, {"t0": 85.54, "t1": 86.74, "txt": "PASOS SOBRE LA", "key": "PASOS"}, {"t0": 86.74, "t1": 87.455, "txt": "MADERA,", "key": "MADERA"}, {"t0": 87.455, "t1": 88.655, "txt": "PUERTAS QUE SE", "key": "PUERTAS"}, {"t0": 88.655, "t1": 89.315, "txt": "ABREN,", "key": "ABREN"}, {"t0": 89.315, "t1": 90.625, "txt": "RUIDO DE CADENAS", "key": "CADENAS"}, {"t0": 90.625, "t1": 91.705, "txt": "Y LUCES QUE", "key": "LUCES"}, {"t0": 91.705, "t1": 92.95, "txt": "SE ENCIENDEN Y", "key": "ENCIENDEN"}, {"t0": 92.95, "t1": 94.61, "txt": "SE APAGAN SOLAS.", "key": "APAGAN"}, {"t0": 94.61, "t1": 95.975, "txt": "DICEN QUE INCLUSO", "key": "INCLUSO"}, {"t0": 95.975, "t1": 97.285, "txt": "UN PRESIDENTE SE", "key": "PRESIDENTE"}, {"t0": 97.285, "t1": 98.42, "txt": "NEGÓ A VIVIR", "key": "VIVIR"}, {"t0": 98.42, "t1": 99.565, "txt": "EN EL PALACIO", "key": "PALACIO"}, {"t0": 99.565, "t1": 101.095, "txt": "PORQUE ASEGURABA QUE", "key": "ASEGURABA"}, {"t0": 101.095, "t1": 103.03, "txt": "ALLÍ HABÍA FANTASMAS.", "key": "FANTASMAS"}, {"t0": 103.03, "t1": 104.285, "txt": "PERO EL PALACIO", "key": "PALACIO"}, {"t0": 104.285, "t1": 105.265, "txt": "ES SOLO EL", "key": ""}, {"t0": 105.265, "t1": 106.29, "txt": "COMIENZO.", "key": "COMIENZO"}, {"t0": 106.29, "t1": 107.795, "txt": "A POCAS CUADRAS,", "key": "CUADRAS"}, {"t0": 107.795, "t1": 108.83, "txt": "EN LA CALLE", "key": "CALLE"}, {"t0": 108.83, "t1": 109.545, "txt": "AMBATO,", "key": "AMBATO"}, {"t0": 109.545, "t1": 110.8, "txt": "ESTÁ EL ANTIGUO", "key": "ANTIGUO"}, {"t0": 110.8, "t1": 112.68, "txt": "HOSPICIO SAN LÁZARO.", "key": "HOSPICIO"}, {"t0": 112.68, "t1": 113.935, "txt": "FUNCIONÓ MÁS DE", "key": "FUNCIONÓ"}, {"t0": 113.935, "t1": 115.325, "txt": "TRESCIENTOS AÑOS:", "key": "TRESCIENTOS"}, {"t0": 115.325, "t1": 117.225, "txt": "ALLÍ LLEGABAN HUÉRFANOS,", "key": "HUÉRFANOS"}, {"t0": 117.225, "t1": 118.59, "txt": "ENFERMOS DE LEPRA", "key": "ENFERMOS"}, {"t0": 118.59, "t1": 119.77, "txt": "Y PERSONAS A", "key": "PERSONAS"}, {"t0": 119.77, "t1": 120.915, "txt": "LAS QUE NADIE", "key": "NADIE"}, {"t0": 120.915, "t1": 122.685, "txt": "MÁS QUERÍA CUIDAR.", "key": "QUERÍA"}, {"t0": 122.685, "t1": 123.93, "txt": "A COMIENZOS DE", "key": "COMIENZOS"}, {"t0": 123.93, "t1": 125.13, "txt": "LOS NOVENTA LO", "key": "NOVENTA"}, {"t0": 125.13, "t1": 126.155, "txt": "VACIARON.", "key": "VACIARON"}, {"t0": 126.155, "t1": 127.435, "txt": "DESDE ENTONCES,", "key": "ENTONCES"}, {"t0": 127.435, "t1": 128.385, "txt": "DE NOCHE,", "key": "NOCHE"}, {"t0": 128.385, "t1": 129.585, "txt": "EL EDIFICIO NO", "key": "EDIFICIO"}, {"t0": 129.585, "t1": 131.3, "txt": "ESTÁ EN SILENCIO.", "key": "SILENCIO"}, {"t0": 131.3, "t1": 132.83, "txt": "ADRIANA HIDROBO VIVE", "key": "ADRIANA"}, {"t0": 132.83, "t1": 134.25, "txt": "FRENTE AL HOSPICIO", "key": "HOSPICIO"}, {"t0": 134.25, "t1": 135.505, "txt": "DESDE QUE TENÍA", "key": "DESDE"}, {"t0": 135.505, "t1": 136.82, "txt": "CUATRO AÑOS.", "key": "CUATRO"}, {"t0": 136.82, "t1": 137.845, "txt": "LE CONTÓ A", "key": "CONTÓ"}, {"t0": 137.845, "t1": 139.155, "txt": "DIARIO EXTRA QUE", "key": "DIARIO"}, {"t0": 139.155, "t1": 140.245, "txt": "UNA NOCHE SE", "key": "NOCHE"}, {"t0": 140.245, "t1": 141.555, "txt": "ENCONTRÓ CON UNA", "key": "ENCONTRÓ"}, {"t0": 141.555, "t1": 142.415, "txt": "MONJA.", "key": "MONJA"}, {"t0": 142.415, "t1": 143.585, "txt": "LA RECONOCIÓ:", "key": "RECONOCIÓ"}, {"t0": 143.585, "t1": 144.59, "txt": "ERA LUCÍA,", "key": "LUCÍA"}, {"t0": 144.59, "t1": 145.955, "txt": "UNA RELIGIOSA QUE", "key": "RELIGIOSA"}, {"t0": 145.955, "t1": 147.2, "txt": "TRABAJÓ ALLÍ Y", "key": "TRABAJÓ"}, {"t0": 147.2, "t1": 148.51, "txt": "QUE HABÍA MUERTO", "key": "MUERTO"}, {"t0": 148.51, "t1": 149.6, "txt": "HACÍA MÁS DE", "key": "HACÍA"}, {"t0": 149.6, "t1": 150.805, "txt": "DIEZ AÑOS.", "key": ""}, {"t0": 150.805, "t1": 151.73, "txt": "—NO ME DIO", "key": ""}, {"t0": 151.73, "t1": 152.59, "txt": "MIEDO.", "key": "MIEDO"}, {"t0": 152.59, "t1": 154.14, "txt": "RECÉ POR ELLA.", "key": ""}, {"t0": 154.14, "t1": 155.475, "txt": "LEONIDAS TACURI,", "key": "LEONIDAS"}, {"t0": 155.475, "t1": 156.62, "txt": "VECINO DE SAN", "key": "VECINO"}, {"t0": 156.62, "t1": 157.28, "txt": "ROQUE,", "key": "ROQUE"}, {"t0": 157.28, "t1": 158.425, "txt": "PASABA POR LA", "key": "PASABA"}, {"t0": 158.425, "t1": 159.57, "txt": "ESQUINA DE LA", "key": "ESQUINA"}, {"t0": 159.57, "t1": 161.1, "txt": "GARCÍA MORENO CUANDO", "key": "GARCÍA"}, {"t0": 161.1, "t1": 162.455, "txt": "ESCUCHÓ GRITOS Y", "key": "ESCUCHÓ"}, {"t0": 162.455, "t1": 163.93, "txt": "LAMENTOS DE MUJERES", "key": "LAMENTOS"}, {"t0": 163.93, "t1": 165.075, "txt": "QUE SALÍAN DE", "key": "SALÍAN"}, {"t0": 165.075, "t1": 166.045, "txt": "ADENTRO.", "key": "ADENTRO"}, {"t0": 166.045, "t1": 167.27, "txt": "CARMEN IBARRA,", "key": "CARMEN"}, {"t0": 167.27, "t1": 168.415, "txt": "QUE TIENE UNA", "key": "TIENE"}, {"t0": 168.415, "t1": 169.56, "txt": "TIENDA EN ESA", "key": "TIENDA"}, {"t0": 169.56, "t1": 170.22, "txt": "CALLE,", "key": "CALLE"}, {"t0": 170.22, "t1": 171.255, "txt": "DICE QUE EL", "key": ""}, {"t0": 171.255, "t1": 172.4, "txt": "LLANTO DE UNA", "key": "LLANTO"}, {"t0": 172.4, "t1": 173.49, "txt": "MUJER SE OYE", "key": "MUJER"}, {"t0": 173.49, "t1": 175.15, "txt": "HASTA LA VEREDA.", "key": "VEREDA"}, {"t0": 175.15, "t1": 176.395, "txt": "Y LAS PERSONAS", "key": "PERSONAS"}, {"t0": 176.395, "t1": 177.76, "txt": "QUE DUERMEN JUNTO", "key": "DUERMEN"}, {"t0": 177.76, "t1": 178.84, "txt": "A LA PUERTA", "key": "PUERTA"}, {"t0": 178.84, "t1": 180.04, "txt": "CUENTAN QUE DE", "key": "CUENTAN"}, {"t0": 180.04, "t1": 181.625, "txt": "MADRUGADA ALGUIEN LES", "key": "MADRUGADA"}, {"t0": 181.625, "t1": 183.195, "txt": "MUEVE LAS COBIJAS,", "key": "COBIJAS"}, {"t0": 183.195, "t1": 184.11, "txt": "Y QUE SE", "key": ""}, {"t0": 184.11, "t1": 185.695, "txt": "ESCUCHAN GOLPES DESDE", "key": "ESCUCHAN"}, {"t0": 185.695, "t1": 186.465, "txt": "ADENTRO,", "key": "ADENTRO"}, {"t0": 186.465, "t1": 187.555, "txt": "DONDE NO HAY", "key": "DONDE"}, {"t0": 187.555, "t1": 188.415, "txt": "NADIE.", "key": "NADIE"}, {"t0": 188.415, "t1": 189.605, "txt": "Y LUEGO ESTÁN", "key": "LUEGO"}, {"t0": 189.605, "t1": 191.085, "txt": "LOS HOSPITALES.", "key": "HOSPITALES"}, {"t0": 191.085, "t1": 192.23, "txt": "EN EL EUGENIO", "key": "EUGENIO"}, {"t0": 192.23, "t1": 192.945, "txt": "ESPEJO,", "key": "ESPEJO"}, {"t0": 192.945, "t1": 194.31, "txt": "UNA DOCTORA JOVEN", "key": "DOCTORA"}, {"t0": 194.31, "t1": 195.51, "txt": "HACÍA SU TURNO", "key": "HACÍA"}, {"t0": 195.51, "t1": 196.985, "txt": "DE MADRUGADA CUANDO", "key": "MADRUGADA"}, {"t0": 196.985, "t1": 198.02, "txt": "UNA NIÑA SE", "key": ""}, {"t0": 198.02, "t1": 199.11, "txt": "LE ACERCÓ EN", "key": "ACERCÓ"}, {"t0": 199.11, "t1": 200.37, "txt": "EL PASILLO.", "key": "PASILLO"}, {"t0": 200.37, "t1": 201.14, "txt": "—DOCTORA,", "key": "DOCTORA"}, {"t0": 201.14, "t1": 202.175, "txt": "¿CUÁL ES EL", "key": ""}, {"t0": 202.175, "t1": 202.98, "txt": "PISO?", "key": ""}, {"t0": 202.98, "t1": 204.125, "txt": "LA DOCTORA SE", "key": "DOCTORA"}, {"t0": 204.125, "t1": 205.38, "txt": "DIO VUELTA PARA", "key": "VUELTA"}, {"t0": 205.38, "t1": 206.26, "txt": "INDICARLE,", "key": "INDICARLE"}, {"t0": 206.26, "t1": 207.12, "txt": "Y YA NO", "key": ""}, {"t0": 207.12, "t1": 208.435, "txt": "HABÍA NADIE.", "key": "HABÍA"}, {"t0": 208.435, "t1": 210.02, "txt": "OTROS TRABAJADORES LE", "key": "TRABAJADORES"}, {"t0": 210.02, "t1": 211.495, "txt": "CONTARON DESPUÉS LA", "key": "CONTARON"}, {"t0": 211.495, "t1": 212.775, "txt": "MISMA HISTORIA:", "key": "HISTORIA"}, {"t0": 212.775, "t1": 214.07, "txt": "UNA NIÑA QUE,", "key": ""}, {"t0": 214.07, "t1": 215.24, "txt": "DE MADRUGADA,", "key": "MADRUGADA"}, {"t0": 215.24, "t1": 216.32, "txt": "BUSCA A SUS", "key": "BUSCA"}, {"t0": 216.32, "t1": 217.465, "txt": "PAPÁS POR LOS", "key": "PAPÁS"}, {"t0": 217.465, "t1": 219.29, "txt": "PISOS DEL HOSPITAL.", "key": "HOSPITAL"}, {"t0": 219.29, "t1": 220.38, "txt": "EN EL CENTRO", "key": "CENTRO"}, {"t0": 220.38, "t1": 221.635, "txt": "DE SALUD NÚMERO", "key": "NÚMERO"}, {"t0": 221.635, "t1": 222.185, "txt": "UNO,", "key": ""}, {"t0": 222.185, "t1": 223.66, "txt": "DOS MÉDICAS ESTABAN", "key": "MÉDICAS"}, {"t0": 223.66, "t1": 225.265, "txt": "SOLAS DE NOCHE.", "key": "SOLAS"}, {"t0": 225.265, "t1": 226.41, "txt": "UNA VOZ LLAMÓ", "key": "LLAMÓ"}, {"t0": 226.41, "t1": 227.325, "txt": "A UNA DE", "key": ""}, {"t0": 227.325, "t1": 228.415, "txt": "ELLAS POR SU", "key": "ELLAS"}, {"t0": 228.415, "t1": 229.13, "txt": "NOMBRE,", "key": "NOMBRE"}, {"t0": 229.13, "t1": 229.9, "txt": "CLARITO,", "key": "CLARITO"}, {"t0": 229.9, "t1": 231.1, "txt": "DESDE EL FONDO", "key": "DESDE"}, {"t0": 231.1, "t1": 232.47, "txt": "DEL CORREDOR.", "key": "CORREDOR"}, {"t0": 232.47, "t1": 233.73, "txt": "SE MIRARON.", "key": "MIRARON"}, {"t0": 233.73, "t1": 235.555, "txt": "—¿TÚ ESCUCHASTE ESO?", "key": "ESCUCHASTE"}, {"t0": 235.555, "t1": 236.815, "txt": "—LO ESCUCHÉ.", "key": "ESCUCHÉ"}, {"t0": 236.815, "t1": 238.015, "txt": "NO HABÍA NADIE", "key": "HABÍA"}, {"t0": 238.015, "t1": 238.94, "txt": "MÁS EN EL", "key": ""}, {"t0": 238.94, "t1": 239.745, "txt": "PISO.", "key": ""}, {"t0": 239.745, "t1": 241.0, "txt": "UN CUIDADOR DEL", "key": "CUIDADOR"}, {"t0": 241.0, "t1": 242.365, "txt": "LUGAR ASEGURA QUE", "key": "ASEGURA"}, {"t0": 242.365, "t1": 243.455, "txt": "EN EL TERCER", "key": "TERCER"}, {"t0": 243.455, "t1": 244.71, "txt": "PISO CAMINA UNA", "key": "CAMINA"}, {"t0": 244.71, "t1": 245.965, "txt": "NIÑA QUE CHILLA", "key": "CHILLA"}, {"t0": 245.965, "t1": 246.735, "txt": "FEÍSIMO,", "key": "FEÍSIMO"}, {"t0": 246.735, "t1": 247.99, "txt": "AUNQUE ÉL NUNCA", "key": "AUNQUE"}, {"t0": 247.99, "t1": 249.43, "txt": "LA HA VISTO.", "key": "VISTO"}, {"t0": 249.43, "t1": 250.685, "txt": "¿QUÉ HAY DETRÁS", "key": "DETRÁS"}, {"t0": 250.685, "t1": 252.18, "txt": "DE TODO ESTO?", "key": ""}, {"t0": 252.18, "t1": 253.93, "txt": "LOS ESCÉPTICOS RECUERDAN", "key": "ESCÉPTICOS"}, {"t0": 253.93, "t1": 255.295, "txt": "QUE SON EDIFICIOS", "key": "EDIFICIOS"}, {"t0": 255.295, "t1": 256.22, "txt": "DE MÁS DE", "key": ""}, {"t0": 256.22, "t1": 257.225, "txt": "CIEN AÑOS:", "key": ""}, {"t0": 257.225, "t1": 258.645, "txt": "MADERAS QUE CRUJEN", "key": "MADERAS"}, {"t0": 258.645, "t1": 259.68, "txt": "CON EL FRÍO", "key": ""}, {"t0": 259.68, "t1": 260.63, "txt": "DE QUITO,", "key": "QUITO"}, {"t0": 260.63, "t1": 261.775, "txt": "VIENTO QUE SE", "key": "VIENTO"}, {"t0": 261.775, "t1": 262.92, "txt": "CUELA POR LOS", "key": "CUELA"}, {"t0": 262.92, "t1": 263.635, "txt": "PATIOS,", "key": "PATIOS"}, {"t0": 263.635, "t1": 265.22, "txt": "ASCENSORES VIEJOS QUE", "key": "ASCENSORES"}, {"t0": 265.22, "t1": 265.935, "txt": "FALLAN,", "key": "FALLAN"}, {"t0": 265.935, "t1": 267.18, "txt": "Y EL CANSANCIO", "key": "CANSANCIO"}, {"t0": 267.18, "t1": 268.49, "txt": "DE QUIEN TRABAJA", "key": "TRABAJA"}, {"t0": 268.49, "t1": 269.86, "txt": "DE MADRUGADA.", "key": "MADRUGADA"}, {"t0": 269.86, "t1": 271.005, "txt": "EL MIEDO HACE", "key": "MIEDO"}, {"t0": 271.005, "t1": 272.155, "txt": "EL RESTO.", "key": "RESTO"}, {"t0": 272.155, "t1": 273.465, "txt": "PERO RENÉ ZURITA", "key": "ZURITA"}, {"t0": 273.465, "t1": 274.83, "txt": "SIGUE CONTANDO LA", "key": "CONTANDO"}, {"t0": 274.83, "t1": 276.11, "txt": "MISMA HISTORIA:", "key": "HISTORIA"}, {"t0": 276.11, "t1": 277.335, "txt": "AQUELLA NOCHE,", "key": "AQUELLA"}, {"t0": 277.335, "t1": 278.7, "txt": "EL ASCENSOR SUBIÓ", "key": "ASCENSOR"}, {"t0": 278.7, "t1": 279.505, "txt": "SOLO.", "key": ""}, {"t0": 279.505, "t1": 280.28, "txt": "Y TÚ,", "key": ""}, {"t0": 280.28, "t1": 281.59, "txt": "¿HARÍAS LA RONDA", "key": "HARÍAS"}, {"t0": 281.59, "t1": 282.845, "txt": "DE MADRUGADA EN", "key": "MADRUGADA"}, {"t0": 282.845, "t1": 284.32, "txt": "EL CENTRO HISTÓRICO", "key": "HISTÓRICO"}, {"t0": 284.32, "t1": 285.47, "txt": "DE QUITO?", "key": "QUITO"}, {"t0": 285.47, "t1": 286.835, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 286.835, "t1": 288.31, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 288.31, "t1": 288.965, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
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

  // ---------- T11: Quito de madrugada (Carondelet, hospicio San Lázaro, hospitales) ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const rojo = new THREE.PointLight('#ff2020', 0, 4, 2); scene.add(rojo);
  const rene = personaje({ adulto: true, piel: '#d6a47c', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#24283a', peinado: 'corto', bigote: true, liso: true });
  const guard1 = personaje({ adulto: true, piel: '#cf9c74', pelo: '#140e0a', ojos: '#2a1a10', ropa: '#1c2438', peinado: 'corto', gorra: true, liso: true });
  const guard2 = personaje({ adulto: true, piel: '#dcae86', pelo: '#140e0a', ojos: '#3a2a1a', ropa: '#1c2438', peinado: 'corto', gorra: true, liso: true });
  const adriana = personaje({ adulto: true, piel: '#dcaa84', pelo: '#3a2a22', ojos: '#3a2414', ropa: '#7a3e52', peinado: 'mono', liso: true });
  const leonidas = personaje({ adulto: true, piel: '#c8946c', pelo: '#3a3632', ojos: '#2a1a10', ropa: '#5a4a36', peinado: 'corto', bigote: true });
  const carmen = personaje({ adulto: true, piel: '#d4a07a', pelo: '#1e140e', ojos: '#3a2414', ropa: '#b0703a', peinado: 'largo', liso: true });
  const doctora = personaje({ adulto: true, piel: '#e6b894', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#eef2f4', peinado: 'mono', liso: true });
  const nina = personaje({ piel: '#efd2bc', pelo: '#1e140e', ojos: '#2a1a10', ropa: '#dcdce8', peinado: 'coletas', liso: true });
  const med1 = personaje({ adulto: true, piel: '#dcae88', pelo: '#2a1810', ojos: '#3a2414', ropa: '#6aa8b8', peinado: 'largo', liso: true });
  const med2 = personaje({ adulto: true, piel: '#e8bc98', pelo: '#5a3418', ojos: '#2a4a3a', ropa: '#eef2f4', peinado: 'mono', lentes: true, liso: true });
  const todos = [rene, guard1, guard2, adriana, leonidas, carmen, doctora, nina, med1, med2];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  const linterna = new THREE.SpotLight('#fff4d8', 0, 10, 0.3, 0.5, 1.5); linterna.castShadow = true; scene.add(linterna, linterna.target);
  const linterna2 = new THREE.SpotLight('#fff4d8', 0, 10, 0.3, 0.5, 1.5); scene.add(linterna2, linterna2.target);
  const fantasma = (p, a) => p.g.traverse(o => { if (o.material) { o.material.transparent = a < 0.99; o.material.opacity = a; o.material.depthWrite = a > 0.6; } });
  const cieloNoche = (w, h) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ fog: false, map: lienzo(512, 256, (c, W2, H2) => {
    const gr = c.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#04070f'); gr.addColorStop(1, '#1a2848'); c.fillStyle = gr; c.fillRect(0, 0, W2, H2);
    c.fillStyle = '#fff'; for (let i = 0; i < 160; i++) c.fillRect(rnd() * W2, rnd() * H2 * 0.7, 1, 1);
    c.shadowColor = '#cfe0ff'; c.shadowBlur = 24; c.fillStyle = '#eef3ff'; c.beginPath(); c.arc(390, 52, 18, 0, 7); c.fill();
    c.shadowBlur = 0; c.fillStyle = '#060a14'; for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(i * 34, H2); c.lineTo(i * 34 + 17, H2 - 40 - rnd() * 50); c.lineTo(i * 34 + 34, H2); c.fill(); } }) }));

  // ---------- PALACIO DE CARONDELET (exterior) ----------
  const palacio = new THREE.Group(); palacio.position.set(-60, 0, 0); scene.add(palacio); const PA = palacio.position;
  const ventanasP = [];
  { const suelo = new THREE.Mesh(new THREE.PlaneGeometry(50, 40), fis({ color: '#3c3c44', roughness: 0.35, clearcoat: 0.6 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; palacio.add(suelo);
    const blanco = fis({ color: '#ece6d8', roughness: 0.7 });
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(20, 8.4, 3), blanco); cuerpo.position.set(0, 4.2, -6); cuerpo.receiveShadow = true; palacio.add(cuerpo);
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(19, 3.2), new THREE.MeshBasicMaterial({ color: '#2a2018' })); fondo.position.set(0, 1.6, -4.49); palacio.add(fondo);
    const losa = new THREE.Mesh(new THREE.BoxGeometry(20, 0.45, 2.6), blanco); losa.position.set(0, 3.45, -3.4); losa.castShadow = true; palacio.add(losa);
    const cornisa = new THREE.Mesh(new THREE.BoxGeometry(20.6, 0.55, 3.6), blanco); cornisa.position.set(0, 8.4, -5.0); palacio.add(cornisa);
    const atico = new THREE.Mesh(new THREE.BoxGeometry(6, 1.0, 2.4), blanco); atico.position.set(0, 9.1, -5.2); palacio.add(atico);
    for (let x = -9; x <= 9.01; x += 1.5) for (const [y0, h] of [[0, 3.25], [3.7, 4.4]]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, h, 20), blanco); c.position.set(x, y0 + h / 2, -2.4); c.castShadow = true; palacio.add(c); }
    const baran = new THREE.Mesh(new THREE.BoxGeometry(20, 0.12, 0.12), blanco); baran.position.set(0, 4.6, -2.25); palacio.add(baran);
    for (let x = -9.6; x <= 9.6; x += 0.3) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.9, 8), blanco); b.position.set(x, 4.13, -2.25); palacio.add(b); }
    for (let x = -8.25; x <= 8.3; x += 1.5) { const enc = rnd() < 0.45;
      const v = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.9), new THREE.MeshBasicMaterial({ color: enc ? '#ffc070' : '#1a2233' })); v.position.set(x, 5.8, -4.48); palacio.add(v); ventanasP.push(v); }
    for (let i = 0; i < 4; i++) { const e = new THREE.Mesh(new THREE.BoxGeometry(6 - i * 0.6, 0.22, 0.5), fis({ color: '#b8b2a6', roughness: 0.8 })); e.position.set(0, 0.11 + i * 0.22, -1.2 - i * 0.5); palacio.add(e); }
    const mastil = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2), fis({ color: '#d8d8d8', metalness: 0.8, roughness: 0.3 })); mastil.position.set(0, 11.2, -4.6); palacio.add(mastil);
    const geoB = new THREE.PlaneGeometry(2.0, 1.3, 20, 4);
    const bandera = new THREE.Mesh(geoB, fis({ side: THREE.DoubleSide, roughness: 0.7, map: lienzo(256, 168, (c, w, h) => { c.fillStyle = '#f2c80f'; c.fillRect(0, 0, w, h / 2); c.fillStyle = '#1a3aa0'; c.fillRect(0, h / 2, w, h / 4); c.fillStyle = '#d0141e'; c.fillRect(0, h * 0.75, w, h / 4); }) }));
    bandera.position.set(1.0, 12.1, -4.6); palacio.add(bandera); palacio.userData.bandera = bandera;
    for (const x of [-6, 6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4), fis({ color: '#1a1a1a', metalness: 0.6, roughness: 0.4 })); p.position.set(x, 2, 2.5); palacio.add(p);
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); f.position.set(x, 4.1, 2.5); palacio.add(f);
      const l = new THREE.PointLight('#ffb870', 18, 12, 1.6); l.position.set(x, 4.0, 2.6); palacio.add(l); }
    const frente = new THREE.SpotLight('#a8c0ff', 120, 40, 0.5, 0.6, 1.2); frente.position.set(PA.x + 5, 14, 16); frente.target.position.set(PA.x, 4, -5); frente.castShadow = true; scene.add(frente, frente.target);
    const cie = cieloNoche(90, 40); cie.position.set(0, 14, -18); palacio.add(cie); }

  // ---------- PASILLO DEL PALACIO CON ASCENSOR ----------
  const pas = new THREE.Group(); pas.position.set(0, 0, 80); scene.add(pas); const PS = pas.position;
  const apliques = [];
  let pisoTxt = '';
  const cvPiso = document.createElement('canvas'); cvPiso.width = 256; cvPiso.height = 110;
  const texPiso = new THREE.CanvasTexture(cvPiso); texPiso.colorSpace = THREE.SRGBColorSpace;
  const pintarPiso = (txt) => { if (txt === pisoTxt) return; pisoTxt = txt; const c = cvPiso.getContext('2d');
    c.fillStyle = '#120804'; c.fillRect(0, 0, 256, 110); c.font = 'bold 80px monospace'; c.textAlign = 'center'; c.shadowColor = '#ff8a20'; c.shadowBlur = 16; c.fillStyle = '#ffa030'; c.fillText(txt, 128, 84); texPiso.needsUpdate = true; };
  pintarPiso('▲ 1');
  const puertaI = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.3, 0.05), fis({ color: '#b8b8bc', metalness: 0.85, roughness: 0.32 }));
  const puertaD = puertaI.clone();
  const luzCabina = new THREE.PointLight('#fff2d8', 0, 4, 1.5);
  { const marmol = lienzo(512, 512, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#1c1a18' : '#e8e2d4'; c.fillRect(x * 64, y * 64, 64, 64); }
      for (let i = 0; i < 300; i++) { c.strokeStyle = `rgba(120,110,100,${rnd() * 0.25})`; c.beginPath(); const x = rnd() * w, y = rnd() * h; c.moveTo(x, y); c.lineTo(x + rnd() * 40 - 20, y + rnd() * 40 - 20); c.stroke(); } });
    marmol.wrapS = marmol.wrapT = THREE.RepeatWrapping; marmol.repeat.set(2, 6);
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 16), fis({ map: marmol, roughness: 0.15, clearcoat: 1 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 1; suelo.receiveShadow = true; pas.add(suelo);
    const crema = fis({ color: '#cfc2a2', roughness: 0.85 });
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(16, 4.2), crema); w.position.set(s * 2.2, 2.1, 1); w.rotation.y = -s * Math.PI / 2; w.receiveShadow = true; pas.add(w);
      const z = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.0, 16), matMadera); z.position.set(s * 2.17, 0.5, 1); pas.add(z);
      for (const zz of [-2.5, 3.5]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.5, 1.2), fis({ color: '#3a2214', roughness: 0.5, clearcoat: 0.5 })); p.position.set(s * 2.15, 1.25, zz); pas.add(p);
        const pm = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), fis({ color: '#d8b060', metalness: 1, roughness: 0.3 })); pm.position.set(s * 2.08, 1.2, zz + s * 0.45); pas.add(pm); }
      for (const zz of [0.5, 6]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.2, 0.95), fis({ color: '#b08a3a', metalness: 0.8, roughness: 0.3 })); m.position.set(s * 2.16, 2.3, zz); pas.add(m);
        const cu = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.05), fis({ roughness: 0.7, map: lienzo(128, 168, (c, w, h) => { c.fillStyle = '#2a2014'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a3420'; c.beginPath(); c.ellipse(w / 2, h * 0.95, 50, 60, 0, 0, 7); c.fill(); c.fillStyle = '#8a6a4a'; c.beginPath(); c.ellipse(w / 2, h * 0.42, 24, 30, 0, 0, 7); c.fill(); }) }));
        cu.position.set(s * 2.12, 2.3, zz); cu.rotation.y = -s * Math.PI / 2; pas.add(cu); }
      for (const zz of [-3.2, 1.8, 6.5]) { const ap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd8a0' }));
        ap.position.set(s * 2.1, 2.8, zz); ap.rotation.x = Math.PI; pas.add(ap); const l = new THREE.PointLight('#ffb870', 2.2, 5, 1.8); l.position.set(s * 1.9, 2.8, zz); pas.add(l); apliques.push([ap, l]); } }
    const techo = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 16), fis({ color: '#8a8070', roughness: 0.9 })); techo.rotation.x = Math.PI / 2; techo.position.set(0, 4.2, 1); pas.add(techo);
    for (const [w, x, y, h] of [[1.4, -1.5, 2.1, 4.2], [1.4, 1.5, 2.1, 4.2], [1.6, 0, 3.25, 1.9]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), crema); m.position.set(x, y, -6); pas.add(m); }
    const bronce = fis({ color: '#b8923a', metalness: 0.9, roughness: 0.3 });
    for (const [w, h, x, y] of [[0.12, 2.45, -0.86, 1.2], [0.12, 2.45, 0.86, 1.2], [1.84, 0.14, 0, 2.38]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), bronce); m.position.set(x, y, -5.95); pas.add(m); }
    const madC = fis({ color: '#8a5a32', roughness: 0.4, clearcoat: 0.6 });
    for (const [w, h, x, y, z, ry] of [[1.6, 2.3, 0, 1.15, -7.4, 0], [1.4, 2.3, -0.8, 1.15, -6.7, Math.PI / 2], [1.4, 2.3, 0.8, 1.15, -6.7, -Math.PI / 2]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), madC); m.position.set(x, y, z); m.rotation.y = ry; pas.add(m); }
    const pisoC = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), fis({ color: '#3a2a1a', roughness: 0.6 })); pisoC.rotation.x = -Math.PI / 2; pisoC.position.set(0, 0.01, -6.7); pas.add(pisoC);
    const techoC = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ color: '#fff4dc' })); techoC.rotation.x = Math.PI / 2; techoC.position.set(0, 2.3, -6.7); pas.add(techoC);
    luzCabina.position.set(0, 2.0, -6.6); pas.add(luzCabina);
    puertaI.position.set(-0.4, 1.15, -5.92); puertaD.position.set(0.4, 1.15, -5.92); pas.add(puertaI, puertaD);
    const ind = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.24), new THREE.MeshBasicMaterial({ map: texPiso, toneMapped: false })); ind.position.set(0, 2.72, -5.93); pas.add(ind);
    const indL = new THREE.PointLight('#ff9030', 0.8, 1.6, 2); indL.position.set(0, 2.7, -5.6); pas.add(indL);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, 0.04), bronce); panel.position.set(1.15, 1.2, -5.97); pas.add(panel);
    const boton = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), new THREE.MeshBasicMaterial({ color: '#ffcc66' })); boton.position.set(1.15, 1.25, -5.94); pas.add(boton);
    const fria = new THREE.PointLight('#6070a8', 1.2, 12, 1.5); fria.position.set(0, 3.6, 2); pas.add(fria); }

  // ---------- CALLE AMBATO: HOSPICIO SAN LÁZARO ----------
  const hos = new THREE.Group(); hos.position.set(-60, 0, 60); scene.add(hos); const HO = hos.position;
  const cobijas = [];
  const porton = new THREE.Group();
  const monja = new THREE.Group();
  const luzTienda = new THREE.PointLight('#ffc070', 5, 6, 1.6);
  { const ado = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#2e2b28'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 18) for (let x = (y / 18 % 2) * 12; x < w; x += 24) { const l = 50 + rnd() * 30; c.fillStyle = `rgb(${l},${l - 3},${l - 6})`; c.beginPath(); c.ellipse(x, y, 10, 7, 0, 0, 7); c.fill(); } });
    ado.wrapS = ado.wrapT = THREE.RepeatWrapping; ado.repeat.set(8, 4);
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), fis({ map: ado, roughness: 0.45, clearcoat: 0.5 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; hos.add(suelo);
    const vereda = new THREE.Mesh(new THREE.BoxGeometry(40, 0.14, 1.4), fis({ color: '#5a5650', roughness: 0.9 })); vereda.position.set(0, 0.07, -2.3); vereda.receiveShadow = true; hos.add(vereda);
    const cal = lienzo(512, 256, (c, w, h) => { c.fillStyle = '#cfc3a8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(70,60,40,${rnd() * 0.18})`; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 40, 6 + rnd() * 30, 0, 0, 7); c.fill(); }
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(50,40,30,${rnd() * 0.15})`; c.fillRect(rnd() * w, rnd() * h * 0.5, 2 + rnd() * 3, 40 + rnd() * 90); } });
    cal.wrapS = THREE.RepeatWrapping; cal.repeat.set(3, 1);
    const muro = new THREE.Mesh(new THREE.BoxGeometry(24, 7.6, 3), fis({ map: cal, roughness: 0.9 })); muro.position.set(0, 3.8, -4.5); muro.receiveShadow = true; hos.add(muro);
    const zocalo = new THREE.Mesh(new THREE.BoxGeometry(24, 0.8, 3.1), fis({ color: '#5e584e', roughness: 0.9 })); zocalo.position.set(0, 0.4, -4.5); hos.add(zocalo);
    const alero = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.3, 1.3), fis({ color: '#7a3a24', roughness: 0.8 })); alero.position.set(0, 7.65, -2.75); alero.rotation.x = 0.25; hos.add(alero);
    const piedra = fis({ color: '#8a8274', roughness: 0.9 });
    for (const [w, h, x, y] of [[0.4, 3.8, -1.45, 1.9], [0.4, 3.8, 1.45, 1.9], [3.3, 0.5, 0, 3.95]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.4), piedra); m.position.set(x, y, -2.95); hos.add(m); }
    porton.position.set(0, 0, -2.98); hos.add(porton);
    for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.BoxGeometry(1.24, 3.6, 0.1), fis({ color: '#3a2414', roughness: 0.6, clearcoat: 0.3 })); h.position.set(s * 0.63, 1.8, 0); porton.add(h);
      for (const yy of [0.8, 1.8, 2.8]) for (const xx of [0.3, 0.9]) { const cl = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), fis({ color: '#1a1a1a', metalness: 0.9, roughness: 0.4 })); cl.position.set(s * xx, yy, 0.06); porton.add(cl); } }
    const barra = fis({ color: '#151515', metalness: 0.7, roughness: 0.5 });
    for (const x of [-8, -4.5, 4.5, 8]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), new THREE.MeshBasicMaterial({ color: '#0a0c10' })); v.position.set(x, 2.0, -2.98); hos.add(v);
      for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.45), barra); b.position.set(x - 0.42 + i * 0.17, 2.0, -2.92); hos.add(b); } }
    const madB = fis({ color: '#4e3220', roughness: 0.7 });
    for (const x of [-6.5, 3, 8.5]) { const pv = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.0), new THREE.MeshBasicMaterial({ color: x === 3 ? '#141c26' : '#0a0c10' })); pv.position.set(x, 5.4, -2.98); hos.add(pv);
      const pl = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.8), madB); pl.position.set(x, 4.4, -2.6); pl.castShadow = true; hos.add(pl);
      const tr = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.08), madB); tr.position.set(x, 5.3, -2.24); hos.add(tr);
      for (let i = 0; i <= 10; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.85), madB); b.position.set(x - 0.95 + i * 0.19, 4.87, -2.24); hos.add(b); }
      const te = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.0), fis({ color: '#7a3a24', roughness: 0.8 })); te.position.set(x, 6.6, -2.5); te.rotation.x = 0.2; hos.add(te); }
    for (const x of [-2.4, 5.8]) { const br = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.5), barra); br.position.set(x, 3.4, -2.75); hos.add(br);
      const fa = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.3, 6), new THREE.MeshBasicMaterial({ color: '#ffb050' })); fa.position.set(x, 3.2, -2.5); hos.add(fa);
      const l = new THREE.PointLight('#ffa050', 9, 9, 1.6); l.position.set(x, 3.1, -2.2); hos.add(l); }
    const tienda = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.3), new THREE.MeshBasicMaterial({ color: '#ffd090' })); tienda.position.set(-10.5, 1.15, -2.98); hos.add(tienda);
    for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.05), fis({ color: ['#d03030', '#e0c030', '#3070d0', '#30a050'][i % 4], roughness: 0.4 })); b.position.set(-11 + (i % 6) * 0.2, 0.9 + Math.floor(i / 6) * 0.5, -2.95); hos.add(b); }
    const letrero = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshBasicMaterial({ map: lienzo(256, 64, (c) => { c.fillStyle = '#1e3a6a'; c.fillRect(0, 0, 256, 64); c.fillStyle = '#ffe9a0'; c.font = 'bold 40px sans-serif'; c.textAlign = 'center'; c.fillText('TIENDA', 128, 48); }) }));
    letrero.position.set(-10.5, 2.6, -2.96); hos.add(letrero);
    luzTienda.position.set(-10.5, 1.6, -1.6); hos.add(luzTienda);
    const enfrente = new THREE.Mesh(new THREE.BoxGeometry(24, 7, 2), fis({ color: '#b8a888', roughness: 0.9 })); enfrente.position.set(0, 3.5, 8); hos.add(enfrente);
    for (const [x, y] of [[-6, 1.8], [-2, 4.6], [2.5, 1.8], [6, 4.6], [-9, 4.6]]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshBasicMaterial({ color: (x === -2) ? '#ffc070' : '#121820' })); v.position.set(x, y, 6.98); v.rotation.y = Math.PI; hos.add(v); }
    const luzEnf = new THREE.PointLight('#ffb070', 10, 14, 1.4); luzEnf.position.set(1, 3.2, 5.5); hos.add(luzEnf);
    const lunaH = new THREE.DirectionalLight('#8aa8f0', 0.9); lunaH.position.set(HO.x - 6, 14, HO.z + 10); lunaH.target.position.set(HO.x, 2, HO.z - 3); lunaH.castShadow = true; scene.add(lunaH, lunaH.target);
    const cie = cieloNoche(80, 30); cie.position.set(0, 13, -16); hos.add(cie);
    for (const [x, col] of [[1.8, '#6a2a2a'], [3.0, '#2a4a6a']]) { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.3, 8, 16), fis({ color: col, roughness: 1, sheen: 1, sheenColor: new THREE.Color('#ffffff') }));
      c.rotation.z = Math.PI / 2; c.position.set(x, 0.33, -2.05); c.scale.set(1, 1, 0.7); hos.add(c); cobijas.push(c);
      const k = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), fis({ color: '#2a1a12', roughness: 0.9 })); k.position.set(x - 0.85, 0.32, -2.05); hos.add(k); }
    monja.position.set(3, 4.5, -2.7); hos.add(monja);
    const matM = new THREE.MeshStandardMaterial({ color: '#101014', emissive: '#18203a', transparent: true, opacity: 0.6 });
    const tunica = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.6, 24, 1, true), matM); tunica.position.y = 0.8; monja.add(tunica);
    const velo = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), matM); velo.position.set(0, 1.72, -0.03); velo.scale.set(1.1, 1.15, 1.1); monja.add(velo);
    const cara = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14), new THREE.MeshStandardMaterial({ color: '#e8e4f0', emissive: '#c8d4ff', emissiveIntensity: 1.3, transparent: true, opacity: 0.6 })); cara.position.set(0, 1.7, 0.08); cara.scale.set(0.9, 1.05, 0.7); monja.add(cara);
    const toca = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.03, 8, 24), new THREE.MeshStandardMaterial({ color: '#f4f4f8', emissive: '#8a9ac8', transparent: true, opacity: 0.6 })); toca.position.set(0, 1.7, 0.06); monja.add(toca);
    const luzM = new THREE.PointLight('#8ab0ff', 0, 3, 2); luzM.position.set(0, 1.7, 1.0); monja.add(luzM); monja.userData.luz = luzM; monja.userData.mats = [matM, cara.material, toca.material];
    monja.visible = false; }

  // ---------- PASILLO DE HOSPITAL ----------
  const hosp = new THREE.Group(); hosp.position.set(0, 0, -80); scene.add(hosp); const HP = hosp.position;
  const tubos = [];
  const carteles = {};
  { const lin = lienzo(256, 256, (c, w, h) => { c.fillStyle = '#9aa89c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(40,60,50,${rnd() * 0.12})`; c.fillRect(rnd() * w, rnd() * h, 3, 3); } });
    lin.wrapS = lin.wrapT = THREE.RepeatWrapping; lin.repeat.set(2, 8);
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 18), fis({ map: lin, roughness: 0.2, clearcoat: 0.8 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; hosp.add(suelo);
    const verde = fis({ color: '#4e7e6e', roughness: 0.6 }), claro = fis({ color: '#d6dccf', roughness: 0.85 });
    for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.PlaneGeometry(18, 1.3), verde); a.position.set(s * 1.8, 0.65, 0); a.rotation.y = -s * Math.PI / 2; hosp.add(a);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.0), claro); b.position.set(s * 1.8, 2.3, 0); b.rotation.y = -s * Math.PI / 2; hosp.add(b);
      for (const zz of [-5, -1, 3]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 1.0), fis({ color: '#c8d0c8', roughness: 0.5 })); p.position.set(s * 1.77, 1.1, zz + (s > 0 ? 1.2 : 0)); hosp.add(p);
        const vi = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), new THREE.MeshBasicMaterial({ color: '#0c1418' })); vi.position.set(s * 1.72, 1.55, zz + (s > 0 ? 1.2 : 0)); vi.rotation.y = -s * Math.PI / 2; hosp.add(vi); } }
    const techo = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 18), fis({ color: '#b8beb4', roughness: 0.9 })); techo.rotation.x = Math.PI / 2; techo.position.y = 3.3; hosp.add(techo);
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.3), new THREE.MeshBasicMaterial({ color: '#05080a' })); fondo.position.set(0, 1.65, -8.6); hosp.add(fondo);
    const salida = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.25), new THREE.MeshBasicMaterial({ map: lienzo(128, 48, (c) => { c.fillStyle = '#0a8a3a'; c.fillRect(0, 0, 128, 48); c.fillStyle = '#fff'; c.font = 'bold 30px sans-serif'; c.textAlign = 'center'; c.fillText('SALIDA', 64, 36); }) }));
    salida.position.set(0, 2.9, -8.5); hosp.add(salida);
    const sl = new THREE.PointLight('#30ff80', 0.6, 2.5, 2); sl.position.set(0, 2.7, -8.2); hosp.add(sl);
    for (let z = 7; z >= -7; z -= 2.8) { const tb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 1.3), new THREE.MeshBasicMaterial({ color: '#f0fff6' })); tb.position.set(0, 3.27, z); hosp.add(tb);
      const l = new THREE.PointLight('#e0fff0', 3.2, 5, 1.6); l.position.set(0, 3.0, z); hosp.add(l); tubos.push([tb, l]); }
    const cart = (txt, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.36), new THREE.MeshBasicMaterial({ map: lienzo(384, 100, (c) => { c.fillStyle = '#123a6a'; c.fillRect(0, 0, 384, 100); c.fillStyle = '#fff'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.fillText(txt, 192, 66); }) }));
      m.position.set(0, 2.85, z); hosp.add(m); m.visible = false; return m; };
    carteles.espejo = cart('HOSPITALIZACIÓN', -2); carteles.centro = cart('CONSULTA EXTERNA', -2); carteles.piso3 = cart('TERCER PISO', -2);
    const camilla = new THREE.Group(); camilla.position.set(1.25, 0, 1.5); hosp.add(camilla);
    { const col = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 1.9), fis({ color: '#e8ecee', roughness: 0.7 })); col.position.y = 0.8; camilla.add(col);
      for (const [x, z] of [[-0.25, -0.85], [0.25, -0.85], [-0.25, 0.85], [0.25, 0.85]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.75), fis({ color: '#aaa', metalness: 0.9, roughness: 0.3 })); p.position.set(x, 0.38, z); camilla.add(p); } }
    const escritorio = new THREE.Group(); escritorio.position.set(-0.9, 0, 4.5); hosp.add(escritorio); hosp.userData.escritorio = escritorio;
    { const tab = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 1.6), matMadera); tab.position.y = 0.75; escritorio.add(tab);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.7, 1.6), matMadera); fr.position.set(-0.38, 0.38, 0); escritorio.add(fr);
      const lam = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.15, 20, 1, true), fis({ color: '#2a5a3a', side: THREE.DoubleSide })); lam.position.set(-0.3, 1.12, -0.7); escritorio.add(lam);
      const lamL = new THREE.PointLight('#ffd890', 3, 3, 1.8); lamL.position.set(-0.2, 1.0, -0.6); escritorio.add(lamL);
      const hoja = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.3), fis({ color: '#f4f1e8' })); hoja.rotation.x = -Math.PI / 2; hoja.position.set(0, 0.78, -0.1); escritorio.add(hoja); }
    escritorio.visible = false; }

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
  const notaHTML = (txt) => `<div style="position:absolute;left:10%;right:10%;top:28%;background:#efe9da;padding:${k3 * 26}px;transform:rotate(-2deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:Maq;font-size:${k3 * 34}px;color:#1a1a2a;line-height:1.25"><div style="font-size:${k3 * 18}px;color:#7a1a1a;margin-bottom:10px;letter-spacing:1px">TESTIMONIO PUBLICADO EN LA PRENSA · QUITO</div>${txt}<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 32}px;color:#1a2a6a">René Zurita</div></div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist * 1.18).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const salaModo = (s) => { dorm.visible = s === 'dorm'; sala.visible = s === 'sala'; };
  const titila = (t, s) => (Math.sin(t * 31 + s) * Math.sin(t * 11.7 + s * 2.3) > 0.6 ? 0.08 : 1);
  salaModo('x');

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; rojo.intensity = 0; linterna.intensity = 0; linterna2.intensity = 0;
    monja.visible = false; monja.userData.luz.intensity = 0; porton.position.x = 0; porton.rotation.z = 0; luzTienda.intensity = 5;
    luzCabina.intensity = 0; puertaI.position.x = -0.4; puertaD.position.x = 0.4; pintarPiso('▲ 1');
    apliques.forEach(([m, l]) => { l.intensity = 2.2; m.material.color.set('#ffd8a0'); });
    tubos.forEach(([m, l]) => { l.intensity = 3.2; m.material.color.set('#f0fff6'); });
    Object.values(carteles).forEach(c => c.visible = false); hosp.userData.escritorio.visible = false;
    cobijas.forEach(c => c.position.y = 0.33); fantasma(nina, 1);
    const B = palacio.userData.bandera, bp = B.geometry.attributes.position;
    for (let i = 0; i < bp.count; i++) { const x = bp.getX(i); bp.setZ(i, Math.sin(x * 3 + t * 4) * 0.12 * (x + 1) / 2); } bp.needsUpdate = true;
    const puertas = (a) => { const e = Math.max(0, Math.min(1, a)); puertaI.position.x = -0.4 - e * 0.76; puertaD.position.x = 0.4 + e * 0.76; luzCabina.intensity = 0.4 + e * 3.2; };
    const subiendo = (a) => pintarPiso('▲ ' + (1 + Math.min(2, Math.floor(a * 3))));
    const linternas = (a, b, tx, ty, tz) => { linterna.intensity = 26; linterna.position.copy(a.g.position).add(new THREE.Vector3(0, -0.4, 0)); linterna.target.position.set(tx + Math.sin(t) * 0.5, ty, tz);
      if (b) { linterna2.intensity = 20; linterna2.position.copy(b.g.position).add(new THREE.Vector3(0, -0.4, 0)); linterna2.target.position.set(tx - Math.sin(t * 0.8) * 0.6, ty, tz + 0.3); } };
    const titilaPal = (fuerte) => apliques.forEach(([m, l], i) => { const f = titila(t, i * 1.7) * (fuerte ? 1 : 0.6) + (fuerte ? 0 : 0.4); l.intensity = 2.2 * f; m.material.color.set(f < 0.5 ? '#3a3020' : '#ffd8a0'); });
    const titilaHosp = (n) => tubos.forEach(([m, l], i) => { const f = i % n === 0 ? titila(t, i) : 1; l.intensity = 3.2 * f; m.material.color.set(f < 0.5 ? '#2a3430' : '#f0fff6'); });
    switch (sh.n) {
      // ----- Carondelet exterior -----
      case 'pal_ext': case 'pal_ext2': case 'pal_ext3': case 'final': { mostrar();
        if (sh.n === 'pal_ext2') ventanasP.forEach((v, i) => v.material.color.set(i === 3 || i === 7 ? '#ffc070' : '#1a2233'));
        else ventanasP.forEach((v, i) => v.material.color.set([1, 4, 8, 10].includes(i) ? '#ffc070' : '#1a2233'));
        if (sh.n === 'final') { cam.fov = vert ? 56 : 44; cam.position.set(PA.x + 2 - k * 2, 1.8 + k * 6, 16 - k * 4); cam.lookAt(PA.x, 6 + k * 8, -8); }
        else if (sh.n === 'pal_ext3') { cam.fov = vert ? 44 : 34; cam.position.set(PA.x - 3 + k, 2 + k * 3, 10); cam.lookAt(PA.x + 0.5, 10.5, -4.6); }
        else if (sh.n === 'pal_ext2') { cam.fov = vert ? 40 : 30; cam.position.set(PA.x + 4 - k * 1.5, 3.5, 11 - k * 2); cam.lookAt(PA.x + 1, 5.8, -4.5); }
        else { cam.fov = vert ? 58 : 46; cam.position.set(PA.x - 1 + k * 1.5, 1.6, 19 - k * 5); cam.lookAt(PA.x, 5.5, -5); }
        break; }
      // ----- ascensor -----
      case 'asc_sube': { mostrar(); subiendo(k); titilaPal(false);
        cam.fov = vert ? 40 : 32; cam.position.set(PS.x + 0.3, 1.7, PS.z - 1.5 + k * 0.6); cam.lookAt(PS.x, 2.3 - k * 0.6, PS.z - 6);
        if (sh.v % 2 === 1) { cam.fov = vert ? 24 : 18; cam.position.set(PS.x, 2.5, PS.z - 3.8); cam.lookAt(PS.x, 2.72, PS.z - 6); }
        break; }
      case 'asc_abre': case 'asc_vacio': { const conR = sh.n === 'asc_abre' && sh.rene; mostrar(...(conR ? [rene] : [])); pintarPiso('3');
        puertas(sh.n === 'asc_vacio' ? 1 - Math.max(0, (ti - dur + 1.6) / 1.6) : (ti - 0.3) / 2.2);
        if (conR) { pon(rene, PS.x + 0.5, 1.62, PS.z - 3.6, Math.PI); expre(rene, t, 0, { miedo: 0.9 }); }
        cam.fov = vert ? 42 : 34; cam.position.set(PS.x - 0.4 + k * 0.2, 1.6, PS.z + 0.4 - k * 0.8); cam.lookAt(PS.x, 1.75, PS.z - 6.5);
        if (sh.n === 'asc_vacio') { cam.fov = vert ? 50 : 40; cam.position.set(PS.x + 0.2, 1.6, PS.z - 2.2 + k * 0.4); cam.lookAt(PS.x, 1.5, PS.z - 7.4); }
        break; }
      case 'ding': { mostrar(rene); pintarPiso('3'); pon(rene, PS.x + 0.2, 1.62, PS.z - 3.4, Math.PI); expre(rene, t, 0, { miedo: 0.8, mirar: [0, 0.4] });
        if (ti < 0.9) extra = golpe('¡DING!');
        cam.fov = vert ? 44 : 34; cam.position.set(PS.x + 1.5, 1.65, PS.z + 0.6); cam.lookAt(PS.x - 0.1, 1.7, PS.z - 5.5); break; }
      // ----- René -----
      case 'rene_cerca': case 'rene_presenta': case 'rene_oye': case 'rene_habla': case 'rene_habla2': { mostrar(rene); titilaPal(sh.n === 'rene_oye');
        const ry = sh.n === 'rene_oye' ? -2.4 : -0.5; pon(rene, PS.x + 0.6, 1.62, PS.z + 1.0, ry);
        const mie = { rene_cerca: 0.35, rene_presenta: 0.2, rene_oye: 0.8, rene_habla: 1, rene_habla2: 0.9 }[sh.n];
        expre(rene, t, 0, { miedo: mie, mirar: sh.n === 'rene_oye' ? [0.5, 0.1] : [0.2, 0], spk: sh.n.startsWith('rene_habla') ? 'R' : null });
        if (sh.n === 'rene_presenta') { cam.fov = vert ? 44 : 34; cam.position.set(PS.x - 0.9, 1.5, PS.z + 4.2 - k * 0.5); cam.lookAt(PS.x + 0.5, 1.2, PS.z + 0.8); llave.intensity = 1.6; llave.position.set(PS.x, 2.2, PS.z + 2.5); }
        else caraCam(rene, 1.85, 0.35, 30);
        break; }
      case 'rene_espera': { mostrar(rene); pon(rene, PS.x + 0.2, 1.62, PS.z - 3.4, Math.PI); expre(rene, t, 0, { miedo: 0.6 }); subiendo(0.5 + k * 0.5);
        rene.brazos.forEach(b => b.rotation.x = 0.1);
        cam.fov = vert ? 46 : 36; cam.position.set(PS.x - 0.8, 1.7, PS.z + 0.5 - k * 0.8); cam.lookAt(PS.x, 1.5, PS.z - 6); break; }
      case 'nota': { mostrar(); titilaPal(false); cam.fov = vert ? 48 : 38; cam.position.set(PS.x, 1.6, PS.z + 6.5 - k * 2); cam.lookAt(PS.x, 1.6, PS.z - 6);
        if (k > 0.15) extra = notaHTML('«Se me heló el alma».<br><span style="font-size:.7em">El ascensor subió solo, de madrugada, y se abrió vacío.</span>'); break; }
      // ----- guardias -----
      case 'guardias': case 'guardias_miedo': { mostrar(guard1, guard2); titilaPal(sh.n === 'guardias_miedo');
        pon(guard1, PS.x - 0.6, 1.62, PS.z + 2.5 - k * 0.6, Math.PI); pon(guard2, PS.x + 0.7, 1.62, PS.z + 3.2 - k * 0.6, Math.PI);
        [guard1, guard2].forEach((p, i) => { expre(p, t, 0, { miedo: sh.n === 'guardias' ? 0.4 : 1, mirar: [Math.sin(t * 0.8 + i) * 0.5, 0], fase: i }); p.brazos[1].rotation.set(-1.2, 0, -0.2); });
        linternas(guard1, guard2, PS.x, 1.2, PS.z - 4);
        if (sh.n === 'guardias') { cam.fov = vert ? 46 : 36; cam.position.set(PS.x + 0.3, 1.6, PS.z - 2.4 + k * 0.5); cam.lookAt(PS.x, 1.4, PS.z + 3); llave.intensity = 1.4; llave.position.set(PS.x, 2.2, PS.z); }
        else { guard1.abrir(0.4); caraCam(guard1, 1.85, -0.35, 30); }
        break; }
      case 'luces': { mostrar(); titilaPal(true); cam.fov = vert ? 50 : 40; cam.position.set(PS.x - 1.2, 1.4, PS.z + 6.5 - k * 1.2); cam.lookAt(PS.x + 0.6, 2.2, PS.z - 3); break; }
      case 'pasillo': { mostrar(); titilaPal(false); cam.fov = vert ? 48 : 38; cam.position.set(PS.x + Math.sin(t * 0.3) * 0.3, 1.6, PS.z + 6.5 - k * 2.5); cam.lookAt(PS.x, 1.6, PS.z - 6); break; }
      // ----- hospicio San Lázaro -----
      case 'calle': case 'hospicio_fachada': case 'puerta': case 'durmientes': case 'golpes': { mostrar();
        if (sh.n === 'calle') { cam.fov = vert ? 56 : 44; cam.position.set(HO.x - 6 + k * 3, 1.7, HO.z + 6); cam.lookAt(HO.x, 3.4, HO.z - 3); }
        else if (sh.n === 'hospicio_fachada') { cam.fov = vert ? 50 : 40; cam.position.set(HO.x + 7.5 - k * 1.5, 1.6, HO.z + 3.4); cam.lookAt(HO.x + 4.5, 2.8, HO.z - 3); }
        else if (sh.n === 'puerta') { cam.fov = vert ? 44 : 34; cam.position.set(HO.x, 1.5, HO.z + 5 - k * 2); cam.lookAt(HO.x, 2.0, HO.z - 3); }
        else if (sh.n === 'durmientes') { cobijas.forEach((c, i) => c.position.y = 0.33 + Math.max(0, Math.sin(t * 2.2 + i * 2)) * 0.04 * (k > 0.4));
          cobijas[0].position.x = 1.8 + Math.max(0, Math.sin(t * 1.3)) * 0.06 * (k > 0.4);
          cam.fov = vert ? 44 : 34; cam.position.set(HO.x + 2.6, 1.7, HO.z + 2.6); cam.lookAt(HO.x + 2.3, 0.6, HO.z - 2.1); }
        else { const g2 = (ti % 1.3) < 0.18; porton.position.x = g2 ? Math.sin(t * 90) * 0.02 : 0; if (g2) extra = golpe('¡TOC! ¡TOC!');
          cam.fov = vert ? 40 : 32; cam.position.set(HO.x + 1.2, 1.3, HO.z + 2.6 - k * 0.6); cam.lookAt(HO.x, 1.8, HO.z - 3); }
        break; }
      case 'monja': { mostrar(); monja.visible = true; const a = Math.min(0.92, 0.35 + ti * 0.5) * (0.85 + Math.sin(t * 3) * 0.15); monja.userData.mats.forEach(m => m.opacity = a); monja.userData.luz.intensity = 9 * a;
        monja.position.y = 4.5 + Math.sin(t * 1.2) * 0.03;
        cam.fov = vert ? 36 : 28; cam.position.set(HO.x + 2.2, 1.6, HO.z + 5.5 - k * 1.5); cam.lookAt(HO.x + 3, 5.3, HO.z - 2.7); break; }
      case 'adriana': case 'adriana_miedo': case 'adriana_habla': { mostrar(adriana); pon(adriana, HO.x + 1.5, 1.6, HO.z + 2.5, Math.PI + 0.25);
        expre(adriana, t, 0, { miedo: sh.n === 'adriana' ? 0.3 : sh.n === 'adriana_miedo' ? 0.9 : 0.5, mirar: sh.n === 'adriana_miedo' ? [0, 0.5] : [0.1, 0.1], spk: sh.n === 'adriana_habla' ? 'A' : null });
        if (sh.n === 'adriana') { cam.fov = vert ? 46 : 36; cam.position.set(HO.x + 0.8, 1.8, HO.z - 1.0); cam.lookAt(HO.x + 1.6, 1.3, HO.z + 3); llave.intensity = 1.6; llave.position.set(HO.x + 1.3, 2.4, HO.z + 1.4); }
        else caraCam(adriana, 1.85, 0.35, 30);
        if (sh.n === 'adriana_habla') adriana.brazos.forEach((b, j) => { b.rotation.x = -0.9; b.rotation.z = (j ? -1 : 1) * 0.5; });
        break; }
      case 'leonidas': case 'leonidas_oye': { mostrar(leonidas);
        if (sh.n === 'leonidas') { pon(leonidas, HO.x - 6 + k * 3.2, 1.62, HO.z + 0.2, Math.PI / 2); expre(leonidas, t, 0, { miedo: 0.2 }); leonidas.g.position.y += Math.abs(Math.sin(t * 7)) * 0.03;
          leonidas.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 7 + j * Math.PI) * 0.4);
          cam.fov = vert ? 48 : 38; cam.position.set(HO.x - 4 + k * 3, 1.8, HO.z + 5.5); cam.lookAt(HO.x - 6 + k * 3.2, 1.3, HO.z); }
        else { pon(leonidas, HO.x - 2.5, 1.62, HO.z + 0.2, 0.6); expre(leonidas, t, 0, { miedo: 1, mirar: [-0.5, 0.2] }); leonidas.abrir(0.4); caraCam(leonidas, 1.85, 0.35, 30); }
        break; }
      case 'carmen': { mostrar(carmen); pon(carmen, HO.x - 10.5, 1.6, HO.z - 1.4, 0.3); expre(carmen, t, 0, { miedo: 0.6, mirar: [0.6, 0] }); luzTienda.intensity = 6; llave.intensity = 3; llave.position.set(HO.x - 10.2, 2.0, HO.z);
        cam.fov = vert ? 40 : 32; cam.position.set(HO.x - 9.6, 1.6, HO.z + 1.6 - k * 0.4); cam.lookAt(HO.x - 10.5, 1.5, HO.z - 1.6); break; }
      // ----- hospitales -----
      case 'hosp': case 'hosp_vacio': case 'corredor_fondo': case 'tercer_piso': { const conN = sh.n === 'hosp_vacio'; mostrar(...(conN ? [nina] : []));
        if (sh.n === 'tercer_piso') carteles.piso3.visible = true; else if (sh.n === 'corredor_fondo') { carteles.centro.visible = true; hosp.userData.escritorio.visible = true; } else carteles.espejo.visible = true;
        titilaHosp(sh.n === 'hosp' ? 3 : 2);
        if (conN) { pon(nina, HP.x + 0.2, 1.22, HP.z - 6.5, 0); fantasma(nina, 0.25 + Math.sin(t * 2) * 0.1); expre(nina, t, 0, { miedo: 0.5 }); }
        if (sh.n === 'corredor_fondo') { cam.fov = vert ? 36 : 28; cam.position.set(HP.x, 1.6, HP.z + 2 - k * 2.5); cam.lookAt(HP.x, 1.4, HP.z - 8.6); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(HP.x - 0.6, 1.6, HP.z + 7.5 - k * 2); cam.lookAt(HP.x + 0.2, 1.5, HP.z - 7); }
        break; }
      case 'nina_llega': case 'nina_habla': case 'doctora_gira': { carteles.espejo.visible = true; titilaHosp(3);
        const conN = sh.n !== 'doctora_gira'; mostrar(...(sh.n === 'nina_llega' ? [doctora, nina] : conN ? [nina] : [doctora]));
        pon(doctora, HP.x - 0.3, 1.62, HP.z + 1.0, sh.n === 'doctora_gira' ? -2.6 : 0.9); pon(nina, HP.x + 0.6, 1.22, HP.z + 1.5, -1.9);
        fantasma(nina, 0.92);
        expre(doctora, t, 0, { miedo: sh.n === 'doctora_gira' ? 1 : 0.3, mirar: sh.n === 'doctora_gira' ? [0.4, 0] : [0.3, -0.3] }); if (sh.n === 'doctora_gira') doctora.abrir(0.4);
        if (conN) expre(nina, t, 0, { miedo: 0.4, mirar: [0, 0.1], spk: 'K', fase: 1 });
        if (sh.n === 'nina_llega') { cam.fov = vert ? 46 : 36; cam.position.set(HP.x - 1.2, 1.5, HP.z + 4.6 - k * 0.6); cam.lookAt(HP.x + 0.2, 1.2, HP.z + 1.2); }
        else if (sh.n === 'nina_habla') caraCam(nina, 2.2, 0.3, 30);
        else caraCam(doctora, 1.85, 0.35, 30);
        break; }
      case 'centro': case 'medicas': case 'medica_habla': case 'doctora2_habla': { carteles.centro.visible = true; hosp.userData.escritorio.visible = true; titilaHosp(4); mostrar(med1, med2);
        const E2 = hosp.userData.escritorio.position;
        pon(med1, HP.x + E2.x - 0.5, 1.02, HP.z + E2.z - 0.4, Math.PI / 2 + 0.3); pon(med2, HP.x + E2.x - 0.5, 1.02, HP.z + E2.z + 0.5, Math.PI / 2 - 0.3);
        const mira = sh.n === 'centro' ? [0, -0.5] : [0.6, 0];
        if (sh.n !== 'centro') { med1.g.rotation.y = 0.9; med2.g.rotation.y = Math.PI - 0.9; }
        expre(med1, t, 0, { miedo: sh.n === 'centro' ? 0.2 : 0.9, mirar: mira, spk: 'M' }); expre(med2, t, 0, { miedo: sh.n === 'centro' ? 0.2 : 0.9, mirar: mira, spk: 'D', fase: 1 });
        [med1, med2].forEach(p => p.brazos.forEach(b => b.rotation.x = sh.n === 'centro' ? -1.0 : -0.3));
        if (sh.n === 'centro') { cam.fov = vert ? 46 : 36; cam.position.set(HP.x + 1.2, 1.6, HP.z + E2.z + 3 - k * 0.5); cam.lookAt(HP.x + E2.x - 0.3, 1.0, HP.z + E2.z); }
        else if (sh.n === 'medicas') { cam.fov = vert ? 42 : 34; cam.position.set(HP.x + 1.2, 1.5, HP.z + E2.z + 0.1); cam.lookAt(HP.x + E2.x - 0.5, 1.0, HP.z + E2.z); llave.intensity = 1.6; llave.position.set(HP.x, 2.0, HP.z + E2.z - 1.6); }
        else caraCam(sh.n === 'medica_habla' ? med1 : med2, 1.85, sh.n === 'medica_habla' ? 0.35 : -0.35, 30);
        break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.78; else if (sh.v % 3 === 2) { cam.fov *= 0.88; cam.position.y += 0.15; cam.position.x += 0.2; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
