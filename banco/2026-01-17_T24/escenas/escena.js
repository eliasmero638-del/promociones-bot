// Ridmer · terror estilo animado
export async function montar({ THREE, W, H, renderer, scene, cam, texto }) {
  const vert = H > W;
  renderer.toneMappingExposure = 1.15;
  const rnd = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })();
  const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fis = (o) => new THREE.MeshPhysicalMaterial(o);

  const DATOS = {"T": 304.39, "segs": [{"spk": "N", "t0": 0.3, "dur": 114.23, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.03], [1.09, 1.485], [1.545, 1.765], [1.825, 2.055], [2.115, 2.455], [2.515, 2.745], [2.805, 3.255], [3.465, 3.75], [3.81, 4.095], [4.155, 4.825], [5.235, 5.455], [5.515, 5.745], [5.805, 6.365], [6.425, 6.655], [6.715, 7.165], [7.225, 7.455], [7.515, 7.745], [7.805, 8.255], [8.315, 8.82], [9.23, 9.57], [9.63, 9.86], [9.92, 10.15], [10.21, 10.495], [10.555, 11.06], [11.12, 11.79], [12.2, 12.43], [12.49, 12.995], [13.055, 13.34], [13.4, 14.07], [14.13, 14.36], [14.42, 14.705], [14.765, 15.49], [15.55, 16.11], [16.17, 16.39], [16.45, 16.68], [16.74, 17.245], [17.305, 17.535], [17.595, 18.045], [18.105, 18.5], [18.56, 19.065], [19.125, 19.355], [19.415, 19.81], [19.87, 20.1], [20.16, 20.555], [20.965, 21.69], [21.9, 22.57], [22.63, 22.86], [22.92, 23.425], [23.835, 24.065], [24.125, 24.355], [24.415, 24.645], [24.705, 25.1], [25.16, 25.39], [25.45, 25.845], [26.055, 26.285], [26.345, 26.96], [27.02, 27.25], [27.31, 27.87], [27.93, 28.15], [28.21, 28.715], [28.775, 29.005], [29.065, 29.57], [29.63, 29.915], [29.975, 30.37], [30.43, 31.1], [31.16, 31.61], [31.67, 32.23], [32.64, 32.98], [33.04, 33.27], [33.33, 33.67], [33.73, 34.235], [34.445, 34.84], [34.9, 35.13], [35.19, 35.75], [35.81, 36.37], [36.43, 36.65], [36.71, 37.655], [38.065, 38.57], [38.63, 39.19], [39.4, 39.74], [39.8, 40.525], [40.735, 41.295], [41.355, 42.08], [42.14, 42.37], [42.43, 42.88], [42.94, 43.39], [43.45, 43.68], [43.74, 44.135], [44.195, 44.415], [44.475, 45.145], [45.555, 45.775], [45.835, 46.285], [46.345, 46.905], [46.965, 47.36], [47.42, 47.705], [47.765, 48.545], [48.955, 49.295], [49.355, 49.75], [49.81, 50.315], [50.375, 50.77], [50.83, 51.06], [51.12, 51.625], [52.035, 52.255], [52.315, 52.6], [52.66, 53.22], [53.28, 53.51], [53.57, 53.8], [53.86, 54.31], [54.37, 54.985], [55.045, 55.265], [55.325, 55.83], [55.89, 56.12], [56.18, 56.74], [57.15, 57.49], [57.55, 57.89], [57.95, 58.565], [58.625, 59.295], [59.355, 59.585], [59.645, 59.875], [59.935, 60.66], [60.72, 61.17], [61.23, 61.735], [61.945, 62.175], [62.235, 62.74], [63.15, 63.49], [63.55, 63.78], [63.84, 64.235], [64.295, 64.635], [64.695, 65.035], [65.095, 65.38], [65.44, 65.835], [65.895, 66.29], [66.35, 66.8], [67.01, 67.295], [67.355, 67.575], [67.635, 68.305], [68.365, 68.585], [68.645, 68.875], [68.935, 69.495], [69.555, 69.775], [69.835, 70.12], [70.18, 70.74], [70.8, 71.085], [71.145, 71.595], [71.655, 72.105], [72.165, 72.67], [72.73, 73.015], [73.075, 73.635], [74.045, 74.44], [74.5, 74.785], [74.845, 75.13], [75.19, 75.42], [75.48, 75.875], [76.285, 76.735], [76.795, 77.025], [77.085, 77.7], [77.76, 78.43], [78.84, 79.18], [79.24, 79.635], [79.695, 79.925], [79.985, 80.545], [80.605, 80.945], [81.005, 81.29], [81.35, 81.58], [81.64, 81.98], [82.04, 82.545], [82.955, 83.185], [83.245, 83.75], [83.81, 84.095], [84.155, 84.385], [84.445, 84.95], [85.01, 85.24], [85.3, 85.64], [85.7, 86.315], [86.375, 86.77], [87.18, 87.575], [87.635, 87.865], [87.925, 88.43], [88.64, 89.2], [89.26, 89.82], [89.88, 90.275], [90.335, 90.565], [90.625, 90.855], [90.915, 91.475], [91.535, 91.765], [91.825, 92.55], [92.96, 93.245], [93.305, 93.7], [93.76, 94.155], [94.215, 94.445], [94.505, 94.9], [94.96, 95.19], [95.25, 95.755], [95.815, 96.045], [96.105, 96.555], [96.965, 97.47], [97.53, 97.76], [97.82, 98.27], [98.33, 98.835], [99.045, 99.66], [99.72, 100.17], [100.23, 100.57], [100.63, 100.86], [100.92, 101.315], [101.375, 101.605], [101.665, 102.005], [102.065, 102.46], [102.87, 103.21], [103.27, 103.61], [103.67, 103.955], [104.015, 104.355], [104.415, 104.975], [105.185, 105.91], [106.32, 106.55], [106.61, 107.225], [107.285, 107.515], [107.575, 107.915], [107.975, 108.26], [108.32, 108.55], [108.61, 109.115], [109.525, 110.195], [110.255, 110.485], [110.545, 110.775], [110.835, 111.395], [111.805, 112.145], [112.205, 112.765], [112.825, 113.44], [113.5, 113.72], [113.78, 114.23]]}, {"spk": "T", "t0": 114.94, "dur": 3.31, "words": [[0.0, 0.23], [0.29, 0.63], [0.69, 1.03], [1.09, 1.43], [1.49, 1.94], [2.35, 2.745], [2.805, 3.31]]}, {"spk": "N", "t0": 118.66, "dur": 5.545, "words": [[0.0, 0.34], [0.4, 0.63], [0.69, 1.305], [1.715, 1.935], [1.995, 2.555], [2.615, 2.955], [3.015, 3.685], [3.895, 4.18], [4.24, 4.47], [4.53, 4.815], [4.875, 5.545]]}, {"spk": "M", "t0": 124.415, "dur": 1.305, "words": [[0.0, 0.285], [0.345, 0.74], [0.8, 1.305]]}, {"spk": "N", "t0": 126.13, "dur": 29.77, "words": [[0.0, 0.23], [0.29, 0.795], [0.855, 1.085], [1.145, 1.43], [1.49, 1.94], [2.0, 2.34], [2.4, 3.18], [3.59, 3.82], [3.88, 4.385], [4.445, 4.675], [4.735, 5.13], [5.19, 5.64], [5.7, 6.15], [6.56, 6.955], [7.015, 7.41], [7.47, 7.975], [8.035, 8.265], [8.325, 8.83], [9.24, 9.635], [9.695, 9.925], [9.985, 10.38], [10.44, 10.945], [11.355, 11.575], [11.635, 11.865], [11.925, 12.54], [12.6, 13.05], [13.11, 13.78], [14.19, 14.42], [14.48, 14.985], [15.045, 15.715], [15.775, 16.005], [16.065, 16.295], [16.355, 16.585], [16.645, 17.26], [17.32, 17.55], [17.61, 17.95], [18.01, 18.57], [18.63, 19.025], [19.435, 19.83], [19.89, 20.34], [20.55, 20.78], [20.84, 21.4], [21.46, 21.69], [21.75, 22.09], [22.15, 22.6], [22.66, 23.0], [23.06, 23.455], [23.515, 23.735], [23.795, 24.025], [24.085, 24.48], [24.89, 25.12], [25.18, 25.575], [25.635, 26.03], [26.44, 26.78], [26.84, 27.4], [27.46, 27.855], [27.915, 28.53], [28.74, 29.025], [29.085, 29.315], [29.375, 29.77]]}, {"spk": "S", "t0": 156.31, "dur": 1.485, "words": [[0.0, 0.23], [0.29, 0.685], [0.745, 0.975], [1.035, 1.485]]}, {"spk": "J", "t0": 158.205, "dur": 1.005, "words": [[0.0, 0.22], [0.28, 1.005]]}, {"spk": "N", "t0": 159.62, "dur": 143.275, "words": [[0.0, 0.67], [0.73, 0.96], [1.02, 1.305], [1.365, 1.815], [1.875, 2.27], [2.33, 2.56], [2.62, 3.125], [3.535, 3.765], [3.825, 4.11], [4.17, 4.455], [4.515, 5.075], [5.285, 5.57], [5.63, 6.025], [6.085, 6.315], [6.375, 6.77], [6.83, 7.115], [7.175, 7.57], [7.63, 8.135], [8.195, 8.425], [8.485, 8.715], [8.775, 9.115], [9.525, 9.92], [9.98, 10.43], [10.49, 10.94], [11.0, 11.34], [11.4, 11.63], [11.69, 12.03], [12.09, 12.32], [12.38, 12.885], [12.945, 13.23], [13.29, 13.74], [14.15, 14.38], [14.44, 14.945], [15.005, 15.455], [15.515, 15.91], [15.97, 16.365], [16.775, 17.225], [17.285, 17.68], [17.74, 17.96], [18.02, 18.25], [18.31, 18.595], [18.655, 19.105], [19.165, 19.505], [19.565, 20.07], [20.28, 20.51], [20.57, 20.965], [21.025, 21.475], [21.885, 22.115], [22.175, 22.46], [22.52, 23.025], [23.085, 23.315], [23.375, 23.605], [23.665, 23.895], [23.955, 24.24], [24.3, 24.915], [25.325, 25.555], [25.615, 25.955], [26.015, 26.245], [26.305, 26.92], [27.33, 27.725], [27.785, 28.18], [28.39, 28.895], [28.955, 29.185], [29.245, 29.53], [29.59, 29.985], [30.045, 30.44], [30.5, 30.785], [30.845, 31.295], [31.705, 31.935], [31.995, 32.555], [32.615, 32.9], [32.96, 33.52], [33.73, 34.07], [34.13, 34.415], [34.475, 35.09], [35.3, 35.64], [35.7, 36.095], [36.155, 36.715], [36.775, 36.995], [37.055, 37.285], [37.345, 37.85], [37.91, 38.195], [38.255, 38.485], [38.545, 38.885], [38.945, 39.395], [39.455, 39.675], [39.735, 40.13], [40.54, 40.76], [40.82, 41.215], [41.275, 41.615], [41.675, 42.015], [42.425, 42.82], [42.88, 43.33], [43.39, 44.005], [44.065, 44.295], [44.355, 45.025], [45.435, 45.775], [45.835, 46.23], [46.29, 46.63], [46.69, 47.305], [47.365, 47.595], [47.655, 48.16], [48.57, 49.075], [49.135, 49.365], [49.425, 50.04], [50.1, 50.32], [50.38, 50.61], [50.67, 51.34], [51.4, 51.685], [51.745, 52.36], [52.42, 52.65], [52.71, 53.27], [53.48, 53.93], [53.99, 54.605], [54.665, 54.95], [55.01, 55.405], [55.465, 55.86], [55.92, 56.315], [56.725, 57.065], [57.125, 57.465], [57.525, 57.865], [57.925, 58.485], [58.895, 59.235], [59.295, 59.69], [59.75, 60.035], [60.095, 60.71], [60.77, 61.33], [61.39, 61.95], [62.36, 62.59], [62.65, 62.99], [63.05, 63.335], [63.395, 63.68], [63.74, 63.97], [64.03, 64.37], [64.43, 64.825], [64.885, 65.17], [65.23, 65.57], [65.63, 65.86], [65.92, 66.37], [66.43, 66.99], [67.2, 67.43], [67.49, 67.885], [67.945, 68.34], [68.4, 68.795], [68.855, 69.36], [69.42, 69.815], [69.875, 70.27], [70.33, 70.615], [70.675, 70.96], [71.02, 71.25], [71.31, 71.595], [71.655, 71.885], [71.945, 72.45], [72.51, 72.73], [72.79, 73.24], [73.65, 73.88], [73.94, 74.5], [74.56, 74.955], [75.015, 75.245], [75.305, 75.535], [75.595, 75.99], [76.05, 76.555], [76.615, 76.835], [76.895, 77.18], [77.24, 77.47], [77.53, 77.98], [78.04, 78.27], [78.33, 78.78], [79.19, 79.41], [79.47, 79.7], [79.76, 80.045], [80.105, 80.335], [80.395, 80.845], [81.255, 81.485], [81.545, 81.885], [81.945, 82.175], [82.235, 82.63], [82.69, 82.975], [83.035, 83.54], [83.6, 83.83], [83.89, 84.34], [84.55, 85.11], [85.32, 85.88], [85.94, 86.16], [86.22, 86.78], [86.84, 87.4], [87.46, 88.075], [88.135, 88.75], [88.81, 89.315], [89.375, 89.66], [89.72, 90.28], [90.69, 91.03], [91.09, 91.375], [91.435, 92.215], [92.625, 93.02], [93.08, 93.475], [93.685, 93.915], [93.975, 94.645], [94.705, 94.935], [94.995, 95.72], [95.93, 96.27], [96.33, 96.615], [96.675, 97.07], [97.13, 97.855], [97.915, 98.365], [98.425, 98.71], [98.77, 99.055], [99.115, 99.785], [99.845, 100.295], [100.355, 100.64], [100.7, 101.15], [101.21, 101.43], [101.49, 101.72], [101.78, 102.34], [102.4, 102.905], [102.965, 103.185], [103.245, 103.585], [103.645, 104.205], [104.615, 104.9], [104.96, 105.795], [105.855, 106.085], [106.145, 106.54], [106.6, 106.995], [107.055, 107.395], [107.605, 108.11], [108.17, 108.4], [108.46, 108.745], [108.805, 109.31], [109.37, 109.875], [110.085, 110.37], [110.43, 110.65], [110.71, 111.27], [111.33, 111.55], [111.61, 112.115], [112.175, 112.46], [112.52, 112.75], [112.81, 113.04], [113.1, 113.44], [113.5, 113.73], [113.79, 114.075], [114.135, 114.585], [114.995, 115.215], [115.275, 115.56], [115.62, 116.4], [116.46, 117.075], [117.135, 117.42], [117.48, 117.71], [117.77, 118.275], [118.335, 118.62], [118.68, 119.24], [119.3, 119.585], [119.645, 120.315], [120.375, 120.605], [120.665, 121.115], [121.175, 121.405], [121.465, 121.805], [121.865, 122.095], [122.155, 122.55], [122.61, 123.005], [123.065, 123.405], [123.465, 123.75], [123.81, 124.04], [124.1, 124.44], [124.5, 124.895], [125.305, 125.645], [125.705, 125.99], [126.05, 126.39], [126.45, 126.735], [126.795, 127.3], [127.36, 127.81], [127.87, 128.375], [128.435, 128.72], [128.78, 129.175], [129.585, 129.98], [130.04, 130.545], [130.605, 131.165], [131.225, 131.565], [131.625, 131.855], [131.915, 132.31], [132.37, 132.985], [133.395, 133.615], [133.675, 134.125], [134.185, 134.415], [134.475, 135.09], [135.15, 135.765], [135.825, 136.165], [136.225, 137.005], [137.415, 137.7], [137.76, 137.99], [138.05, 138.555], [138.615, 138.955], [139.015, 139.52], [139.93, 140.49], [140.55, 140.89], [140.95, 141.235], [141.295, 141.91], [141.97, 142.42], [142.48, 142.71], [142.77, 143.275]]}], "shots": [{"t": 0.0, "n": "mujer", "hora": "11:40 PM", "dur": 9.48, "v": 0, "t_ini": 0, "dur_tot": 9.48}, {"t": 4.74, "n": "mujer", "hora": "11:40 PM", "dur": 9.48, "v": 1, "t_ini": 0, "dur_tot": 9.48}, {"t": 9.48, "n": "periodico", "dur": 11.735, "v": 0, "t_ini": 9.48, "dur_tot": 11.735}, {"t": 15.348, "n": "periodico", "dur": 11.735, "v": 1, "t_ini": 9.48, "dur_tot": 11.735}, {"t": 21.215, "n": "ciudad", "cab": ["ISHINOMAKI, MIYAGI", "JAPÓN"], "dur": 2.87, "v": 0, "t_ini": 21.215, "dur_tot": 2.87}, {"t": 24.085, "n": "ola", "hora": "11 · 03 · 2011", "dur": 14.23, "v": 0, "t_ini": 24.085, "dur_tot": 14.23}, {"t": 28.828, "n": "ola", "hora": "11 · 03 · 2011", "dur": 14.23, "v": 1, "t_ini": 24.085, "dur_tot": 14.23}, {"t": 33.572, "n": "ola", "hora": "11 · 03 · 2011", "dur": 14.23, "v": 2, "t_ini": 24.085, "dur_tot": 14.23}, {"t": 38.315, "n": "ruinas", "dur": 7.49, "v": 0, "t_ini": 38.315, "dur_tot": 7.49}, {"t": 45.805, "n": "ruinas2", "dur": 3.4, "v": 0, "t_ini": 45.805, "dur_tot": 3.4}, {"t": 49.205, "n": "calle", "hora": "VERANO 2011", "dur": 3.08, "v": 0, "t_ini": 49.205, "dur_tot": 3.08}, {"t": 52.285, "n": "taxista_noche", "dur": 5.115, "v": 0, "t_ini": 52.285, "dur_tot": 5.115}, {"t": 57.4, "n": "kudo_uni", "cab": ["UNIVERSIDAD TOHOKU GAKUIN", "SENDAI, JAPÓN"], "dur": 9.86, "v": 0, "t_ini": 57.4, "dur_tot": 9.86}, {"t": 62.33, "n": "kudo_uni", "dur": 9.86, "v": 1, "t_ini": 57.4, "dur_tot": 9.86}, {"t": 67.26, "n": "entrevista", "dur": 7.035, "v": 0, "t_ini": 67.26, "dur_tot": 7.035}, {"t": 74.295, "n": "fila", "dur": 4.795, "v": 0, "t_ini": 74.295, "dur_tot": 4.795}, {"t": 79.09, "n": "kudo_cara", "dur": 4.115, "v": 0, "t_ini": 79.09, "dur_tot": 4.115}, {"t": 83.205, "n": "taxista1", "hora": "11:40 PM", "dur": 5.685, "v": 0, "t_ini": 83.205, "dur_tot": 5.685}, {"t": 88.89, "n": "estacion", "hora": "11:40 PM", "dur": 4.32, "v": 0, "t_ini": 88.89, "dur_tot": 4.32}, {"t": 93.21, "n": "sube", "hora": "11:40 PM", "dur": 4.005, "v": 0, "t_ini": 93.21, "dur_tot": 4.005}, {"t": 97.215, "n": "mujer", "hora": "11:40 PM", "dur": 5.905, "v": 0, "t_ini": 97.215, "dur_tot": 5.905}, {"t": 103.12, "n": "espejo", "hora": "11:42 PM", "dur": 3.45, "v": 0, "t_ini": 103.12, "dur_tot": 3.45}, {"t": 106.57, "n": "conductor", "hora": "11:42 PM", "dur": 3.205, "v": 0, "t_ini": 106.57, "dur_tot": 3.205}, {"t": 109.775, "n": "ruinas", "dur": 5.115, "v": 0, "t_ini": 109.775, "dur_tot": 5.115}, {"t": 114.89, "n": "conductor_habla", "hora": "11:43 PM", "dur": 3.72, "v": 0, "t_ini": 114.89, "dur_tot": 3.72}, {"t": 118.61, "n": "espejo", "hora": "11:43 PM", "dur": 1.715, "v": 0, "t_ini": 118.61, "dur_tot": 1.715}, {"t": 120.325, "n": "mujer", "hora": "11:43 PM", "dur": 4.04, "v": 0, "t_ini": 120.325, "dur_tot": 4.04}, {"t": 124.365, "n": "mujer_habla", "hora": "11:43 PM", "dur": 1.715, "v": 0, "t_ini": 124.365, "dur_tot": 1.715}, {"t": 126.08, "n": "giro", "hora": "11:43 PM", "dur": 3.59, "v": 0, "t_ini": 126.08, "dur_tot": 3.59}, {"t": 129.67, "n": "vacio", "hora": "11:43 PM", "dur": 2.97, "v": 0, "t_ini": 129.67, "dur_tot": 2.97}, {"t": 132.64, "n": "vacio2", "hora": "11:43 PM", "dur": 4.795, "v": 0, "t_ini": 132.64, "dur_tot": 4.795}, {"t": 137.435, "n": "taximetro", "hora": "11:44 PM", "dur": 2.835, "v": 0, "t_ini": 137.435, "dur_tot": 2.835}, {"t": 140.27, "n": "taxista2", "hora": "1:15 AM", "dur": 6.36, "v": 0, "t_ini": 140.27, "dur_tot": 6.36}, {"t": 146.63, "n": "joven", "hora": "1:15 AM", "dur": 5.89, "v": 0, "t_ini": 146.63, "dur_tot": 5.89}, {"t": 152.52, "n": "senala", "hora": "1:15 AM", "dur": 3.74, "v": 0, "t_ini": 152.52, "dur_tot": 3.74}, {"t": 156.26, "n": "taxista2_habla", "hora": "1:15 AM", "dur": 1.895, "v": 0, "t_ini": 156.26, "dur_tot": 1.895}, {"t": 158.155, "n": "joven_habla", "hora": "1:15 AM", "dur": 1.415, "v": 0, "t_ini": 158.155, "dur_tot": 1.415}, {"t": 159.57, "n": "colina", "cab": ["HIYORIYAMA", "ISHINOMAKI"], "dur": 3.535, "v": 0, "t_ini": 159.57, "dur_tot": 3.535}, {"t": 163.105, "n": "ola2", "hora": "11 · 03 · 2011", "dur": 10.615, "v": 0, "t_ini": 163.105, "dur_tot": 10.615}, {"t": 168.412, "n": "ola2", "hora": "11 · 03 · 2011", "dur": 10.615, "v": 1, "t_ini": 163.105, "dur_tot": 10.615}, {"t": 173.72, "n": "llega", "hora": "1:31 AM", "dur": 2.625, "v": 0, "t_ini": 173.72, "dur_tot": 2.625}, {"t": 176.345, "n": "vacio_j", "hora": "1:31 AM", "dur": 5.11, "v": 0, "t_ini": 176.345, "dur_tot": 5.11}, {"t": 181.455, "n": "taxista_noche", "dur": 5.445, "v": 0, "t_ini": 181.455, "dur_tot": 5.445}, {"t": 186.9, "n": "entrevista", "dur": 7.97, "v": 0, "t_ini": 186.9, "dur_tot": 7.97}, {"t": 190.885, "n": "entrevista", "dur": 7.97, "v": 1, "t_ini": 186.9, "dur_tot": 7.97}, {"t": 194.87, "n": "taxista2", "dur": 5.24, "v": 0, "t_ini": 194.87, "dur_tot": 5.24}, {"t": 200.11, "n": "taximetro", "dur": 8.03, "v": 0, "t_ini": 200.11, "dur_tot": 8.03}, {"t": 204.125, "n": "taximetro", "dur": 8.03, "v": 1, "t_ini": 200.11, "dur_tot": 8.03}, {"t": 208.14, "n": "registro", "dur": 8.155, "v": 0, "t_ini": 208.14, "dur_tot": 8.155}, {"t": 212.217, "n": "registro", "dur": 8.155, "v": 1, "t_ini": 208.14, "dur_tot": 8.155}, {"t": 216.295, "n": "kudo_uni", "dur": 2.17, "v": 0, "t_ini": 216.295, "dur_tot": 2.17}, {"t": 218.465, "n": "joven", "dur": 3.465, "v": 0, "t_ini": 218.465, "dur_tot": 3.465}, {"t": 221.93, "n": "interior", "dur": 11.29, "v": 0, "t_ini": 221.93, "dur_tot": 11.29}, {"t": 227.575, "n": "interior", "dur": 11.29, "v": 1, "t_ini": 221.93, "dur_tot": 11.29}, {"t": 233.22, "n": "periodico", "dur": 7.605, "v": 0, "t_ini": 233.22, "dur_tot": 7.605}, {"t": 237.023, "n": "periodico", "dur": 7.605, "v": 1, "t_ini": 233.22, "dur_tot": 7.605}, {"t": 240.825, "n": "costa_noche", "dur": 9.435, "v": 0, "t_ini": 240.825, "dur_tot": 9.435}, {"t": 245.542, "n": "costa_noche", "dur": 9.435, "v": 1, "t_ini": 240.825, "dur_tot": 9.435}, {"t": 250.26, "n": "hara", "cab": ["DR. KEIZO HARA", "PSIQUIATRA · ISHINOMAKI"], "dur": 13.925, "v": 0, "t_ini": 250.26, "dur_tot": 13.925}, {"t": 254.902, "n": "hara", "dur": 13.925, "v": 1, "t_ini": 250.26, "dur_tot": 13.925}, {"t": 259.543, "n": "hara", "dur": 13.925, "v": 2, "t_ini": 250.26, "dur_tot": 13.925}, {"t": 264.185, "n": "hara2", "dur": 10.38, "v": 0, "t_ini": 264.185, "dur_tot": 10.38}, {"t": 269.375, "n": "hara2", "dur": 10.38, "v": 1, "t_ini": 264.185, "dur_tot": 10.38}, {"t": 274.565, "n": "carretera", "dur": 10.31, "v": 0, "t_ini": 274.565, "dur_tot": 10.31}, {"t": 279.72, "n": "carretera", "dur": 10.31, "v": 1, "t_ini": 274.565, "dur_tot": 10.31}, {"t": 284.875, "n": "taximetro", "dur": 4.28, "v": 0, "t_ini": 284.875, "dur_tot": 4.28}, {"t": 289.155, "n": "fila", "dur": 7.83, "v": 0, "t_ini": 289.155, "dur_tot": 7.83}, {"t": 293.07, "n": "fila", "dur": 7.83, "v": 1, "t_ini": 289.155, "dur_tot": 7.83}, {"t": 296.985, "n": "vacio", "dur": 2.515, "v": 0, "t_ini": 296.985, "dur_tot": 2.515}, {"t": 299.5, "n": "final", "dur": 4.89, "v": 0, "t_ini": 299.5, "dur_tot": 4.89}], "subs": [{"t0": 0.3, "t1": 1.39, "txt": "UNA MUJER SE", "key": "MUJER"}, {"t0": 1.39, "t1": 2.415, "txt": "SUBIÓ A UN", "key": "SUBIÓ"}, {"t0": 2.415, "t1": 3.765, "txt": "TAXI EN JAPÓN,", "key": "JAPÓN"}, {"t0": 3.765, "t1": 5.535, "txt": "DIO UNA DIRECCIÓN…", "key": "DIRECCIÓN"}, {"t0": 5.535, "t1": 6.725, "txt": "Y LE PREGUNTÓ", "key": "PREGUNTÓ"}, {"t0": 6.725, "t1": 7.815, "txt": "AL CHOFER SI", "key": "CHOFER"}, {"t0": 7.815, "t1": 9.53, "txt": "YA ESTABA MUERTA.", "key": "ESTABA"}, {"t0": 9.53, "t1": 10.51, "txt": "ESTO NO ES", "key": ""}, {"t0": 10.51, "t1": 12.5, "txt": "UNA LEYENDA INVENTADA.", "key": "INVENTADA"}, {"t0": 12.5, "t1": 13.7, "txt": "LO RECOGIÓ UNA", "key": "RECOGIÓ"}, {"t0": 13.7, "t1": 15.065, "txt": "ESTUDIANTE DE UNA", "key": "ESTUDIANTE"}, {"t0": 15.065, "t1": 16.75, "txt": "UNIVERSIDAD JAPONESA Y", "key": "UNIVERSIDAD"}, {"t0": 16.75, "t1": 17.895, "txt": "LO PUBLICÓ EL", "key": "PUBLICÓ"}, {"t0": 17.895, "t1": 19.425, "txt": "DIARIO ASAHI SHIMBUN", "key": "SHIMBUN"}, {"t0": 19.425, "t1": 20.46, "txt": "EN ENERO DE", "key": "ENERO"}, {"t0": 20.46, "t1": 21.265, "txt": "2016.", "key": ""}, {"t0": 21.265, "t1": 22.2, "txt": "ISHINOMAKI,", "key": "ISHINOMAKI"}, {"t0": 22.2, "t1": 24.135, "txt": "PREFECTURA DE MIYAGI.", "key": "PREFECTURA"}, {"t0": 24.135, "t1": 25.005, "txt": "EL 11 DE", "key": ""}, {"t0": 25.005, "t1": 26.355, "txt": "MARZO DE 2011,", "key": "MARZO"}, {"t0": 26.355, "t1": 27.61, "txt": "UN TERREMOTO DE", "key": "TERREMOTO"}, {"t0": 27.61, "t1": 29.075, "txt": "MAGNITUD 9 LEVANTÓ", "key": "MAGNITUD"}, {"t0": 29.075, "t1": 30.275, "txt": "UN TSUNAMI QUE", "key": "TSUNAMI"}, {"t0": 30.275, "t1": 31.97, "txt": "ENTRÓ KILÓMETROS TIERRA", "key": "KILÓMETROS"}, {"t0": 31.97, "t1": 32.94, "txt": "ADENTRO.", "key": "ADENTRO"}, {"t0": 32.94, "t1": 34.03, "txt": "SOLO EN ESTA", "key": ""}, {"t0": 34.03, "t1": 34.745, "txt": "CIUDAD,", "key": "CIUDAD"}, {"t0": 34.745, "t1": 36.11, "txt": "MILES DE PERSONAS", "key": "PERSONAS"}, {"t0": 36.11, "t1": 38.365, "txt": "MURIERON O DESAPARECIERON.", "key": "DESAPARECIERON"}, {"t0": 38.365, "t1": 39.7, "txt": "BARRIOS ENTEROS,", "key": "BARRIOS"}, {"t0": 39.7, "t1": 41.035, "txt": "COMO MINAMIHAMA,", "key": "MINAMIHAMA"}, {"t0": 41.035, "t1": 42.73, "txt": "QUEDARON CONVERTIDOS EN", "key": "CONVERTIDOS"}, {"t0": 42.73, "t1": 44.04, "txt": "CAMPOS VACÍOS DE", "key": "CAMPOS"}, {"t0": 44.04, "t1": 45.855, "txt": "BARRO Y CIMIENTOS.", "key": "CIMIENTOS"}, {"t0": 45.855, "t1": 47.265, "txt": "A MUCHAS PERSONAS", "key": "PERSONAS"}, {"t0": 47.265, "t1": 49.255, "txt": "NUNCA LAS ENCONTRARON.", "key": "ENCONTRARON"}, {"t0": 49.255, "t1": 50.675, "txt": "UNOS MESES DESPUÉS", "key": "DESPUÉS"}, {"t0": 50.675, "t1": 52.335, "txt": "LLEGÓ EL VERANO.", "key": "VERANO"}, {"t0": 52.335, "t1": 53.58, "txt": "Y LOS TAXISTAS", "key": "TAXISTAS"}, {"t0": 53.58, "t1": 54.67, "txt": "DE LA CIUDAD", "key": "CIUDAD"}, {"t0": 54.67, "t1": 56.19, "txt": "EMPEZARON A GUARDAR", "key": "EMPEZARON"}, {"t0": 56.19, "t1": 57.45, "txt": "UN SECRETO.", "key": "SECRETO"}, {"t0": 57.45, "t1": 58.925, "txt": "YUKA KUDO ESTUDIABA", "key": "ESTUDIABA"}, {"t0": 58.925, "t1": 60.235, "txt": "SOCIOLOGÍA EN LA", "key": "SOCIOLOGÍA"}, {"t0": 60.235, "t1": 62.245, "txt": "UNIVERSIDAD TOHOKU GAKUIN,", "key": "UNIVERSIDAD"}, {"t0": 62.245, "t1": 63.45, "txt": "EN SENDAI.", "key": "SENDAI"}, {"t0": 63.45, "t1": 64.595, "txt": "PARA SU TESIS", "key": "TESIS"}, {"t0": 64.595, "t1": 65.74, "txt": "HIZO ALGO QUE", "key": ""}, {"t0": 65.74, "t1": 67.31, "txt": "NADIE HABÍA HECHO:", "key": "NADIE"}, {"t0": 67.31, "t1": 68.665, "txt": "FUE A ISHINOMAKI", "key": "ISHINOMAKI"}, {"t0": 68.665, "t1": 69.855, "txt": "Y LE PREGUNTÓ", "key": "PREGUNTÓ"}, {"t0": 69.855, "t1": 71.1, "txt": "A LOS TAXISTAS", "key": "TAXISTAS"}, {"t0": 71.1, "t1": 72.465, "txt": "QUÉ HABÍAN VIVIDO", "key": "HABÍAN"}, {"t0": 72.465, "t1": 74.345, "txt": "DESPUÉS DEL TSUNAMI.", "key": "DESPUÉS"}, {"t0": 74.345, "t1": 75.49, "txt": "HABLÓ CON MÁS", "key": "HABLÓ"}, {"t0": 75.49, "t1": 76.585, "txt": "DE CIEN.", "key": ""}, {"t0": 76.585, "t1": 78.06, "txt": "MUCHOS NO QUISIERON", "key": "QUISIERON"}, {"t0": 78.06, "t1": 79.14, "txt": "CONTESTAR.", "key": "CONTESTAR"}, {"t0": 79.14, "t1": 80.285, "txt": "PERO SIETE LE", "key": "SIETE"}, {"t0": 80.285, "t1": 81.65, "txt": "CONTARON ALGO QUE", "key": "CONTARON"}, {"t0": 81.65, "t1": 83.255, "txt": "LA DEJÓ HELADA.", "key": "HELADA"}, {"t0": 83.255, "t1": 84.455, "txt": "EL PRIMERO ERA", "key": "PRIMERO"}, {"t0": 84.455, "t1": 85.6, "txt": "UN TAXISTA DE", "key": "TAXISTA"}, {"t0": 85.6, "t1": 87.48, "txt": "UNOS CINCUENTA AÑOS.", "key": "CINCUENTA"}, {"t0": 87.48, "t1": 88.94, "txt": "SEGÚN SU RELATO,", "key": "RELATO"}, {"t0": 88.94, "t1": 90.635, "txt": "ESPERABA CLIENTES CERCA", "key": "ESPERABA"}, {"t0": 90.635, "t1": 91.835, "txt": "DE LA ESTACIÓN", "key": "ESTACIÓN"}, {"t0": 91.835, "t1": 93.26, "txt": "DE ISHINOMAKI.", "key": "ISHINOMAKI"}, {"t0": 93.26, "t1": 94.515, "txt": "UNA MUJER JOVEN", "key": "MUJER"}, {"t0": 94.515, "t1": 95.55, "txt": "SE SUBIÓ AL", "key": "SUBIÓ"}, {"t0": 95.55, "t1": 97.265, "txt": "ASIENTO DE ATRÁS.", "key": "ASIENTO"}, {"t0": 97.265, "t1": 98.63, "txt": "LLEVABA UN ABRIGO", "key": "LLEVABA"}, {"t0": 98.63, "t1": 99.345, "txt": "GRUESO,", "key": "GRUESO"}, {"t0": 99.345, "t1": 100.93, "txt": "DEMASIADO GRUESO PARA", "key": "DEMASIADO"}, {"t0": 100.93, "t1": 101.965, "txt": "EL CALOR DE", "key": "CALOR"}, {"t0": 101.965, "t1": 103.17, "txt": "ESOS DÍAS.", "key": ""}, {"t0": 103.17, "t1": 104.315, "txt": "ELLA DIJO UNA", "key": ""}, {"t0": 104.315, "t1": 105.485, "txt": "SOLA PALABRA:", "key": "PALABRA"}, {"t0": 105.485, "t1": 106.62, "txt": "MINAMIHAMA.", "key": "MINAMIHAMA"}, {"t0": 106.62, "t1": 107.875, "txt": "EL CONDUCTOR LA", "key": "CONDUCTOR"}, {"t0": 107.875, "t1": 108.91, "txt": "MIRÓ POR EL", "key": ""}, {"t0": 108.91, "t1": 109.825, "txt": "ESPEJO.", "key": "ESPEJO"}, {"t0": 109.825, "t1": 111.135, "txt": "MINAMIHAMA YA NO", "key": "MINAMIHAMA"}, {"t0": 111.135, "t1": 112.105, "txt": "EXISTÍA.", "key": "EXISTÍA"}, {"t0": 112.105, "t1": 113.8, "txt": "SOLO QUEDABAN CIMIENTOS", "key": "CIMIENTOS"}, {"t0": 113.8, "t1": 114.94, "txt": "Y BARRO.", "key": "BARRO"}, {"t0": 114.94, "t1": 116.03, "txt": "—LA ZONA ESTÁ", "key": ""}, {"t0": 116.03, "t1": 117.29, "txt": "CASI VACÍA.", "key": "VACÍA"}, {"t0": 117.29, "t1": 118.66, "txt": "¿ESTÁ SEGURA?", "key": "SEGURA"}, {"t0": 118.66, "t1": 120.375, "txt": "HUBO UN SILENCIO.", "key": "SILENCIO"}, {"t0": 120.375, "t1": 121.675, "txt": "Y ENTONCES ELLA", "key": "ENTONCES"}, {"t0": 121.675, "t1": 122.555, "txt": "RESPONDIÓ,", "key": "RESPONDIÓ"}, {"t0": 122.555, "t1": 123.535, "txt": "CON LA VOZ", "key": ""}, {"t0": 123.535, "t1": 124.415, "txt": "TEMBLANDO:", "key": "TEMBLANDO"}, {"t0": 124.415, "t1": 126.13, "txt": "—¿YA ESTOY MUERTA?", "key": "MUERTA"}, {"t0": 126.13, "t1": 127.275, "txt": "EL TAXISTA SE", "key": "TAXISTA"}, {"t0": 127.275, "t1": 128.53, "txt": "DIO VUELTA PARA", "key": "VUELTA"}, {"t0": 128.53, "t1": 129.72, "txt": "CONTESTARLE.", "key": "CONTESTARLE"}, {"t0": 129.72, "t1": 130.865, "txt": "EL ASIENTO DE", "key": "ASIENTO"}, {"t0": 130.865, "t1": 132.69, "txt": "ATRÁS ESTABA VACÍO.", "key": "ESTABA"}, {"t0": 132.69, "t1": 134.165, "txt": "NADIE HABÍA ABIERTO", "key": "ABIERTO"}, {"t0": 134.165, "t1": 135.37, "txt": "LA PUERTA.", "key": "PUERTA"}, {"t0": 135.37, "t1": 136.57, "txt": "NADIE SE HABÍA", "key": "NADIE"}, {"t0": 136.57, "t1": 137.485, "txt": "BAJADO.", "key": "BAJADO"}, {"t0": 137.485, "t1": 138.73, "txt": "Y EL TAXÍMETRO", "key": "TAXÍMETRO"}, {"t0": 138.73, "t1": 140.32, "txt": "SEGUÍA CORRIENDO.", "key": "CORRIENDO"}, {"t0": 140.32, "t1": 141.905, "txt": "EL SEGUNDO TESTIMONIO", "key": "TESTIMONIO"}, {"t0": 141.905, "t1": 142.775, "txt": "ES DE UN", "key": ""}, {"t0": 142.775, "t1": 144.14, "txt": "CONDUCTOR DE UNOS", "key": "CONDUCTOR"}, {"t0": 144.14, "t1": 145.565, "txt": "CUARENTA AÑOS.", "key": "CUARENTA"}, {"t0": 145.565, "t1": 146.68, "txt": "SEGÚN CONTÓ,", "key": "SEGÚN"}, {"t0": 146.68, "t1": 147.88, "txt": "UN MUCHACHO DE", "key": "MUCHACHO"}, {"t0": 147.88, "t1": 149.19, "txt": "UNOS VEINTE AÑOS", "key": "VEINTE"}, {"t0": 149.19, "t1": 150.215, "txt": "SUBIÓ A SU", "key": "SUBIÓ"}, {"t0": 150.215, "t1": 151.02, "txt": "TAXI.", "key": ""}, {"t0": 151.02, "t1": 152.57, "txt": "NO DECÍA NADA.", "key": "DECÍA"}, {"t0": 152.57, "t1": 154.045, "txt": "SOLO SEÑALABA HACIA", "key": "SEÑALABA"}, {"t0": 154.045, "t1": 154.87, "txt": "ADELANTE,", "key": "ADELANTE"}, {"t0": 154.87, "t1": 156.31, "txt": "CON EL DEDO.", "key": ""}, {"t0": 156.31, "t1": 157.345, "txt": "—¿A DÓNDE LO", "key": "DÓNDE"}, {"t0": 157.345, "t1": 158.205, "txt": "LLEVO?", "key": "LLEVO"}, {"t0": 158.205, "t1": 159.62, "txt": "—A HIYORIYAMA.", "key": "HIYORIYAMA"}, {"t0": 159.62, "t1": 160.985, "txt": "HIYORIYAMA ES UNA", "key": "HIYORIYAMA"}, {"t0": 160.985, "t1": 162.24, "txt": "COLINA SOBRE LA", "key": "COLINA"}, {"t0": 162.24, "t1": 163.155, "txt": "CIUDAD.", "key": "CIUDAD"}, {"t0": 163.155, "t1": 164.135, "txt": "EL DÍA DEL", "key": ""}, {"t0": 164.135, "t1": 164.905, "txt": "TSUNAMI,", "key": "TSUNAMI"}, {"t0": 164.905, "t1": 165.995, "txt": "AHÍ SUBIÓ LA", "key": "SUBIÓ"}, {"t0": 165.995, "t1": 167.25, "txt": "GENTE QUE LOGRÓ", "key": "GENTE"}, {"t0": 167.25, "t1": 168.395, "txt": "ESCAPAR DE LA", "key": "ESCAPAR"}, {"t0": 168.395, "t1": 169.145, "txt": "OLA.", "key": ""}, {"t0": 169.145, "t1": 170.62, "txt": "DESDE ARRIBA VIERON", "key": "ARRIBA"}, {"t0": 170.62, "t1": 171.71, "txt": "CÓMO EL AGUA", "key": ""}, {"t0": 171.71, "t1": 172.91, "txt": "SE LLEVABA SUS", "key": "LLEVABA"}, {"t0": 172.91, "t1": 173.77, "txt": "CASAS.", "key": "CASAS"}, {"t0": 173.77, "t1": 175.135, "txt": "EL TAXISTA MANEJÓ", "key": "TAXISTA"}, {"t0": 175.135, "t1": 176.395, "txt": "HASTA ALLÁ.", "key": "HASTA"}, {"t0": 176.395, "t1": 177.64, "txt": "CUANDO LLEGÓ Y", "key": "CUANDO"}, {"t0": 177.64, "t1": 178.785, "txt": "SE DIO VUELTA", "key": "VUELTA"}, {"t0": 178.785, "t1": 179.9, "txt": "PARA COBRAR,", "key": "COBRAR"}, {"t0": 179.9, "t1": 181.505, "txt": "NO HABÍA NADIE.", "key": "HABÍA"}, {"t0": 181.505, "t1": 182.705, "txt": "LO MÁS EXTRAÑO", "key": "EXTRAÑO"}, {"t0": 182.705, "t1": 183.575, "txt": "NO ES LO", "key": ""}, {"t0": 183.575, "t1": 184.945, "txt": "QUE CONTARON.", "key": "CONTARON"}, {"t0": 184.945, "t1": 185.925, "txt": "ES CÓMO LO", "key": ""}, {"t0": 185.925, "t1": 186.95, "txt": "CONTARON.", "key": "CONTARON"}, {"t0": 186.95, "t1": 188.01, "txt": "SEGÚN KUDO,", "key": "SEGÚN"}, {"t0": 188.01, "t1": 189.21, "txt": "NINGUNO DE LOS", "key": "NINGUNO"}, {"t0": 189.21, "t1": 190.465, "txt": "SIETE HABLÓ CON", "key": "SIETE"}, {"t0": 190.465, "t1": 191.325, "txt": "MIEDO.", "key": "MIEDO"}, {"t0": 191.325, "t1": 192.58, "txt": "LO CONTABAN CON", "key": "CONTABAN"}, {"t0": 192.58, "t1": 193.35, "txt": "RESPETO,", "key": "RESPETO"}, {"t0": 193.35, "t1": 194.92, "txt": "CASI CON TRISTEZA,", "key": "TRISTEZA"}, {"t0": 194.92, "t1": 196.395, "txt": "COMO QUIEN RECUERDA", "key": "RECUERDA"}, {"t0": 196.395, "t1": 197.53, "txt": "A UN CLIENTE", "key": "CLIENTE"}, {"t0": 197.53, "t1": 198.565, "txt": "QUE NO PUDO", "key": ""}, {"t0": 198.565, "t1": 200.16, "txt": "LLEVAR A CASA.", "key": "LLEVAR"}, {"t0": 200.16, "t1": 201.295, "txt": "Y HABÍA ALGO", "key": "HABÍA"}, {"t0": 201.295, "t1": 202.045, "txt": "MÁS.", "key": ""}, {"t0": 202.045, "t1": 203.685, "txt": "TODOS HABÍAN ENCENDIDO", "key": "ENCENDIDO"}, {"t0": 203.685, "t1": 205.055, "txt": "EL TAXÍMETRO.", "key": "TAXÍMETRO"}, {"t0": 205.055, "t1": 206.31, "txt": "PARA ELLOS ERAN", "key": "ELLOS"}, {"t0": 206.31, "t1": 208.19, "txt": "PASAJEROS DE VERDAD.", "key": "PASAJEROS"}, {"t0": 208.19, "t1": 209.72, "txt": "ALGUNOS LE MOSTRARON", "key": "MOSTRARON"}, {"t0": 209.72, "t1": 211.02, "txt": "A LA ESTUDIANTE", "key": "ESTUDIANTE"}, {"t0": 211.02, "t1": 212.33, "txt": "SUS REGISTROS DE", "key": "REGISTROS"}, {"t0": 212.33, "t1": 213.1, "txt": "TRABAJO:", "key": "TRABAJO"}, {"t0": 213.1, "t1": 214.63, "txt": "VIAJES INICIADOS QUE", "key": "INICIADOS"}, {"t0": 214.63, "t1": 216.345, "txt": "NUNCA NADIE PAGÓ.", "key": "NUNCA"}, {"t0": 216.345, "t1": 217.545, "txt": "KUDO NOTÓ OTRO", "key": ""}, {"t0": 217.545, "t1": 218.515, "txt": "DETALLE.", "key": "DETALLE"}, {"t0": 218.515, "t1": 219.715, "txt": "CASI TODOS LOS", "key": "TODOS"}, {"t0": 219.715, "t1": 221.98, "txt": "PASAJEROS PARECÍAN JÓVENES.", "key": "PASAJEROS"}, {"t0": 221.98, "t1": 223.015, "txt": "SU IDEA ERA", "key": ""}, {"t0": 223.015, "t1": 224.05, "txt": "QUE UN TAXI", "key": ""}, {"t0": 224.05, "t1": 225.25, "txt": "PODÍA SER COMO", "key": "PODÍA"}, {"t0": 225.25, "t1": 226.82, "txt": "UN CUARTO PRIVADO,", "key": "PRIVADO"}, {"t0": 226.82, "t1": 228.02, "txt": "EL ÚNICO LUGAR", "key": "ÚNICO"}, {"t0": 228.02, "t1": 229.495, "txt": "DONDE ALGUIEN PODÍA", "key": "ALGUIEN"}, {"t0": 229.495, "t1": 230.64, "txt": "DECIR POR FIN", "key": "DECIR"}, {"t0": 230.64, "t1": 231.565, "txt": "LO QUE NO", "key": ""}, {"t0": 231.565, "t1": 233.27, "txt": "ALCANZÓ A DECIR.", "key": "ALCANZÓ"}, {"t0": 233.27, "t1": 234.635, "txt": "LA HISTORIA SALIÓ", "key": "HISTORIA"}, {"t0": 234.635, "t1": 235.67, "txt": "EN EL ASAHI", "key": "ASAHI"}, {"t0": 235.67, "t1": 236.86, "txt": "SHIMBUN Y DIO", "key": "SHIMBUN"}, {"t0": 236.86, "t1": 237.95, "txt": "LA VUELTA AL", "key": "VUELTA"}, {"t0": 237.95, "t1": 238.81, "txt": "MUNDO.", "key": "MUNDO"}, {"t0": 238.81, "t1": 239.725, "txt": "Y NO ERA", "key": ""}, {"t0": 239.725, "t1": 240.875, "txt": "LA ÚNICA.", "key": "ÚNICA"}, {"t0": 240.875, "t1": 241.855, "txt": "EN TODA LA", "key": ""}, {"t0": 241.855, "t1": 243.22, "txt": "COSTA DEL NORESTE", "key": "NORESTE"}, {"t0": 243.22, "t1": 244.17, "txt": "DE JAPÓN,", "key": "JAPÓN"}, {"t0": 244.17, "t1": 244.94, "txt": "VECINOS,", "key": "VECINOS"}, {"t0": 244.94, "t1": 246.46, "txt": "POLICÍAS Y BOMBEROS", "key": "POLICÍAS"}, {"t0": 246.46, "t1": 248.43, "txt": "CONTABAN HISTORIAS PARECIDAS", "key": "HISTORIAS"}, {"t0": 248.43, "t1": 250.31, "txt": "DESPUÉS DEL TSUNAMI.", "key": "DESPUÉS"}, {"t0": 250.31, "t1": 252.245, "txt": "¿HAY UNA EXPLICACIÓN?", "key": "EXPLICACIÓN"}, {"t0": 252.245, "t1": 253.305, "txt": "KEIZO HARA,", "key": "KEIZO"}, {"t0": 253.305, "t1": 254.615, "txt": "UN PSIQUIATRA DE", "key": "PSIQUIATRA"}, {"t0": 254.615, "t1": 255.55, "txt": "ISHINOMAKI,", "key": "ISHINOMAKI"}, {"t0": 255.55, "t1": 256.75, "txt": "CREE QUE ESTAS", "key": "ESTAS"}, {"t0": 256.75, "t1": 258.39, "txt": "APARICIONES PUEDEN SER", "key": "APARICIONES"}, {"t0": 258.39, "t1": 259.975, "txt": "UNA PROYECCIÓN MENTAL", "key": "PROYECCIÓN"}, {"t0": 259.975, "t1": 261.11, "txt": "DEL TERROR Y", "key": "TERROR"}, {"t0": 261.11, "t1": 262.585, "txt": "LA ANGUSTIA LIGADOS", "key": "ANGUSTIA"}, {"t0": 262.585, "t1": 264.235, "txt": "A ESOS LUGARES.", "key": "LUGARES"}, {"t0": 264.235, "t1": 265.765, "txt": "LOS ESPECIALISTAS EN", "key": "ESPECIALISTAS"}, {"t0": 265.765, "t1": 267.225, "txt": "DUELO SABEN QUE,", "key": "DUELO"}, {"t0": 267.225, "t1": 268.425, "txt": "DESPUÉS DE UNA", "key": "DESPUÉS"}, {"t0": 268.425, "t1": 269.705, "txt": "PÉRDIDA ENORME,", "key": "PÉRDIDA"}, {"t0": 269.705, "t1": 270.95, "txt": "VER O ESCUCHAR", "key": "ESCUCHAR"}, {"t0": 270.95, "t1": 272.14, "txt": "A ALGUIEN QUE", "key": "ALGUIEN"}, {"t0": 272.14, "t1": 273.12, "txt": "YA NO ESTÁ", "key": ""}, {"t0": 273.12, "t1": 274.615, "txt": "ES MUY COMÚN.", "key": "COMÚN"}, {"t0": 274.615, "t1": 276.08, "txt": "Y LOS FOLCLORISTAS", "key": "FOLCLORISTAS"}, {"t0": 276.08, "t1": 277.39, "txt": "RECUERDAN QUE LA", "key": "RECUERDAN"}, {"t0": 277.39, "t1": 278.92, "txt": "LEYENDA DEL PASAJERO", "key": "PASAJERO"}, {"t0": 278.92, "t1": 280.285, "txt": "QUE DESAPARECE SE", "key": "DESAPARECE"}, {"t0": 280.285, "t1": 281.485, "txt": "CUENTA EN TODO", "key": "CUENTA"}, {"t0": 281.485, "t1": 282.685, "txt": "EL MUNDO DESDE", "key": "MUNDO"}, {"t0": 282.685, "t1": 283.72, "txt": "HACE MÁS DE", "key": ""}, {"t0": 283.72, "t1": 284.925, "txt": "CIEN AÑOS.", "key": ""}, {"t0": 284.925, "t1": 286.07, "txt": "PERO HAY ALGO", "key": ""}, {"t0": 286.07, "t1": 287.49, "txt": "QUE NINGUNA TEORÍA", "key": "NINGUNA"}, {"t0": 287.49, "t1": 289.205, "txt": "EXPLICA DEL TODO.", "key": "EXPLICA"}, {"t0": 289.205, "t1": 290.845, "txt": "SIETE HOMBRES CONTARON", "key": "CONTARON"}, {"t0": 290.845, "t1": 291.99, "txt": "CASI LA MISMA", "key": "MISMA"}, {"t0": 291.99, "t1": 293.015, "txt": "HISTORIA.", "key": "HISTORIA"}, {"t0": 293.015, "t1": 294.095, "txt": "Y TENÍAN EL", "key": "TENÍAN"}, {"t0": 294.095, "t1": 295.845, "txt": "TAXÍMETRO ENCENDIDO PARA", "key": "TAXÍMETRO"}, {"t0": 295.845, "t1": 297.035, "txt": "DEMOSTRARLO.", "key": "DEMOSTRARLO"}, {"t0": 297.035, "t1": 298.235, "txt": "¿TÚ TE HABRÍAS", "key": "HABRÍAS"}, {"t0": 298.235, "t1": 299.55, "txt": "DADO VUELTA?", "key": "VUELTA"}, {"t0": 299.55, "t1": 300.915, "txt": "SÍGUENOS PARA MÁS", "key": "SÍGUENOS"}, {"t0": 300.915, "t1": 302.39, "txt": "HISTORIAS REALES DE", "key": "HISTORIAS"}, {"t0": 302.39, "t1": 303.045, "txt": "TERROR.", "key": "TERROR"}], "nota": ""};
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

  // ---------- T24: los pasajeros fantasma de Ishinomaki (taxi, calle con estación, costa, despacho) ----------
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const llave = new THREE.PointLight('#bcd0ff', 0, 4, 2); scene.add(llave);
  const fria = new THREE.PointLight('#5a8cff', 0, 3, 2); scene.add(fria);
  const taxista = personaje({ adulto: true, piel: '#e8c09a', pelo: '#1a1410', ojos: '#2a1a10', ropa: '#24324e', peinado: 'corto', liso: true });
  const mujer = personaje({ adulto: true, piel: '#eadccc', pelo: '#0e0a08', ojos: '#1a120c', ropa: '#5e4a36', peinado: 'largo' });
  const taxista2 = personaje({ adulto: true, piel: '#e0b890', pelo: '#2a2420', ojos: '#2a1a10', ropa: '#3a3a42', peinado: 'corto', lentes: true, liso: true });
  const joven = personaje({ adulto: true, piel: '#ecd4bc', pelo: '#151010', ojos: '#1a120c', ropa: '#3e4c5e', peinado: 'corto' });
  const kudo = personaje({ adulto: true, piel: '#f2d0b0', pelo: '#120c0a', ojos: '#2a1a10', ropa: '#c8a890', peinado: 'mono', liso: true });
  const hara = personaje({ adulto: true, piel: '#e4c0a0', pelo: '#8a8884', ojos: '#2a1a10', ropa: '#ecebe6', peinado: 'corto', lentes: true, liso: true });
  const todos = [taxista, mujer, taxista2, joven, kudo, hara];
  todos.forEach(p => { scene.add(p.g); p.g.visible = false; });
  ext.visible = false; ext.userData.auto.visible = false;

  // ---------- TAXI japonés (se ve por dentro y por fuera) ----------
  let tarifaTxt = '';
  const cvTax = document.createElement('canvas'); cvTax.width = 256; cvTax.height = 110;
  const texTax = new THREE.CanvasTexture(cvTax); texTax.colorSpace = THREE.SRGBColorSpace;
  const pintarTax = (txt) => { if (txt === tarifaTxt) return; tarifaTxt = txt; const c = cvTax.getContext('2d');
    c.fillStyle = '#0c0303'; c.fillRect(0, 0, 256, 110); c.font = 'bold 22px monospace'; c.fillStyle = '#ff9a40'; c.textAlign = 'left'; c.fillText('賃走  JISSHA', 12, 26);
    c.font = 'bold 64px monospace'; c.textAlign = 'right'; c.shadowColor = '#ff2020'; c.shadowBlur = 16; c.fillStyle = '#ff3030'; c.fillText(txt, 244, 92); texTax.needsUpdate = true; };
  pintarTax('¥ 710');
  const crearTaxi = () => {
    const g = new THREE.Group();
    const pint = fis({ color: '#3f7a5e', roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.2 });
    for (const [w, d, x, z] of [[0.05, 4.4, 0.825, 0], [0.05, 4.4, -0.825, 0], [1.7, 0.85, 0, 1.775], [1.7, 0.7, 0, -1.85]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(w, 0.66, d), pint); c.position.set(x, 0.62, z); c.castShadow = true; g.add(c); }
    for (const s of [-1, 1]) { const fr = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 4.42), fis({ color: '#d8b040', roughness: 0.4 })); fr.position.set(s * 0.855, 0.7, 0); g.add(fr); }
    const techo = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 2.1), pint); techo.position.set(0, 1.55, -0.2); g.add(techo);
    const forro = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 2.05), fis({ color: '#4a4842', roughness: 1 })); forro.rotation.x = Math.PI / 2; forro.position.set(0, 1.515, -0.2); g.add(forro);
    for (const [x, z, rx] of [[0.74, 0.92, -0.75], [-0.74, 0.92, -0.75], [0.74, -1.3, 0.7], [-0.74, -1.3, 0.7], [0.74, -0.2, 0], [-0.74, -0.2, 0]]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.66, 0.08), pint); p.position.set(x, 1.24, z + (rx < 0 ? 0.2 : rx > 0 ? -0.2 : 0)); p.rotation.x = rx; g.add(p); }
    const matV = fis({ color: '#9ab8d8', transparent: true, opacity: 0.1, roughness: 0, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });
    const parab = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), matV); parab.position.set(0, 1.25, 1.13); parab.rotation.x = -0.9; g.add(parab);
    const tras = parab.clone(); tras.position.set(0, 1.25, -1.52); tras.rotation.x = 0.8; g.add(tras);
    for (const s of [-1, 1]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.58), matV); v.rotation.y = Math.PI / 2; v.position.set(s * 0.8, 1.25, -0.2); g.add(v); }
    const capo = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.8), pint); capo.position.set(0, 0.96, 1.8); g.add(capo);
    // ruedas y luces
    for (const [x, z] of [[-0.8, 1.35], [0.8, 1.35], [-0.8, -1.35], [0.8, -1.35]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 22), fis({ color: '#0c0c0c', roughness: 0.8 })); r.rotation.z = Math.PI / 2; r.position.set(x, 0.32, z); g.add(r); }
    for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), new THREE.MeshBasicMaterial({ color: '#fff4d0' })); f.position.set(s * 0.62, 0.72, 2.2); g.add(f);
      const tr = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.03), new THREE.MeshBasicMaterial({ color: '#ff2020' })); tr.position.set(s * 0.6, 0.78, -2.21); g.add(tr); }
    const faro = new THREE.SpotLight('#fff0d0', 0, 25, 0.5, 0.5, 1.2); faro.position.set(0, 0.8, 2.3); faro.target.position.set(0, 0, 10); g.add(faro, faro.target); g.userData.faro = faro;
    // luminoso del techo
    const lum = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 0.22), new THREE.MeshBasicMaterial({ map: lienzo(256, 100, (c, w, h) => { c.fillStyle = '#ffd24a'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; c.font = 'bold 60px Osw, sans-serif'; c.textAlign = 'center'; c.fillText('TAXI', w / 2, 74); }) }));
    lum.position.set(0, 1.69, -0.2); g.add(lum);
    // interior
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.0), fis({ color: '#1a1a1e', roughness: 1 })); piso.rotation.x = -Math.PI / 2; piso.position.set(0, 0.33, -0.2); g.add(piso);
    const matAs = fis({ color: '#4a5062', roughness: 0.95 }), matEnc = fis({ color: '#f4f2ec', roughness: 0.9, sheen: 1 });
    for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.5), matAs); b.position.set(s * 0.38, 0.5, 0.3); g.add(b);
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.5, 0.12), matAs); r.position.set(s * 0.38, 0.7, 0.02); g.add(r);
      const e = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.14), matEnc); e.position.set(s * 0.38, 0.87, 0.02); g.add(e); }
    const banco = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.16, 0.55), matAs); banco.position.set(0, 0.5, -0.8); g.add(banco);
    const resp = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.62, 0.14), matAs); resp.position.set(0, 0.85, -1.1); g.add(resp);
    const encR = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.1, 0.16), matEnc); encR.position.set(0, 1.13, -1.1); g.add(encR);
    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.26, 0.42), fis({ color: '#111216', roughness: 0.6 })); tablero.position.set(0, 0.76, 1.15); g.add(tablero);
    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 10, 32), fis({ color: '#141414', roughness: 0.5 })); volante.position.set(-0.38, 0.84, 0.78); volante.rotation.x = 0.45; g.add(volante);
    const tax = new THREE.Group(); tax.position.set(0.12, 0.95, 1.02); g.add(tax);
    tax.add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.13, 0.12), fis({ color: '#151515', roughness: 0.3, clearcoat: 1 })));
    const pan = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.115), new THREE.MeshBasicMaterial({ map: texTax, toneMapped: false })); pan.position.z = -0.061; pan.rotation.y = Math.PI; tax.add(pan);
    const luzTax = new THREE.PointLight('#ff3030', 1.4, 1.8, 2); luzTax.position.set(0.12, 1.0, 0.85); g.add(luzTax);
    const espejo = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.03), fis({ color: '#20242a', metalness: 0.9, roughness: 0.15 })); espejo.position.set(0, 1.42, 0.85); g.add(espejo);
    const luzIn = new THREE.PointLight('#7a9ad8', 1.0, 3, 2); luzIn.position.set(0, 1.45, -0.3); g.add(luzIn); g.userData.luzIn = luzIn;
    return g;
  };
  const taxi = crearTaxi(); scene.add(taxi);
  const taxiB = crearTaxi(), taxiC = crearTaxi(); scene.add(taxiB, taxiC);
  [taxiB, taxiC].forEach(x => { x.userData.luzIn.intensity = 0; });

  // ---------- CALLE de Ishinomaki con la estación (x = -60) ----------
  const CX = -60;
  const calle = new THREE.Group(); calle.position.set(CX, 0, 0); scene.add(calle);
  const asfalto = fis({ color: '#1e2126', roughness: 0.85 }), vereda = fis({ color: '#5a5c60', roughness: 0.9 });
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(40, 120), asfalto); s.rotation.x = -Math.PI / 2; s.receiveShadow = true; calle.add(s);
    for (const x of [5.5, -5.5]) { const v = new THREE.Mesh(new THREE.BoxGeometry(3, 0.12, 120), vereda); v.position.set(x, 0.06, 0); calle.add(v); }
    for (let z = -55; z < 55; z += 4) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 2), new THREE.MeshBasicMaterial({ color: '#c8c8b0' })); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.01, z); calle.add(l); }
    const neon = ['#ff4a6a', '#4ad8ff', '#ffd24a', '#7aff8a', '#ff8a2a'];
    for (const lado of [-1, 1]) for (let z = -50; z < 50; z += 7) { if (lado > 0 && z > -6 && z < 12) continue;
      const h = 5 + rnd() * 8, w = 6.5;
      const tex = lienzo(128, 256, (c, ww, hh) => { c.fillStyle = '#2a2c32'; c.fillRect(0, 0, ww, hh); for (let y = 10; y < hh; y += 22) for (let x = 8; x < ww; x += 24) { c.fillStyle = rnd() < 0.3 ? '#ffc878' : '#14161c'; c.fillRect(x, y, 14, 12); } });
      const b = new THREE.Mesh(new THREE.BoxGeometry(5, h, w), fis({ map: tex, roughness: 0.8, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.35 })); b.position.set(lado * 9.5, h / 2, z); calle.add(b);
      if (rnd() < 0.7) { const col = neon[Math.floor(rnd() * 5)]; const n = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.2, 0.6), new THREE.MeshBasicMaterial({ color: col })); n.position.set(lado * 6.9, 3.2 + rnd() * 1.5, z + 1); calle.add(n); } }
    for (const lado of [-1, 1]) for (let z = -48; z < 50; z += 12) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.5), fis({ color: '#2a2e34', metalness: 0.6, roughness: 0.5 })); p.position.set(lado * 4.4, 2.25, z); calle.add(p);
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); f.position.set(lado * 4.1, 4.5, z); calle.add(f); }
    // estación de Ishinomaki
    const est = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 18), fis({ color: '#c8c0b0', roughness: 0.8 })); est.position.set(10, 3, 3); calle.add(est);
    const vid = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.4), new THREE.MeshBasicMaterial({ color: '#ffd8a0' })); vid.rotation.y = -Math.PI / 2; vid.position.set(6.98, 1.4, 3); calle.add(vid);
    const cartel = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.4), new THREE.MeshBasicMaterial({ map: lienzo(800, 140, (c, w, h) => { c.fillStyle = '#1a3a8a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center';
      c.font = 'bold 70px "Noto Sans CJK JP", sans-serif'; c.fillText('石巻駅', w / 2 - 170, 95); c.font = 'bold 50px Osw, sans-serif'; c.fillText('ISHINOMAKI STA.', w / 2 + 170, 92); }) }));
    cartel.rotation.y = -Math.PI / 2; cartel.position.set(6.97, 4.3, 3); calle.add(cartel);
    const luzEst = new THREE.PointLight('#ffd0a0', 8, 12, 2); luzEst.position.set(5.5, 2.5, 3); calle.add(luzEst);
    const farolaC = new THREE.SpotLight('#ffb870', 40, 16, 0.8, 0.6, 1.3); farolaC.position.set(CX + 4.1, 4.4, 0); farolaC.target.position.set(CX + 2.5, 0, 0); scene.add(farolaC, farolaC.target); }
  const cieloC = new THREE.Mesh(new THREE.PlaneGeometry(120, 40), new THREE.MeshBasicMaterial({ map: lienzo(256, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#04060e'); gr.addColorStop(1, '#18223e'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; for (let i = 0; i < 90; i++) c.fillRect(rnd() * w, rnd() * h * 0.6, 1, 1); c.fillStyle = '#eef2ff'; c.beginPath(); c.arc(190, 28, 11, 0, 7); c.fill(); }), fog: false }));
  cieloC.position.set(CX, 15, 60); cieloC.rotation.y = Math.PI; scene.add(cieloC);
  const cieloC2 = cieloC.clone(); cieloC2.position.set(CX, 15, -60); cieloC2.rotation.y = 0; scene.add(cieloC2);
  // carretera en movimiento (para las tomas dentro del taxi andando)
  const mov = new THREE.Group(); scene.add(mov); const movItems = [];
  for (let i = 0; i < 10; i++) for (const lado of [-1, 1]) { const g = new THREE.Group();
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.5), fis({ color: '#2a2e34' })); p.position.y = 2.25; g.add(p);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); f.position.set(-lado * 0.3, 4.5, 0); g.add(f);
    if (i % 2) { const h = 3 + rnd() * 4; const b = new THREE.Mesh(new THREE.BoxGeometry(3, h, 3.5), fis({ color: '#22252c', emissive: '#ffb060', emissiveIntensity: rnd() < 0.5 ? 0.05 : 0 })); b.position.set(lado * 4, h / 2, 0); g.add(b); }
    g.userData = { lado, i }; mov.add(g); movItems.push(g); }
  const barrido = new THREE.PointLight('#ffb060', 0, 7, 2); scene.add(barrido);

  // ---------- COSTA: Minamihama, el tsunami y la colina Hiyoriyama (z = 90) ----------
  const CZ = 90;
  const costa = new THREE.Group(); costa.position.set(0, 0, CZ); scene.add(costa);
  const casas = new THREE.Group(); costa.add(casas); const restos = new THREE.Group(); costa.add(restos);
  const ola = new THREE.Group(); costa.add(ola);
  { const barro = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), fis({ map: lienzo(256, 256, (c, w, h) => { c.fillStyle = '#3a3428'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '20,18,12' : '90,80,60'},${rnd() * 0.3})`; c.fillRect(rnd() * w, rnd() * h, 3, 3); } }), roughness: 0.95 }));
    barro.rotation.x = -Math.PI / 2; barro.receiveShadow = true; costa.add(barro);
    const mar = new THREE.Mesh(new THREE.PlaneGeometry(200, 60), fis({ color: '#0c1a26', roughness: 0.15, clearcoat: 1 })); mar.rotation.x = -Math.PI / 2; mar.position.set(0, 0.04, -52); costa.add(mar); costa.userData.mar = mar;
    const matCem = fis({ color: '#8a8a84', roughness: 0.9 });
    for (let gx = -4; gx <= 3; gx++) for (let gz = -3; gz <= 2; gz++) { const x = gx * 4.6 + (rnd() - 0.5), z = gz * 4.6 + (rnd() - 0.5);
      for (const [w, d, dx, dz] of [[3, 0.18, 0, -1.4], [3, 0.18, 0, 1.4], [0.18, 3, -1.4, 0], [0.18, 3, 1.4, 0], [0.18, 1.5, 0.2, 0.6]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.25, d), matCem); m.position.set(x + dx, 0.12, z + dz); restos.add(m); }
      if (rnd() < 0.4) { const tb = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.2), fis({ color: '#5a4430' })); tb.position.set(x + rnd(), 0.2, z + rnd()); tb.rotation.set(rnd(), rnd() * 3, 0.2); restos.add(tb); }
      const casa = new THREE.Group(); casa.position.set(x, 0, z); casas.add(casa);
      const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 3), fis({ color: ['#d8d0c0', '#c8b898', '#b8c0c8'][Math.floor(rnd() * 3)], roughness: 0.8 })); cuerpo.position.y = 1.2; cuerpo.castShadow = true; casa.add(cuerpo);
      const t = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.2, 4), fis({ color: ['#3a4a5a', '#5a3a30', '#2a3a2a'][Math.floor(rnd() * 3)], roughness: 0.6 })); t.rotation.y = Math.PI / 4; t.position.y = 3.0; casa.add(t);
      const v = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), new THREE.MeshBasicMaterial({ color: rnd() < 0.5 ? '#ffc070' : '#1a2230' })); v.position.set(0, 1.4, 1.51); casa.add(v); }
    // ola
    const agua = new THREE.Mesh(new THREE.BoxGeometry(90, 1, 60), fis({ color: '#2e6a7a', roughness: 0.1, clearcoat: 1, emissive: '#0a2a34', transparent: true, opacity: 0.95 })); agua.position.z = -30; ola.add(agua); ola.userData.agua = agua;
    const espuma = new THREE.Mesh(new THREE.BoxGeometry(90, 0.5, 1.2), new THREE.MeshBasicMaterial({ color: '#dfeef0' })); ola.add(espuma); ola.userData.espuma = espuma;
    // Hiyoriyama
    const colina = new THREE.Mesh(new THREE.CylinderGeometry(6, 14, 5, 40), fis({ color: '#1e2a1c', roughness: 0.95 })); colina.position.set(24, 2.5, 6); costa.add(colina);
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 4 + rnd() * 8; const ar = new THREE.Mesh(new THREE.ConeGeometry(0.8, 3, 10), fis({ color: '#14201a', roughness: 0.9 })); const y = r < 6 ? 5 : 5 - (r - 6) * 0.62;
      if (r < 6 && Math.abs(Math.sin(a)) < 0.6) continue; ar.position.set(24 + Math.cos(a) * r, y + 1.5, 6 + Math.sin(a) * r); costa.add(ar); }
    const torii = new THREE.Group(); torii.position.set(24, 5, 2.4); costa.add(torii); const rojoT = fis({ color: '#c83a2a', roughness: 0.5 });
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 3), rojoT); c.position.set(s * 1.1, 1.5, 0); torii.add(c); }
    const k1 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 0.3), fis({ color: '#1a1a1a' })); k1.position.y = 3.1; torii.add(k1);
    const k2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.22), rojoT); k2.position.y = 2.6; torii.add(k2);
    const linterna = new THREE.PointLight('#ffa050', 12, 14, 2); linterna.position.set(25.6, 5.8, 3.6); costa.add(linterna);
    const focoC = new THREE.SpotLight('#9ab4f0', 120, 60, 0.5, 0.6, 1.0); focoC.position.set(4, 18, CZ + 30); focoC.target.position.set(22, 3, CZ + 4); scene.add(focoC, focoC.target);
    const lunaC = new THREE.DirectionalLight('#8fa8e8', 1.6); lunaC.position.set(-10, 20, CZ - 40); lunaC.target.position.set(0, 0, CZ); scene.add(lunaC, lunaC.target);
    const cieloK = new THREE.Mesh(new THREE.PlaneGeometry(220, 60), new THREE.MeshBasicMaterial({ map: lienzo(512, 160, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#03050c'); gr.addColorStop(1, '#1c2a48'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff'; for (let i = 0; i < 160; i++) c.fillRect(rnd() * w, rnd() * h * 0.7, 1, 1); c.shadowColor = '#cfe0ff'; c.shadowBlur = 20; c.fillStyle = '#eef3ff'; c.beginPath(); c.arc(330, 40, 14, 0, 7); c.fill(); }), fog: false }));
    cieloK.position.set(0, 18, -75); costa.add(cieloK); }

  // ---------- DESPACHO (universidad / consulta, z = -60) ----------
  const DZ = -60;
  const desp = new THREE.Group(); desp.position.set(0, 0, DZ); scene.add(desp);
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), fis({ color: '#3a3430', roughness: 0.9 })); p.rotation.x = -Math.PI / 2; desp.add(p);
    const pa = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), fis({ color: '#6a7068', roughness: 0.9 })); pa.position.set(0, 2.5, -2.5); desp.add(pa);
    const mesaD = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.9), matMadera); mesaD.position.set(0, 0.76, 0); desp.add(mesaD);
    const frente = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, 0.04), matMadera); frente.position.set(0, 0.4, 0.43); desp.add(frente);
    const libreria = new THREE.Group(); libreria.position.set(-2.2, 0, -2.3); desp.add(libreria);
    { const m = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.4, 0.4), matMadera); m.position.y = 1.2; libreria.add(m);
      for (let f = 0; f < 4; f++) for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.3), fis({ color: ['#7a2a2a', '#2a4a6a', '#c8a050', '#3a5a3a', '#e8e0d0'][Math.floor(rnd() * 5)] })); l.position.set(-0.75 + i * 0.13, 0.35 + f * 0.55, 0.12); libreria.add(l); } }
    const vent = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshBasicMaterial({ color: '#16203a' })); vent.position.set(1.8, 1.9, -2.48); desp.add(vent);
    const cuaderno = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.22), fis({ color: '#f4f1e8' })); cuaderno.position.set(-0.15, 0.8, 0.1); desp.add(cuaderno);
    const lap = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.28), new THREE.MeshBasicMaterial({ color: '#a8c8ff' })); lap.position.set(0.35, 0.95, -0.05); lap.rotation.y = Math.PI + 0.3; lap.rotation.x = -0.15; desp.add(lap);
    const lamp = new THREE.PointLight('#ffd8a0', 4, 5, 2); lamp.position.set(-0.6, 1.4, 0.3); desp.add(lamp);
    const diploma = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), fis({ color: '#f0e8d0' })); diploma.position.set(0.4, 2.0, -2.48); desp.add(diploma); desp.userData.diploma = diploma; }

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
  const papelHTML = (cab, txt, firma) => `<div style="position:absolute;left:10%;right:10%;top:27%;background:#f4f1e8;padding:${k3 * 26}px;transform:rotate(-2deg);box-shadow:0 25px 50px rgba(0,0,0,.6);` +
    `font-family:Maq;font-size:${k3 * 28}px;color:#1a1a2a;line-height:1.3"><div style="font-size:${k3 * 20}px;color:#7a1a1a;margin-bottom:8px">${cab}</div>${txt}` +
    `<div style="margin-top:14px;font-family:Mar;font-size:${k3 * 26}px;color:#1a2a6a">${firma}</div><div style="position:absolute;right:${k3 * 12}px;bottom:${k3 * 8}px;font-family:Osw;font-size:${k3 * 14}px;color:#999;letter-spacing:2px">RECREACIÓN</div></div>`;
  const golpe = (txt) => `<div style="position:absolute;left:0;right:0;top:34%;text-align:center;font-family:Osw;font-weight:700;font-size:${k3 * 100}px;color:#fff;letter-spacing:6px;-webkit-text-stroke:${k3 * 4}px #000;paint-order:stroke fill;text-shadow:0 0 30px #f00">${txt}</div>`;
  const mostrar = (...ps) => todos.forEach(p => { p.g.visible = ps.includes(p); });
  const pon = (p, x, y, z, ry = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
  const caraCam = (p, dist, dx = 0.4, fov = 30, dy = 0.06, ly = -0.18) => { const h = p.cab.getWorldPosition(new THREE.Vector3()); const dir = new THREE.Vector3(Math.sin(p.g.rotation.y), 0, Math.cos(p.g.rotation.y));
    const lado = new THREE.Vector3(dir.z, 0, -dir.x); cam.fov = vert ? fov : fov * 0.8;
    cam.position.copy(h).addScaledVector(dir, dist).addScaledVector(lado, dx).add(new THREE.Vector3(0, dy, 0)); cam.lookAt(h.x, h.y + ly, h.z);
    llave.position.copy(h).addScaledVector(dir, Math.min(1.0, dist * 0.7)).add(new THREE.Vector3(0.2, 0.3, 0)); llave.intensity = 2.4; };
  const expre = (p, t, f, { miedo = 0.6, mirar = [0, 0], spk = null, fase = 0 } = {}) => { p.parpado(parp(t, fase)); p.miedo(miedo + Math.sin(t * 6) * 0.03); p.mirar(...mirar); p.abrir(spk ? habla(spk, t) : 0.02, 0.95);
    p.cab.rotation.set(Math.sin(t * 1.1 + fase) * 0.03, Math.sin(t * 0.7 + fase) * 0.05, Math.sin(t * 0.9) * 0.02); };
  // taxi: TX = posición en la calle (parado frente a la estación)
  const TX = V3(CX + 3, 0, 0);
  const L = (x, y, z) => V3(TX.x + x, y, TX.z + z);
  const enTaxi = (anda) => { taxi.position.copy(TX); taxi.rotation.set(0, 0, 0); taxi.visible = true; calle.visible = !anda; mov.visible = anda; };
  const conductor = (p) => { pon(p, TX.x - 0.38, 1.05, TX.z + 0.3, 0); p.brazos.forEach((b, j) => { b.rotation.set(-1.0, 0, (j ? -1 : 1) * 0.2); }); };
  const pasajero = (p) => { pon(p, TX.x + 0.38, 1.03, TX.z - 0.8, 0); p.brazos.forEach((b, j) => { b.rotation.set(0.05, 0, (j ? 1 : -1) * 0.1); }); };

  return t0 => { const t = t0 + OFF;
    let sh = D.shots[0]; for (const s of D.shots) if (t >= s.t) sh = s;
    const ti = t - sh.t_ini, dur = sh.dur_tot, k = Math.min(1, ti / dur);
    let sub = null; for (const s of D.subs) if (t >= s.t0 && t < s.t1) sub = s;
    let extra = ''; llave.intensity = 0; fria.intensity = 0; barrido.intensity = 0; luzPasillo.intensity = 0;
    dorm.visible = false; sala.visible = false; casas.visible = false; ola.visible = false; restos.visible = true; desp.userData.diploma.visible = false;
    taxi.visible = false; taxiB.visible = false; taxiC.visible = false; calle.visible = true; mov.visible = false; taxi.userData.faro.intensity = 0; taxi.userData.luzIn.intensity = 1.0;
    pintarTax('¥ ' + (710 + 90 * Math.floor(t / 6)).toLocaleString('en-US'));
    const andar = () => { mov.position.set(TX.x, 0, TX.z); movItems.forEach(g => { const z = 40 - ((g.userData.i * 8 + t * 9) % 80); g.position.set(g.userData.lado * 3.6, 0, z); });
      const zz = 6 - ((t * 9) % 12); barrido.position.set(TX.x + 2.2, 3.2, TX.z + zz); barrido.intensity = 6 * Math.max(0, 1 - Math.abs(zz) / 5);
      taxi.position.y = Math.sin(t * 13) * 0.006; };
    switch (sh.n) {
      // ---- dentro del taxi ----
      case 'mujer': case 'mujer_habla': { enTaxi(true); andar(); mostrar(mujer, taxista); conductor(taxista); pasajero(mujer);
        expre(taxista, t, 0, { miedo: 0.3, mirar: [0, 0.3] });
        expre(mujer, t, 0, { miedo: sh.n === 'mujer_habla' ? 1 : 0.7, mirar: sh.n === 'mujer_habla' ? [-0.2, 0.15] : [0.25, -0.3], spk: sh.n === 'mujer_habla' ? 'M' : null, fase: 1 });
        mujer.cab.rotation.x += sh.n === 'mujer' ? 0.18 : 0.05;
        caraCam(mujer, 1.1, 0.25, 58, 0.14, -0.12); fria.intensity = sh.n === 'mujer_habla' ? 1.6 : 0.8; fria.position.copy(L(0.7, 1.45, -1.2)); llave.intensity = 1.0; break; }
      case 'espejo': { enTaxi(true); andar(); mostrar(mujer, taxista); conductor(taxista); pasajero(mujer);
        expre(taxista, t, 0, { miedo: 0.4, mirar: [0, 0.4] }); expre(mujer, t, 0, { miedo: 0.6, mirar: [0, -0.4], fase: 1 }); mujer.cab.rotation.x += 0.25;
        cam.fov = vert ? 48 : 38; cam.position.copy(L(-0.1 - k * 0.05, 1.2, 0.9)); cam.lookAt(L(0.35, 1.0, -0.8)); fria.intensity = 0.8; fria.position.copy(L(0.6, 1.5, -0.6)); break; }
      case 'conductor': case 'conductor_habla': case 'taxista1': case 'giro': { const anda = sh.n !== 'taxista1'; enTaxi(anda); if (anda) andar(); mostrar(taxista); conductor(taxista);
        const h = sh.n === 'conductor_habla';
        expre(taxista, t, 0, { miedo: sh.n === 'taxista1' ? 0.1 : sh.n === 'giro' ? 0.9 : 0.6, mirar: sh.n === 'taxista1' ? [0.5, 0] : [0.1, 0.45], spk: h ? 'T' : null });
        if (sh.n === 'giro') { const a = Math.min(1, ti * 1.6); taxista.cab.rotation.y = a * 1.3; taxista.g.rotation.y = a * 0.3; taxista.mirar(0.6 * a, -0.1);
          cam.fov = vert ? 50 : 40; cam.position.copy(L(0.3, 1.35, -0.95)); cam.lookAt(L(-0.38, 1.0, 0.3)); llave.intensity = 1.6; llave.position.copy(L(0.2, 1.4, -0.3)); }
        else { caraCam(taxista, 1.25, 0.2, 50, 0.05, -0.14); llave.intensity = 1.2; }
        if (sh.n === 'taxista1') extra = ''; break; }
      case 'vacio': case 'vacio2': case 'vacio_j': case 'interior': { enTaxi(sh.n !== 'vacio_j'); if (sh.n !== 'vacio_j') andar(); mostrar();
        if (sh.n === 'vacio') { cam.fov = vert ? 50 : 40; cam.position.copy(L(-0.1, 1.3, 0.55)); cam.lookAt(L(0.35, 0.9, -0.85)); if (ti < 0.25) extra = golpe('VACÍO'); }
        else if (sh.n === 'vacio2') { cam.fov = vert ? 46 : 36; cam.position.copy(L(-0.5, 1.25, -0.4 + k * 0.1)); cam.lookAt(L(0.5, 0.85, -0.8)); }
        else if (sh.n === 'vacio_j') { mostrar(taxista2); conductor(taxista2); expre(taxista2, t, 0, { miedo: 1, mirar: [0.5, -0.2] }); taxista2.cab.rotation.y = 1.2; taxista2.g.rotation.y = 0.3;
          cam.fov = vert ? 52 : 42; cam.position.copy(L(0.05, 1.3, 0.6)); cam.lookAt(L(0.3, 0.9, -0.85)); if (ti < 0.25) extra = golpe('NADIE'); }
        else { cam.fov = vert ? 54 : 44; cam.position.copy(L(0, 1.2, 0.9 - k * 0.2)); cam.lookAt(L(0, 0.85, -1.0)); }
        fria.intensity = 0.5; fria.position.copy(L(0.4, 1.45, -0.6)); break; }
      case 'taximetro': { enTaxi(true); andar(); mostrar(taxista); conductor(taxista); expre(taxista, t, 0, { miedo: 0.5 });
        cam.fov = vert ? 38 : 30; cam.position.copy(L(0.3 + k * 0.03, 1.2, 0.3)); cam.lookAt(L(0.12, 0.95, 1.02)); break; }
      case 'taxista2': case 'taxista2_habla': case 'joven': case 'joven_habla': case 'senala': { enTaxi(true); andar(); mostrar(taxista2, joven); conductor(taxista2); pasajero(joven);
        expre(taxista2, t, 0, { miedo: sh.n === 'taxista2' ? 0.2 : 0.5, mirar: [0.2, 0.4], spk: sh.n === 'taxista2_habla' ? 'S' : null });
        expre(joven, t, 0, { miedo: 0.5, mirar: [0, 0], spk: sh.n === 'joven_habla' ? 'J' : null, fase: 2 });
        if (sh.n === 'senala' || sh.n === 'joven_habla') { joven.brazos[0].rotation.set(-1.45, 0, 0.1); }
        if (sh.n === 'taxista2' || sh.n === 'taxista2_habla') { caraCam(taxista2, 1.25, 0.2, 50, 0.05, -0.14); llave.intensity = 1.2; }
        else if (sh.n === 'senala') { cam.fov = vert ? 50 : 40; cam.position.copy(L(-0.15, 1.2, 0.85)); cam.lookAt(L(0.3, 1.0, -0.7)); }
        else { caraCam(joven, 1.1, 0.25, 58, 0.14, -0.12); llave.intensity = 1.0; }
        fria.intensity = 1.2; fria.position.copy(L(0.6, 1.4, -1.3)); break; }
      // ---- calle / estación ----
      case 'estacion': case 'sube': case 'calle': case 'fila': case 'entrevista': case 'taxista_noche': case 'kudo_cara': {
        taxi.visible = true; taxi.position.copy(TX); taxi.rotation.set(0, 0, 0); taxiB.visible = true; taxiB.position.copy(L(0, 0, -6)); taxiC.visible = true; taxiC.position.copy(L(0, 0, -12));
        if (sh.n === 'estacion') { mostrar(taxista); conductor(taxista); expre(taxista, t, 0, { miedo: 0.1 }); cam.fov = vert ? 52 : 40; cam.position.set(TX.x - 4.5 + k * 0.6, 2.4, TX.z - 6.5); cam.lookAt(TX.x + 2.5, 1.6, TX.z + 2); }
        else if (sh.n === 'sube') { mostrar(taxista, mujer); conductor(taxista); expre(taxista, t, 0, { miedo: 0.1 }); const a = Math.min(1, k * 1.3);
          pon(mujer, TX.x + 3.4 - a * 1.8, 1.62, TX.z - 0.6, -Math.PI / 2 + 0.3); mujer.g.position.y += Math.abs(Math.sin(t * 6)) * 0.02; expre(mujer, t, 0, { miedo: 0.6, mirar: [0, -0.3], fase: 1 }); mujer.cab.rotation.x = 0.2;
          cam.fov = vert ? 46 : 36; cam.position.set(TX.x + 0.9, 1.6, TX.z + 2.4); cam.lookAt(TX.x + 2.4, 1.3, TX.z - 0.6); fria.intensity = 1.5; fria.position.copy(mujer.g.position).add(V3(0.5, 0.4, -0.6)); }
        else if (sh.n === 'calle' || sh.n === 'fila') { if (sh.n === 'fila') { mostrar(kudo); pon(kudo, TX.x + 2.2, 1.62, TX.z - 10 + k * 4, 0); kudo.g.position.y += Math.abs(Math.sin(t * 6)) * 0.02; expre(kudo, t, 0, { miedo: 0.2 }); kudo.brazos[1].rotation.set(-0.9, 0, 0.2); } else mostrar();
          cam.fov = vert ? 54 : 42; cam.position.set(TX.x + 4.3, 1.5 + k * 0.2, TX.z + 2.5 - k * 0.6); cam.lookAt(TX.x + 1.0, 1.2, TX.z - 8); }
        else if (sh.n === 'entrevista' || sh.n === 'kudo_cara') { mostrar(kudo, taxista2); pon(kudo, TX.x + 2.5, 1.62, TX.z - 6.6, -Math.PI / 2 + 0.6); pon(taxista2, TX.x + 1.4, 1.62, TX.z - 6.6, Math.PI / 2 - 0.6);
          expre(kudo, t, 0, { miedo: sh.n === 'kudo_cara' ? 0.9 : 0.2, mirar: [0, 0], fase: 1 }); llave.intensity = 3; llave.position.set(TX.x + 1.95, 2.4, TX.z - 4.8); expre(taxista2, t, 0, { miedo: 0.4, mirar: [0, -0.1] }); kudo.brazos[1].rotation.set(-1.0, 0, 0.3);
          if (sh.n === 'kudo_cara') { caraCam(kudo, 2.3, 0.3, 30); if (k > 0.5) kudo.abrir(0.3); } else { cam.fov = vert ? 46 : 36; cam.position.set(TX.x + 1.95, 1.7, TX.z - 3.3 - k * 0.3); cam.lookAt(TX.x + 1.95, 1.35, TX.z - 6.6); } }
        else { mostrar(taxista); pon(taxista, TX.x + 1.6, 1.62, TX.z - 2.5, Math.PI / 2 - 0.4); expre(taxista, t, 0, { miedo: 0.35, mirar: [-0.2, -0.2] }); caraCam(taxista, 2.3, 0.35, 30); }
        break; }
      case 'carretera': case 'final': { mostrar(); taxi.visible = true; taxi.rotation.set(0, 0, 0); taxi.userData.faro.intensity = 30;
        const z = sh.n === 'final' ? -10 + ti * 5 : -25 + ti * 6; taxi.position.set(CX + 2.5, Math.sin(t * 13) * 0.006, z);
        if (sh.n === 'final') { cam.fov = vert ? 50 : 40; cam.position.set(CX + 1.0, 1.3, -14 + ti * 1.0); cam.lookAt(taxi.position.x, 1.0, z + 2); }
        else { cam.fov = vert ? 46 : 36; cam.position.set(CX - 2.5, 1.6, z + 7); cam.lookAt(taxi.position.x, 1.0, z); } break; }
      // ---- costa ----
      case 'ciudad': case 'ola': case 'ola2': case 'ruinas': case 'ruinas2': case 'costa_noche': case 'colina': case 'llega': { mostrar(); const C = costa.position;
        restos.visible = !['ciudad', 'ola'].includes(sh.n); casas.visible = ['ciudad', 'ola', 'ola2'].includes(sh.n);
        if (sh.n === 'ola' || sh.n === 'ola2') { ola.visible = true; const fz = (sh.n === 'ola' ? -16 + ti * 4.5 : -14 + ti * 5); const hgt = 2.2 + Math.min(1.5, ti * 0.3);
          ola.userData.agua.scale.y = hgt; ola.userData.agua.position.set(0, hgt / 2, fz - 30); ola.userData.espuma.position.set(0, hgt + 0.05 + Math.sin(t * 5) * 0.08, fz);
          casas.children.forEach(c => { const sumer = c.position.z < fz; c.rotation.z = sumer ? 0.25 : 0; c.position.y = sumer ? -1.2 : 0; }); }
        if (sh.n === 'ciudad') { cam.fov = vert ? 56 : 44; cam.position.set(C.x - 8 + k * 6, 14 - k * 2, C.z + 22); cam.lookAt(C.x, 0, C.z - 4); }
        else if (sh.n === 'ola') { cam.fov = vert ? 58 : 46; cam.position.set(C.x + 6, 9, C.z + 20); cam.lookAt(C.x - 2, 1, C.z - 8); }
        else if (sh.n === 'ola2') { cam.fov = vert ? 54 : 44; cam.position.set(C.x + 19, 12, C.z + 9); cam.lookAt(C.x + 2, 0.5, C.z - 6); }
        else if (sh.n === 'ruinas' || sh.n === 'ruinas2') { cam.fov = vert ? 50 : 40; cam.position.set(C.x - 4 + k * 3, sh.n === 'ruinas' ? 1.6 : 5, C.z + 14 - k * 2); cam.lookAt(C.x, 0.3, C.z - 6); }
        else if (sh.n === 'costa_noche') { cam.fov = vert ? 54 : 44; cam.position.set(C.x - 10 + k * 4, 4, C.z + 18); cam.lookAt(C.x + 4, 0, C.z - 4); }
        else { taxi.visible = true; taxi.rotation.set(0, Math.PI, 0); taxi.userData.faro.intensity = 30; const a = sh.n === 'llega' ? Math.min(1, ti / 3) : 1; taxi.position.set(C.x + 24, 5, C.z + 10 - a * 4);
          if (sh.n === 'colina') { taxi.visible = false; cam.fov = vert ? 50 : 40; cam.position.set(C.x + 10, 3.5, C.z + 22 - k * 2); cam.lookAt(C.x + 24, 5, C.z + 4); }
          else { cam.fov = vert ? 46 : 36; cam.position.set(C.x + 18.5, 6.4, C.z + 2.5); cam.lookAt(C.x + 24, 5.4, C.z + 7); } }
        break; }
      // ---- despacho ----
      case 'kudo_uni': case 'hara': case 'hara2': { mostrar(); const P = desp.position;
        if (sh.n === 'kudo_uni') { mostrar(kudo); pon(kudo, P.x, 1.18, P.z - 0.6, 0); expre(kudo, t, 0, { miedo: 0.2, mirar: [0, -0.5] }); kudo.brazos.forEach(b => b.rotation.x = -1.1);
          cam.fov = vert ? 44 : 34; cam.position.set(P.x + 1.3, 1.7, P.z + 1.9 - k * 0.3); cam.lookAt(P.x, 1.0, P.z - 0.3); }
        else { desp.userData.diploma.visible = true; mostrar(hara); pon(hara, P.x, 1.18, P.z - 0.6, 0); expre(hara, t, 0, { miedo: 0.1, mirar: [0.2, 0] }); hara.enojo(0.15); hara.brazos.forEach(b => b.rotation.x = -0.9);
          if (sh.n === 'hara') caraCam(hara, 2.3, 0.35, 30); else { cam.fov = vert ? 44 : 34; cam.position.set(P.x - 1.2, 1.6, P.z + 1.8); cam.lookAt(P.x, 1.1, P.z - 0.5); } }
        break; }
      case 'periodico': case 'registro': { mostrar(); taxi.visible = true; taxi.position.copy(TX); taxi.rotation.set(0, 0, 0);
        cam.fov = vert ? 52 : 40; cam.position.set(TX.x - 3 + k * 0.5, 2.0, TX.z - 6); cam.lookAt(TX.x + 3, 2.0, TX.z + 3);
        if (sh.n === 'periodico') { if (k > 0.12) extra = papelHTML('ASAHI SHIMBUN · ENERO 2016', 'Taxistas de Ishinomaki cuentan que llevaron pasajeros que <b>desaparecían</b> del asiento de atrás. Lo investigó una estudiante de la Universidad Tohoku Gakuin.', 'Ishinomaki, Miyagi'); }
        else if (k > 0.1) extra = papelHTML('REGISTRO DE VIAJES · ISHINOMAKI · 2011', 'Estación → Minamihama<br>Taxímetro: ENCENDIDO<br>Tarifa: <b>NO COBRADA</b>', 'Pasajero: —'); break; }
    }
    const hora = sh.hora || '';
    if (sh.v % 3 === 1) cam.fov *= 0.8; else if (sh.v % 3 === 2) { cam.fov *= 0.9; cam.position.y += 0.06; cam.position.x += 0.06; }
    cam.updateProjectionMatrix();
    const cab = sh.cab ? cabHTML(sh.cab[0], sh.cab[1]) : '';
    texto(null, null, horaHTML(hora) + cab + extra + (sub ? subHTML(sub.txt, sub.key) : ''));
    renderer.render(scene, cam);
  };
}
