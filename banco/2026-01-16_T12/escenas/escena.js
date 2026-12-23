// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 298.89, "segs": [{"spk": "N", "t0": 0.3, "dur": 85.35, "words": [[0.0, 0.505], [0.565, 1.18], [1.24, 1.635], [1.845, 2.075], [2.135, 2.585], [2.645, 3.04], [3.1, 3.495], [3.555, 3.785], [3.845, 4.35], [4.41, 4.64], [4.7, 4.985], [5.045, 5.55], [5.61, 5.84], [5.9, 6.13], [6.19, 6.585], [6.995, 7.39], [7.45, 7.735], [7.795, 8.08], [8.14, 8.37], [8.43, 8.825], [8.885, 9.28], [9.34, 9.57], [9.63, 9.915], [9.975, 10.26], [10.32, 10.66], [10.72, 10.95], [11.01, 11.46], [11.52, 11.75], [11.81, 12.15], [12.56, 13.285], [13.495, 13.945], [14.005, 14.235], [14.295, 14.8], [15.21, 15.605], [15.665, 16.17], [16.23, 16.68], [16.74, 16.96], [17.02, 17.525], [17.585, 18.035], [18.095, 18.38], [18.44, 19.11], [19.32, 19.88], [19.94, 20.335], [20.395, 20.625], [20.685, 21.135], [21.195, 21.415], [21.475, 22.035], [22.445, 22.675], [22.735, 23.02], [23.08, 23.42], [23.48, 24.15], [24.36, 24.58], [24.64, 24.925], [24.985, 25.215], [25.275, 25.67], [25.73, 26.125], [26.185, 26.405], [26.465, 26.86], [26.92, 27.15], [27.21, 27.66], [27.72, 28.115], [28.325, 28.61], [28.67, 29.12], [29.18, 29.685], [29.745, 30.305], [30.715, 31.275], [31.335, 31.675], [31.735, 31.955], [32.015, 32.52], [32.73, 33.235], [33.295, 33.525], [33.585, 33.815], [33.875, 34.325], [34.535, 34.755], [34.815, 35.155], [35.215, 35.445], [35.505, 36.01], [36.07, 36.355], [36.415, 36.865], [37.275, 37.56], [37.62, 37.85], [37.91, 38.305], [38.365, 39.035], [39.245, 39.86], [39.92, 40.315], [40.375, 41.045], [41.255, 41.65], [41.71, 41.94], [42.0, 42.395], [42.455, 42.795], [42.855, 43.085], [43.145, 43.485], [43.545, 43.83], [43.89, 44.34], [44.75, 45.145], [45.205, 45.435], [45.495, 45.78], [45.84, 46.07], [46.13, 46.525], [46.585, 46.98], [47.04, 47.545], [47.605, 48.11], [48.17, 48.39], [48.45, 48.735], [48.795, 49.19], [49.25, 49.535], [49.595, 49.825], [49.885, 50.555], [50.765, 51.05], [51.11, 51.505], [51.565, 51.85], [51.91, 52.25], [52.31, 52.705], [52.765, 53.05], [53.11, 53.615], [53.825, 54.22], [54.28, 54.5], [54.56, 54.79], [54.85, 55.3], [55.36, 55.59], [55.65, 55.88], [55.94, 56.335], [56.745, 57.03], [57.09, 57.375], [57.435, 57.83], [58.24, 58.745], [58.805, 59.42], [59.48, 59.875], [59.935, 60.22], [60.28, 60.51], [60.57, 61.075], [61.135, 61.86], [62.07, 62.41], [62.47, 62.7], [62.76, 63.045], [63.105, 63.555], [63.965, 64.195], [64.255, 64.65], [64.71, 65.215], [65.275, 65.505], [65.565, 65.795], [65.855, 66.305], [66.715, 67.11], [67.17, 67.51], [67.57, 67.965], [68.025, 68.255], [68.315, 68.82], [69.23, 69.57], [69.63, 70.19], [70.4, 70.63], [70.69, 70.975], [71.035, 71.43], [71.49, 71.94], [72.15, 72.38], [72.44, 72.78], [72.84, 73.07], [73.13, 73.525], [73.585, 73.925], [73.985, 74.38], [74.59, 74.875], [74.935, 75.44], [75.85, 76.355], [76.415, 76.81], [77.02, 77.635], [77.845, 78.24], [78.3, 78.585], [78.645, 79.095], [79.505, 79.79], [79.85, 80.3], [80.36, 80.59], [80.65, 81.045], [81.255, 81.485], [81.545, 81.885], [81.945, 82.175], [82.235, 82.63], [82.69, 83.085], [83.295, 83.515], [83.575, 83.805], [83.865, 84.26], [84.32, 84.55], [84.61, 84.84], [84.9, 85.35]]}, {"spk": "J", "t0": 86.06, "dur": 2.975, "words": [[0.0, 0.34], [0.4, 0.685], [0.745, 0.975], [1.035, 1.375], [1.435, 1.83], [1.89, 2.175], [2.235, 2.52], [2.58, 2.975]]}, {"spk": "N", "t0": 89.095, "dur": 17.06, "words": [[0.0, 0.395], [0.805, 1.145], [1.205, 1.6], [1.66, 1.945], [2.005, 2.455], [2.665, 3.06], [3.12, 3.35], [3.41, 4.135], [4.345, 4.575], [4.635, 4.865], [4.925, 5.375], [5.435, 5.655], [5.715, 6.165], [6.225, 6.895], [7.305, 7.92], [7.98, 8.375], [8.435, 8.83], [8.89, 9.12], [9.18, 9.63], [9.69, 10.195], [10.605, 11.0], [11.06, 11.345], [11.405, 11.965], [12.375, 12.595], [12.655, 12.94], [13.0, 13.615], [13.825, 14.22], [14.28, 14.51], [14.57, 14.965], [15.175, 15.46], [15.52, 15.75], [15.81, 16.205], [16.265, 16.495], [16.555, 17.06]]}, {"spk": "J", "t0": 106.565, "dur": 1.25, "words": [[0.0, 0.45], [0.51, 0.85], [0.91, 1.25]]}, {"spk": "N", "t0": 108.225, "dur": 50.24, "words": [[0.0, 0.395], [0.455, 1.125], [1.535, 1.875], [1.935, 2.165], [2.225, 2.51], [2.57, 2.8], [2.86, 3.31], [3.72, 4.17], [4.23, 4.515], [4.575, 5.135], [5.195, 5.81], [5.87, 6.09], [6.15, 6.655], [6.865, 7.15], [7.21, 7.66], [7.72, 7.95], [8.01, 8.57], [8.63, 8.85], [8.91, 9.14], [9.2, 9.705], [9.915, 10.145], [10.205, 10.545], [10.605, 11.055], [11.115, 11.455], [11.865, 12.085], [12.145, 12.595], [12.655, 12.875], [12.935, 13.385], [13.445, 14.005], [14.415, 14.645], [14.705, 14.935], [14.995, 15.5], [15.71, 15.94], [16.0, 16.285], [16.345, 16.905], [17.115, 17.345], [17.405, 17.69], [17.75, 18.42], [18.83, 19.39], [19.45, 19.735], [19.795, 20.355], [20.415, 20.7], [20.76, 21.265], [21.325, 21.83], [22.24, 22.525], [22.585, 23.09], [23.15, 23.38], [23.44, 23.725], [23.785, 24.345], [24.555, 24.785], [24.845, 25.13], [25.19, 25.695], [25.905, 26.135], [26.195, 26.48], [26.54, 27.045], [27.105, 27.335], [27.395, 27.625], [27.685, 28.19], [28.6, 28.885], [28.945, 29.45], [29.66, 29.945], [30.005, 30.51], [30.72, 31.005], [31.065, 31.35], [31.41, 31.75], [31.81, 32.315], [32.725, 32.955], [33.015, 33.3], [33.36, 33.58], [33.64, 33.87], [33.93, 34.38], [34.44, 34.725], [34.785, 35.235], [35.295, 35.965], [36.375, 36.88], [36.94, 37.39], [37.45, 38.01], [38.42, 38.815], [38.875, 39.435], [39.845, 40.24], [40.3, 40.75], [41.16, 41.445], [41.505, 42.01], [42.07, 42.3], [42.36, 42.645], [42.705, 43.375], [43.435, 44.05], [44.11, 44.33], [44.39, 44.84], [44.9, 45.185], [45.245, 45.64], [45.7, 45.985], [46.045, 46.495], [46.905, 47.41], [47.47, 47.975], [48.035, 48.265], [48.325, 48.775], [48.835, 49.055], [49.115, 49.565], [49.625, 50.24]]}, {"spk": "T", "t0": 158.875, "dur": 2.675, "words": [[0.0, 0.45], [0.51, 0.85], [0.91, 1.14], [1.2, 1.595], [1.655, 1.875], [1.935, 2.22], [2.28, 2.675]]}, {"spk": "R", "t0": 161.96, "dur": 5.06, "words": [[0.0, 0.23], [0.29, 0.685], [0.895, 1.345], [1.755, 2.15], [2.21, 2.495], [2.555, 2.84], [2.9, 3.185], [3.245, 3.75], [3.81, 4.04], [4.1, 4.55], [4.61, 5.06]]}, {"spk": "N", "t0": 167.43, "dur": 31.915, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.305], [1.365, 1.65], [1.71, 1.94], [2.0, 2.395], [2.455, 2.685], [2.745, 3.085], [3.145, 3.76], [3.97, 4.255], [4.315, 4.82], [4.88, 5.385], [5.445, 5.84], [5.9, 6.13], [6.19, 6.695], [6.905, 7.19], [7.25, 7.7], [7.76, 8.045], [8.105, 8.555], [8.615, 8.955], [9.015, 9.575], [9.635, 9.855], [9.915, 10.145], [10.205, 10.6], [10.66, 11.055], [11.115, 11.345], [11.405, 11.8], [12.21, 12.605], [12.665, 12.895], [12.955, 13.24], [13.3, 13.585], [13.645, 13.93], [13.99, 14.33], [14.74, 15.025], [15.085, 15.535], [15.595, 15.825], [15.885, 16.28], [16.34, 16.68], [16.74, 17.245], [17.305, 17.7], [18.11, 18.34], [18.4, 18.96], [19.17, 19.84], [20.05, 20.335], [20.395, 20.615], [20.675, 21.235], [21.295, 21.525], [21.585, 21.815], [21.875, 22.49], [22.9, 23.185], [23.245, 23.64], [23.7, 23.93], [23.99, 24.55], [24.61, 24.83], [24.89, 25.34], [25.4, 25.63], [25.69, 25.92], [25.98, 26.485], [26.895, 27.125], [27.185, 27.58], [27.64, 28.145], [28.205, 28.71], [29.12, 29.35], [29.41, 29.86], [29.92, 30.15], [30.21, 30.605], [30.665, 31.17], [31.23, 31.46], [31.52, 31.915]]}, {"spk": "A", "t0": 199.755, "dur": 1.855, "words": [[0.0, 0.34], [0.55, 0.89], [0.95, 1.345], [1.405, 1.855]]}, {"spk": "J", "t0": 202.02, "dur": 4.59, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 1.36], [1.57, 2.24], [2.65, 3.045], [3.105, 3.335], [3.395, 3.735], [3.795, 4.025], [4.085, 4.59]]}, {"spk": "N", "t0": 207.02, "dur": 90.375, "words": [[0.0, 0.395], [0.455, 0.85], [0.91, 1.415], [1.475, 1.705], [1.765, 2.325], [2.535, 2.82], [2.88, 3.33], [3.39, 3.785], [3.845, 4.13], [4.19, 4.53], [4.59, 5.15], [5.56, 6.175], [6.235, 6.465], [6.525, 6.92], [6.98, 7.21], [7.27, 7.83], [8.24, 8.69], [8.75, 9.255], [9.465, 9.695], [9.755, 10.04], [10.1, 10.33], [10.39, 10.62], [10.68, 11.13], [11.19, 11.42], [11.48, 11.71], [11.77, 12.275], [12.685, 12.915], [12.975, 13.315], [13.375, 13.605], [13.665, 14.115], [14.175, 14.625], [14.685, 14.915], [14.975, 15.205], [15.265, 15.77], [16.18, 16.41], [16.47, 17.03], [17.09, 17.32], [17.38, 17.61], [17.67, 18.12], [18.33, 18.615], [18.675, 19.07], [19.48, 19.875], [19.935, 20.165], [20.225, 20.785], [20.995, 21.225], [21.285, 21.515], [21.575, 21.97], [22.03, 22.425], [22.485, 22.935], [23.145, 23.76], [23.82, 24.16], [24.22, 24.67], [24.88, 25.165], [25.225, 25.675], [25.735, 26.13], [26.19, 26.585], [26.645, 26.865], [26.925, 27.155], [27.215, 27.61], [28.02, 28.525], [28.585, 28.815], [28.875, 29.105], [29.165, 29.67], [29.88, 30.11], [30.17, 30.675], [30.735, 31.13], [31.19, 31.42], [31.48, 31.82], [31.88, 32.1], [32.16, 32.445], [32.505, 33.23], [33.64, 33.925], [33.985, 34.435], [34.495, 35.055], [35.115, 35.345], [35.405, 35.745], [35.805, 36.035], [36.095, 36.545], [36.755, 36.975], [37.035, 37.485], [37.545, 37.94], [38.0, 38.285], [38.345, 38.795], [38.855, 39.195], [39.605, 39.835], [39.895, 40.125], [40.185, 40.635], [40.695, 40.925], [40.985, 41.49], [41.55, 42.11], [42.17, 42.4], [42.46, 43.075], [43.135, 43.53], [43.59, 43.875], [43.935, 44.44], [44.85, 45.07], [45.13, 45.415], [45.475, 46.145], [46.205, 46.49], [46.55, 46.945], [47.005, 47.4], [47.46, 47.855], [47.915, 48.135], [48.195, 48.48], [48.54, 48.99], [49.05, 49.445], [49.505, 49.735], [49.795, 50.245], [50.305, 50.865], [50.925, 51.43], [51.49, 51.72], [51.78, 52.01], [52.07, 52.74], [53.15, 53.435], [53.495, 54.165], [54.225, 54.675], [54.735, 55.075], [55.135, 55.915], [56.325, 56.72], [56.78, 57.01], [57.07, 57.3], [57.36, 58.03], [58.09, 58.32], [58.38, 58.94], [59.0, 59.23], [59.29, 59.52], [59.58, 59.92], [59.98, 60.54], [60.95, 61.235], [61.295, 61.8], [61.86, 62.09], [62.15, 62.6], [62.66, 62.945], [63.005, 63.235], [63.295, 63.8], [64.01, 64.23], [64.29, 64.52], [64.58, 65.14], [65.2, 65.595], [65.655, 65.94], [66.0, 66.23], [66.29, 66.685], [66.745, 66.965], [67.025, 67.255], [67.315, 67.71], [68.12, 68.34], [68.4, 68.63], [68.69, 69.14], [69.2, 69.43], [69.49, 69.775], [69.835, 70.34], [70.55, 70.945], [71.005, 71.455], [71.515, 72.185], [72.395, 72.68], [72.74, 72.97], [73.03, 73.59], [74.0, 74.34], [74.4, 74.685], [74.745, 75.25], [75.31, 75.76], [75.82, 76.16], [76.37, 76.985], [77.195, 77.7], [77.76, 77.99], [78.05, 78.5], [78.91, 79.14], [79.2, 79.595], [79.655, 79.94], [80.0, 80.395], [80.455, 80.74], [80.8, 81.47], [81.53, 81.75], [81.81, 82.37], [82.43, 82.65], [82.71, 83.215], [83.275, 83.67], [83.73, 83.96], [84.02, 84.525], [84.735, 84.965], [85.025, 85.255], [85.315, 85.875], [85.935, 86.165], [86.225, 86.62], [87.03, 87.59], [87.65, 87.99], [88.05, 88.335], [88.395, 89.01], [89.07, 89.52], [89.58, 89.81], [89.87, 90.375]]}], "shots": [{"t": 0.0, "n": "gancho", "cab": ["LA ISLA DE LAS MUÑECAS", "XOCHIMILCO · MÉXICO"], "dur": 7.245, "v": 0, "t_ini": 0, "dur_tot": 7.245}, {"t": 7.245, "n": "munecas", "dur": 5.565, "v": 0, "t_ini": 7.245, "dur_tot": 5.565}, {"t": 12.81, "n": "canales", "cab": ["XOCHIMILCO", "CIUDAD DE MÉXICO"], "dur": 9.885, "v": 0, "t_ini": 12.81, "dur_tot": 9.885}, {"t": 17.753, "n": "canales", "dur": 9.885, "v": 1, "t_ini": 12.81, "dur_tot": 9.885}, {"t": 22.695, "n": "julian_llega", "hora": "AÑOS 50", "cant": 0, "dur": 8.27, "v": 0, "t_ini": 22.695, "dur_tot": 8.27}, {"t": 26.83, "n": "julian_llega", "hora": "AÑOS 50", "cant": 0, "dur": 8.27, "v": 1, "t_ini": 22.695, "dur_tot": 8.27}, {"t": 30.965, "n": "julian_cara", "hora": "AÑOS 50", "cant": 0, "dur": 6.56, "v": 0, "t_ini": 30.965, "dur_tot": 6.56}, {"t": 37.525, "n": "canal_noche", "cant": 0, "dur": 7.475, "v": 0, "t_ini": 37.525, "dur_tot": 7.475}, {"t": 45.0, "n": "lirios", "cant": 0, "dur": 11.995, "v": 0, "t_ini": 45.0, "dur_tot": 11.995}, {"t": 50.998, "n": "lirios", "cant": 0, "dur": 11.995, "v": 1, "t_ini": 45.0, "dur_tot": 11.995}, {"t": 56.995, "n": "grito", "cant": 0, "dur": 7.22, "v": 0, "t_ini": 56.995, "dur_tot": 7.22}, {"t": 64.215, "n": "agua", "cant": 0, "dur": 5.265, "v": 0, "t_ini": 64.215, "dur_tot": 5.265}, {"t": 69.48, "n": "muneca_agua", "cant": 0, "dur": 11.13, "v": 0, "t_ini": 69.48, "dur_tot": 11.13}, {"t": 75.045, "n": "muneca_agua", "cant": 0, "dur": 11.13, "v": 1, "t_ini": 69.48, "dur_tot": 11.13}, {"t": 80.61, "n": "cuelga", "cant": 0, "dur": 5.35, "v": 0, "t_ini": 80.61, "dur_tot": 5.35}, {"t": 85.96, "n": "julian_habla", "cant": 0, "dur": 3.89, "v": 0, "t_ini": 85.96, "dur_tot": 3.89}, {"t": 89.85, "n": "noche", "hora": "11:48 PM", "cant": 0, "dur": 6.5, "v": 0, "t_ini": 89.85, "dur_tot": 6.5}, {"t": 96.35, "n": "pasos", "hora": "11:52 PM", "cant": 0, "dur": 5.07, "v": 0, "t_ini": 96.35, "dur_tot": 5.07}, {"t": 101.42, "n": "voz", "hora": "11:53 PM", "cant": 0, "dur": 5.045, "v": 0, "t_ini": 101.42, "dur_tot": 5.045}, {"t": 106.465, "n": "julian_quien", "hora": "11:53 PM", "cant": 0, "dur": 1.71, "v": 0, "t_ini": 106.465, "dur_tot": 1.71}, {"t": 108.175, "n": "canal_noche", "hora": "11:54 PM", "cant": 0, "dur": 3.72, "v": 0, "t_ini": 108.175, "dur_tot": 3.72}, {"t": 111.895, "n": "cosecha", "cant": 0.02, "dur": 8.145, "v": 0, "t_ini": 111.895, "dur_tot": 8.145}, {"t": 115.968, "n": "cosecha", "cant": 0.02, "dur": 8.145, "v": 1, "t_ini": 111.895, "dur_tot": 8.145}, {"t": 120.04, "n": "basura", "dur": 10.375, "v": 0, "t_ini": 120.04, "dur_tot": 10.375}, {"t": 125.228, "n": "basura", "dur": 10.375, "v": 1, "t_ini": 120.04, "dur_tot": 10.375}, {"t": 130.415, "n": "cuelga2", "dur": 6.36, "v": 0, "t_ini": 130.415, "dur_tot": 6.36}, {"t": 136.775, "n": "munecas2", "cant": 0.6, "dur": 7.775, "v": 0, "t_ini": 136.775, "dur_tot": 7.775}, {"t": 140.662, "n": "munecas2", "cant": 0.6, "dur": 7.775, "v": 1, "t_ini": 136.775, "dur_tot": 7.775}, {"t": 144.55, "n": "isla_crece", "dur": 4.785, "v": 0, "t_ini": 144.55, "dur_tot": 4.785}, {"t": 149.335, "n": "trajinera", "hora": "10:20 PM", "dur": 9.44, "v": 0, "t_ini": 149.335, "dur_tot": 9.44}, {"t": 154.055, "n": "trajinera", "hora": "10:20 PM", "dur": 9.44, "v": 1, "t_ini": 149.335, "dur_tot": 9.44}, {"t": 158.775, "n": "turista_pregunta", "dur": 3.085, "v": 0, "t_ini": 158.775, "dur_tot": 3.085}, {"t": 161.86, "n": "remero_habla", "dur": 5.52, "v": 0, "t_ini": 161.86, "dur_tot": 5.52}, {"t": 167.38, "n": "munecas_giran", "hora": "3:00 AM", "dur": 12.21, "v": 0, "t_ini": 167.38, "dur_tot": 12.21}, {"t": 173.485, "n": "munecas_giran", "hora": "3:00 AM", "dur": 12.21, "v": 1, "t_ini": 167.38, "dur_tot": 12.21}, {"t": 179.59, "n": "pesca", "hora": "2001", "cab": ["XOCHIMILCO", "AÑO 2001"], "dur": 16.91, "v": 0, "t_ini": 179.59, "dur_tot": 16.91}, {"t": 185.227, "n": "pesca", "hora": "2001", "dur": 16.91, "v": 1, "t_ini": 179.59, "dur_tot": 16.91}, {"t": 190.863, "n": "pesca", "hora": "2001", "dur": 16.91, "v": 2, "t_ini": 179.59, "dur_tot": 16.91}, {"t": 196.5, "n": "julian_mira", "hora": "2001", "dur": 3.155, "v": 0, "t_ini": 196.5, "dur_tot": 3.155}, {"t": 199.655, "n": "anastasio_habla", "hora": "2001", "dur": 2.265, "v": 0, "t_ini": 199.655, "dur_tot": 2.265}, {"t": 201.92, "n": "julian_llaman", "hora": "2001", "dur": 5.05, "v": 0, "t_ini": 201.92, "dur_tot": 5.05}, {"t": 206.97, "n": "agua_sirenas", "hora": "2001", "dur": 5.56, "v": 0, "t_ini": 206.97, "dur_tot": 5.56}, {"t": 212.53, "n": "vacio", "hora": "2001", "dur": 7.125, "v": 0, "t_ini": 212.53, "dur_tot": 7.125}, {"t": 219.655, "n": "sombrero", "hora": "2001", "dur": 3.495, "v": 0, "t_ini": 219.655, "dur_tot": 3.495}, {"t": 223.15, "n": "anastasio_miedo", "hora": "2001", "dur": 3.3, "v": 0, "t_ini": 223.15, "dur_tot": 3.3}, {"t": 226.45, "n": "isla_noche", "dur": 8.54, "v": 0, "t_ini": 226.45, "dur_tot": 8.54}, {"t": 230.72, "n": "isla_noche", "dur": 8.54, "v": 1, "t_ini": 226.45, "dur_tot": 8.54}, {"t": 234.99, "n": "turistas", "hora": "HOY", "dur": 16.83, "v": 0, "t_ini": 234.99, "dur_tot": 16.83}, {"t": 240.6, "n": "turistas", "hora": "HOY", "dur": 16.83, "v": 1, "t_ini": 234.99, "dur_tot": 16.83}, {"t": 246.21, "n": "turistas", "hora": "HOY", "dur": 16.83, "v": 2, "t_ini": 234.99, "dur_tot": 16.83}, {"t": 251.82, "n": "munecas_giran", "hora": "HOY", "dur": 8.3, "v": 0, "t_ini": 251.82, "dur_tot": 8.3}, {"t": 255.97, "n": "munecas_giran", "hora": "HOY", "dur": 8.3, "v": 1, "t_ini": 251.82, "dur_tot": 8.3}, {"t": 260.12, "n": "viento", "dur": 20.85, "v": 0, "t_ini": 260.12, "dur_tot": 20.85}, {"t": 265.332, "n": "viento", "dur": 20.85, "v": 1, "t_ini": 260.12, "dur_tot": 20.85}, {"t": 270.545, "n": "viento", "dur": 20.85, "v": 2, "t_ini": 260.12, "dur_tot": 20.85}, {"t": 275.757, "n": "viento", "dur": 20.85, "v": 3, "t_ini": 260.12, "dur_tot": 20.85}, {"t": 280.97, "n": "final", "dur": 4.91, "v": 0, "t_ini": 280.97, "dur_tot": 4.91}, {"t": 285.88, "n": "munecas_giran", "dur": 8.12, "v": 0, "t_ini": 285.88, "dur_tot": 8.12}, {"t": 289.94, "n": "munecas_giran", "dur": 8.12, "v": 1, "t_ini": 285.88, "dur_tot": 8.12}, {"t": 294.0, "n": "final", "dur": 4.89, "v": 0, "t_ini": 294.0, "dur_tot": 4.89}], "subs": [{"t0": 0.3, "t1": 2.145, "txt": "DURANTE CINCUENTA AÑOS,", "key": "CINCUENTA"}, {"t0": 2.145, "t1": 3.4, "txt": "UN HOMBRE COLGÓ", "key": "HOMBRE"}, {"t0": 3.4, "t1": 4.71, "txt": "MILES DE MUÑECAS", "key": "MUÑECAS"}, {"t0": 4.71, "t1": 5.91, "txt": "EN LOS ÁRBOLES", "key": "ÁRBOLES"}, {"t0": 5.91, "t1": 7.295, "txt": "DE SU ISLA.", "key": ""}, {"t0": 7.295, "t1": 8.44, "txt": "DECÍA QUE ERA", "key": "DECÍA"}, {"t0": 8.44, "t1": 9.64, "txt": "LA ÚNICA FORMA", "key": "ÚNICA"}, {"t0": 9.64, "t1": 10.62, "txt": "DE QUE UNA", "key": ""}, {"t0": 10.62, "t1": 11.82, "txt": "NIÑA LO DEJARA", "key": "DEJARA"}, {"t0": 11.82, "t1": 12.86, "txt": "EN PAZ.", "key": ""}, {"t0": 12.86, "t1": 13.795, "txt": "XOCHIMILCO,", "key": "XOCHIMILCO"}, {"t0": 13.795, "t1": 15.51, "txt": "CIUDAD DE MÉXICO.", "key": "CIUDAD"}, {"t0": 15.51, "t1": 17.04, "txt": "ENTRE CANALES VERDES", "key": "CANALES"}, {"t0": 17.04, "t1": 18.395, "txt": "Y OSCUROS FLOTAN", "key": "OSCUROS"}, {"t0": 18.395, "t1": 19.62, "txt": "LAS CHINAMPAS,", "key": "CHINAMPAS"}, {"t0": 19.62, "t1": 20.985, "txt": "PEQUEÑAS ISLAS DE", "key": "PEQUEÑAS"}, {"t0": 20.985, "t1": 22.745, "txt": "TIERRA Y ÁRBOLES.", "key": "ÁRBOLES"}, {"t0": 22.745, "t1": 23.78, "txt": "EN LOS AÑOS", "key": ""}, {"t0": 23.78, "t1": 24.66, "txt": "CINCUENTA,", "key": "CINCUENTA"}, {"t0": 24.66, "t1": 25.575, "txt": "A UNA DE", "key": ""}, {"t0": 25.575, "t1": 26.765, "txt": "ELLAS LLEGÓ A", "key": "ELLAS"}, {"t0": 26.765, "t1": 28.02, "txt": "VIVIR UN HOMBRE", "key": "HOMBRE"}, {"t0": 28.02, "t1": 28.625, "txt": "SOLO:", "key": ""}, {"t0": 28.625, "t1": 30.045, "txt": "DON JULIÁN SANTANA", "key": "SANTANA"}, {"t0": 30.045, "t1": 31.015, "txt": "BARRERA.", "key": "BARRERA"}, {"t0": 31.015, "t1": 32.315, "txt": "SEMBRABA MAÍZ Y", "key": "SEMBRABA"}, {"t0": 32.315, "t1": 33.03, "txt": "FLORES,", "key": "FLORES"}, {"t0": 33.03, "t1": 34.175, "txt": "PESCABA EN EL", "key": "PESCABA"}, {"t0": 34.175, "t1": 34.835, "txt": "CANAL,", "key": "CANAL"}, {"t0": 34.835, "t1": 35.805, "txt": "Y CASI NO", "key": ""}, {"t0": 35.805, "t1": 37.575, "txt": "HABLABA CON NADIE.", "key": "HABLABA"}, {"t0": 37.575, "t1": 38.665, "txt": "ERA UN LUGAR", "key": "LUGAR"}, {"t0": 38.665, "t1": 39.545, "txt": "TRANQUILO,", "key": "TRANQUILO"}, {"t0": 39.545, "t1": 41.555, "txt": "ESCONDIDO ENTRE AHUEJOTES,", "key": "ESCONDIDO"}, {"t0": 41.555, "t1": 42.755, "txt": "DONDE DE NOCHE", "key": "DONDE"}, {"t0": 42.755, "t1": 43.845, "txt": "SOLO SE OÍAN", "key": ""}, {"t0": 43.845, "t1": 45.05, "txt": "LAS RANAS.", "key": "RANAS"}, {"t0": 45.05, "t1": 46.14, "txt": "SEGÚN LO QUE", "key": "SEGÚN"}, {"t0": 46.14, "t1": 47.34, "txt": "ÉL MISMO CONTÓ", "key": "MISMO"}, {"t0": 47.34, "t1": 48.75, "txt": "DURANTE DÉCADAS A", "key": "DURANTE"}, {"t0": 48.75, "t1": 49.895, "txt": "LOS POCOS QUE", "key": "POCOS"}, {"t0": 49.895, "t1": 51.065, "txt": "SE ACERCABAN,", "key": "ACERCABAN"}, {"t0": 51.065, "t1": 52.21, "txt": "UNA TARDE VIO", "key": "TARDE"}, {"t0": 52.21, "t1": 53.41, "txt": "ALGO ENTRE LOS", "key": "ENTRE"}, {"t0": 53.41, "t1": 54.125, "txt": "LIRIOS,", "key": "LIRIOS"}, {"t0": 54.125, "t1": 55.15, "txt": "JUNTO A LA", "key": "JUNTO"}, {"t0": 55.15, "t1": 56.24, "txt": "ORILLA DE SU", "key": "ORILLA"}, {"t0": 56.24, "t1": 57.045, "txt": "ISLA.", "key": ""}, {"t0": 57.045, "t1": 58.54, "txt": "ERA UNA NIÑA.", "key": ""}, {"t0": 58.54, "t1": 60.235, "txt": "ALGUNAS VERSIONES DICEN", "key": "VERSIONES"}, {"t0": 60.235, "t1": 61.435, "txt": "QUE ÉL INTENTÓ", "key": "INTENTÓ"}, {"t0": 61.435, "t1": 62.37, "txt": "ALCANZARLA,", "key": "ALCANZARLA"}, {"t0": 62.37, "t1": 63.405, "txt": "PERO YA ERA", "key": ""}, {"t0": 63.405, "t1": 64.265, "txt": "TARDE.", "key": "TARDE"}, {"t0": 64.265, "t1": 65.575, "txt": "SE HABÍA AHOGADO", "key": "AHOGADO"}, {"t0": 65.575, "t1": 67.015, "txt": "EN EL CANAL.", "key": "CANAL"}, {"t0": 67.015, "t1": 68.325, "txt": "NADIE SUPO NUNCA", "key": "NADIE"}, {"t0": 68.325, "t1": 69.53, "txt": "SU NOMBRE.", "key": "NOMBRE"}, {"t0": 69.53, "t1": 70.7, "txt": "POCO DESPUÉS,", "key": "DESPUÉS"}, {"t0": 70.7, "t1": 71.79, "txt": "EN ESE MISMO", "key": "MISMO"}, {"t0": 71.79, "t1": 72.45, "txt": "LUGAR,", "key": "LUGAR"}, {"t0": 72.45, "t1": 73.43, "txt": "EL AGUA LE", "key": ""}, {"t0": 73.43, "t1": 74.89, "txt": "TRAJO OTRA COSA:", "key": "TRAJO"}, {"t0": 74.89, "t1": 76.15, "txt": "UNA MUÑECA.", "key": "MUÑECA"}, {"t0": 76.15, "t1": 77.32, "txt": "FLOTABA SOLA,", "key": "FLOTABA"}, {"t0": 77.32, "t1": 78.145, "txt": "DESPACIO,", "key": "DESPACIO"}, {"t0": 78.145, "t1": 79.805, "txt": "ENTRE LAS HOJAS.", "key": "ENTRE"}, {"t0": 79.805, "t1": 80.95, "txt": "DON JULIÁN LA", "key": "JULIÁN"}, {"t0": 80.95, "t1": 81.555, "txt": "SACÓ,", "key": ""}, {"t0": 81.555, "t1": 82.535, "txt": "LA MIRÓ UN", "key": ""}, {"t0": 82.535, "t1": 83.595, "txt": "LARGO RATO,", "key": "LARGO"}, {"t0": 83.595, "t1": 84.62, "txt": "Y LA COLGÓ", "key": "COLGÓ"}, {"t0": 84.62, "t1": 86.06, "txt": "DE UN ÁRBOL.", "key": "ÁRBOL"}, {"t0": 86.06, "t1": 87.095, "txt": "—PARA QUE LA", "key": ""}, {"t0": 87.095, "t1": 88.295, "txt": "NIÑA TENGA CON", "key": "TENGA"}, {"t0": 88.295, "t1": 89.095, "txt": "QUÉ JUGAR", "key": "JUGAR"}, {"t0": 89.095, "t1": 89.9, "txt": "DIJO.", "key": ""}, {"t0": 89.9, "t1": 91.1, "txt": "PERO DESDE ESA", "key": "DESDE"}, {"t0": 91.1, "t1": 91.76, "txt": "NOCHE,", "key": "NOCHE"}, {"t0": 91.76, "t1": 93.44, "txt": "SEGÚN SU TESTIMONIO,", "key": "TESTIMONIO"}, {"t0": 93.44, "t1": 94.53, "txt": "YA NO VOLVIÓ", "key": "VOLVIÓ"}, {"t0": 94.53, "t1": 96.4, "txt": "A DORMIR TRANQUILO.", "key": "TRANQUILO"}, {"t0": 96.4, "t1": 97.985, "txt": "ESCUCHABA PASOS SOBRE", "key": "ESCUCHABA"}, {"t0": 97.985, "t1": 99.7, "txt": "LA TIERRA HÚMEDA.", "key": "TIERRA"}, {"t0": 99.7, "t1": 101.47, "txt": "RAMAS QUE CRUJÍAN.", "key": "CRUJÍAN"}, {"t0": 101.47, "t1": 102.92, "txt": "Y UNA VOCECITA,", "key": "VOCECITA"}, {"t0": 102.92, "t1": 104.27, "txt": "JUNTO AL AGUA,", "key": "JUNTO"}, {"t0": 104.27, "t1": 105.36, "txt": "QUE LE PEDÍA", "key": "PEDÍA"}, {"t0": 105.36, "t1": 106.565, "txt": "SU MUÑECA.", "key": "MUÑECA"}, {"t0": 106.565, "t1": 108.225, "txt": "—¿QUIÉN ANDA AHÍ?", "key": "QUIÉN"}, {"t0": 108.225, "t1": 109.76, "txt": "NADIE RESPONDÍA.", "key": "RESPONDÍA"}, {"t0": 109.76, "t1": 110.795, "txt": "SOLO SE OÍA", "key": ""}, {"t0": 110.795, "t1": 111.945, "txt": "EL CANAL.", "key": "CANAL"}, {"t0": 111.945, "t1": 113.42, "txt": "CUANDO SUS COSECHAS", "key": "COSECHAS"}, {"t0": 113.42, "t1": 115.09, "txt": "EMPEZARON A FALLAR,", "key": "EMPEZARON"}, {"t0": 115.09, "t1": 116.235, "txt": "DON JULIÁN LO", "key": "JULIÁN"}, {"t0": 116.235, "t1": 117.425, "txt": "ENTENDIÓ A SU", "key": "ENTENDIÓ"}, {"t0": 117.425, "t1": 118.14, "txt": "MANERA:", "key": "MANERA"}, {"t0": 118.14, "t1": 119.34, "txt": "LA NIÑA QUERÍA", "key": "QUERÍA"}, {"t0": 119.34, "t1": 120.09, "txt": "MÁS.", "key": ""}, {"t0": 120.09, "t1": 121.16, "txt": "Y EMPEZÓ A", "key": "EMPEZÓ"}, {"t0": 121.16, "t1": 122.64, "txt": "BUSCAR MUÑECAS.", "key": "MUÑECAS"}, {"t0": 122.64, "t1": 123.935, "txt": "EN LA BASURA,", "key": "BASURA"}, {"t0": 123.935, "t1": 125.34, "txt": "EN LOS CANALES,", "key": "CANALES"}, {"t0": 125.34, "t1": 127.055, "txt": "EN LOS TIRADEROS.", "key": "TIRADEROS"}, {"t0": 127.055, "t1": 128.64, "txt": "CAMBIABA SUS VERDURAS", "key": "CAMBIABA"}, {"t0": 128.64, "t1": 130.465, "txt": "POR MUÑECAS VIEJAS.", "key": "MUÑECAS"}, {"t0": 130.465, "t1": 131.665, "txt": "LAS COLGABA DE", "key": "COLGABA"}, {"t0": 131.665, "t1": 132.78, "txt": "LOS ÁRBOLES,", "key": "ÁRBOLES"}, {"t0": 132.78, "t1": 134.13, "txt": "DE LAS CERCAS,", "key": "CERCAS"}, {"t0": 134.13, "t1": 135.33, "txt": "DE LAS PAREDES", "key": "PAREDES"}, {"t0": 135.33, "t1": 136.825, "txt": "DE SU CABAÑA.", "key": "CABAÑA"}, {"t0": 136.825, "t1": 137.885, "txt": "SIN CABEZA,", "key": "CABEZA"}, {"t0": 137.885, "t1": 138.945, "txt": "SIN BRAZOS,", "key": "BRAZOS"}, {"t0": 138.945, "t1": 140.035, "txt": "CON LOS OJOS", "key": ""}, {"t0": 140.035, "t1": 140.95, "txt": "VACÍOS.", "key": "VACÍOS"}, {"t0": 140.95, "t1": 141.865, "txt": "EL SOL Y", "key": ""}, {"t0": 141.865, "t1": 143.01, "txt": "LA LLUVIA LAS", "key": "LLUVIA"}, {"t0": 143.01, "t1": 144.6, "txt": "FUERON PUDRIENDO.", "key": "PUDRIENDO"}, {"t0": 144.6, "t1": 146.645, "txt": "PRIMERO FUERON DECENAS.", "key": "PRIMERO"}, {"t0": 146.645, "t1": 148.07, "txt": "LUEGO CIENTOS.", "key": "CIENTOS"}, {"t0": 148.07, "t1": 149.385, "txt": "LUEGO MILES.", "key": "LUEGO"}, {"t0": 149.385, "t1": 150.585, "txt": "LOS REMEROS DE", "key": "REMEROS"}, {"t0": 150.585, "t1": 152.335, "txt": "LAS TRAJINERAS EMPEZARON", "key": "TRAJINERAS"}, {"t0": 152.335, "t1": 153.47, "txt": "A EVITAR ESA", "key": "EVITAR"}, {"t0": 153.47, "t1": 155.13, "txt": "PARTE DEL CANAL.", "key": "PARTE"}, {"t0": 155.13, "t1": 156.55, "txt": "ALGUNOS TODAVÍA SE", "key": "ALGUNOS"}, {"t0": 156.55, "t1": 157.85, "txt": "NIEGAN A LLEVAR", "key": "NIEGAN"}, {"t0": 157.85, "t1": 158.875, "txt": "TURISTAS.", "key": "TURISTAS"}, {"t0": 158.875, "t1": 160.075, "txt": "—¿USTED IRÍA DE", "key": "USTED"}, {"t0": 160.075, "t1": 161.155, "txt": "NOCHE A ESA", "key": "NOCHE"}, {"t0": 161.155, "t1": 161.96, "txt": "ISLA?", "key": ""}, {"t0": 161.96, "t1": 162.855, "txt": "—NI LOCO,", "key": ""}, {"t0": 162.855, "t1": 163.715, "txt": "JOVEN.", "key": "JOVEN"}, {"t0": 163.715, "t1": 164.86, "txt": "DICEN QUE AHÍ", "key": "DICEN"}, {"t0": 164.86, "t1": 166.06, "txt": "LAS MUÑECAS SE", "key": "MUÑECAS"}, {"t0": 166.06, "t1": 167.43, "txt": "MUEVEN SOLAS.", "key": "MUEVEN"}, {"t0": 167.43, "t1": 168.795, "txt": "HAY QUIEN ASEGURA", "key": "ASEGURA"}, {"t0": 168.795, "t1": 169.885, "txt": "QUE DE NOCHE", "key": "NOCHE"}, {"t0": 169.885, "t1": 171.4, "txt": "SE OYEN SUSURROS,", "key": "SUSURROS"}, {"t0": 171.4, "t1": 172.875, "txt": "QUE ALGUNAS MUÑECAS", "key": "ALGUNAS"}, {"t0": 172.875, "t1": 174.335, "txt": "GIRAN LA CABEZA,", "key": "CABEZA"}, {"t0": 174.335, "t1": 175.535, "txt": "QUE MUEVEN LOS", "key": "MUEVEN"}, {"t0": 175.535, "t1": 177.065, "txt": "BRAZOS COMO LLAMANDO", "key": "LLAMANDO"}, {"t0": 177.065, "t1": 178.09, "txt": "A LA GENTE", "key": "GENTE"}, {"t0": 178.09, "t1": 179.64, "txt": "HACIA EL AGUA.", "key": "HACIA"}, {"t0": 179.64, "t1": 180.73, "txt": "LLEGÓ EL AÑO", "key": "LLEGÓ"}, {"t0": 180.73, "t1": 182.17, "txt": "DOS MIL UNO.", "key": ""}, {"t0": 182.17, "t1": 183.315, "txt": "DON JULIÁN YA", "key": "JULIÁN"}, {"t0": 183.315, "t1": 184.735, "txt": "TENÍA UNOS OCHENTA", "key": "OCHENTA"}, {"t0": 184.735, "t1": 185.54, "txt": "AÑOS.", "key": ""}, {"t0": 185.54, "t1": 186.6, "txt": "SU SOBRINO,", "key": "SOBRINO"}, {"t0": 186.6, "t1": 187.48, "txt": "ANASTASIO,", "key": "ANASTASIO"}, {"t0": 187.48, "t1": 188.725, "txt": "FUE A AYUDARLO", "key": "AYUDARLO"}, {"t0": 188.725, "t1": 190.33, "txt": "EN LA CHINAMPA.", "key": "CHINAMPA"}, {"t0": 190.33, "t1": 191.42, "txt": "UNA TARDE SE", "key": "TARDE"}, {"t0": 191.42, "t1": 192.83, "txt": "SENTARON A PESCAR", "key": "SENTARON"}, {"t0": 192.83, "t1": 194.325, "txt": "EN LA ORILLA.", "key": "ORILLA"}, {"t0": 194.325, "t1": 195.635, "txt": "EL VIEJO CANTABA", "key": "CANTABA"}, {"t0": 195.635, "t1": 196.55, "txt": "BAJITO.", "key": "BAJITO"}, {"t0": 196.55, "t1": 197.64, "txt": "DE PRONTO SE", "key": "PRONTO"}, {"t0": 197.64, "t1": 198.95, "txt": "QUEDÓ MIRANDO EL", "key": "MIRANDO"}, {"t0": 198.95, "t1": 199.755, "txt": "AGUA.", "key": ""}, {"t0": 199.755, "t1": 200.305, "txt": "—TÍO,", "key": ""}, {"t0": 200.305, "t1": 202.02, "txt": "¿CON QUIÉN HABLA?", "key": "QUIÉN"}, {"t0": 202.02, "t1": 203.59, "txt": "—ME ESTÁN LLAMANDO,", "key": "LLAMANDO"}, {"t0": 203.59, "t1": 204.67, "txt": "ANASTASIO.", "key": "ANASTASIO"}, {"t0": 204.67, "t1": 205.815, "txt": "DESDE EL AGUA", "key": "DESDE"}, {"t0": 205.815, "t1": 207.02, "txt": "ME LLAMAN.", "key": "LLAMAN"}, {"t0": 207.02, "t1": 208.495, "txt": "SEGÚN CONTÓ DESPUÉS", "key": "DESPUÉS"}, {"t0": 208.495, "t1": 209.555, "txt": "SU SOBRINO,", "key": "SOBRINO"}, {"t0": 209.555, "t1": 210.865, "txt": "DON JULIÁN DECÍA", "key": "JULIÁN"}, {"t0": 210.865, "t1": 212.58, "txt": "QUE ERAN SIRENAS.", "key": "SIRENAS"}, {"t0": 212.58, "t1": 214.0, "txt": "ANASTASIO SE ALEJÓ", "key": "ANASTASIO"}, {"t0": 214.0, "t1": 215.26, "txt": "UN MOMENTO.", "key": "MOMENTO"}, {"t0": 215.26, "t1": 216.485, "txt": "CUANDO VOLVIÓ,", "key": "CUANDO"}, {"t0": 216.485, "t1": 217.41, "txt": "SU TÍO YA", "key": ""}, {"t0": 217.41, "t1": 218.5, "txt": "NO ESTABA EN", "key": "ESTABA"}, {"t0": 218.5, "t1": 219.705, "txt": "LA ORILLA.", "key": "ORILLA"}, {"t0": 219.705, "t1": 220.685, "txt": "LA CAÑA DE", "key": ""}, {"t0": 220.685, "t1": 221.995, "txt": "PESCAR SEGUÍA EN", "key": "PESCAR"}, {"t0": 221.995, "t1": 223.2, "txt": "LA TIERRA.", "key": "TIERRA"}, {"t0": 223.2, "t1": 224.4, "txt": "LO ENCONTRÓ EN", "key": "ENCONTRÓ"}, {"t0": 224.4, "t1": 225.35, "txt": "EL CANAL,", "key": "CANAL"}, {"t0": 225.35, "t1": 226.5, "txt": "SIN VIDA.", "key": ""}, {"t0": 226.5, "t1": 228.015, "txt": "SEGÚN LA FAMILIA,", "key": "FAMILIA"}, {"t0": 228.015, "t1": 229.05, "txt": "EN EL MISMO", "key": "MISMO"}, {"t0": 229.05, "t1": 230.165, "txt": "LUGAR DONDE,", "key": "LUGAR"}, {"t0": 230.165, "t1": 231.9, "txt": "CINCUENTA AÑOS ANTES,", "key": "CINCUENTA"}, {"t0": 231.9, "t1": 233.21, "txt": "DON JULIÁN HABÍA", "key": "JULIÁN"}, {"t0": 233.21, "t1": 234.235, "txt": "VISTO A LA", "key": "VISTO"}, {"t0": 234.235, "t1": 235.04, "txt": "NIÑA.", "key": ""}, {"t0": 235.04, "t1": 236.185, "txt": "DESPUÉS DE SU", "key": "DESPUÉS"}, {"t0": 236.185, "t1": 236.9, "txt": "MUERTE,", "key": "MUERTE"}, {"t0": 236.9, "t1": 238.21, "txt": "LA FAMILIA ABRIÓ", "key": "FAMILIA"}, {"t0": 238.21, "t1": 239.18, "txt": "LA ISLA A", "key": ""}, {"t0": 239.18, "t1": 240.66, "txt": "LOS VISITANTES.", "key": "VISITANTES"}, {"t0": 240.66, "t1": 242.135, "txt": "HOY LLEGAN TURISTAS", "key": "TURISTAS"}, {"t0": 242.135, "t1": 243.115, "txt": "DE TODO EL", "key": ""}, {"t0": 243.115, "t1": 243.775, "txt": "MUNDO,", "key": "MUNDO"}, {"t0": 243.775, "t1": 245.02, "txt": "Y MUCHOS DEJAN", "key": "MUCHOS"}, {"t0": 245.02, "t1": 246.625, "txt": "UNA MUÑECA MÁS.", "key": "MUÑECA"}, {"t0": 246.625, "t1": 247.715, "txt": "EN LA CABAÑA", "key": "CABAÑA"}, {"t0": 247.715, "t1": 249.19, "txt": "SE GUARDAN RECORTES", "key": "RECORTES"}, {"t0": 249.19, "t1": 250.61, "txt": "DE PERIÓDICO SOBRE", "key": "PERIÓDICO"}, {"t0": 250.61, "t1": 251.87, "txt": "DON JULIÁN.", "key": "JULIÁN"}, {"t0": 251.87, "t1": 253.225, "txt": "Y HAY VISITANTES", "key": "VISITANTES"}, {"t0": 253.225, "t1": 254.48, "txt": "QUE JURAN HABER", "key": "JURAN"}, {"t0": 254.48, "t1": 255.56, "txt": "VISTO A UNA", "key": "VISTO"}, {"t0": 255.56, "t1": 256.815, "txt": "MUÑECA GIRAR LA", "key": "MUÑECA"}, {"t0": 256.815, "t1": 258.51, "txt": "CABEZA MIENTRAS PASABAN", "key": "MIENTRAS"}, {"t0": 258.51, "t1": 260.17, "txt": "EN LA TRAJINERA.", "key": "TRAJINERA"}, {"t0": 260.17, "t1": 261.755, "txt": "LOS ESCÉPTICOS TIENEN", "key": "ESCÉPTICOS"}, {"t0": 261.755, "t1": 263.345, "txt": "OTRA EXPLICACIÓN.", "key": "EXPLICACIÓN"}, {"t0": 263.345, "t1": 264.38, "txt": "NUNCA SE HA", "key": "NUNCA"}, {"t0": 264.38, "t1": 266.02, "txt": "ENCONTRADO UN REGISTRO", "key": "ENCONTRADO"}, {"t0": 266.02, "t1": 267.0, "txt": "DE LA NIÑA", "key": ""}, {"t0": 267.0, "t1": 267.97, "txt": "AHOGADA.", "key": "AHOGADA"}, {"t0": 267.97, "t1": 269.17, "txt": "LAS MUÑECAS SE", "key": "MUÑECAS"}, {"t0": 269.17, "t1": 270.315, "txt": "MUEVEN CON EL", "key": "MUEVEN"}, {"t0": 270.315, "t1": 271.03, "txt": "VIENTO,", "key": "VIENTO"}, {"t0": 271.03, "t1": 272.22, "txt": "Y EL PLÁSTICO", "key": "PLÁSTICO"}, {"t0": 272.22, "t1": 273.31, "txt": "CRUJE CON EL", "key": "CRUJE"}, {"t0": 273.31, "t1": 274.335, "txt": "CALOR Y EL", "key": "CALOR"}, {"t0": 274.335, "t1": 275.14, "txt": "FRÍO.", "key": ""}, {"t0": 275.14, "t1": 276.22, "txt": "Y LA MUERTE", "key": "MUERTE"}, {"t0": 276.22, "t1": 277.57, "txt": "DE DON JULIÁN,", "key": "JULIÁN"}, {"t0": 277.57, "t1": 279.415, "txt": "SEGÚN VARIAS VERSIONES,", "key": "VERSIONES"}, {"t0": 279.415, "t1": 281.02, "txt": "FUE UN INFARTO.", "key": "INFARTO"}, {"t0": 281.02, "t1": 282.33, "txt": "PERO LAS MUÑECAS", "key": "MUÑECAS"}, {"t0": 282.33, "t1": 283.39, "txt": "SIGUEN AHÍ,", "key": "SIGUEN"}, {"t0": 283.39, "t1": 284.215, "txt": "COLGADAS,", "key": "COLGADAS"}, {"t0": 284.215, "t1": 285.93, "txt": "MIRANDO EL CANAL.", "key": "MIRANDO"}, {"t0": 285.93, "t1": 287.02, "txt": "SI ALGÚN DÍA", "key": "ALGÚN"}, {"t0": 287.02, "t1": 288.55, "txt": "PASAS POR XOCHIMILCO", "key": "XOCHIMILCO"}, {"t0": 288.55, "t1": 289.73, "txt": "Y ESCUCHAS A", "key": "ESCUCHAS"}, {"t0": 289.73, "t1": 291.04, "txt": "ALGUIEN PEDIR SU", "key": "ALGUIEN"}, {"t0": 291.04, "t1": 291.755, "txt": "MUÑECA,", "key": "MUÑECA"}, {"t0": 291.755, "t1": 292.955, "txt": "NO TE ACERQUES", "key": "ACERQUES"}, {"t0": 292.955, "t1": 294.05, "txt": "AL AGUA.", "key": ""}, {"t0": 294.05, "t1": 295.415, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 295.415, "t1": 296.89, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 296.89, "t1": 297.545, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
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

  // ---------- T12: Isla de las Muñecas, Xochimilco ----------
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const X0 = -60, Z0 = 0, ISY = 0.3;                         // centro de la escena · altura del suelo de la isla
  const julian = personaje({ adulto: true, piel: '#c89870', pelo: '#d8d4cc', ojos: '#2a1a10', ropa: '#e6dcc4', peinado: 'corto', bigote: true });
  const anast = personaje({ adulto: true, piel: '#c08860', pelo: '#1a1410', ojos: '#2a1a10', ropa: '#7a3a2a', peinado: 'corto' });
  const remero = personaje({ adulto: true, piel: '#b88058', pelo: '#1a120c', ojos: '#2a1a10', ropa: '#2f5a7a', peinado: 'corto', bigote: true });
  const turista = personaje({ adulto: true, piel: '#f0c8a8', pelo: '#8a5a2a', ojos: '#3a5a2a', ropa: '#c84a6a', peinado: 'largo', liso: true });
  const turista2 = personaje({ adulto: true, piel: '#e8c0a0', pelo: '#3a2a1a', ojos: '#2a3a5a', ropa: '#4a7a4a', peinado: 'corto', lentes: true, liso: true });
  const todos = [julian, anast, remero, turista, turista2];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  // sombrero de palma
  const sombrero = (p, col) => { const R = p.R, s = new THREE.Group(); s.position.set(0, R * 0.78, -R * 0.02); s.rotation.x = -0.1; p.cab.add(s);
    const m = fis({ color: col, roughness: 0.85, sheen: 0.5, sheenColor: new THREE.Color('#fff0c0') });
    const ala = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.75, R * 1.8, R * 0.05, 40), m); s.add(ala);
    const copa = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.7, R * 0.92, R * 0.55, 32), m); copa.position.y = R * 0.28; s.add(copa);
    const cinta = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.93, R * 0.93, R * 0.1, 32), fis({ color: '#3a2010' })); cinta.position.y = R * 0.06; s.add(cinta); return s; };
  sombrero(julian, '#d8c088'); sombrero(remero, '#b89858');
  // farol en la mano de Julián
  const farol = new THREE.Group(); farol.position.y = -julian.R * 1.6; julian.brazos[1].add(farol);
  { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.14, 12), new THREE.MeshBasicMaterial({ color: '#ffc870' })); v.position.y = -0.08; farol.add(v);
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.06, 12), fis({ color: '#222', metalness: 0.6 })); t.position.y = 0.02; farol.add(t); }
  const luzFarol = new THREE.PointLight('#ffb060', 0, 6, 1.6); farol.add(luzFarol); luzFarol.position.y = -0.08;
  // ---------- escenario ----------
  const isla = new THREE.Group(); isla.position.set(X0, 0, Z0); scene.add(isla);
  const matAgua = fis({ color: '#04100c', roughness: 0.25, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.1 });
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 1, 1), matAgua); agua.rotation.x = -Math.PI / 2; agua.position.y = 0.02; agua.receiveShadow = true; isla.add(agua);
  const tierra = lienzo(512, 512, (c, w, h) => { c.fillStyle = '#3a3020'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4000; i++) { c.fillStyle = rnd() > 0.5 ? `rgba(60,90,40,${rnd() * 0.5})` : `rgba(20,14,8,${rnd() * 0.4})`; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 4, 2 + rnd() * 4); } });
  tierra.wrapS = tierra.wrapT = THREE.RepeatWrapping; tierra.repeat.set(4, 4);
  const suelo = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.8, 0.6, 48), fis({ map: tierra, roughness: 0.95 })); suelo.position.set(0, 0, -3); suelo.receiveShadow = true; isla.add(suelo);
  // pasto
  { const gp = new THREE.ConeGeometry(0.03, 0.3, 4), mp = fis({ color: '#2c4a22', roughness: 0.9 });
    for (let i = 0; i < 260; i++) { const a = rnd() * 6.28, r = rnd() * 7.2, m = new THREE.Mesh(gp, mp); m.position.set(Math.cos(a) * r, ISY + 0.12, -3 + Math.sin(a) * r); m.rotation.z = (rnd() - 0.5) * 0.5; isla.add(m); } }
  // cielo con luna
  const cielo2 = new THREE.Mesh(new THREE.PlaneGeometry(120, 50), new THREE.MeshBasicMaterial({ fog: false, map: lienzo(512, 256, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#04070f'); gr.addColorStop(0.7, '#13223c'); gr.addColorStop(1, '#22344e'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (let i = 0; i < 160; i++) { c.globalAlpha = rnd(); c.fillRect(rnd() * w, rnd() * h * 0.65, 1, 1); } c.globalAlpha = 1;
    c.shadowColor = '#cfe0ff'; c.shadowBlur = 40; c.fillStyle = '#eef3ff'; c.beginPath(); c.arc(330, 60, 22, 0, 7); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#060a10'; for (let x = 0; x < w; x += 6) { const hh = 12 + Math.abs(Math.sin(x * 0.05)) * 30 + rnd() * 14; c.fillRect(x, h - hh, 7, hh); } }) }));
  cielo2.position.set(0, 14, -34); isla.add(cielo2);
  const cielo3 = cielo2.clone(); cielo3.position.set(0, 14, 40); cielo3.rotation.y = Math.PI; isla.add(cielo3);
  const lunaI = new THREE.DirectionalLight('#9ab4ec', 1.5); lunaI.position.set(X0 + 8, 14, Z0 + 10); lunaI.target.position.set(X0, 0, Z0 - 2);
  lunaI.castShadow = true; lunaI.shadow.mapSize.set(2048, 2048); Object.assign(lunaI.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 }); lunaI.shadow.bias = -0.0005; scene.add(lunaI, lunaI.target);
  const rellenoI = new THREE.PointLight('#5a7ab0', 0, 30, 1.5); rellenoI.position.set(X0, 6, Z0 + 10); scene.add(rellenoI);
  // reflejo de la luna en el agua
  const reflejo = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 18), new THREE.MeshBasicMaterial({ color: '#9ab4ec', transparent: true, opacity: 0.12, depthWrite: false, map: lienzo(64, 256, (c, w, h) => { for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(255,255,255,${rnd() * 0.9})`; c.fillRect(w * 0.5 - rnd() * w * 0.4, y, rnd() * w * 0.8, 2); } }) }));
  reflejo.rotation.x = -Math.PI / 2; reflejo.position.set(3, 0.03, 12); isla.add(reflejo);
  // lirios
  const lirios = new THREE.Group(); isla.add(lirios);
  { const gh = new THREE.CircleGeometry(0.22, 14, 0.3, 5.8), mh = fis({ color: '#2f5a2a', roughness: 0.5, clearcoat: 0.6, side: THREE.DoubleSide }), mf = fis({ color: '#c8a0e8', roughness: 0.4 });
    for (let i = 0; i < 220; i++) { const x = (rnd() - 0.5) * 26, z = 4.4 + rnd() * 14; if (Math.abs(x - 3) < 1.0 && z > 7) continue;
      const m = new THREE.Mesh(gh, mh); m.rotation.x = -Math.PI / 2; m.rotation.z = rnd() * 6.28; m.scale.setScalar(0.6 + rnd() * 0.9); m.position.set(x, 0.035, z); lirios.add(m);
      if (rnd() < 0.15) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mf); f.position.set(x, 0.08, z); f.scale.set(1, 0.6, 1); lirios.add(f); } } }
  { const gh = new THREE.CircleGeometry(0.22, 14, 0.3, 5.8), mh = fis({ color: '#2f5a2a', roughness: 0.5, clearcoat: 0.6, side: THREE.DoubleSide });
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 0.6 + rnd() * 1.6; const m = new THREE.Mesh(gh, mh); m.rotation.x = -Math.PI / 2; m.rotation.z = rnd() * 6.28; m.scale.setScalar(0.7 + rnd() * 0.7); m.position.set(0.3 + Math.cos(a) * r, 0.036, 5.1 + Math.sin(a) * r); lirios.add(m); } }
  // niebla baja sobre el canal
  const texNiebla = lienzo(256, 256, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(200,215,240,0.5)'); gr.addColorStop(1, 'rgba(200,215,240,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const nieblas = [];
  for (let i = 0; i < 22; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: texNiebla, transparent: true, opacity: 0.16, depthWrite: false }));
    m.scale.set(9, 2.4, 1); m.position.set((rnd() - 0.5) * 30, 0.5 + rnd() * 0.5, 4 + rnd() * 16); m.userData.v = 0.1 + rnd() * 0.2; m.userData.x0 = m.position.x; isla.add(m); nieblas.push(m); }
  // ondas en el agua
  const ondas = [];
  for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 64), new THREE.MeshBasicMaterial({ color: '#a8c0e8', transparent: true, opacity: 0.5 })); o.rotation.x = -Math.PI / 2; o.visible = false; isla.add(o); ondas.push(o); }
  const ondear = (x, z, t) => ondas.forEach((o, i) => { o.visible = true; const f = ((t * 0.45 + i / ondas.length) % 1); o.position.set(x, 0.04, z); o.scale.setScalar(0.15 + f * 1.1); o.material.opacity = 0.35 * (1 - f); });
  // ahuejotes (árboles altos y delgados) con ramas
  const ramas = [];
  const matTronco = fis({ color: '#3a2e22', roughness: 0.95 }), matCopa = fis({ color: '#1e3220', roughness: 0.9 });
  for (const [x, z, h] of [[-5.2, -5.5, 6], [-3.0, -1.6, 5.2], [3.6, -1.2, 5.6], [5.4, -5.0, 6.4], [-0.8, -6.5, 6.8], [1.0, 1.6, 4.8], [-4.8, 1.8, 5.0], [6.0, 0.8, 5.0], [-6.6, -2.2, 5.6], [2.2, -4.6, 6.0]]) {
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, h, 10), matTronco); tr.position.set(x, ISY + h / 2, z); tr.castShadow = true; isla.add(tr);
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.75 - k * 0.12, 16, 12), matCopa); c.position.set(x + (rnd() - 0.5) * 0.3, ISY + h * (0.62 + k * 0.17), z); c.scale.set(1, 2.0, 1); c.castShadow = true; isla.add(c); }
    for (let k = 0; k < 3; k++) { const a = rnd() * 6.28, L = 0.9 + rnd() * 0.6, y = ISY + 1.7 + k * 0.45 + rnd() * 0.2;
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, L, 6), matTronco); r.rotation.z = Math.PI / 2 - 0.15; const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = a; r.position.x = L / 2; g.add(r); isla.add(g);
      ramas.push({ x, y, z, a, L }); } }
  // cerca de palos al frente de la isla y cabaña
  const cercaPts = [];
  for (let x = -5.5; x <= 5.5; x += 0.55) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.1, 6), matTronco); p.position.set(x, ISY + 0.55, 3.4 - Math.abs(x) * 0.12); isla.add(p); cercaPts.push([x, ISY + 1.0, 3.4 - Math.abs(x) * 0.12]); }
  for (const y of [0.55, 0.95]) for (let x = -5.5; x < 5.5; x += 0.55) { const a = [x, 3.4 - Math.abs(x) * 0.12], b = [x + 0.55, 3.4 - Math.abs(x + 0.55) * 0.12];
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.58, 5), matTronco); r.position.set((a[0] + b[0]) / 2, ISY + y, (a[1] + b[1]) / 2); r.rotation.z = Math.PI / 2; r.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); isla.add(r); }
  const cabana = new THREE.Group(); cabana.position.set(2.6, ISY, -3.2); cabana.rotation.y = -0.35; isla.add(cabana);
  { const m = fis({ map: madera, roughness: 0.8, color: '#9a8a78' });
    const cu = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 2.6), m); cu.position.y = 1.15; cu.castShadow = true; cu.receiveShadow = true; cabana.add(cu);
    const te = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.08, 3.2), fis({ color: '#4a4a48', roughness: 0.5, metalness: 0.5 })); te.position.y = 2.45; te.rotation.x = 0.12; cabana.add(te);
    const pu = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.8), new THREE.MeshBasicMaterial({ color: '#2a1406' })); pu.position.set(-0.6, 0.9, 1.305); cabana.add(pu); cabana.userData.puerta = pu;
    const ve = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.5), new THREE.MeshBasicMaterial({ color: '#1a1006' })); ve.position.set(0.8, 1.4, 1.305); cabana.add(ve); cabana.userData.ventana = ve; }
  const luzCabana = new THREE.PointLight('#ffa050', 0, 5, 1.6); scene.add(luzCabana);
  { const p = cabana.localToWorld(new THREE.Vector3(-0.6, 1.2, 1.7)); luzCabana.position.set(X0 + 2.6 - 0.6, 1.5, Z0 - 1.6); }
  // muñecas
  const gCab = new THREE.SphereGeometry(0.075, 16, 12), gOjo = new THREE.SphereGeometry(0.011, 8, 6), gMancha = new THREE.SphereGeometry(0.03, 8, 6), mMancha = fis({ color: '#3a2e1e', roughness: 1 }), gCuerpo = new THREE.ConeGeometry(0.075, 0.22, 12), gBrazo = new THREE.CapsuleGeometry(0.014, 0.08, 4, 6), gHilo = new THREE.CylinderGeometry(0.003, 0.003, 1, 4);
  const mPlas = ['#cdb8a4', '#b8a088', '#a08c74', '#8a7a62', '#bca48e'].map(c => fis({ color: c, roughness: 0.55, clearcoat: 0.3 }));
  const mRopa = ['#c84a5a', '#e8e0d0', '#5a7ab8', '#e0b040', '#8a6aa8', '#6a8a5a', '#d88aa0'].map(c => fis({ color: c, roughness: 0.9 }));
  const mPeloM = ['#e8c868', '#3a2414', '#8a4a1a', '#1a1410'].map(c => fis({ color: c, roughness: 0.8 }));
  const mNegro = new THREE.MeshBasicMaterial({ color: '#050302' }), mHilo = fis({ color: '#8a8070' }), mBlanco = new THREE.MeshBasicMaterial({ color: '#f0f0f0' });
  const muneca = (sinCabeza, colgando = 0.25) => { const g = new THREE.Group(), cu = new THREE.Group(); g.add(cu); cu.position.y = -colgando;
    if (colgando > 0) { const h = new THREE.Mesh(gHilo, mHilo); h.scale.y = colgando; h.position.y = -colgando / 2; g.add(h); }
    const pl = mPlas[Math.floor(rnd() * mPlas.length)];
    const body = new THREE.Mesh(gCuerpo, mRopa[Math.floor(rnd() * mRopa.length)]); body.position.y = -0.2; body.rotation.x = Math.PI; cu.add(body);
    for (const s of [-1, 1]) if (rnd() > 0.3) { const b = new THREE.Mesh(gBrazo, pl); b.position.set(s * 0.06, -0.14, 0); b.rotation.z = s * 0.4; cu.add(b); }
    const cab = new THREE.Group(); cab.position.y = -0.04; cu.add(cab);
    if (!sinCabeza) { const k = new THREE.Mesh(gCab, pl); cab.add(k);
      if (rnd() > 0.35) { const pe = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 10, 0, 6.28, 0, 1.5), mPeloM[Math.floor(rnd() * mPeloM.length)]); pe.rotation.x = -0.3; cab.add(pe); }
      const hueco = rnd() < 0.3; for (const s of [-1, 1]) { const o = new THREE.Mesh(gOjo, mNegro); if (hueco && s > 0) o.scale.setScalar(1.8); o.position.set(s * 0.028, 0.008, 0.066); cab.add(o); }
      if (rnd() < 0.5) { const mm = new THREE.Mesh(gMancha, mMancha); mm.scale.set(1, 0.7, 0.3); mm.position.set((rnd() - 0.5) * 0.08, (rnd() - 0.3) * 0.08, 0.06); cab.add(mm); }
      cab.rotation.z = (rnd() - 0.5) * 0.9; }
    g.userData = { ph: rnd() * 6.28, cab, cu }; return g; };
  const munecas = [];
  // puestos: ramas, cerca, paredes de la cabaña, troncos
  const puestos = [];
  ramas.forEach(r => { for (let k = 0; k < 4; k++) { const d = 0.25 + k * r.L / 4.2; puestos.push([r.x + Math.cos(r.a) * d, r.y - 0.02, r.z - Math.sin(r.a) * d, 0.15 + rnd() * 0.35]); } });
  cercaPts.forEach(p => puestos.push([p[0], p[1] + 0.12, p[2], 0.08 + rnd() * 0.12]));
  for (let i = 0; i < 40; i++) { const x = -1.4 + rnd() * 2.8, y = 0.7 + rnd() * 1.5; const v = cabana.localToWorld(new THREE.Vector3(x, y + ISY, 1.36)); puestos.push([v.x - X0, y + ISY, v.z - Z0, 0.05]); }
  for (let i = puestos.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [puestos[i], puestos[j]] = [puestos[j], puestos[i]]; }
  // la primera muñeca (la del canal) en el árbol del frente
  const primera = muneca(false, 0.3); primera.position.set(2.0, ISY + 2.15, 2.5); isla.add(primera); primera.visible = false;
  puestos.forEach(([x, y, z, c], i) => { const m = muneca(rnd() < 0.22, c); m.position.set(x, y, z); m.rotation.y = rnd() * 6.28 * 0.3 - 0.4; isla.add(m); munecas.push(m); });
  const frente = munecas.map((m, i) => i).filter(i => munecas[i].position.z > -1.0 && munecas[i].position.z < 3.0 && munecas[i].userData.cu.children.length > 2);
  const racimos = [[-2.0, 2.5], [3.3, 2.2]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, ISY, z); isla.add(g);
    const pa = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.5, 6), matTronco); pa.position.y = 1.25; g.add(pa);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.8, 6), matTronco); tr.rotation.z = Math.PI / 2 - 0.08; tr.position.y = 2.3; g.add(tr);
    const tr2 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 1.2, 6), matTronco); tr2.rotation.z = Math.PI / 2 + 0.15; tr2.position.y = 1.75; g.add(tr2);
    const ms = []; for (let i = 0; i < 7; i++) { const m = muneca(i === 3, 0.1 + rnd() * 0.3); m.position.set(-0.8 + i * 0.27, i % 2 ? 2.28 : 1.73 + (i - 3) * 0.02, 0); if (i % 2 === 0 && Math.abs(i - 3) > 2) m.position.y = 2.28; g.add(m); ms.push(m); }
    g.userData.ms = ms; return g; });
  const flotante = muneca(false, 0); isla.add(flotante); flotante.visible = false;
  const costal = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), fis({ color: '#8a7450', roughness: 1 })); costal.scale.set(1, 1.2, 0.8); scene.add(costal); costal.visible = false;
  // cañas de pescar
  const cana = (L) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.018, L, 6), fis({ color: '#a08050' })); c.position.y = L / 2; g.add(c);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 1.6, 3), mHilo); h.position.set(0, L - 0.8, 0); g.add(h); g.userData.hilo = h; return g; };
  const cana1 = cana(2.2), cana2 = cana(2.2); scene.add(cana1, cana2); cana1.visible = cana2.visible = false;
  const sombreroAgua = new THREE.Group(); isla.add(sombreroAgua); sombreroAgua.visible = false;
  { const m = fis({ color: '#d8c088', roughness: 0.85 }); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.45, 0.012, 32), m); sombreroAgua.add(a);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.23, 0.14, 24), m); c.position.y = 0.07; sombreroAgua.add(c); }
  // trajinera
  const traj = new THREE.Group(); scene.add(traj); traj.visible = false;
  { const casco = new THREE.Mesh(new THREE.BoxGeometry(6, 0.5, 1.8), fis({ color: '#2a6a3a', roughness: 0.6, clearcoat: 0.4 })); casco.position.y = 0.2; traj.add(casco);
    const borde = new THREE.Mesh(new THREE.BoxGeometry(6.05, 0.1, 1.85), fis({ color: '#e8c040', roughness: 0.5 })); borde.position.y = 0.48; traj.add(borde);
    const pisoT = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.04, 1.6), matMadera); pisoT.position.y = 0.45; traj.add(pisoT);
    for (const x of [-1.5, 0, 1.5]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 1.4), fis({ color: '#c84a3a' })); b.position.set(x, 0.65, 0); traj.add(b); }
    const arco = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 1.9), fis({ map: lienzo(256, 128, (c, w, h) => { const cs = ['#e83a5a', '#f2c230', '#3a8ae8', '#2fae4a', '#e87a2a']; for (let i = 0; i < 5; i++) { c.fillStyle = cs[i]; c.fillRect(0, i * h / 5, w, h / 5); }
      c.fillStyle = '#fff'; c.font = 'bold 46px serif'; c.textAlign = 'center'; c.fillText('LUPITA', w / 2, h / 2 + 16); }) }));
    arco.position.set(2.9, 1.3, 0); traj.add(arco);
    for (const s of [-1, 1]) { const po = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8), fis({ color: '#e8c040' })); po.position.set(2.9, 0.95, s * 0.88); traj.add(po); }
    const farolT = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffc870' })); farolT.position.set(2.75, 1.05, 0); traj.add(farolT);
    const luzT = new THREE.PointLight('#ffb060', 3, 6, 1.8); luzT.position.set(2.5, 1.2, 0); traj.add(luzT); }
  const pertiga = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 4.2, 6), fis({ color: '#8a6a40' })); scene.add(pertiga); pertiga.visible = false;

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
  const susurro = (txt, a) => `<div style="position:absolute;left:0;right:0;top:40%;text-align:center;font-family:Mar;font-size:${k3 * 58}px;color:rgba(220,230,255,${a});text-shadow:0 0 20px rgba(150,180,255,${a})">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(X0 + x, y, Z0 + z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, 1.0).add(new THREE.Vector3(0.3, 0.5, 0)); llave.intensity = 2.6; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  const C = (x, y, z) => cam.position.set(X0 + x, y, Z0 + z);
  const L = (x, y, z) => cam.lookAt(X0 + x, y, Z0 + z);
  const brazosAbajo = (p) => p.brazos.forEach((b, j) => b.rotation.set(0, 0, (j ? 1 : -1) * 0.25));
  const verMunecas = (frac, t, viento = 1, gira = 0) => { const n = Math.round(munecas.length * frac);
    racimos.forEach(r => { r.visible = frac >= 0.3; r.userData.ms.forEach(m => { m.rotation.z = Math.sin(t * 0.9 * viento + m.userData.ph) * 0.08 * viento; }); });
    munecas.forEach((m, i) => { m.visible = i < n; if (!m.visible) return; const u = m.userData;
      m.rotation.z = Math.sin(t * 0.9 * viento + u.ph) * 0.07 * viento; m.rotation.x = Math.sin(t * 0.7 * viento + u.ph * 2) * 0.05 * viento;
      u.cab.rotation.y = gira ? Math.sin(Math.min(1, gira) * 1.4) * (u.ph > 3.14 ? 1 : -1) * 0.9 : Math.sin(t * 0.5 + u.ph) * 0.1; }); };
  const sentado = (p) => { p.brazos.forEach(b => b.rotation.x = -0.9); };

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; luzFarol.intensity = 0; luzCabana.intensity = 0; rellenoI.intensity = 1.6;
    dorm.visible = false; sala.visible = false; luzPasillo.intensity = 0;
    todos.forEach(p => { brazosAbajo(p); p.g.visible = false; }); farol.visible = false;
    primera.visible = false; flotante.visible = false; costal.visible = false; cana1.visible = cana2.visible = false; sombreroAgua.visible = false; traj.visible = false; pertiga.visible = false;
    ondas.forEach(o => o.visible = false); cabana.userData.puerta.material.color.set('#2a1406'); cabana.userData.ventana.material.color.set('#1a1006');
    nieblas.forEach(m => { m.position.x = ((m.userData.x0 + 15 + t * m.userData.v) % 30) - 15; });
    verMunecas(sh.cant ?? 1, t, sh.viento ?? 1, 0);
    const luzCasa = () => { cabana.userData.puerta.material.color.set('#ffb35c'); cabana.userData.ventana.material.color.set('#ffc070'); luzCabana.intensity = 5 + Math.sin(t * 13) * 0.6; };
    const trajinera = (x, z, ry, conRemero = true) => { traj.visible = true; traj.position.set(X0 + x, 0.02 + Math.sin(t * 1.3) * 0.02, Z0 + z); traj.rotation.set(Math.sin(t * 1.1) * 0.01, ry, 0);
      if (conRemero) { remero.g.visible = true; const b = new THREE.Vector3(-2.6, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); remero.g.position.set(X0 + x + b.x, 2.07, Z0 + z + b.z); remero.g.rotation.set(0, ry + Math.PI / 2, 0);
        remero.brazos.forEach(br => br.rotation.x = -1.2); pertiga.visible = true; pertiga.position.set(remero.g.position.x + 0.3 * Math.cos(ry), 1.6, remero.g.position.z + 0.35); pertiga.rotation.set(0.35 + Math.sin(t) * 0.1, 0, 0.2); } };
    switch (sh.n) {
      case 'gancho': case 'final': case 'isla_noche': case 'isla_crece': {
        if (sh.n === 'isla_crece') verMunecas(0.15 + 0.85 * k, t);
        if (sh.n === 'gancho') { cam.fov = vert ? 52 : 42; C(-1 + k * 1.5, 1.3 + k * 0.3, 11 - k * 3.5); L(0.5, 1.9, 0); }
        else if (sh.n === 'final') { cam.fov = vert ? 54 : 42; C(1.5 - k * 1, 1.0 + k * 1.8, 10 + k * 8); L(0, 2.0, -2); }
        else if (sh.n === 'isla_crece') { cam.fov = vert ? 50 : 40; C(-4 + k * 3, 2.2, 9.5 - k * 1.5); L(0.5, 1.8, -1); }
        else { luzCasa(); cam.fov = vert ? 50 : 40; C(4 - k * 2, 1.0, 11); L(0, 2.0, -2); }
        break; }
      case 'munecas': case 'munecas2': case 'munecas_giran': case 'viento': {
        const gira = sh.n === 'munecas_giran' || sh.gira ? Math.max(0, (ti - 0.8) * 1.2) : 0;
        verMunecas(sh.cant ?? 1, t, sh.n === 'viento' ? 3.5 : 1, gira);
        const rc = racimos[(sh.v + Math.floor(sh.t_ini)) % 2], P = rc.position, cy = ISY + 1.85, dx = [0, -0.4, 0.4][sh.v % 3];
        cam.fov = vert ? 46 : 36; C(P.x + dx + k * 0.25, cy + 0.1, P.z + 2.3 - k * 0.5); L(P.x + dx * 0.5, cy, P.z);
        llave.intensity = 2.0; llave.position.set(X0 + P.x + 0.5, cy + 0.6, Z0 + P.z + 1.2);
        rc.userData.ms.forEach((m, i) => { m.userData.cab.rotation.y = gira ? Math.sin(Math.min(1, gira) * 1.4) * (i % 2 ? 1 : -1) * 0.8 : 0; });
        break; }
      case 'canales': { cam.fov = vert ? 54 : 44; trajinera(-7 + k * 2.5, 9, 0.1, true); C(-14 + k * 3, 3.0, 20); L(-3, 1.2, 4); break; }
      case 'julian_llega': case 'cosecha': case 'basura': case 'cuelga2': { mostrar(julian); const anda = sh.n === 'julian_llega' || sh.n === 'basura';
        const x = anda ? -3 + k * 3.5 : -0.3, z = anda ? 0.9 : 1.2;
        pon(julian, x, 1.62 + ISY + (anda ? Math.abs(Math.sin(t * 6)) * 0.03 : 0), z, anda ? 1.3 : -0.6);
        expre(julian, t, 0, { miedo: sh.n === 'julian_llega' ? 0.1 : 0.6, mirar: [0, sh.n === 'cosecha' ? -0.4 : 0] });
        if (anda) julian.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 6 + j * 3.14) * 0.4);
        if (sh.n === 'basura') { costal.visible = true; costal.position.copy(julian.g.position).add(new THREE.Vector3(-0.3, -0.1, -0.15)); julian.brazos[0].rotation.x = -2.9; verMunecas(0.05 + k * 0.25, t); }
        if (sh.n === 'cuelga2') { julian.brazos[1].rotation.set(-2.5, 0, 0.2); julian.g.rotation.y = -2.2; verMunecas(0.35 + k * 0.15, t); }
        cam.fov = vert ? 46 : 36; const jp = julian.g.position;
        if (sh.n === 'cuelga2') { C(jp.x - X0 + 1.4, 1.9, jp.z - Z0 + 2.4); L(jp.x - X0 - 0.2, 1.8, jp.z - Z0); }
        else { C(jp.x - X0 + 1.2, 2.3, jp.z - Z0 + 3.6); L(jp.x - X0, 1.5, jp.z - Z0); }
        break; }
      case 'julian_cara': case 'grito': case 'voz': case 'julian_mira': case 'cuelga': case 'julian_habla': case 'julian_quien': case 'julian_llaman': {
        mostrar(julian); const noche = ['voz', 'julian_quien'].includes(sh.n); const pesca = ['julian_mira', 'julian_llaman'].includes(sh.n);
        if (pesca) { pon(julian, -0.6, 1.0 + ISY, 3.95, 0.15); sentado(julian); }
        else if (sh.n === 'cuelga' || sh.n === 'julian_habla') { pon(julian, 1.6, 1.62 + ISY, 2.4, -0.5); primera.visible = true; }
        else pon(julian, 0.2, 1.62 + ISY, 3.85, noche ? 0.3 : 0.05);
        const miedo = { julian_cara: 0.1, grito: 1, voz: 1, julian_mira: 0.4, cuelga: 0.5, julian_habla: 0.7, julian_quien: 1, julian_llaman: 0.2 }[sh.n];
        const mir = sh.n === 'voz' ? [Math.sin(t * 1.4) * 0.8, 0.05] : pesca ? [0.1, -0.5] : sh.n === 'grito' ? [0.2, -0.4] : [0.3, 0];
        expre(julian, t, 0, { miedo, mirar: mir, spk: ['julian_habla', 'julian_quien', 'julian_llaman'].includes(sh.n) ? 'J' : null });
        if (sh.n === 'grito') julian.abrir(0.55);
        if (noche) { farol.visible = true; luzFarol.intensity = 4 + Math.sin(t * 17) * 0.5; julian.brazos[1].rotation.set(-0.9, 0, 0.15); }
        if (sh.n === 'cuelga') { julian.brazos[1].rotation.set(-2.4, 0, 0.3); julian.g.rotation.y = -0.2; cam.fov = vert ? 42 : 34; C(2.4, 1.95, 5.4); L(1.4, 1.9, 2.0); llave.intensity = 2; llave.position.set(X0 + 1.2, 2.6, Z0 + 3.6); break; }
        caraCam(julian, 2.3, 0.35, 30, 0.05, -0.08); break; }
      case 'lirios': case 'agua': case 'canal_noche': case 'agua_sirenas': { const ox = 0.3, oz = 5.2;
        if (sh.n === 'lirios') { mostrar(julian); pon(julian, 0.2, 1.62 + ISY, 3.6, 0.1); expre(julian, t, 0, { miedo: 0.5, mirar: [0, -0.6] }); cam.fov = vert ? 46 : 36; C(0.8, 0.35, 8.5 - k * 0.6); L(0.2, 1.4, 3.6); }
        else if (sh.n === 'canal_noche') { cam.fov = vert ? 48 : 38; C(-2 + k * 1.5, 0.5, 12); L(1.5, 1.4, -2); }
        else { ondear(ox, oz, t); cam.fov = vert ? 44 : 34; C(ox + 1.2 - k * 0.4, 0.7, oz + 3.2); L(ox, 0.1, oz); }
        if (sh.n === 'agua_sirenas') { llave.intensity = 2.5 + Math.sin(t * 2) * 1.2; llave.color.set('#6ad0c0'); llave.position.set(X0 + ox, 0.2, Z0 + oz); extra = susurro('…ven…', 0.25 + 0.25 * Math.sin(t * 2)); } else llave.color.set('#bcd0ff');
        if (sh.n === 'canal_noche' || sh.n === 'agua') luzCasa();
        break; }
      case 'muneca_agua': { flotante.visible = true; flotante.position.set(0.3 + Math.sin(t * 0.3) * 0.2, 0.05 + Math.sin(t * 1.5) * 0.01, 5.0); flotante.rotation.set(-Math.PI / 2 + 0.2, 0, Math.sin(t * 0.5) * 0.2);
        ondear(flotante.position.x, 5.0, t * 0.5); cam.fov = vert ? 36 : 28; C(0.9, 0.75, 6.4 - k * 0.3); L(0.3, 0.05, 5.0); llave.intensity = 1.5; llave.position.set(X0 + 0.6, 1.0, Z0 + 5.8); break; }
      case 'noche': case 'pasos': { luzCasa();
        if (sh.n === 'noche') { mostrar(julian); pon(julian, 2.0, 1.62 + ISY, -1.2, 0.2); expre(julian, t, 0, { miedo: 0.7, mirar: [Math.sin(t) * 0.5, 0] }); farol.visible = true; luzFarol.intensity = 4; julian.brazos[1].rotation.set(-0.9, 0, 0.15);
          cam.fov = vert ? 46 : 36; C(2.9 + k * 0.3, 1.6, 3.6); L(2.0, 1.5, -1.2); }
        else { primera.visible = true; cam.fov = vert ? 44 : 34; C(0.9 + k * 0.4, 1.3, 3.8 - k * 0.4); L(1.6, 1.7, 1.6); llave.intensity = 1.2; llave.position.set(X0 + 1.4, 2.2, Z0 + 3.0); if (ti % 1.5 < 0.12) cam.position.y += 0.01; }
        break; }
      case 'trajinera': case 'turistas': { const hoy = sh.n === 'turistas';
        trajinera(hoy ? 4 - k * 3 : 2 - k * 4, hoy ? 6.2 : 8.5, Math.PI, true);
        if (hoy) { mostrar(remero, turista, turista2); remero.g.visible = true;
          const tp = traj.position; turista.g.position.set(tp.x + 0.6, 1.45, tp.z + 0.1); turista.g.rotation.set(0, Math.PI - 0.3, 0); turista2.g.position.set(tp.x - 0.9, 1.45, tp.z); turista2.g.rotation.set(0, Math.PI - 0.5, 0);
          [turista, turista2].forEach((p, i) => { expre(p, t, 0, { miedo: 0.5, mirar: [0.2, 0.1], fase: i }); p.brazos[1].rotation.x = -1.4; }); }
        expre(remero, t, 0, { miedo: 0.3, mirar: [0.4, 0] });
        cam.fov = vert ? 50 : 40; C(hoy ? 3 : -3 + k * 2, hoy ? 2.4 : 3.5, hoy ? 14 : 23); L(traj.position.x - X0, 1.2, traj.position.z - Z0); break; }
      case 'turista_pregunta': case 'remero_habla': { trajinera(1, 7.5, Math.PI, true); const tp = traj.position;
        turista.g.visible = true; turista.g.position.set(tp.x + 0.8, 1.45, tp.z + 0.1); turista.g.rotation.set(0, -Math.PI / 2 - 0.4, 0);
        expre(turista, t, 0, { miedo: 0.5, mirar: [-0.3, 0.05], spk: 'T' }); expre(remero, t, 0, { miedo: 0.2, mirar: [0.3, 0], spk: 'R' }); remero.enojo(0.3);
        if (sh.n === 'turista_pregunta') caraCam(turista, 1.85, 0.35, 30); else caraCam(remero, 2.3, -0.35, 30, 0.05, -0.08);
        break; }
      case 'pesca': { mostrar(julian, anast); pon(julian, -0.6, 1.0 + ISY, 3.95, 0.15); pon(anast, 0.6, 1.0 + ISY, 3.95, -0.15); sentado(julian); sentado(anast);
        expre(julian, t, 0, { miedo: 0.1, mirar: [0, -0.3] }); julian.abrir(0.1 + Math.abs(Math.sin(t * 3)) * 0.15); expre(anast, t, 0, { miedo: 0.1, mirar: [-0.4, 0], fase: 1 });
        cana1.visible = cana2.visible = true; cana1.position.set(X0 - 0.35, ISY + 0.7, Z0 + 4.1); cana1.rotation.set(0.9, 0, 0); cana2.position.set(X0 + 0.85, ISY + 0.7, Z0 + 4.1); cana2.rotation.set(0.9, 0, 0);
        cam.fov = vert ? 46 : 36; C(0.4 - k * 0.3, 1.5, 8.6); L(0, 1.2, 3.95); break; }
      case 'anastasio_habla': case 'anastasio_miedo': { mostrar(anast); const sent = sh.n === 'anastasio_habla';
        pon(anast, sent ? 0.6 : 0.4, (sent ? 1.0 : 1.62) + ISY, sent ? 3.95 : 3.9, sent ? -0.6 : 0.1); if (sent) sentado(anast);
        expre(anast, t, 0, { miedo: sent ? 0.6 : 1, mirar: sent ? [-0.5, 0] : [0, -0.4], spk: sent ? 'A' : null }); if (!sent) { anast.abrir(0.5); ondear(0.3, 5.2, t); }
        caraCam(anast, 1.85, 0.35, 30); break; }
      case 'vacio': case 'sombrero': {
        cana1.visible = true; cana1.position.set(X0 - 0.35, ISY + 0.05, Z0 + 4.1); cana1.rotation.set(Math.PI / 2 - 0.05, 0.3, 0);
        if (sh.n === 'vacio') { mostrar(anast); pon(anast, -3.0 + k * 2.5, 1.62 + ISY + Math.abs(Math.sin(t * 6)) * 0.03, 3.9, 1.57); expre(anast, t, 0, { miedo: 0.3 + k * 0.7, mirar: [0, -0.2] }); anast.brazos.forEach((b, j) => b.rotation.x = Math.sin(t * 6 + j * 3.14) * 0.4);
          cam.fov = vert ? 46 : 36; const ax = anast.g.position.x - X0; C(ax + 1.6, 1.5, 8.2); L(ax + 0.3, 1.3, 3.9); }
        else { sombreroAgua.visible = true; sombreroAgua.position.set(0.3, 0.04 + Math.sin(t * 1.4) * 0.01, 5.0); sombreroAgua.rotation.set(0.08, t * 0.1, 0.05); ondear(0.3, 5.0, t * 0.6);
          cam.fov = vert ? 40 : 32; C(-1.3, 1.6, 3.2); L(0.2, 0.1, 5.0); }
        break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.78; else if (sh.v % 3 === 2) { cam.fov *= 0.88; cam.position.y += 0.15; cam.position.x += 0.25; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
