// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 299.1, "segs": [{"spk": "N", "t0": 0.3, "dur": 57.18, "words": [[0.0, 0.23], [0.29, 0.905], [0.965, 1.36], [1.42, 1.65], [1.71, 2.27], [2.33, 2.56], [2.62, 2.905], [2.965, 3.415], [3.475, 3.98], [4.39, 4.61], [4.67, 4.9], [4.96, 5.52], [5.58, 5.81], [5.87, 6.43], [6.49, 6.885], [7.295, 7.635], [7.695, 7.925], [7.985, 8.215], [8.275, 8.56], [8.62, 9.125], [9.185, 9.415], [9.475, 9.98], [10.39, 10.73], [10.79, 11.02], [11.08, 11.365], [11.425, 12.15], [12.21, 12.715], [12.775, 12.995], [13.055, 13.56], [13.77, 14.0], [14.06, 14.29], [14.35, 14.745], [14.805, 15.035], [15.095, 15.655], [15.865, 16.085], [16.145, 16.65], [16.71, 16.94], [17.0, 17.23], [17.29, 17.795], [17.855, 18.085], [18.145, 18.65], [19.06, 19.29], [19.35, 19.8], [19.86, 20.145], [20.205, 20.765], [20.825, 21.22], [21.28, 21.84], [22.05, 22.28], [22.34, 23.065], [23.125, 23.41], [23.47, 23.865], [23.925, 24.155], [24.215, 24.665], [25.075, 25.36], [25.42, 25.65], [25.71, 26.38], [26.79, 27.02], [27.08, 27.64], [27.7, 27.985], [28.045, 28.715], [28.775, 29.335], [29.545, 29.83], [29.89, 30.34], [30.4, 30.685], [30.745, 31.085], [31.295, 31.69], [31.75, 32.255], [32.315, 32.765], [32.825, 33.045], [33.105, 33.335], [33.395, 33.735], [33.795, 34.08], [34.14, 34.48], [34.69, 35.085], [35.145, 35.375], [35.435, 35.885], [35.945, 36.175], [36.235, 36.465], [36.525, 36.975], [37.385, 37.615], [37.675, 38.07], [38.13, 38.8], [39.21, 39.55], [39.61, 39.895], [39.955, 40.35], [40.41, 40.64], [40.7, 41.04], [41.25, 41.645], [41.705, 41.935], [41.995, 42.665], [42.875, 43.105], [43.165, 43.56], [43.62, 43.905], [43.965, 44.415], [44.475, 44.87], [44.93, 45.215], [45.275, 45.78], [45.84, 46.4], [46.81, 47.425], [47.835, 48.285], [48.345, 48.63], [48.69, 48.975], [49.035, 49.595], [50.005, 50.29], [50.35, 50.8], [50.86, 51.09], [51.15, 51.49], [51.9, 52.12], [52.18, 52.795], [53.005, 53.235], [53.295, 53.69], [53.75, 54.035], [54.095, 54.6], [54.81, 55.15], [55.21, 55.66], [55.72, 56.17], [56.23, 56.45], [56.51, 57.18]]}, {"spk": "S", "t0": 57.89, "dur": 1.655, "words": [[0.0, 0.45], [0.51, 0.795], [1.205, 1.655]]}, {"spk": "N", "t0": 59.955, "dur": 9.28, "words": [[0.0, 0.23], [0.29, 0.74], [0.8, 1.03], [1.09, 1.76], [2.17, 2.62], [2.68, 3.35], [3.56, 3.845], [3.905, 4.355], [4.565, 4.85], [4.91, 5.36], [5.57, 5.91], [5.97, 6.2], [6.26, 6.82], [7.23, 7.46], [7.52, 8.025], [8.085, 8.48], [8.54, 8.88], [8.94, 9.28]]}, {"spk": "S", "t0": 69.645, "dur": 1.39, "words": [[0.0, 0.45], [0.66, 0.88], [0.94, 1.39]]}, {"spk": "N", "t0": 71.445, "dur": 29.91, "words": [[0.0, 0.395], [0.805, 1.365], [1.425, 1.765], [1.825, 2.055], [2.115, 2.4], [2.46, 2.69], [2.75, 3.2], [3.26, 3.875], [4.085, 4.425], [4.485, 4.715], [4.775, 5.225], [5.435, 5.885], [5.945, 6.175], [6.235, 6.795], [6.855, 7.075], [7.135, 7.53], [7.59, 7.875], [7.935, 8.33], [8.39, 8.675], [8.735, 9.295], [9.705, 10.1], [10.16, 10.39], [10.45, 11.23], [11.44, 11.67], [11.73, 12.07], [12.13, 12.36], [12.42, 12.98], [13.04, 13.325], [13.385, 13.78], [13.84, 14.235], [14.645, 15.095], [15.155, 15.385], [15.445, 15.785], [15.845, 16.13], [16.19, 16.42], [16.48, 16.875], [16.935, 17.22], [17.28, 17.565], [17.625, 18.13], [18.54, 18.76], [18.82, 19.05], [19.11, 19.56], [19.62, 19.96], [20.02, 20.24], [20.3, 20.75], [20.81, 21.04], [21.1, 21.385], [21.795, 22.245], [22.305, 22.7], [22.76, 22.99], [23.05, 23.555], [23.765, 24.49], [24.55, 24.78], [24.84, 25.455], [25.515, 25.965], [26.025, 26.255], [26.315, 26.545], [26.605, 27.055], [27.265, 27.66], [27.72, 27.94], [28.0, 28.23], [28.29, 28.795], [29.005, 29.29], [29.35, 29.91]]}, {"spk": "O", "t0": 101.765, "dur": 3.03, "words": [[0.0, 0.725], [0.935, 1.495], [1.905, 2.355], [2.415, 3.03]]}, {"spk": "N", "t0": 105.205, "dur": 21.8, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 1.25], [1.31, 1.925], [1.985, 2.27], [2.33, 2.725], [2.785, 3.015], [3.075, 3.58], [3.79, 4.405], [4.465, 4.695], [4.755, 5.315], [5.725, 6.285], [6.345, 6.575], [6.635, 6.865], [6.925, 7.43], [7.84, 8.06], [8.12, 8.35], [8.41, 9.025], [9.085, 9.37], [9.43, 9.935], [10.345, 10.575], [10.635, 11.195], [11.255, 11.54], [11.6, 12.105], [12.165, 12.505], [12.565, 12.795], [12.855, 13.36], [13.42, 13.65], [13.71, 14.215], [14.425, 14.93], [14.99, 15.22], [15.28, 15.73], [15.79, 16.01], [16.07, 16.3], [16.36, 16.81], [17.22, 17.67], [17.73, 17.95], [18.01, 18.295], [18.355, 19.025], [19.235, 19.63], [19.69, 19.92], [19.98, 20.375], [20.435, 20.72], [20.78, 21.0], [21.06, 21.4], [21.46, 21.8]]}, {"spk": "S", "t0": 127.415, "dur": 7.78, "words": [[0.0, 0.285], [0.345, 0.63], [0.69, 1.14], [1.2, 1.705], [2.115, 2.345], [2.405, 2.635], [2.695, 2.925], [2.985, 3.38], [3.79, 4.02], [4.08, 4.64], [4.7, 4.985], [5.045, 5.275], [5.335, 5.95], [6.36, 6.58], [6.64, 6.87], [6.93, 7.325], [7.385, 7.78]]}, {"spk": "N", "t0": 135.605, "dur": 17.895, "words": [[0.0, 0.395], [0.455, 0.685], [0.745, 1.195], [1.605, 2.0], [2.06, 2.345], [2.405, 3.13], [3.19, 3.475], [3.535, 4.15], [4.56, 4.845], [4.905, 5.41], [5.47, 5.755], [5.815, 6.1], [6.16, 6.555], [6.615, 7.12], [7.18, 7.575], [7.635, 7.92], [7.98, 8.485], [8.545, 8.775], [8.835, 9.065], [9.125, 9.52], [9.58, 10.305], [10.515, 10.91], [10.97, 11.585], [11.995, 12.215], [12.275, 12.945], [13.005, 13.29], [13.35, 13.745], [13.805, 14.31], [14.37, 14.82], [14.88, 15.11], [15.17, 15.62], [15.68, 16.13], [16.19, 16.42], [16.48, 16.875], [16.935, 17.165], [17.225, 17.895]]}, {"spk": "T", "t0": 153.91, "dur": 4.855, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.14], [1.2, 1.43], [1.49, 2.05], [2.46, 2.745], [2.805, 3.145], [3.205, 3.49], [3.55, 4.055], [4.115, 4.51], [4.57, 4.855]]}, {"spk": "N", "t0": 159.175, "dur": 45.835, "words": [[0.0, 0.23], [0.29, 0.85], [0.91, 1.47], [1.88, 2.1], [2.16, 2.39], [2.45, 2.955], [3.015, 3.3], [3.36, 3.975], [4.385, 4.615], [4.675, 5.18], [5.24, 5.47], [5.53, 5.98], [6.04, 6.325], [6.385, 6.945], [7.005, 7.62], [7.68, 8.02], [8.08, 8.475], [8.535, 8.755], [8.815, 9.045], [9.105, 9.555], [9.615, 9.9], [9.96, 10.355], [10.415, 10.81], [10.87, 11.375], [11.435, 11.885], [11.945, 12.175], [12.235, 12.85], [13.26, 13.49], [13.55, 13.835], [13.895, 14.125], [14.185, 14.745], [15.155, 15.44], [15.85, 16.19], [16.25, 16.59], [16.65, 17.1], [17.31, 17.54], [17.6, 17.885], [17.945, 18.67], [18.73, 19.345], [19.405, 19.625], [19.685, 20.19], [20.4, 20.63], [20.69, 21.305], [21.365, 21.98], [22.04, 22.655], [22.715, 23.11], [23.17, 23.455], [23.515, 23.745], [23.805, 24.2], [24.26, 24.82], [25.03, 25.26], [25.32, 25.825], [25.885, 26.335], [26.395, 26.625], [26.685, 26.915], [26.975, 27.315], [27.375, 27.605], [27.665, 27.95], [28.01, 28.405], [28.465, 28.685], [28.745, 29.47], [29.68, 29.965], [30.025, 30.31], [30.37, 30.82], [30.88, 31.165], [31.225, 31.455], [31.515, 32.13], [32.54, 32.76], [32.82, 33.325], [33.535, 33.755], [33.815, 34.32], [34.53, 34.925], [34.985, 35.325], [35.535, 35.93], [35.99, 36.275], [36.485, 36.99], [37.05, 37.27], [37.33, 37.56], [37.62, 38.015], [38.425, 38.655], [38.715, 39.22], [39.28, 39.84], [40.05, 40.61], [40.67, 40.9], [40.96, 41.245], [41.305, 41.7], [41.76, 41.99], [42.05, 42.28], [42.34, 42.845], [43.055, 43.285], [43.345, 43.905], [43.965, 44.305], [44.365, 45.035], [45.095, 45.325], [45.385, 45.835]]}, {"spk": "R", "t0": 205.42, "dur": 3.165, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.14], [1.2, 1.485], [1.545, 2.105], [2.315, 2.545], [2.605, 3.165]]}, {"spk": "N", "t0": 208.995, "dur": 26.845, "words": [[0.0, 0.22], [0.28, 0.51], [0.57, 0.855], [0.915, 1.64], [1.7, 2.315], [2.375, 2.595], [2.655, 3.105], [3.315, 3.655], [3.715, 4.055], [4.115, 4.455], [4.515, 5.075], [5.285, 5.57], [5.63, 6.19], [6.25, 6.48], [6.54, 6.77], [6.83, 7.225], [7.285, 7.955], [8.015, 8.245], [8.305, 8.59], [8.65, 9.045], [9.105, 9.61], [9.82, 10.105], [10.165, 10.78], [10.99, 11.385], [11.445, 11.675], [11.735, 12.185], [12.245, 12.475], [12.535, 12.765], [12.825, 13.22], [13.28, 13.51], [13.57, 13.8], [13.86, 14.2], [14.61, 14.95], [15.01, 15.35], [15.56, 15.79], [15.85, 16.19], [16.25, 16.48], [16.54, 17.1], [17.31, 18.035], [18.095, 18.325], [18.385, 18.615], [18.675, 19.125], [19.185, 19.415], [19.475, 19.815], [19.875, 20.215], [20.275, 20.67], [20.88, 21.275], [21.335, 21.62], [21.68, 22.24], [22.3, 22.805], [22.865, 23.15], [23.21, 23.495], [23.555, 23.95], [24.01, 24.46], [24.52, 24.805], [24.865, 25.425], [25.485, 25.88], [25.94, 26.225], [26.285, 26.845]]}, {"spk": "A", "t0": 236.25, "dur": 1.54, "words": [[0.0, 0.285], [0.345, 0.85], [0.91, 1.14], [1.2, 1.54]]}, {"spk": "B", "t0": 238.2, "dur": 0.63, "words": [[0.0, 0.23], [0.29, 0.63]]}, {"spk": "N", "t0": 239.24, "dur": 58.355, "words": [[0.0, 0.45], [0.66, 0.89], [0.95, 1.29], [1.35, 1.745], [2.155, 2.385], [2.445, 2.73], [2.79, 3.515], [3.575, 4.08], [4.14, 4.36], [4.42, 4.87], [5.08, 5.42], [5.48, 6.04], [6.1, 6.33], [6.39, 6.95], [7.01, 7.515], [7.575, 8.19], [8.25, 8.48], [8.54, 8.825], [8.885, 9.5], [9.56, 9.79], [9.85, 10.19], [10.25, 10.865], [10.925, 11.155], [11.215, 11.445], [11.505, 11.955], [12.365, 12.595], [12.655, 13.215], [13.275, 13.78], [13.84, 14.29], [14.35, 14.855], [14.915, 15.145], [15.205, 15.71], [15.92, 16.205], [16.265, 16.495], [16.555, 17.06], [17.12, 17.68], [17.74, 18.025], [18.085, 18.37], [18.43, 18.935], [19.145, 19.595], [19.655, 19.94], [20.0, 20.34], [20.4, 20.795], [20.855, 21.14], [21.2, 21.485], [21.545, 22.05], [22.46, 22.68], [22.74, 23.19], [23.25, 23.865], [23.925, 24.21], [24.27, 24.83], [24.89, 25.45], [25.51, 25.85], [25.91, 26.415], [26.625, 27.075], [27.285, 27.57], [27.63, 28.08], [28.14, 28.425], [28.485, 28.77], [28.83, 29.05], [29.11, 29.505], [29.565, 29.795], [29.855, 30.14], [30.2, 30.485], [30.545, 31.05], [31.11, 31.33], [31.39, 32.005], [32.065, 32.35], [32.41, 32.97], [33.38, 33.72], [33.78, 34.175], [34.235, 34.74], [34.8, 35.03], [35.09, 35.54], [35.6, 35.83], [35.89, 36.175], [36.235, 36.96], [37.02, 37.525], [37.585, 37.805], [37.865, 38.315], [38.375, 38.77], [38.83, 39.17], [39.58, 39.81], [39.87, 40.43], [40.84, 41.125], [41.185, 41.745], [41.805, 42.035], [42.095, 42.38], [42.44, 43.0], [43.41, 43.63], [43.69, 43.975], [44.035, 44.595], [44.655, 44.94], [45.0, 45.56], [45.62, 46.015], [46.425, 46.71], [46.77, 47.0], [47.06, 47.565], [47.975, 48.7], [48.91, 49.36], [49.77, 49.99], [50.05, 50.28], [50.34, 50.735], [50.795, 51.025], [51.085, 51.59], [51.65, 52.045], [52.105, 52.445], [52.505, 52.735], [52.795, 53.3], [53.36, 53.58], [53.64, 53.925], [53.985, 54.6], [55.01, 55.57], [55.63, 55.97], [56.03, 56.315], [56.375, 56.99], [57.05, 57.5], [57.56, 57.79], [57.85, 58.355]]}], "shots": [{"t": 0.0, "n": "gancho", "hora": "1864", "dur": 7.545, "v": 0, "t_ini": 0, "dur_tot": 7.545}, {"t": 3.772, "n": "gancho", "hora": "1864", "dur": 7.545, "v": 1, "t_ini": 0, "dur_tot": 7.545}, {"t": 7.545, "n": "torre_ext", "cab": ["TORRE DE LONDRES", "INGLATERRA · 1864"], "dur": 9.995, "v": 0, "t_ini": 7.545, "dur_tot": 9.995}, {"t": 12.543, "n": "torre_ext", "dur": 9.995, "v": 1, "t_ini": 7.545, "dur_tot": 9.995}, {"t": 17.54, "n": "consejo", "hora": "1864", "dur": 2.915, "v": 0, "t_ini": 17.54, "dur_tot": 2.915}, {"t": 20.455, "n": "casa_rey", "dur": 4.87, "v": 0, "t_ini": 20.455, "dur_tot": 4.87}, {"t": 25.325, "n": "garita", "hora": "MADRUGADA", "dur": 2.005, "v": 0, "t_ini": 25.325, "dur_tot": 2.005}, {"t": 27.33, "n": "soldado_miedo", "cab": ["FUSILERO", "REGIMIENTO 60 · RIFLES DEL REY"], "dur": 12.13, "v": 0, "t_ini": 27.33, "dur_tot": 12.13}, {"t": 33.395, "n": "soldado_miedo", "dur": 12.13, "v": 1, "t_ini": 27.33, "dur_tot": 12.13}, {"t": 39.46, "n": "casa_rey", "hora": "1864", "dur": 7.6, "v": 0, "t_ini": 39.46, "dur_tot": 7.6}, {"t": 43.26, "n": "casa_rey", "hora": "1864", "dur": 7.6, "v": 1, "t_ini": 39.46, "dur_tot": 7.6}, {"t": 47.06, "n": "niebla", "hora": "MADRUGADA", "dur": 5.37, "v": 0, "t_ini": 47.06, "dur_tot": 5.37}, {"t": 52.43, "n": "figura_lejos", "dur": 5.26, "v": 0, "t_ini": 52.43, "dur_tot": 5.26}, {"t": 57.69, "n": "soldado_habla", "dur": 2.165, "v": 0, "t_ini": 57.69, "dur_tot": 2.165}, {"t": 59.855, "n": "figura_cerca", "dur": 7.57, "v": 0, "t_ini": 59.855, "dur_tot": 7.57}, {"t": 63.64, "n": "figura_cerca", "dur": 7.57, "v": 1, "t_ini": 59.855, "dur_tot": 7.57}, {"t": 67.425, "n": "soldado_miedo", "dur": 2.12, "v": 0, "t_ini": 67.425, "dur_tot": 2.12}, {"t": 69.545, "n": "soldado_habla2", "dur": 1.8, "v": 0, "t_ini": 69.545, "dur_tot": 1.8}, {"t": 71.345, "n": "carga", "dur": 9.755, "v": 0, "t_ini": 71.345, "dur_tot": 9.755}, {"t": 76.222, "n": "carga", "dur": 9.755, "v": 1, "t_ini": 71.345, "dur_tot": 9.755}, {"t": 81.1, "n": "atraviesa", "dur": 4.94, "v": 0, "t_ini": 81.1, "dur_tot": 4.94}, {"t": 86.04, "n": "frio", "dur": 4.975, "v": 0, "t_ini": 86.04, "dur_tot": 4.975}, {"t": 91.015, "n": "atraviesa", "dur": 2.175, "v": 0, "t_ini": 91.015, "dur_tot": 2.175}, {"t": 93.19, "n": "relevo", "hora": "RELEVO DE GUARDIA", "dur": 8.475, "v": 0, "t_ini": 93.19, "dur_tot": 8.475}, {"t": 97.427, "n": "relevo", "hora": "RELEVO DE GUARDIA", "dur": 8.475, "v": 1, "t_ini": 93.19, "dur_tot": 8.475}, {"t": 101.665, "n": "oficial_habla", "dur": 3.44, "v": 0, "t_ini": 101.665, "dur_tot": 3.44}, {"t": 105.105, "n": "escolta", "dur": 12.905, "v": 0, "t_ini": 105.105, "dur_tot": 12.905}, {"t": 109.407, "n": "escolta", "dur": 12.905, "v": 1, "t_ini": 105.105, "dur_tot": 12.905}, {"t": 113.708, "n": "escolta", "dur": 12.905, "v": 2, "t_ini": 105.105, "dur_tot": 12.905}, {"t": 118.01, "n": "tribunal", "cab": ["CONSEJO DE GUERRA", "TORRE DE LONDRES · 1864"], "dur": 4.365, "v": 0, "t_ini": 118.01, "dur_tot": 4.365}, {"t": 122.375, "n": "tribunal2", "dur": 4.94, "v": 0, "t_ini": 122.375, "dur_tot": 4.94}, {"t": 127.315, "n": "soldado_juicio", "dur": 8.19, "v": 0, "t_ini": 127.31500000000001, "dur_tot": 8.19}, {"t": 131.41, "n": "soldado_juicio", "dur": 8.19, "v": 1, "t_ini": 127.31500000000001, "dur_tot": 8.19}, {"t": 135.505, "n": "coronel", "dur": 3.585, "v": 0, "t_ini": 135.505, "dur_tot": 3.585}, {"t": 139.09, "n": "ventana", "dur": 8.74, "v": 0, "t_ini": 139.09, "dur_tot": 8.74}, {"t": 143.46, "n": "ventana", "dur": 8.74, "v": 1, "t_ini": 139.09, "dur_tot": 8.74}, {"t": 147.83, "n": "tribunal_test", "dur": 5.98, "v": 0, "t_ini": 147.83, "dur_tot": 5.98}, {"t": 153.81, "n": "testigo_habla", "dur": 5.265, "v": 0, "t_ini": 153.81, "dur_tot": 5.265}, {"t": 159.075, "n": "veredicto", "dur": 7.73, "v": 0, "t_ini": 159.07500000000002, "dur_tot": 7.73}, {"t": 162.94, "n": "veredicto", "dur": 7.73, "v": 1, "t_ini": 159.07500000000002, "dur_tot": 7.73}, {"t": 166.805, "n": "soldado_libre", "dur": 8.17, "v": 0, "t_ini": 166.805, "dur_tot": 8.17}, {"t": 170.89, "n": "soldado_libre", "dur": 8.17, "v": 1, "t_ini": 166.805, "dur_tot": 8.17}, {"t": 174.975, "n": "torre_ext", "hora": "1854", "dur": 4.84, "v": 0, "t_ini": 174.975, "dur_tot": 4.84}, {"t": 179.815, "n": "diario", "dur": 3.115, "v": 0, "t_ini": 179.815, "dur_tot": 3.115}, {"t": 182.93, "n": "recluta", "hora": "12:00 AM", "dur": 9.015, "v": 0, "t_ini": 182.93, "dur_tot": 9.015}, {"t": 187.438, "n": "recluta", "hora": "12:00 AM", "dur": 9.015, "v": 1, "t_ini": 182.93, "dur_tot": 9.015}, {"t": 191.945, "n": "gigante", "hora": "12:00 AM", "dur": 5.895, "v": 0, "t_ini": 191.945, "dur_tot": 5.895}, {"t": 197.84, "n": "wyndham", "cab": ["CORONEL WYNDHAM", "GUARDIÁN DE LAS JOYAS DE LA CORONA"], "dur": 7.48, "v": 0, "t_ini": 197.84, "dur_tot": 7.48}, {"t": 205.32, "n": "recluta_habla", "dur": 3.575, "v": 0, "t_ini": 205.32, "dur_tot": 3.575}, {"t": 208.895, "n": "guardias57", "hora": "1957", "dur": 11.785, "v": 0, "t_ini": 208.895, "dur_tot": 11.785}, {"t": 214.788, "n": "guardias57", "hora": "1957", "dur": 11.785, "v": 1, "t_ini": 208.895, "dur_tot": 11.785}, {"t": 220.68, "n": "sal_tejado", "cab": ["TORRE DE LA SAL", "TORRE DE LONDRES"], "dur": 2.875, "v": 0, "t_ini": 220.68, "dur_tot": 2.875}, {"t": 223.555, "n": "guardias57b", "hora": "12 FEB 1957", "dur": 10.255, "v": 0, "t_ini": 223.555, "dur_tot": 10.255}, {"t": 228.683, "n": "guardias57b", "hora": "12 FEB 1957", "dur": 10.255, "v": 1, "t_ini": 223.555, "dur_tot": 10.255}, {"t": 233.81, "n": "almenas", "hora": "12 FEB 1957", "dur": 2.34, "v": 0, "t_ini": 233.81, "dur_tot": 2.34}, {"t": 236.15, "n": "guardia_a", "dur": 2.0, "v": 0, "t_ini": 236.15, "dur_tot": 2.0}, {"t": 238.15, "n": "guardia_b", "dur": 0.99, "v": 0, "t_ini": 238.14999999999998, "dur_tot": 0.99}, {"t": 239.14, "n": "otra_cara", "hora": "1789", "dur": 5.53, "v": 0, "t_ini": 239.14000000000001, "dur_tot": 5.53}, {"t": 244.67, "n": "escalera", "hora": "1789", "dur": 7.175, "v": 0, "t_ini": 244.67, "dur_tot": 7.175}, {"t": 251.845, "n": "diario2", "dur": 3.9, "v": 0, "t_ini": 251.845, "dur_tot": 3.9}, {"t": 255.745, "n": "maniqui", "dur": 6.185, "v": 0, "t_ini": 255.745, "dur_tot": 6.185}, {"t": 261.93, "n": "niebla2", "dur": 10.64, "v": 0, "t_ini": 261.93, "dur_tot": 10.64}, {"t": 267.25, "n": "niebla2", "dur": 10.64, "v": 1, "t_ini": 261.93, "dur_tot": 10.64}, {"t": 272.57, "n": "garita2", "hora": "1864", "dur": 7.46, "v": 0, "t_ini": 272.57, "dur_tot": 7.46}, {"t": 280.03, "n": "ventana", "dur": 3.195, "v": 0, "t_ini": 280.03, "dur_tot": 3.195}, {"t": 283.225, "n": "gancho2", "dur": 3.94, "v": 0, "t_ini": 283.225, "dur_tot": 3.94}, {"t": 287.165, "n": "pregunta", "dur": 7.035, "v": 0, "t_ini": 287.165, "dur_tot": 7.035}, {"t": 294.2, "n": "final", "dur": 4.9, "v": 0, "t_ini": 294.2, "dur_tot": 4.9}], "subs": [{"t0": 0.3, "t1": 1.72, "txt": "UN CENTINELA CLAVÓ", "key": "CENTINELA"}, {"t0": 1.72, "t1": 2.92, "txt": "SU BAYONETA EN", "key": "BAYONETA"}, {"t0": 2.92, "t1": 4.69, "txt": "UNA FIGURA BLANCA…", "key": "FIGURA"}, {"t0": 4.69, "t1": 5.88, "txt": "Y LA BAYONETA", "key": "BAYONETA"}, {"t0": 5.88, "t1": 7.595, "txt": "NO ENCONTRÓ NADA.", "key": "ENCONTRÓ"}, {"t0": 7.595, "t1": 8.575, "txt": "ESTO NO ES", "key": ""}, {"t0": 8.575, "t1": 9.775, "txt": "UNA LEYENDA DE", "key": "LEYENDA"}, {"t0": 9.775, "t1": 10.69, "txt": "FOGATA.", "key": "FOGATA"}, {"t0": 10.69, "t1": 11.725, "txt": "PASÓ EN MIL", "key": ""}, {"t0": 11.725, "t1": 13.355, "txt": "OCHOCIENTOS SESENTA Y", "key": "OCHOCIENTOS"}, {"t0": 13.355, "t1": 14.07, "txt": "CUATRO,", "key": "CUATRO"}, {"t0": 14.07, "t1": 15.105, "txt": "EN LA TORRE", "key": "TORRE"}, {"t0": 15.105, "t1": 16.165, "txt": "DE LONDRES,", "key": "LONDRES"}, {"t0": 16.165, "t1": 17.3, "txt": "Y TERMINÓ EN", "key": "TERMINÓ"}, {"t0": 17.3, "t1": 18.445, "txt": "UN CONSEJO DE", "key": "CONSEJO"}, {"t0": 18.445, "t1": 19.36, "txt": "GUERRA.", "key": "GUERRA"}, {"t0": 19.36, "t1": 20.505, "txt": "LO CUENTA HOY", "key": "CUENTA"}, {"t0": 20.505, "t1": 22.35, "txt": "HISTORIC ROYAL PALACES,", "key": "HISTORIC"}, {"t0": 22.35, "t1": 23.77, "txt": "LA INSTITUCIÓN QUE", "key": "INSTITUCIÓN"}, {"t0": 23.77, "t1": 25.375, "txt": "CUIDA LA TORRE.", "key": "CUIDA"}, {"t0": 25.375, "t1": 27.09, "txt": "ERA DE MADRUGADA.", "key": "MADRUGADA"}, {"t0": 27.09, "t1": 28.345, "txt": "UN FUSILERO DEL", "key": "FUSILERO"}, {"t0": 28.345, "t1": 29.845, "txt": "REGIMIENTO SESENTA,", "key": "REGIMIENTO"}, {"t0": 29.845, "t1": 31.045, "txt": "LOS RIFLES DEL", "key": "RIFLES"}, {"t0": 31.045, "t1": 31.595, "txt": "REY,", "key": ""}, {"t0": 31.595, "t1": 33.125, "txt": "HACÍA GUARDIA FRENTE", "key": "GUARDIA"}, {"t0": 33.125, "t1": 34.095, "txt": "A LA CASA", "key": ""}, {"t0": 34.095, "t1": 34.99, "txt": "DEL REY,", "key": ""}, {"t0": 34.99, "t1": 36.245, "txt": "JUNTO AL CÉSPED", "key": "CÉSPED"}, {"t0": 36.245, "t1": 37.685, "txt": "DE LA TORRE.", "key": "TORRE"}, {"t0": 37.685, "t1": 39.51, "txt": "UN LUGAR TRANQUILO.", "key": "TRANQUILO"}, {"t0": 39.51, "t1": 40.71, "txt": "PERO MUY CERCA", "key": "CERCA"}, {"t0": 40.71, "t1": 41.55, "txt": "DE AHÍ,", "key": ""}, {"t0": 41.55, "t1": 43.175, "txt": "SEGÚN LA TRADICIÓN,", "key": "TRADICIÓN"}, {"t0": 43.175, "t1": 44.265, "txt": "LA REINA ANA", "key": "REINA"}, {"t0": 44.265, "t1": 45.575, "txt": "BOLENA VIVIÓ SUS", "key": "BOLENA"}, {"t0": 45.575, "t1": 47.11, "txt": "ÚLTIMOS MINUTOS.", "key": "ÚLTIMOS"}, {"t0": 47.11, "t1": 48.135, "txt": "SILENCIO.", "key": "SILENCIO"}, {"t0": 48.135, "t1": 49.335, "txt": "NIEBLA DEL RÍO", "key": "NIEBLA"}, {"t0": 49.335, "t1": 50.305, "txt": "TÁMESIS.", "key": "TÁMESIS"}, {"t0": 50.305, "t1": 51.45, "txt": "UNA FAROLA DE", "key": "FAROLA"}, {"t0": 51.45, "t1": 52.2, "txt": "GAS.", "key": ""}, {"t0": 52.2, "t1": 53.305, "txt": "Y ENTONCES,", "key": "ENTONCES"}, {"t0": 53.305, "t1": 54.395, "txt": "AL FONDO DEL", "key": "FONDO"}, {"t0": 54.395, "t1": 55.11, "txt": "CÉSPED,", "key": "CÉSPED"}, {"t0": 55.11, "t1": 56.53, "txt": "ALGO BLANCO EMPEZÓ", "key": "BLANCO"}, {"t0": 56.53, "t1": 57.89, "txt": "A ACERCARSE.", "key": "ACERCARSE"}, {"t0": 57.89, "t1": 59.095, "txt": "—¿QUIÉN VA?", "key": "QUIÉN"}, {"t0": 59.095, "t1": 59.955, "txt": "¡ALTO!", "key": ""}, {"t0": 59.955, "t1": 61.045, "txt": "LA FIGURA NO", "key": "FIGURA"}, {"t0": 61.045, "t1": 62.125, "txt": "RESPONDIÓ.", "key": "RESPONDIÓ"}, {"t0": 62.125, "t1": 63.515, "txt": "SIGUIÓ AVANZANDO,", "key": "AVANZANDO"}, {"t0": 63.515, "t1": 64.52, "txt": "SIN RUIDO,", "key": "RUIDO"}, {"t0": 64.52, "t1": 65.525, "txt": "SIN PASOS,", "key": "PASOS"}, {"t0": 65.525, "t1": 67.185, "txt": "COMO SI FLOTARA.", "key": "FLOTARA"}, {"t0": 67.185, "t1": 68.495, "txt": "EL SOLDADO GRITÓ", "key": "SOLDADO"}, {"t0": 68.495, "t1": 69.645, "txt": "OTRA VEZ.", "key": ""}, {"t0": 69.645, "t1": 70.305, "txt": "—¡ALTO,", "key": ""}, {"t0": 70.305, "t1": 71.445, "txt": "O CARGO!", "key": "CARGO"}, {"t0": 71.445, "t1": 72.25, "txt": "NADA.", "key": ""}, {"t0": 72.25, "t1": 73.56, "txt": "ENTONCES HIZO LO", "key": "ENTONCES"}, {"t0": 73.56, "t1": 74.705, "txt": "QUE LE HABÍAN", "key": "HABÍAN"}, {"t0": 74.705, "t1": 75.53, "txt": "ENSEÑADO:", "key": "ENSEÑADO"}, {"t0": 75.53, "t1": 76.88, "txt": "BAJÓ EL FUSIL,", "key": "FUSIL"}, {"t0": 76.88, "t1": 78.3, "txt": "APUNTÓ LA BAYONETA", "key": "BAYONETA"}, {"t0": 78.3, "t1": 79.38, "txt": "Y CARGÓ CON", "key": "CARGÓ"}, {"t0": 79.38, "t1": 81.15, "txt": "TODAS SUS FUERZAS.", "key": "FUERZAS"}, {"t0": 81.15, "t1": 82.885, "txt": "SEGÚN SU DECLARACIÓN,", "key": "DECLARACIÓN"}, {"t0": 82.885, "t1": 83.865, "txt": "LA HOJA LA", "key": ""}, {"t0": 83.865, "t1": 85.285, "txt": "ATRAVESÓ SIN TOCAR", "key": "ATRAVESÓ"}, {"t0": 85.285, "t1": 86.09, "txt": "NADA.", "key": ""}, {"t0": 86.09, "t1": 87.29, "txt": "SINTIÓ UN FRÍO", "key": "SINTIÓ"}, {"t0": 87.29, "t1": 88.38, "txt": "QUE LE SUBÍA", "key": "SUBÍA"}, {"t0": 88.38, "t1": 89.985, "txt": "POR LOS BRAZOS.", "key": "BRAZOS"}, {"t0": 89.985, "t1": 91.065, "txt": "Y LA FIGURA", "key": "FIGURA"}, {"t0": 91.065, "t1": 92.255, "txt": "PASÓ A TRAVÉS", "key": "TRAVÉS"}, {"t0": 92.255, "t1": 93.24, "txt": "DE ÉL.", "key": ""}, {"t0": 93.24, "t1": 94.495, "txt": "CUANDO LLEGÓ EL", "key": "CUANDO"}, {"t0": 94.495, "t1": 95.21, "txt": "RELEVO,", "key": "RELEVO"}, {"t0": 95.21, "t1": 96.96, "txt": "ENCONTRARON AL CENTINELA", "key": "ENCONTRARON"}, {"t0": 96.96, "t1": 98.05, "txt": "TIRADO EN EL", "key": "TIRADO"}, {"t0": 98.05, "t1": 98.71, "txt": "SUELO,", "key": "SUELO"}, {"t0": 98.71, "t1": 99.735, "txt": "JUNTO A SU", "key": "JUNTO"}, {"t0": 99.735, "t1": 100.45, "txt": "GARITA,", "key": "GARITA"}, {"t0": 100.45, "t1": 101.765, "txt": "SIN SENTIDO.", "key": "SENTIDO"}, {"t0": 101.765, "t1": 102.7, "txt": "—¡DESPIERTA,", "key": "DESPIERTA"}, {"t0": 102.7, "t1": 103.67, "txt": "SOLDADO!", "key": "SOLDADO"}, {"t0": 103.67, "t1": 105.205, "txt": "¿ESTÁS BORRACHO?", "key": "BORRACHO"}, {"t0": 105.205, "t1": 106.515, "txt": "PARA EL EJÉRCITO", "key": "EJÉRCITO"}, {"t0": 106.515, "t1": 107.99, "txt": "BRITÁNICO ESO TENÍA", "key": "BRITÁNICO"}, {"t0": 107.99, "t1": 108.995, "txt": "UN NOMBRE:", "key": "NOMBRE"}, {"t0": 108.995, "t1": 110.93, "txt": "ABANDONAR LA GUARDIA.", "key": "ABANDONAR"}, {"t0": 110.93, "t1": 112.13, "txt": "DORMIRSE EN EL", "key": "DORMIRSE"}, {"t0": 112.13, "t1": 113.045, "txt": "PUESTO.", "key": "PUESTO"}, {"t0": 113.045, "t1": 114.29, "txt": "Y SE CASTIGABA", "key": "CASTIGABA"}, {"t0": 114.29, "t1": 115.55, "txt": "CON DUREZA.", "key": "DUREZA"}, {"t0": 115.55, "t1": 116.805, "txt": "EL FUSILERO FUE", "key": "FUSILERO"}, {"t0": 116.805, "t1": 118.06, "txt": "LLEVADO ANTE UN", "key": "LLEVADO"}, {"t0": 118.06, "t1": 119.63, "txt": "CONSEJO DE GUERRA,", "key": "CONSEJO"}, {"t0": 119.63, "t1": 120.995, "txt": "ACUSADO DE FALTAR", "key": "ACUSADO"}, {"t0": 120.995, "t1": 122.425, "txt": "A SU DEBER.", "key": "DEBER"}, {"t0": 122.425, "t1": 123.56, "txt": "FRENTE A LOS", "key": "FRENTE"}, {"t0": 123.56, "t1": 124.44, "txt": "OFICIALES,", "key": "OFICIALES"}, {"t0": 124.44, "t1": 125.64, "txt": "CONTÓ LO MISMO", "key": "CONTÓ"}, {"t0": 125.64, "t1": 126.665, "txt": "UNA Y OTRA", "key": ""}, {"t0": 126.665, "t1": 127.415, "txt": "VEZ.", "key": ""}, {"t0": 127.415, "t1": 128.615, "txt": "—ERA UNA FIGURA", "key": "FIGURA"}, {"t0": 128.615, "t1": 129.53, "txt": "BLANCA.", "key": "BLANCA"}, {"t0": 129.53, "t1": 130.4, "txt": "LE DI EL", "key": ""}, {"t0": 130.4, "t1": 131.205, "txt": "ALTO.", "key": ""}, {"t0": 131.205, "t1": 132.46, "txt": "LA ATRAVESÉ CON", "key": "ATRAVESÉ"}, {"t0": 132.46, "t1": 133.775, "txt": "LA BAYONETA…", "key": "BAYONETA"}, {"t0": 133.775, "t1": 134.8, "txt": "Y NO HABÍA", "key": "HABÍA"}, {"t0": 134.8, "t1": 135.605, "txt": "NADA.", "key": ""}, {"t0": 135.605, "t1": 137.21, "txt": "NADIE LE CREÍA.", "key": "NADIE"}, {"t0": 137.21, "t1": 138.795, "txt": "HASTA QUE APARECIERON", "key": "APARECIERON"}, {"t0": 138.795, "t1": 140.165, "txt": "DOS TESTIGOS.", "key": "TESTIGOS"}, {"t0": 140.165, "t1": 141.42, "txt": "DOS HOMBRES QUE", "key": "HOMBRES"}, {"t0": 141.42, "t1": 142.785, "txt": "ESA NOCHE MIRABAN", "key": "MIRABAN"}, {"t0": 142.785, "t1": 144.15, "txt": "DESDE UNA VENTANA", "key": "VENTANA"}, {"t0": 144.15, "t1": 145.185, "txt": "DE LA TORRE", "key": "TORRE"}, {"t0": 145.185, "t1": 146.12, "txt": "SANGRIENTA,", "key": "SANGRIENTA"}, {"t0": 146.12, "t1": 147.6, "txt": "JUSTO ENFRENTE.", "key": "ENFRENTE"}, {"t0": 147.6, "t1": 148.955, "txt": "Y DECLARARON QUE", "key": "DECLARARON"}, {"t0": 148.955, "t1": 150.485, "txt": "ELLOS TAMBIÉN VIERON", "key": "TAMBIÉN"}, {"t0": 150.485, "t1": 151.795, "txt": "LA FIGURA BLANCA", "key": "FIGURA"}, {"t0": 151.795, "t1": 152.83, "txt": "IR HACIA EL", "key": "HACIA"}, {"t0": 152.83, "t1": 153.91, "txt": "CENTINELA.", "key": "CENTINELA"}, {"t0": 153.91, "t1": 155.11, "txt": "—LO VIMOS DESDE", "key": "VIMOS"}, {"t0": 155.11, "t1": 156.37, "txt": "LA VENTANA.", "key": "VENTANA"}, {"t0": 156.37, "t1": 157.46, "txt": "ESA COSA FUE", "key": ""}, {"t0": 157.46, "t1": 159.175, "txt": "DIRECTO HACIA ÉL.", "key": "DIRECTO"}, {"t0": 159.175, "t1": 161.055, "txt": "EL TRIBUNAL ESCUCHÓ.", "key": "TRIBUNAL"}, {"t0": 161.055, "t1": 162.19, "txt": "Y EL SOLDADO", "key": "SOLDADO"}, {"t0": 162.19, "t1": 163.56, "txt": "FUE ABSUELTO.", "key": "ABSUELTO"}, {"t0": 163.56, "t1": 164.705, "txt": "UN CONSEJO DE", "key": "CONSEJO"}, {"t0": 164.705, "t1": 166.18, "txt": "GUERRA DEL EJÉRCITO", "key": "EJÉRCITO"}, {"t0": 166.18, "t1": 167.71, "txt": "BRITÁNICO DEJÓ LIBRE", "key": "BRITÁNICO"}, {"t0": 167.71, "t1": 168.79, "txt": "A UN HOMBRE", "key": "HOMBRE"}, {"t0": 168.79, "t1": 170.045, "txt": "QUE DECÍA HABER", "key": "DECÍA"}, {"t0": 170.045, "t1": 171.41, "txt": "CARGADO CONTRA UN", "key": "CARGADO"}, {"t0": 171.41, "t1": 172.435, "txt": "FANTASMA.", "key": "FANTASMA"}, {"t0": 172.435, "t1": 173.36, "txt": "¿Y ERA EL", "key": ""}, {"t0": 173.36, "t1": 174.33, "txt": "PRIMERO?", "key": "PRIMERO"}, {"t0": 174.33, "t1": 175.025, "txt": "NO.", "key": ""}, {"t0": 175.025, "t1": 176.485, "txt": "DIEZ AÑOS ANTES,", "key": "ANTES"}, {"t0": 176.485, "t1": 177.905, "txt": "EN MIL OCHOCIENTOS", "key": "OCHOCIENTOS"}, {"t0": 177.905, "t1": 179.575, "txt": "CINCUENTA Y CUATRO,", "key": "CINCUENTA"}, {"t0": 179.575, "t1": 181.215, "txt": "EL PERIÓDICO BERKSHIRE", "key": "PERIÓDICO"}, {"t0": 181.215, "t1": 182.69, "txt": "CHRONICLE CONTÓ QUE", "key": "CHRONICLE"}, {"t0": 182.69, "t1": 184.205, "txt": "UN JOVEN RECLUTA,", "key": "RECLUTA"}, {"t0": 184.205, "t1": 185.57, "txt": "DE GUARDIA DETRÁS", "key": "GUARDIA"}, {"t0": 185.57, "t1": 186.55, "txt": "DE LA CASA", "key": ""}, {"t0": 186.55, "t1": 187.64, "txt": "DE LAS JOYAS", "key": "JOYAS"}, {"t0": 187.64, "t1": 188.855, "txt": "A MEDIANOCHE,", "key": "MEDIANOCHE"}, {"t0": 188.855, "t1": 190.055, "txt": "VIO UNA FIGURA", "key": "FIGURA"}, {"t0": 190.055, "t1": 191.715, "txt": "QUE SE ACERCABA…", "key": "ACERCABA"}, {"t0": 191.715, "t1": 192.71, "txt": "Y CRECÍA,", "key": "CRECÍA"}, {"t0": 192.71, "t1": 193.705, "txt": "Y CRECÍA,", "key": "CRECÍA"}, {"t0": 193.705, "t1": 194.71, "txt": "HASTA QUE,", "key": "HASTA"}, {"t0": 194.71, "t1": 195.66, "txt": "SEGÚN ÉL,", "key": "SEGÚN"}, {"t0": 195.66, "t1": 196.795, "txt": "LLEGABA A LA", "key": "LLEGABA"}, {"t0": 196.795, "t1": 197.6, "txt": "LUNA.", "key": ""}, {"t0": 197.6, "t1": 199.225, "txt": "EL CORONEL WYNDHAM,", "key": "CORONEL"}, {"t0": 199.225, "t1": 200.48, "txt": "GUARDIÁN DE LAS", "key": "GUARDIÁN"}, {"t0": 200.48, "t1": 201.515, "txt": "JOYAS DE LA", "key": "JOYAS"}, {"t0": 201.515, "t1": 202.23, "txt": "CORONA,", "key": "CORONA"}, {"t0": 202.23, "t1": 203.54, "txt": "LO ENCONTRÓ CASI", "key": "ENCONTRÓ"}, {"t0": 203.54, "t1": 205.42, "txt": "PARALIZADO DE MIEDO.", "key": "PARALIZADO"}, {"t0": 205.42, "t1": 206.62, "txt": "—NO PUEDO MOVER", "key": "PUEDO"}, {"t0": 206.62, "t1": 207.735, "txt": "LAS PIERNAS,", "key": "PIERNAS"}, {"t0": 207.735, "t1": 208.995, "txt": "MI CORONEL.", "key": "CORONEL"}, {"t0": 208.995, "t1": 209.91, "txt": "Y EN MIL", "key": ""}, {"t0": 209.91, "t1": 211.65, "txt": "NOVECIENTOS CINCUENTA Y", "key": "NOVECIENTOS"}, {"t0": 211.65, "t1": 212.31, "txt": "SIETE,", "key": "SIETE"}, {"t0": 212.31, "t1": 213.51, "txt": "CASI CIEN AÑOS", "key": ""}, {"t0": 213.51, "t1": 214.28, "txt": "DESPUÉS,", "key": "DESPUÉS"}, {"t0": 214.28, "t1": 215.535, "txt": "DOS GUARDIAS DE", "key": "GUARDIAS"}, {"t0": 215.535, "t1": 217.01, "txt": "LA TORRE INFORMARON", "key": "INFORMARON"}, {"t0": 217.01, "t1": 218.1, "txt": "DE UNA FORMA", "key": "FORMA"}, {"t0": 218.1, "t1": 218.815, "txt": "BLANCA,", "key": "BLANCA"}, {"t0": 218.815, "t1": 219.985, "txt": "SIN CONTORNO,", "key": "CONTORNO"}, {"t0": 219.985, "t1": 221.24, "txt": "SOBRE EL TEJADO", "key": "TEJADO"}, {"t0": 221.24, "t1": 222.275, "txt": "DE LA TORRE", "key": "TORRE"}, {"t0": 222.275, "t1": 223.605, "txt": "DE LA SAL.", "key": ""}, {"t0": 223.605, "t1": 224.555, "txt": "OTRO DÍA,", "key": ""}, {"t0": 224.555, "t1": 225.535, "txt": "UN DOCE DE", "key": ""}, {"t0": 225.535, "t1": 226.305, "txt": "FEBRERO,", "key": "FEBRERO"}, {"t0": 226.305, "t1": 227.67, "txt": "ANIVERSARIO DE LA", "key": "ANIVERSARIO"}, {"t0": 227.67, "t1": 228.87, "txt": "MUERTE DE LADY", "key": "MUERTE"}, {"t0": 228.87, "t1": 229.875, "txt": "JANE GREY,", "key": ""}, {"t0": 229.875, "t1": 231.295, "txt": "OTROS DOS GUARDIAS", "key": "GUARDIAS"}, {"t0": 231.295, "t1": 232.55, "txt": "JURARON VER UNA", "key": "JURARON"}, {"t0": 232.55, "t1": 233.86, "txt": "FORMA BLANCA QUE", "key": "BLANCA"}, {"t0": 233.86, "t1": 235.28, "txt": "APARECÍA SOBRE LAS", "key": "APARECÍA"}, {"t0": 235.28, "t1": 236.25, "txt": "ALMENAS.", "key": "ALMENAS"}, {"t0": 236.25, "t1": 237.45, "txt": "—¿TÚ TAMBIÉN LO", "key": "TAMBIÉN"}, {"t0": 237.45, "t1": 238.2, "txt": "VES?", "key": ""}, {"t0": 238.2, "t1": 239.24, "txt": "—LO VEO.", "key": ""}, {"t0": 239.24, "t1": 239.9, "txt": "AHORA,", "key": "AHORA"}, {"t0": 239.9, "t1": 241.395, "txt": "LA OTRA CARA.", "key": ""}, {"t0": 241.395, "t1": 242.815, "txt": "EN MIL SETECIENTOS", "key": "SETECIENTOS"}, {"t0": 242.815, "t1": 244.32, "txt": "OCHENTA Y NUEVE,", "key": "OCHENTA"}, {"t0": 244.32, "t1": 245.63, "txt": "UNOS SOLDADOS DE", "key": "SOLDADOS"}, {"t0": 245.63, "t1": 247.49, "txt": "PATRULLA HUYERON ATERRADOS", "key": "ATERRADOS"}, {"t0": 247.49, "t1": 248.8, "txt": "DE UNA APARICIÓN", "key": "APARICIÓN"}, {"t0": 248.8, "t1": 250.165, "txt": "EN UNAS ESCALERAS", "key": "ESCALERAS"}, {"t0": 250.165, "t1": 251.605, "txt": "DE LA TORRE.", "key": "TORRE"}, {"t0": 251.605, "t1": 253.08, "txt": "EL HEREFORD JOURNAL", "key": "HEREFORD"}, {"t0": 253.08, "t1": 254.445, "txt": "REVELÓ DESPUÉS LA", "key": "DESPUÉS"}, {"t0": 254.445, "t1": 255.16, "txt": "VERDAD:", "key": "VERDAD"}, {"t0": 255.16, "t1": 256.36, "txt": "ERA UN MANIQUÍ", "key": "MANIQUÍ"}, {"t0": 256.36, "t1": 257.67, "txt": "CUBIERTO CON UNA", "key": "CUBIERTO"}, {"t0": 257.67, "t1": 258.385, "txt": "SÁBANA,", "key": "SÁBANA"}, {"t0": 258.385, "t1": 259.64, "txt": "PUESTO AHÍ COMO", "key": "PUESTO"}, {"t0": 259.64, "t1": 260.785, "txt": "BROMA POR UNA", "key": "BROMA"}, {"t0": 260.785, "t1": 261.7, "txt": "VECINA.", "key": "VECINA"}, {"t0": 261.7, "t1": 263.165, "txt": "Y MUCHOS RECUERDAN", "key": "RECUERDAN"}, {"t0": 263.165, "t1": 264.75, "txt": "QUE AQUELLAS GUARDIAS", "key": "AQUELLAS"}, {"t0": 264.75, "t1": 265.865, "txt": "ERAN LARGAS,", "key": "LARGAS"}, {"t0": 265.865, "t1": 266.525, "txt": "FRÍAS,", "key": "FRÍAS"}, {"t0": 266.525, "t1": 267.725, "txt": "CON NIEBLA DEL", "key": "NIEBLA"}, {"t0": 267.725, "t1": 268.805, "txt": "RÍO Y LUCES", "key": "LUCES"}, {"t0": 268.805, "t1": 269.785, "txt": "DE GAS QUE", "key": ""}, {"t0": 269.785, "t1": 271.305, "txt": "ENGAÑAN A CUALQUIER", "key": "CUALQUIER"}, {"t0": 271.305, "t1": 272.62, "txt": "OJO CANSADO.", "key": "CANSADO"}, {"t0": 272.62, "t1": 274.04, "txt": "PERO AQUEL CONSEJO", "key": "CONSEJO"}, {"t0": 274.04, "t1": 275.13, "txt": "DE GUERRA DE", "key": "GUERRA"}, {"t0": 275.13, "t1": 276.825, "txt": "MIL OCHOCIENTOS SESENTA", "key": "OCHOCIENTOS"}, {"t0": 276.825, "t1": 278.07, "txt": "Y CUATRO SIGUE", "key": "CUATRO"}, {"t0": 278.07, "t1": 278.82, "txt": "AHÍ.", "key": ""}, {"t0": 278.82, "t1": 280.08, "txt": "UN SOLDADO.", "key": "SOLDADO"}, {"t0": 280.08, "t1": 281.335, "txt": "DOS TESTIGOS EN", "key": "TESTIGOS"}, {"t0": 281.335, "t1": 282.65, "txt": "UNA VENTANA.", "key": "VENTANA"}, {"t0": 282.65, "t1": 283.895, "txt": "Y UNA BAYONETA", "key": "BAYONETA"}, {"t0": 283.895, "t1": 285.665, "txt": "QUE ATRAVESÓ ALGO…", "key": "ATRAVESÓ"}, {"t0": 285.665, "t1": 287.215, "txt": "QUE NO ESTABA.", "key": "ESTABA"}, {"t0": 287.215, "t1": 288.15, "txt": "¿CANSANCIO,", "key": "CANSANCIO"}, {"t0": 288.15, "t1": 289.01, "txt": "BROMA…", "key": "BROMA"}, {"t0": 289.01, "t1": 290.035, "txt": "O LA TORRE", "key": "TORRE"}, {"t0": 290.035, "t1": 291.345, "txt": "DE LONDRES NUNCA", "key": "LONDRES"}, {"t0": 291.345, "t1": 292.6, "txt": "DEJA DE VIGILAR", "key": "VIGILAR"}, {"t0": 292.6, "t1": 294.25, "txt": "A SUS GUARDIAS?", "key": "GUARDIAS"}, {"t0": 294.25, "t1": 295.615, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 295.615, "t1": 297.09, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 297.09, "t1": 297.745, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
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

  // ---------- T18: el centinela de la Torre de Londres (1864) ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const frio = new THREE.PointLight('#8ab4ff', 0, 5, 2); scene.add(frio);
  const TP = new THREE.Vector3(-60, 0, 0);                 // torre (exterior)
  const torre = new THREE.Group(); torre.position.copy(TP); scene.add(torre);
  const piedra = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#4a4a4c'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 40) for (let x = -80; x < w; x += 80) { const o = (y / 40) % 2 ? 40 : 0, l = 95 + rnd() * 45; c.fillStyle = `rgb(${l},${l * 0.97},${l * 0.9})`; c.fillRect(x + o + 3, y + 3, 74, 34); } });
  piedra.wrapS = piedra.wrapT = THREE.RepeatWrapping;
  const matPiedra = (rx, ry) => { const t = piedra.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return fis({ map: t, roughness: 0.92 }); };
  const almenas = (grupo, x0, x1, y, z, prof = 1.0) => { for (let x = x0; x < x1; x += 1.2) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, prof), matPiedra(0.4, 0.3)); b.position.set(x + 0.35, y + 0.4, z); b.castShadow = true; grupo.add(b); } };
  { const cesped = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), fis({ color: '#1c2a1a', roughness: 1 })); cesped.rotation.x = -Math.PI / 2; cesped.receiveShadow = true; torre.add(cesped);
    const camino = new THREE.Mesh(new THREE.PlaneGeometry(4, 40), fis({ color: '#3a3836', roughness: 0.95 })); camino.rotation.x = -Math.PI / 2; camino.position.set(2.5, 0.01, 0); camino.receiveShadow = true; torre.add(camino);
    // Casa del Rey (estilo Tudor, entramado de madera)
    const tudor = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#d8ccb0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a1a10';
      for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 12, h); for (let y = 0; y < h; y += 128) c.fillRect(0, y, w, 14);
      c.lineWidth = 10; c.strokeStyle = '#2a1a10'; for (let x = 0; x < w; x += 128) for (let y = 0; y < h; y += 128) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 64, y + 128); c.stroke(); } });
    tudor.wrapS = tudor.wrapT = THREE.RepeatWrapping; tudor.repeat.set(3, 2);
    const casa = new THREE.Mesh(new THREE.BoxGeometry(11, 7, 4), fis({ map: tudor, roughness: 0.85 })); casa.position.set(-2, 3.5, -8); casa.castShadow = true; casa.receiveShadow = true; torre.add(casa);
    const techo = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.2, 2.4, 4, 1), fis({ color: '#3a2a26', roughness: 0.8 })); techo.rotation.y = Math.PI / 4; techo.scale.set(2.4, 1, 0.9); techo.position.set(-2, 8.2, -8); torre.add(techo);
    for (const [x, y, enc] of [[-6, 2, false], [-3.5, 2, true], [1.5, 2, false], [-6, 5, false], [-2, 5, true], [2, 5, false]]) {
      const v = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), new THREE.MeshBasicMaterial({ color: enc ? '#ffb860' : '#141a26' })); v.position.set(x, y, -5.98); torre.add(v); }
    const ptaC = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.3, 0.1), fis({ color: '#3a2214', roughness: 0.6 })); ptaC.position.set(-1, 1.15, -5.98); torre.add(ptaC);
    // Torre Sangrienta (con la ventana de los testigos)
    const sang = new THREE.Mesh(new THREE.BoxGeometry(5, 11, 5), matPiedra(2, 4)); sang.position.set(9, 5.5, -5); sang.castShadow = true; torre.add(sang);
    almenas(torre, 6.5, 11.5, 11, -2.6); almenas(torre, 6.5, 11.5, 11, -7.4);
    const vS = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.4), new THREE.MeshBasicMaterial({ color: '#ffb050' })); vS.position.set(9, 6, -2.48); torre.add(vS);
    const luzVS = new THREE.PointLight('#ffa040', 2, 6, 2); luzVS.position.set(9, 6, -1.8); torre.add(luzVS);
    // Torre de la Sal (redonda)
    const sal = new THREE.Mesh(new THREE.CylinderGeometry(3, 3.2, 12, 40), matPiedra(4, 4)); sal.position.set(-15, 6, -12); sal.castShadow = true; torre.add(sal);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; if (i % 2) continue; const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.5), matPiedra(0.4, 0.3)); b.position.set(-15 + Math.sin(a) * 2.9, 12.45, -12 + Math.cos(a) * 2.9); b.rotation.y = a; torre.add(b); }
    // muralla de fondo
    const mur = new THREE.Mesh(new THREE.BoxGeometry(60, 8, 2), matPiedra(14, 2)); mur.position.set(0, 4, -16); mur.receiveShadow = true; torre.add(mur); almenas(torre, -30, 30, 8, -15.4);
    // Torre Blanca al otro lado del césped
    const blanca = new THREE.Mesh(new THREE.BoxGeometry(16, 14, 12), fis({ map: (() => { const t = piedra.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 4); return t; })(), color: '#d8d4c8', roughness: 0.9 }));
    blanca.position.set(-2, 7, 26); torre.add(blanca); almenas(torre, -10, 6, 14, 20.4);
    for (const [x, z] of [[-10, 20], [6, 20], [-10, 32], [6, 32]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 17, 20), fis({ color: '#cfc8b8', roughness: 0.9 })); t.position.set(x, 8.5, z); torre.add(t);
      const cup = new THREE.Mesh(new THREE.SphereGeometry(1.35, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), fis({ color: '#3a4a46', roughness: 0.5, metalness: 0.4 })); cup.position.set(x, 17, z); torre.add(cup); }
    for (const [x, y] of [[-6, 5], [2, 5], [-2, 9]]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.4), new THREE.MeshBasicMaterial({ color: '#0c1018' })); v.position.set(x, y, 19.98); v.rotation.y = Math.PI; torre.add(v); }
    // escaleras (1789)
    for (let i = 0; i < 8; i++) { const e = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 0.45), matPiedra(0.6, 0.1)); e.position.set(16, 0.11 + i * 0.22, 4 - i * 0.45); e.scale.y = 1 + i * 2; e.position.y = (0.22 * (1 + i * 2)) / 2; e.receiveShadow = true; torre.add(e); }
    const mE = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5, 6), matPiedra(0.3, 2)); mE.position.set(17.5, 2.5, 2.5); torre.add(mE);
    // cielo con luna
    const cielo = new THREE.Mesh(new THREE.SphereGeometry(44, 48, 24), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: lienzo(2048, 1024, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, 0, h / 2); gr.addColorStop(0, '#03050d'); gr.addColorStop(1, '#1d2a48'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#0a0a0c'; c.fillRect(0, h / 2, w, h / 2);
      c.fillStyle = '#fff'; for (let i = 0; i < 500; i++) c.fillRect(rnd() * w, rnd() * h * 0.42, 1.5, 1.5);
      for (const u of [0.25, 0.75]) { const g2 = c.createRadialGradient(u * w, h * 0.3, 10, u * w, h * 0.3, 120); g2.addColorStop(0, 'rgba(220,230,255,0.5)'); g2.addColorStop(1, 'rgba(220,230,255,0)'); c.fillStyle = g2; c.fillRect(u * w - 130, h * 0.3 - 130, 260, 260);
        c.fillStyle = '#eef2ff'; c.beginPath(); c.arc(u * w, h * 0.3, 34, 0, 7); c.fill(); } }) }));
    cielo.position.set(0, 0, 0); torre.add(cielo);
  }
  const lunaT = new THREE.DirectionalLight('#8aa8f0', 1.1); lunaT.position.set(TP.x - 10, 20, 18); lunaT.target.position.set(TP.x, 0, 0); lunaT.castShadow = true;
  lunaT.shadow.mapSize.set(2048, 2048); Object.assign(lunaT.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); scene.add(lunaT, lunaT.target);
  const lunaB = new THREE.DirectionalLight('#6f88c8', 0.9); lunaB.position.set(TP.x + 6, 14, -10); lunaB.target.position.set(TP.x - 2, 4, 26); scene.add(lunaB, lunaB.target);
  const farola2 = new THREE.Group(); farola2.position.set(1.6, 0, 9); torre.add(farola2);
  { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 3.2), fis({ color: '#151a1c', metalness: 0.7, roughness: 0.4 })); p.position.y = 1.6; farola2.add(p);
    const caja = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 0.4, 4), new THREE.MeshBasicMaterial({ color: '#ffcf80' })); caja.position.y = 3.35; farola2.add(caja); }
  const gas2 = new THREE.PointLight('#ffb060', 8, 9, 1.6); gas2.position.set(TP.x + 1.6, 3.2, 9); scene.add(gas2);
  // garita y farola de gas
  const garita = new THREE.Group(); garita.position.set(-1.3, 0, -2.2); torre.add(garita);
  { const mg = fis({ color: '#2a3a2e', roughness: 0.7 }); for (const [w, h, d, x, y, z] of [[1.2, 2.5, 0.08, 0, 1.25, -0.55], [0.08, 2.5, 1.1, -0.6, 1.25, 0], [0.08, 2.5, 1.1, 0.6, 1.25, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mg); m.position.set(x, y, z); m.castShadow = true; garita.add(m); }
    const te = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1.0, 0.6, 4), fis({ color: '#1a2a20' })); te.rotation.y = Math.PI / 4; te.position.y = 2.8; garita.add(te);
    for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.06), fis({ color: '#d0c8b0' })); r.position.set(0, 0.3 + i * 0.4, 0.58); r.visible = false; garita.add(r); } }
  const farolaG = new THREE.Group(); farolaG.position.set(1.4, 0, 0.6); torre.add(farolaG);
  { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 3.2), fis({ color: '#151a1c', metalness: 0.7, roughness: 0.4 })); p.position.y = 1.6; farolaG.add(p);
    const caja = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 0.4, 4), new THREE.MeshBasicMaterial({ color: '#ffcf80' })); caja.position.y = 3.35; farolaG.add(caja); }
  const gas = new THREE.PointLight('#ffb060', 10, 9, 1.6); gas.position.set(TP.x + 1.4, 3.2, 0.6); gas.castShadow = true; scene.add(gas);
  // niebla del Támesis
  const texNiebla = lienzo(256, 128, (c, w, h) => { for (let i = 0; i < 60; i++) { const x = rnd() * w, y = h * (0.3 + rnd() * 0.5), r = 20 + rnd() * 40; const g2 = c.createRadialGradient(x, y, 0, x, y, r); g2.addColorStop(0, 'rgba(200,210,230,0.18)'); g2.addColorStop(1, 'rgba(200,210,230,0)'); c.fillStyle = g2; c.fillRect(x - r, y - r, 2 * r, 2 * r); } });
  const nieblas = []; for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 5), new THREE.MeshBasicMaterial({ map: texNiebla, transparent: true, depthWrite: false, opacity: 0.8 })); m.position.set(TP.x, 1.0 + rnd() * 1.2, -6 + i * 3.5); m.userData.f = rnd() * 6; scene.add(m); nieblas.push(m); }
  // figura blanca
  const halo = lienzo(128, 128, (c, w, h) => { const g2 = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g2.addColorStop(0, 'rgba(210,225,255,0.85)'); g2.addColorStop(0.4, 'rgba(180,200,255,0.3)'); g2.addColorStop(1, 'rgba(180,200,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  const perfil = []; for (let i = 0; i <= 20; i++) { const y = i / 20 * 1.9; perfil.push(new THREE.Vector2(y < 1.5 ? 0.42 - y * 0.16 + Math.sin(y * 9) * 0.015 : 0.18 * Math.cos((y - 1.5) / 0.4 * 1.4), y)); }
  const fantasma = new THREE.Group(); scene.add(fantasma);
  const matF = new THREE.MeshBasicMaterial({ color: '#e4ecff', transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
  const cuerpoF = new THREE.Mesh(new THREE.LatheGeometry(perfil, 40), matF); fantasma.add(cuerpoF);
  const cabF = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), matF); cabF.position.y = 1.95; fantasma.add(cabF);
  const velo = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), matF); velo.position.y = 1.95; fantasma.add(velo);
  const haloF = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); haloF.scale.set(2.6, 3.4, 1); haloF.position.y = 1.1; fantasma.add(haloF);
  const luzF = new THREE.PointLight('#a8c4ff', 4, 6, 2); luzF.position.y = 1.2; fantasma.add(luzF);
  fantasma.visible = false;
  // maniquí con sábana (1789)
  const maniqui = new THREE.Group(); scene.add(maniqui); maniqui.visible = false;
  { const s = new THREE.Mesh(new THREE.LatheGeometry(perfil, 40), fis({ color: '#e8e4d8', roughness: 0.95, side: THREE.DoubleSide })); s.castShadow = true; maniqui.add(s);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), fis({ color: '#e8e4d8', roughness: 0.95 })); k.position.y = 1.95; maniqui.add(k);
    for (const sx of [-1, 1]) { const o = new THREE.Mesh(new THREE.CircleGeometry(0.035, 12), new THREE.MeshBasicMaterial({ color: '#111' })); o.position.set(sx * 0.07, 1.99, 0.215); maniqui.add(o); } }
  // tribunal militar
  const trib = new THREE.Group(); trib.position.set(0, 0, -40); scene.add(trib); const TB = trib.position;
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), fis({ map: lienzo(256, 256, (c, w, h) => { for (let y = 0; y < h; y += 32) { const l = 60 + rnd() * 25; c.fillStyle = `rgb(${l},${l * 0.7},${l * 0.45})`; c.fillRect(0, y, w, 30); } }), roughness: 0.6 })); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; trib.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), fis({ color: '#4a3424', roughness: 0.8 })); pa.position.set(0, 3, -3); trib.add(pa);
    for (const x of [-4, -1.3, 1.3, 4]) { const col = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6, 0.3), fis({ color: '#2a1a10' })); col.position.set(x, 3, -2.85); trib.add(col); }
    const band = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4), fis({ color: '#7a1414', roughness: 0.7, side: THREE.DoubleSide })); band.position.set(0, 3.4, -2.9); trib.add(band);
    const escudo = new THREE.Mesh(new THREE.CircleGeometry(0.4, 32), fis({ color: '#d8b050', metalness: 0.8, roughness: 0.3 })); escudo.position.set(0, 3.6, -2.88); trib.add(escudo);
    const mesaT = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.85, 1.0), fis({ color: '#1e4a2a', roughness: 0.9, sheen: 0.5 })); mesaT.position.set(0, 0.425, -1.2); mesaT.castShadow = true; trib.add(mesaT);
    for (const x of [-1.2, 0, 1.2]) { const pap = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), fis({ color: '#efe8d8' })); pap.rotation.x = -Math.PI / 2; pap.position.set(x, 0.86, -0.95); trib.add(pap); }
    const tin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 16), fis({ color: '#111', roughness: 0.2, clearcoat: 1 })); tin.position.set(0.5, 0.89, -0.9); trib.add(tin);
    for (const x of [-2.6, 2.6]) { const l = new THREE.PointLight('#ffc880', 5, 7, 2); l.position.set(x, 2.4, 0); trib.add(l);
      const vl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 12), fis({ color: '#f0e8d0' })); vl.position.set(x * 0.7, 0.95, -1.1); trib.add(vl); } }
  // ventana de la Torre Sangrienta (vista desde fuera, con los dos testigos)
  const vent = new THREE.Group(); vent.position.set(-30, 0, 40); scene.add(vent); const VP = vent.position;
  { const mp = matPiedra(1, 1); for (const [w, h, x, y] of [[6, 1.5, 0, 0.75], [6, 2.0, 0, 3.6], [2.1, 1.1, -1.95, 2.05], [2.1, 1.1, 1.95, 2.05]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.5), mp); b.position.set(x, y, 0); vent.add(b); }
    // hueco de 1.8 x 1.1 centrado en (0, 2.05)
    for (const [w, h, x, y] of [[1.9, 0.08, 0, 2.6], [1.9, 0.08, 0, 1.5], [0.06, 1.1, 0, 2.05], [1.9, 0.05, 0, 2.05]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), fis({ color: '#1a120c' })); m.position.set(x, y, 0.2); vent.add(m); }
    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(6, 5), fis({ color: '#3a2618', roughness: 0.9 })); fondo.position.set(0, 2.5, -2.2); vent.add(fondo);
    const pisoV = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), fis({ color: '#2a1e14' })); pisoV.rotation.x = -Math.PI / 2; pisoV.position.set(0, 0, -1.2); vent.add(pisoV);
    const ex = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), fis({ color: '#141820', roughness: 1 })); ex.position.set(0, 3, -2.3); vent.add(ex);
    const velaL = new THREE.PointLight('#ffa040', 3.5, 4, 2); velaL.position.set(0.8, 2.2, -0.9); vent.add(velaL); }

  // ---------- personajes ----------
  const VERDE = '#1f5a32', ROJO = '#8e1a1a';
  const fus = personaje({ adulto: true, piel: '#efc4a0', pelo: '#5a3a1e', ojos: '#3a5a7a', ropa: VERDE, peinado: 'corto', liso: true });
  const ofi = personaje({ adulto: true, piel: '#e6b48c', pelo: '#2a1a10', ojos: '#2a1a10', ropa: VERDE, peinado: 'corto', bigote: true, liso: true });
  const cor = personaje({ adulto: true, piel: '#e8b896', pelo: '#bcbcbc', ojos: '#3a3a4a', ropa: ROJO, peinado: 'corto', bigote: true, liso: true });
  const vo1 = personaje({ adulto: true, piel: '#e2b08a', pelo: '#3a2a1a', ojos: '#2a1a10', ropa: ROJO, peinado: 'corto', liso: true });
  const vo2 = personaje({ adulto: true, piel: '#f0c8a6', pelo: '#7a4a2a', ojos: '#3a5a3a', ropa: ROJO, peinado: 'corto', lentes: true, liso: true });
  const tes = personaje({ adulto: true, piel: '#ecc09a', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#e8e0cc', peinado: 'corto', bigote: true, liso: true });
  const tes2 = personaje({ adulto: true, piel: '#e4b48e', pelo: '#a06a3a', ojos: '#3a3a2a', ropa: '#d8d0bc', peinado: 'corto', liso: true });
  const rec = personaje({ adulto: true, piel: '#f2cba8', pelo: '#c08a4a', ojos: '#3a5a7a', ropa: ROJO, peinado: 'corto', liso: true });
  const wyn = personaje({ adulto: true, piel: '#e6b896', pelo: '#d0d0d0', ojos: '#3a3a3a', ropa: '#22222a', peinado: 'corto', bigote: true, liso: true });
  const gA = personaje({ adulto: true, piel: '#efc29e', pelo: '#2a1a10', ojos: '#3a2a1a', ropa: '#b01c1c', peinado: 'corto', liso: true });
  const gB = personaje({ adulto: true, piel: '#d9a882', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#b01c1c', peinado: 'corto', liso: true });
  const pa1 = personaje({ adulto: true, piel: '#ecc09a', pelo: '#4a2a1a', ojos: '#3a2a1a', ropa: ROJO, peinado: 'corto', liso: true });
  const pa2 = personaje({ adulto: true, piel: '#e6b48c', pelo: '#2a1a10', ojos: '#2a1a10', ropa: ROJO, peinado: 'corto', bigote: true, liso: true });
  const todos = [fus, ofi, cor, vo1, vo2, tes, tes2, rec, wyn, gA, gB, pa1, pa2];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  // gorras: quepis de fusilero / chacó rojo / gorro de piel de oso de la Guardia
  const quepi = (p, col) => { const R = p.R, g = new THREE.Group(); g.position.set(0, R * 0.78, -R * 0.05); g.rotation.x = -0.15; p.cab.add(g);
    const m = fis({ color: col, roughness: 0.6 }); const c = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.82, R * 0.95, R * 0.6, 32), m); c.position.y = R * 0.25; g.add(c);
    const v = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.55, R * 0.55, R * 0.04, 24, 1, false, -Math.PI / 2, Math.PI), fis({ color: '#050505', roughness: 0.2, clearcoat: 1 })); v.position.set(0, -R * 0.03, R * 0.6); v.scale.set(1.3, 1, 0.8); g.add(v);
    const ins = new THREE.Mesh(new THREE.CircleGeometry(R * 0.1, 16), fis({ color: '#b0b0b0', metalness: 0.9, roughness: 0.3 })); ins.position.set(0, R * 0.3, R * 0.9); g.add(ins); };
  const gorroOso = (p) => { const R = p.R, b = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.95, R * 1.4, 10, 24), fis({ color: '#0c0c0e', roughness: 0.9, sheen: 1, sheenColor: new THREE.Color('#404050') })); b.position.set(0, R * 1.35, -R * 0.05); p.cab.add(b);
    const cin = new THREE.Mesh(new THREE.TorusGeometry(R * 0.9, R * 0.03, 8, 32, Math.PI), fis({ color: '#d0a840', metalness: 0.9, roughness: 0.3 })); cin.rotation.z = Math.PI; cin.position.set(0, -R * 0.3, R * 0.15); p.cab.add(cin); };
  [fus, ofi].forEach(p => quepi(p, '#152a1c')); [vo1, vo2, rec, pa1, pa2].forEach(p => quepi(p, '#141418')); quepi(cor, '#141418'); gorroOso(gA); gorroOso(gB);
  // cinturón blanco cruzado para los de rojo
  [rec, pa1, pa2, gA, gB].forEach(p => { const c = new THREE.Mesh(new THREE.BoxGeometry(p.R * 0.18, p.R * 2.2, p.R * 0.05), fis({ color: '#f0ece0' })); c.position.set(0, -p.R * 2.0, p.R * 0.48); c.rotation.z = 0.6; p.g.add(c); });
  // fusil con bayoneta (hijo del cuerpo del fusilero)
  const fusil = new THREE.Group(); fus.g.add(fusil);
  { const mad = fis({ color: '#5a3418', roughness: 0.5, clearcoat: 0.4 }), met = fis({ color: '#9aa0a8', metalness: 1, roughness: 0.25 });
    const cul = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.1), mad); cul.position.y = -0.25; fusil.add(cul);
    const cn = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.9), met); cn.position.y = 0.45; fusil.add(cn);
    const bay = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.45, 8), met); bay.position.y = 1.12; fusil.add(bay); }
  const fusil2 = fusil.clone(); gA.g.add(fusil2);
  const linternaO = new THREE.Group(); ofi.g.add(linternaO);
  { const c = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.14), new THREE.MeshBasicMaterial({ color: '#ffd08a' })); linternaO.add(c); const l = new THREE.PointLight('#ffb060', 4, 5, 2); linternaO.add(l); }
  linternaO.position.set(0.32, -0.95, 0.3);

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
  const diarioHTML = (cab, txt, firma) => `<div style="position:absolute;left:10%;right:10%;top:27%;background:#efe6cf;padding:${k3 * 24}px;transform:rotate(-2deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:Maq;font-size:${k3 * 27}px;color:#1a1a1a;line-height:1.3"><div style="font-family:serif;font-weight:700;font-size:${k3 * 34}px;text-align:center;border-bottom:3px double #333;margin-bottom:10px;letter-spacing:1px">${cab}</div>${txt}` +
    (firma ? `<div style="margin-top:14px;font-family:Osw;font-weight:700;font-size:${k3 * 46}px;color:#8a1010;text-align:center;letter-spacing:4px">${firma}</div>` : '') + `</div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #8ab4ff">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const ponT = (p, x, y, z, ry = 0) => pon(p, TP.x + x, y, TP.z + z, ry);
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    nieblas.forEach(m => m.visible = false); cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const camT = (px, py, pz, lx, ly, lz, fov) => { cam.fov = vert ? fov : fov * 0.8; cam.position.set(TP.x + px, py, TP.z + pz); cam.lookAt(TP.x + lx, ly, TP.z + lz); };
  const brazoGuardia = (p) => { p.brazos[1].rotation.set(-0.5, 0, 0.1); p.brazos[0].rotation.set(0, 0, -0.25); };
  const fusilGuardia = () => { fusil.visible = true; fusil.position.set(0.24, -1.0, 0.18); fusil.rotation.set(0.05, 0, 0); };
  const fusilCarga = (ex = 0) => { fusil.visible = true; fusil.position.set(0.1, -0.85, 0.35 + ex); fusil.rotation.set(Math.PI / 2 - 0.12, 0, 0); fus.brazos.forEach(b => b.rotation.set(-1.25, 0, 0)); };
  const fant = (x, y, z, esc = 1, op = 0.5, t = 0) => { fantasma.visible = true; fantasma.position.set(TP.x + x, y + Math.sin(t * 1.7) * 0.05, TP.z + z); fantasma.scale.setScalar(esc); matF.opacity = op * (0.85 + Math.sin(t * 9) * 0.08); fantasma.rotation.y = 0;
    cuerpoF.scale.set(1 + Math.sin(t * 3) * 0.04, 1, 1 + Math.cos(t * 2.6) * 0.04); };
  const salaModo = (s) => { dorm.visible = s === 'dorm'; sala.visible = s === 'sala'; };
  const tribunal = (t, quien) => { salaModo('x'); mostrar(cor, vo1, vo2, fus); pon(cor, TB.x, 1.35, TB.z - 1.9, 0); pon(vo1, TB.x - 1.3, 1.35, TB.z - 1.85, 0.15); pon(vo2, TB.x + 1.3, 1.35, TB.z - 1.85, -0.15);
    pon(fus, TB.x + 0.2, 1.62, TB.z + 0.6, Math.PI); fusil.visible = false; fus.brazos.forEach(b => b.rotation.set(0, 0, 0)); fus.brazos[0].rotation.z = -0.2; fus.brazos[1].rotation.z = 0.2;
    [cor, vo1, vo2].forEach((p, i) => { expre(p, t, 0, { miedo: 0.1, mirar: [0, -0.1], fase: i }); p.enojo(0.35); p.brazos.forEach(b => b.rotation.x = -0.9); });
    expre(fus, t, 0, { miedo: 0.9, mirar: [0, 0.15], spk: quien === 'S' ? 'S' : null, fase: 2 }); };

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; frio.intensity = 0; fantasma.visible = false; maniqui.visible = false; fusil.visible = false; fusil2.visible = false; linternaO.visible = false;
    fus.g.rotation.set(0, 0, 0); fantasma.scale.setScalar(1); luzPasillo.intensity = 0;
    nieblas.forEach((m, i) => { m.position.x = TP.x + Math.sin(t * 0.07 + m.userData.f) * 3; m.material.opacity = 0.28; m.visible = true; });
    switch (sh.n) {
      case 'gancho': case 'gancho2': case 'carga': case 'atraviesa': { salaModo('x'); mostrar(fus); ponT(fus, 0, 1.62, 0, 0);
        const cerca = sh.n === 'atraviesa' || sh.n === 'gancho2';
        const zf = sh.n === 'carga' ? 6 - k * 4 : (cerca ? 1.2 - k * 2.2 : 3.5 - k * 2.6); fant(0.1, 0, zf, 1, 0.55, t);
        fusilCarga(sh.n === 'carga' ? Math.sin(ti * 3) * 0.06 : 0); fus.g.position.z = TP.z + (sh.n === 'carga' ? k * 0.8 : 0.3);
        expre(fus, t, 0, { miedo: 1, mirar: [0, 0.05] }); fus.abrir(0.55); frio.intensity = cerca ? 3 : 1; frio.position.set(TP.x, 2, TP.z + 1.2);
        if (sh.n === 'atraviesa' && ti < 0.35) extra = golpe('¡...!');
        if (sh.n === 'carga') camT(2.6, 1.6, -1.6 + k * 0.6, -0.2, 1.4, 3.5, 46);
        else if (cerca) camT(1.4 - k * 0.4, 1.7, 3.6, 0, 1.5, 0.2, 44);
        else camT(-2.0 + k * 0.5, 1.5, 4.2, 0.2, 1.4, 0.8, 46);
        break; }
      case 'torre_ext': case 'pregunta': case 'final': case 'otra_cara': { salaModo('x'); mostrar(fus); ponT(fus, 0, 1.62, 0, 0); fusilGuardia(); brazoGuardia(fus); expre(fus, t, 0, { miedo: 0.2 });
        if (sh.n === 'pregunta') { fant(0.2, 0, 7, 1, 0.35, t); camT(6 - k * 2, 3 + k * 2, 14 - k * 3, -2, 4, -8, 52); }
        else if (sh.n === 'final') camT(10 - k * 3, 6, 18, -2, 5, -8, 56);
        else camT(8 - k * 3, 2.2 + k, 12 - k * 2, -1, 3.5, -6, 54);
        break; }
      case 'consejo': case 'tribunal': case 'tribunal2': case 'tribunal_test': case 'veredicto': { tribunal(t, null);
        if (sh.n === 'consejo' || sh.n === 'tribunal') { cam.fov = vert ? 50 : 40; cam.position.set(TB.x + 2.2 - k * 0.6, 1.9, TB.z + 3.6); cam.lookAt(TB.x, 1.2, TB.z - 1.2); }
        else if (sh.n === 'tribunal2') { cam.fov = vert ? 40 : 32; cam.position.set(TB.x - 0.6, 1.5, TB.z - 1.0); cam.lookAt(TB.x + 0.2, 1.5, TB.z + 0.6); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(TB.x + 3.0 - k * 0.4, 1.8, TB.z + 1.8); cam.lookAt(TB.x - 0.4, 1.2, TB.z - 0.7); }
        if (sh.n === 'veredicto' && k > 0.15) extra = diarioHTML('CONSEJO DE GUERRA · TORRE DE LONDRES · 1864', 'Acusado: un fusilero del regimiento 60, por faltar a su deber en la guardia nocturna. Dos testigos declaran haber visto la figura blanca.', 'ABSUELTO');
        break; }
      case 'garita': case 'garita2': case 'niebla': case 'niebla2': case 'casa_rey': { salaModo('x'); mostrar(fus); ponT(fus, 0, 1.62, 0, 0); fusilGuardia(); brazoGuardia(fus);
        expre(fus, t, 0, { miedo: sh.n === 'niebla' ? 0.5 : 0.15, mirar: [Math.sin(t * 0.6) * 0.5, 0], fase: 1 });
        if (sh.n === 'niebla2') { fus.parpado(0.45 + Math.max(0, Math.sin(t * 0.8)) * 0.4); nieblas.forEach(m => m.material.opacity = 0.5); }
        if (sh.n === 'garita') camT(3.2 - k * 0.6, 1.7, 4.0, 0, 1.4, -1.0, 44);
        else if (sh.n === 'casa_rey') camT(4.5, 2.0 + k * 0.5, 7.5, -2, 3.0, -7, 52);
        else if (sh.n === 'niebla') camT(-3.0 + k * 1.0, 1.0, 5, 0.5, 1.6, -1, 48);
        else camT(1.6, 1.75, 2.4 - k * 0.4, 0, 1.6, 0, 34);
        break; }
      case 'figura_lejos': case 'figura_cerca': { salaModo('x'); mostrar(fus); ponT(fus, 0, 1.62, 0, 0); fusilGuardia(); brazoGuardia(fus); expre(fus, t, 0, { miedo: 0.8 });
        fant(-0.2, 0, sh.n === 'figura_lejos' ? 14 - k * 3 : 9 - k * 4, 1, 0.5, t);
        camT(0.7, 2.0, -1.6, -0.1, 1.4, 8, 40); break; }
      case 'soldado_habla': case 'soldado_habla2': case 'soldado_miedo': case 'frio': { salaModo('x'); mostrar(fus); ponT(fus, 0, 1.62, 0, 0);
        if (sh.n === 'soldado_habla2' || sh.n === 'frio') fusilCarga(); else { fusilGuardia(); brazoGuardia(fus); }
        expre(fus, t, 0, { miedo: 1, mirar: [0.1, 0.05], spk: sh.n.startsWith('soldado_habla') ? 'S' : null });
        if (sh.n === 'soldado_miedo') fus.abrir(0.3); if (sh.n === 'frio') { fus.abrir(0.7); frio.intensity = 6; frio.position.set(TP.x, 1.8, TP.z + 0.8); fant(0, 0, 0.35, 1, 0.3, t); }
        caraCam(fus, 1.85, 0.35, 30); break; }
      case 'relevo': { salaModo('x'); mostrar(fus, ofi); ponT(fus, 0.4, 0.28, 0.6, 0); fus.g.rotation.set(0, 0.4, Math.PI / 2); expre(fus, t, 0, {}); fus.parpado(1);
        fusil.visible = true; fusil.position.set(0.3, -0.6, 0.3); fusil.rotation.set(0, 0, 0.3);
        ponT(ofi, 2.0 - k * 0.3, 1.62, 1.4, -1.4); linternaO.visible = true; expre(ofi, t, 0, { miedo: 0.7, mirar: [0, -0.5] });
        ofi.brazos[1].rotation.set(-0.6, 0, 0.2); ofi.g.position.y += Math.abs(Math.sin(t * 6)) * 0.02 * (k < 0.6);
        camT(1.1, 2.6, 3.8, 0.95, 0.5, 0.8, 50); break; }
      case 'oficial_habla': { salaModo('x'); mostrar(ofi); ponT(ofi, 1.6, 1.62, 1.6, -1.9); linternaO.visible = true; expre(ofi, t, 0, { miedo: 0.2, mirar: [0, -0.4], spk: 'O' }); ofi.enojo(0.5);
        caraCam(ofi, 1.85, 0.35, 30); break; }
      case 'escolta': { salaModo('x'); mostrar(fus, pa1, pa2); const z = 3 + k * 2.5; ponT(fus, 2.5, 1.62, z, 0.0); ponT(pa1, 1.9, 1.62, z - 0.7, 0); ponT(pa2, 3.1, 1.62, z - 0.7, 0);
        [fus, pa1, pa2].forEach((p, i) => { expre(p, t, 0, { miedo: p === fus ? 0.9 : 0.1, mirar: [0, -0.3], fase: i }); p.g.position.y += Math.abs(Math.sin(t * 6 + i)) * 0.03; });
        fus.brazos.forEach(b => b.rotation.set(-0.3, 0, 0)); camT(2.5, 1.9, 10.5, 2.5, 1.3, 3, 42); break; }
      case 'soldado_juicio': case 'soldado_libre': { tribunal(t, sh.n === 'soldado_juicio' ? 'S' : null); if (sh.n === 'soldado_libre') { fus.miedo(0.2); fus.abrir(0.12); }
        caraCam(fus, 1.85, 0.35, 30); break; }
      case 'coronel': { tribunal(t, null); caraCam(cor, 1.85, -0.3, 30); cor.enojo(0.6); break; }
      case 'ventana': case 'testigo_habla': { salaModo('x'); mostrar(tes, tes2); pon(tes, VP.x - 0.4, 2.0, VP.z - 0.55, 0.15); pon(tes2, VP.x + 0.45, 1.97, VP.z - 0.75, -0.1);
        expre(tes, t, 0, { miedo: 0.9, mirar: [0.2, -0.3], spk: sh.n === 'testigo_habla' ? 'T' : null }); expre(tes2, t, 0, { miedo: 1, mirar: [0.1, -0.35], fase: 1 }); tes2.abrir(0.4);
        if (sh.n === 'testigo_habla') { caraCam(tes, 1.85, 0.3, 30); }
        else { cam.fov = vert ? 44 : 34; cam.position.set(VP.x + 0.3, 1.5, VP.z + 3.6 - k * 0.6); cam.lookAt(VP.x, 1.95, VP.z); llave.intensity = 1.5; llave.position.set(VP.x, 2.4, VP.z + 1.2); }
        break; }
      case 'diario': case 'diario2': { salaModo('x'); mostrar(); camT(-4 + k, 2.5, 8, 9, 6, -3, 50);
        if (k > 0.1) extra = sh.n === 'diario' ? diarioHTML('BERKSHIRE CHRONICLE · 1 DE ABRIL DE 1854', '…un joven recluta, de guardia detrás de la Casa de las Joyas, vio a medianoche una figura que se acercaba y crecía hasta llegar, según él, a la luna…')
          : diarioHTML('HEREFORD JOURNAL · 2 DE DICIEMBRE DE 1789', '…la aparición que espantó a los soldados de patrulla en la Torre no era otra cosa que un maniquí cubierto con una sábana, puesto allí como broma…', 'BROMA');
        break; }
      case 'recluta': case 'gigante': case 'recluta_habla': { salaModo('x'); mostrar(rec); ponT(rec, 6.2, 1.62, -1.2, 0.5); expre(rec, t, 0, { miedo: 1, mirar: [0, sh.n === 'gigante' ? 0.6 : 0.2], spk: sh.n === 'recluta_habla' ? 'R' : null });
        if (sh.n !== 'recluta_habla') rec.abrir(0.5);
        if (sh.n === 'recluta') { fant(8.5, 0, 5, 1 + k * 0.6, 0.45, t); camT(4.8, 1.85, -3.4, 8.2, 1.7, 4, 46); }
        else if (sh.n === 'gigante') { fant(8.5, 0, 6, 1.6 + k * 3.5, 0.4, t); camT(4.0, 1.0, -3.6, 7.6, 3 + k * 3, 5, 54); }
        else caraCam(rec, 1.85, 0.35, 30);
        break; }
      case 'wyndham': { salaModo('x'); mostrar(rec, wyn); ponT(rec, 6.2, 1.62, -1.2, 0.5); ponT(wyn, 7.4, 1.62, -0.2, -2.2); expre(rec, t, 0, { miedo: 1, mirar: [0.4, 0] }); rec.abrir(0.3);
        expre(wyn, t, 0, { miedo: 0.6, mirar: [-0.2, 0], fase: 1 }); wyn.brazos[0].rotation.set(-1.1, 0, 0.3);
        camT(5.2, 1.9, 4.0 - k * 0.4, 6.8, 1.4, -0.7, 44); break; }
      case 'guardias57': case 'guardias57b': case 'guardia_a': case 'guardia_b': { salaModo('x'); mostrar(gA, gB); ponT(gA, -9.5, 1.62, -5.5, -2.4); ponT(gB, -8.5, 1.62, -5.0, -2.5);
        fusil2.visible = true; fusil2.position.set(0.24, -1.0, 0.18); gA.brazos[1].rotation.set(-0.5, 0, 0.1);
        expre(gA, t, 0, { miedo: 0.9, mirar: [0, 0.5], spk: sh.n === 'guardia_a' ? 'A' : null }); expre(gB, t, 0, { miedo: 1, mirar: [0, 0.5], spk: sh.n === 'guardia_b' ? 'B' : null, fase: 1 });
        if (sh.n === 'guardia_a') caraCam(gA, 1.85, 0.35, 30, 0.06, -0.1); else if (sh.n === 'guardia_b') caraCam(gB, 1.85, -0.35, 30, 0.06, -0.1);
        else if (sh.n === 'guardias57b') { cam.fov = vert ? 44 : 34; cam.position.set(TP.x - 11.6, 1.5, TP.z - 7.9); cam.lookAt(TP.x - 9.0, 1.75, TP.z - 5.2); }
        else { fant(-15, 12.4, -12, 1.3, 0.35 + Math.min(1, ti / 2) * 0.2, t); camT(-6.8, 1.9, -2.6, -14, 8 + k, -11.5, 54); }
        break; }
      case 'sal_tejado': case 'almenas': { salaModo('x'); mostrar(); const m = sh.n === 'almenas';
        if (m) { fant(20, 8.6, -15, 1.2, Math.min(0.55, 0.1 + ti * 0.15), t); fantasma.scale.y = Math.min(1.2, 0.2 + ti * 0.25); camT(17.5, 2.5, -5, 20, 8.9, -15, 44); }
        else { fant(-15, 12.4, -12, 1.4, 0.5, t); camT(-11 + k, 6, -1, -15, 12.5, -12, 36); }
        break; }
      case 'escalera': case 'maniqui': { salaModo('x'); mostrar(pa1, pa2); maniqui.visible = true; maniqui.position.set(TP.x + 16, 0.22 * 15, TP.z + 0.85); maniqui.rotation.y = 0;
        const run = sh.n === 'escalera' ? k : 0; ponT(pa1, 15.4 - run * 0.5, 1.62, 6 + run * 4, Math.PI * (run > 0.3 ? 0 : 1)); ponT(pa2, 16.7, 1.62, 6.6 + run * 4, Math.PI * (run > 0.45 ? 0 : 1));
        [pa1, pa2].forEach((p, i) => { expre(p, t, 0, { miedo: 1, mirar: [0, 0.4], fase: i }); p.abrir(0.6); if (run > 0.3) p.g.position.y += Math.abs(Math.sin(t * 9 + i)) * 0.06; });
        if (sh.n === 'escalera') camT(13, 2.2, 11, 16, 2.6, 1.5, 48);
        else { mostrar(); camT(16.6, 3.8, 3.0, 16, 4.6, 0.85, 36); llave.intensity = 1.5; llave.position.set(TP.x + 16.5, 5.2, TP.z + 2.0); }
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
