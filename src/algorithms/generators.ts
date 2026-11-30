import type { AlgorithmId, ArrayElement, PresetType, SortStep } from '../types/sorting';

export function createArrayFromValues(values: number[]): ArrayElement[] {
  return values.map((value, idx) => ({
    id: `el-${idx}-${value}-${Math.random().toString(36).slice(2, 6)}`,
    value,
  }));
}

export function generatePresetValues(preset: PresetType, size: number): number[] {
  const clamped = Math.max(4, Math.min(32, size));
  if (preset === 'reversed') {
    return Array.from({ length: clamped }, (_, i) =>
      Math.round(12 + ((clamped - 1 - i) / Math.max(1, clamped - 1)) * 84)
    );
  }
  if (preset === 'nearly-sorted') {
    const arr = Array.from({ length: clamped }, (_, i) =>
      Math.round(12 + (i / Math.max(1, clamped - 1)) * 84)
    );
    const swaps = Math.max(1, Math.floor(clamped / 5));
    for (let s = 0; s < swaps; s++) {
      const a = Math.floor(Math.random() * (clamped - 1));
      const b = a + 1;
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
    return arr;
  }
  if (preset === 'few-unique') {
    const pool = [18, 36, 54, 72, 90];
    return Array.from({ length: clamped }, () => pool[Math.floor(Math.random() * pool.length)]);
  }
  // random
  return Array.from({ length: clamped }, () => Math.floor(Math.random() * 85) + 12);
}

const cloneArr = (arr: ArrayElement[]): ArrayElement[] => arr.map((item) => ({ ...item }));

export function generateSortSteps(algo: AlgorithmId, initial: ArrayElement[]): SortStep[] {
  switch (algo) {
    case 'bubble':
      return bubbleSteps(initial);
    case 'selection':
      return selectionSteps(initial);
    case 'insertion':
      return insertionSteps(initial);
    case 'shell':
      return shellSteps(initial);
    case 'merge':
      return mergeSteps(initial);
    case 'quick':
      return quickSteps(initial);
    case 'heap':
      return heapSteps(initial);
    case 'tim':
      return timSteps(initial);
    case 'counting':
      return countingSteps(initial);
    case 'radix':
      return radixSteps(initial);
  }
}

function bubbleSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: 'Siap memulai Bubble Sort! Kita akan membandingkan pasangan bersebelahan dari kiri ke kanan.',
    codeLine: 1,
    comparisons,
    swaps,
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({
        array: cloneArr(arr),
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        pointers: { j, 'j+1': j + 1 },
        narration: `Membandingkan ${arr[j].value} dan ${arr[j + 1].value}. Apakah ${arr[j].value} > ${arr[j + 1].value}?`,
        codeLine: 4,
        comparisons,
        swaps,
      });

      if (arr[j].value > arr[j + 1].value) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        swapped = true;
        steps.push({
          array: cloneArr(arr),
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          pointers: { j, 'j+1': j + 1 },
          narration: `Ya! ${arr[j + 1].value} lebih besar dari ${arr[j].value}, tukar posisi keduanya.`,
          codeLine: 5,
          comparisons,
          swaps,
        });
      }
    }
    sorted.push(n - 1 - i);
    if (!swapped) {
      for (let k = 0; k < n; k++) {
        if (!sorted.includes(k)) sorted.push(k);
      }
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [],
        sorted: [...sorted],
        pointers: {},
        narration: 'Tidak ada pertukaran di putaran ini! Artinya seluruh array sudah terurut sempurna.',
        codeLine: 7,
        comparisons,
        swaps,
        isDone: true,
      });
      return steps;
    }
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Semua gelembung terbesar sudah mengapung ke posisi yang tepat.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function selectionSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: 'Siap memulai Selection Sort! Kita akan mencari angka terkecil untuk setiap posisi.',
    codeLine: 1,
    comparisons,
    swaps,
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      array: cloneArr(arr),
      comparing: [i],
      swapping: [],
      sorted: [...sorted],
      pointers: { i, min: minIdx },
      narration: `Putaran ${i + 1}: Anggap ${arr[minIdx].value} (indeks ${i}) sebagai nilai terkecil sementara.`,
      codeLine: 2,
      comparisons,
      swaps,
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      steps.push({
        array: cloneArr(arr),
        comparing: [minIdx, j],
        swapping: [],
        sorted: [...sorted],
        pointers: { i, min: minIdx, j },
        narration: `Bandingkan kandidat terkecil (${arr[minIdx].value}) dengan ${arr[j].value}.`,
        codeLine: 4,
        comparisons,
        swaps,
      });

      if (arr[j].value < arr[minIdx].value) {
        minIdx = j;
        steps.push({
          array: cloneArr(arr),
          comparing: [minIdx],
          swapping: [],
          sorted: [...sorted],
          pointers: { i, min: minIdx, j },
          narration: `Ketemu yang lebih kecil! Sekarang ${arr[minIdx].value} menjadi kandidat terkecil baru.`,
          codeLine: 5,
          comparisons,
          swaps,
        });
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [i, minIdx],
        sorted: [...sorted],
        pointers: { i, min: minIdx },
        narration: `Tukar nilai terkecil (${arr[i].value}) ke posisi depan indeks ${i}.`,
        codeLine: 7,
        comparisons,
        swaps,
      });
    }
    sorted.push(i);
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Setiap elemen terkecil telah dipilih dan ditempatkan secara berurutan.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function insertionSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [0],
    pointers: { i: 0 },
    narration: 'Elemen pertama dianggap sudah terurut. Sekarang kita sisipkan elemen berikutnya satu per satu!',
    codeLine: 1,
    comparisons,
    swaps,
  });

  for (let i = 1; i < n; i++) {
    const keyVal = arr[i].value;
    let j = i;
    const sortedSoFar = Array.from({ length: i }, (_, idx) => idx);

    steps.push({
      array: cloneArr(arr),
      comparing: [i],
      swapping: [],
      sorted: sortedSoFar,
      pivot: i,
      pointers: { key: i },
      narration: `Ambil kartu baru: ${keyVal}. Mari cari posisi yang pas di sebelah kiri!`,
      codeLine: 2,
      comparisons,
      swaps,
    });

    while (j > 0) {
      comparisons++;
      steps.push({
        array: cloneArr(arr),
        comparing: [j - 1, j],
        swapping: [],
        sorted: sortedSoFar.filter((idx) => idx !== j && idx !== j - 1),
        pivot: j,
        pointers: { 'j-1': j - 1, key: j },
        narration: `Bandingkan ${arr[j - 1].value} dengan kartu ${arr[j].value}.`,
        codeLine: 4,
        comparisons,
        swaps,
      });

      if (arr[j - 1].value > arr[j].value) {
        [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        swaps++;
        j--;
        steps.push({
          array: cloneArr(arr),
          comparing: [],
          swapping: [j, j + 1],
          sorted: sortedSoFar.filter((idx) => idx !== j && idx !== j + 1),
          pivot: j,
          pointers: { key: j },
          narration: `${arr[j + 1].value} lebih besar, geser ke kanan untuk memberi ruang bagi ${arr[j].value}.`,
          codeLine: 5,
          comparisons,
          swaps,
        });
      } else {
        break;
      }
    }

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      pointers: {},
      narration: `Kartu ${arr[j].value} berhasil disisipkan di posisi indeks ${j}!`,
      codeLine: 7,
      comparisons,
      swaps,
    });
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Semua kartu telah tersusun rapi di tangan.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function mergeSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: 'Siap memulai Merge Sort! Array akan dipecah menjadi dua bagian berulang kali, lalu digabung terurut.',
    codeLine: 1,
    comparisons,
    swaps,
  });

  function mergeSort(left: number, right: number) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      range: [left, right],
      mergeSplit: { left, mid, right, phase: 'divide' },
      pointers: { L: left, M: mid, R: right },
      narration: `Memecah rentang [${left}..${right}] menjadi bagian kiri [${left}..${mid}] dan kanan [${mid + 1}..${right}].`,
      codeLine: 3,
      comparisons,
      swaps,
    });

    mergeSort(left, mid);
    mergeSort(mid + 1, right);
    merge(left, mid, right);
  }

  function merge(left: number, mid: number, right: number) {
    const leftPart = arr.slice(left, mid + 1).map((x) => ({ ...x }));
    const rightPart = arr.slice(mid + 1, right + 1).map((x) => ({ ...x }));
    let i = 0;
    let j = 0;
    let k = left;

    // Pindahkan elemen terpilih ke indeks k sambil menjaga keunikan id di seluruh array
    const placeAt = (chosen: ArrayElement, targetIdx: number) => {
      const srcIdx = arr.findIndex((item, idx) => idx >= targetIdx && item.id === chosen.id);
      if (srcIdx > targetIdx) {
        const [moved] = arr.splice(srcIdx, 1);
        arr.splice(targetIdx, 0, moved);
      }
    };

    while (i < leftPart.length && j < rightPart.length) {
      comparisons++;
      const leftVal = leftPart[i].value;
      const rightVal = rightPart[j].value;
      const leftPos = arr.findIndex((item, idx) => idx >= k && item.id === leftPart[i].id);
      const rightPos = arr.findIndex((item, idx) => idx >= k && item.id === rightPart[j].id);
      steps.push({
        array: cloneArr(arr),
        comparing: [leftPos, rightPos].filter((idx) => idx >= 0 && idx <= right),
        swapping: [],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { L: left, k, R: right },
        narration: `Menggabungkan [${left}..${mid}] & [${mid + 1}..${right}]: membandingkan ${leftVal} (kiri) dan ${rightVal} (kanan).`,
        codeLine: 6,
        comparisons,
        swaps,
      });

      if (leftVal <= rightVal) {
        placeAt(leftPart[i], k);
        i++;
      } else {
        placeAt(rightPart[j], k);
        j++;
      }
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [k],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { L: left, k, R: right },
        narration: `Memindahkan nilai lebih kecil (${arr[k].value}) ke posisi indeks ${k}.`,
        codeLine: 7,
        comparisons,
        swaps,
      });
      k++;
    }

    while (i < leftPart.length) {
      placeAt(leftPart[i], k);
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [k],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { k },
        narration: `Menyalin sisa bagian kiri (${arr[k].value}) ke posisi indeks ${k}.`,
        codeLine: 7,
        comparisons,
        swaps,
      });
      i++;
      k++;
    }

    while (j < rightPart.length) {
      placeAt(rightPart[j], k);
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [k],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { k },
        narration: `Menyalin sisa bagian kanan (${arr[k].value}) ke posisi indeks ${k}.`,
        codeLine: 7,
        comparisons,
        swaps,
      });
      j++;
      k++;
    }

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      range: [left, right],
      mergeSplit: { left, mid, right, phase: 'merged' },
      pointers: { L: left, R: right },
      narration: `Bagian [${left}..${right}] selesai digabungkan menjadi satu kelompok terurut!`,
      codeLine: 7,
      comparisons,
      swaps,
    });
  }

  mergeSort(0, n - 1);

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Semua bagian kecil telah digabungkan kembali menjadi barisan terurut.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function quickSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  const sortedSet = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: 'Siap memulai Quick Sort! Kita akan memilih elemen pivot lalu mempartisi elemen lain di sekitarnya.',
    codeLine: 1,
    comparisons,
    swaps,
  });

  function quickSort(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high);
      sortedSet.add(pi);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    } else if (low === high && low >= 0 && low < n) {
      sortedSet.add(low);
    }
  }

  function partition(low: number, high: number): number {
    const pivotVal = arr[high].value;
    let i = low - 1;

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: Array.from(sortedSet),
      pivot: high,
      range: [low, high],
      pointers: { low, pivot: high },
      narration: `Memilih ${pivotVal} (indeks ${high}) sebagai Pivot untuk rentang [${low}..${high}].`,
      codeLine: 3,
      comparisons,
      swaps,
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      steps.push({
        array: cloneArr(arr),
        comparing: [j, high],
        swapping: [],
        sorted: Array.from(sortedSet),
        pivot: high,
        range: [low, high],
        pointers: { ...(i >= low ? { i } : {}), j, pivot: high },
        narration: `Bandingkan ${arr[j].value} dengan Pivot (${pivotVal}).`,
        codeLine: 7,
        comparisons,
        swaps,
      });

      if (arr[j].value < pivotVal) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          steps.push({
            array: cloneArr(arr),
            comparing: [],
            swapping: [i, j],
            sorted: Array.from(sortedSet),
            pivot: high,
            range: [low, high],
            pointers: { i, j, pivot: high },
            narration: `${arr[i].value} < ${pivotVal}, tukar ke sisi kiri partisi (indeks ${i}).`,
            codeLine: 7,
            comparisons,
            swaps,
          });
        }
      }
    }

    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      swaps++;
    }
    const pivotFinal = i + 1;
    sortedSet.add(pivotFinal);

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [pivotFinal],
      sorted: Array.from(sortedSet),
      pivot: pivotFinal,
      range: [low, high],
      pointers: { pivot: pivotFinal },
      narration: `Pivot ${arr[pivotFinal].value} ditempatkan di posisi final indeks ${pivotFinal}!`,
      codeLine: 3,
      comparisons,
      swaps,
    });

    return pivotFinal;
  }

  quickSort(0, n - 1);

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Semua pivot dan partisi telah menempatkan setiap angka di posisi tepatnya.',
    codeLine: 5,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function heapSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: 'Tahap 1: Membangun Max-Heap agar angka terbesar naik ke puncak pohon (indeks 0).',
    codeLine: 1,
    comparisons,
    swaps,
  });

  function heapify(heapSize: number, root: number) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < heapSize) {
      comparisons++;
      steps.push({
        array: cloneArr(arr),
        comparing: [largest, left],
        swapping: [],
        sorted: [...sorted],
        pointers: { parent: root, left },
        narration: `Membandingkan induk ${arr[largest].value} dengan anak kiri ${arr[left].value}.`,
        codeLine: 5,
        comparisons,
        swaps,
      });
      if (arr[left].value > arr[largest].value) {
        largest = left;
      }
    }

    if (right < heapSize) {
      comparisons++;
      steps.push({
        array: cloneArr(arr),
        comparing: [largest, right],
        swapping: [],
        sorted: [...sorted],
        pointers: { parent: root, right },
        narration: `Membandingkan kandidat terbesar ${arr[largest].value} dengan anak kanan ${arr[right].value}.`,
        codeLine: 5,
        comparisons,
        swaps,
      });
      if (arr[right].value > arr[largest].value) {
        largest = right;
      }
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [root, largest],
        sorted: [...sorted],
        pointers: { root, largest },
        narration: `Naikkan ${arr[root].value} ke posisi induk (indeks ${root}) agar sifat Max-Heap terjaga.`,
        codeLine: 6,
        comparisons,
        swaps,
      });
      heapify(heapSize, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    swaps++;
    sorted.push(i);
    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [0, i],
      sorted: [...sorted],
      pointers: { puncak: 0, akhir: i },
      narration: `Panen juara ${arr[i].value} dari puncak (0) ke posisi akhir indeks ${i}!`,
      codeLine: 3,
      comparisons,
      swaps,
    });
    heapify(i, 0);
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Seluruh turnamen Max-Heap selesai dan array terurut sempurna.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function shellSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: 'Siap memulai Shell Sort! Kita akan mengurutkan elemen yang terpisah jarak (gap) besar, lalu memperkecil gap hingga 1.',
    codeLine: 1,
    comparisons,
    swaps,
  });

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      pointers: { gap },
      narration: `Memulai putaran baru dengan jarak lompatan gap = ${gap}.`,
      codeLine: 2,
      comparisons,
      swaps,
    });

    for (let i = gap; i < n; i++) {
      let j = i;
      while (j >= gap) {
        comparisons++;
        steps.push({
          array: cloneArr(arr),
          comparing: [j - gap, j],
          swapping: [],
          sorted: [],
          pivot: j,
          pointers: { [`j-${gap}`]: j - gap, j },
          narration: `Gap ${gap}: Bandingkan ${arr[j - gap].value} (indeks ${j - gap}) dengan ${arr[j].value} (indeks ${j}).`,
          codeLine: 5,
          comparisons,
          swaps,
        });

        if (arr[j - gap].value > arr[j].value) {
          [arr[j - gap], arr[j]] = [arr[j], arr[j - gap]];
          swaps++;
          steps.push({
            array: cloneArr(arr),
            comparing: [],
            swapping: [j - gap, j],
            sorted: [],
            pivot: j - gap,
            pointers: { [`j-${gap}`]: j - gap, j },
            narration: `${arr[j].value} > ${arr[j - gap].value}, tukar posisi melompati jarak gap = ${gap}!`,
            codeLine: 6,
            comparisons,
            swaps,
          });
          j -= gap;
        } else {
          break;
        }
      }
    }
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Setelah gap mencapai 1, seluruh elemen telah terurut sempurna.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function timSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const RUN = 4;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: `Siap memulai Tim Sort! Array dibagi menjadi blok kecil (run) berukuran ${RUN}, diurutkan dengan Insertion Sort lalu digabungkan dengan Merge Sort.`,
    codeLine: 1,
    comparisons,
    swaps,
  });

  // Tahap 1: Insertion Sort pada setiap run berukuran RUN
  for (let start = 0; start < n; start += RUN) {
    const end = Math.min(start + RUN - 1, n - 1);
    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      range: [start, end],
      pointers: { start, end },
      narration: `Tahap Run: Mengurutkan blok [${start}..${end}] menggunakan Insertion Sort.`,
      codeLine: 2,
      comparisons,
      swaps,
    });

    for (let i = start + 1; i <= end; i++) {
      let j = i;
      while (j > start) {
        comparisons++;
        steps.push({
          array: cloneArr(arr),
          comparing: [j - 1, j],
          swapping: [],
          sorted: [],
          pivot: j,
          range: [start, end],
          pointers: { 'j-1': j - 1, key: j },
          narration: `Run [${start}..${end}]: Bandingkan ${arr[j - 1].value} dengan ${arr[j].value}.`,
          codeLine: 3,
          comparisons,
          swaps,
        });

        if (arr[j - 1].value > arr[j].value) {
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          swaps++;
          j--;
          steps.push({
            array: cloneArr(arr),
            comparing: [],
            swapping: [j, j + 1],
            sorted: [],
            pivot: j,
            range: [start, end],
            pointers: { key: j },
            narration: `Geser ${arr[j + 1].value} ke kanan agar ${arr[j].value} masuk ke posisi yang tepat dalam run.`,
            codeLine: 3,
            comparisons,
            swaps,
          });
        } else {
          break;
        }
      }
    }
  }

  const placeAt = (chosen: ArrayElement, targetIdx: number) => {
    const srcIdx = arr.findIndex((item, idx) => idx >= targetIdx && item.id === chosen.id);
    if (srcIdx > targetIdx) {
      const [moved] = arr.splice(srcIdx, 1);
      arr.splice(targetIdx, 0, moved);
    }
  };

  function mergeRun(left: number, mid: number, right: number) {
    const leftPart = arr.slice(left, mid + 1).map((x) => ({ ...x }));
    const rightPart = arr.slice(mid + 1, right + 1).map((x) => ({ ...x }));
    let i = 0;
    let j = 0;
    let k = left;

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      range: [left, right],
      mergeSplit: { left, mid, right, phase: 'divide' },
      pointers: { L: left, M: mid, R: right },
      narration: `Siap menggabungkan run kiri [${left}..${mid}] dan run kanan [${mid + 1}..${right}].`,
      codeLine: 6,
      comparisons,
      swaps,
    });

    while (i < leftPart.length && j < rightPart.length) {
      comparisons++;
      const leftVal = leftPart[i].value;
      const rightVal = rightPart[j].value;
      const leftPos = arr.findIndex((item, idx) => idx >= k && item.id === leftPart[i].id);
      const rightPos = arr.findIndex((item, idx) => idx >= k && item.id === rightPart[j].id);
      steps.push({
        array: cloneArr(arr),
        comparing: [leftPos, rightPos].filter((idx) => idx >= 0 && idx <= right),
        swapping: [],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { L: left, k, R: right },
        narration: `Merge Run: membandingkan ${leftVal} (kiri) dan ${rightVal} (kanan).`,
        codeLine: 7,
        comparisons,
        swaps,
      });

      if (leftVal <= rightVal) {
        placeAt(leftPart[i], k);
        i++;
      } else {
        placeAt(rightPart[j], k);
        j++;
      }
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [k],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { L: left, k, R: right },
        narration: `Menempatkan nilai lebih kecil (${arr[k].value}) ke indeks ${k}.`,
        codeLine: 7,
        comparisons,
        swaps,
      });
      k++;
    }

    while (i < leftPart.length) {
      placeAt(leftPart[i], k);
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [k],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { k },
        narration: `Menyalin sisa run kiri (${arr[k].value}) ke indeks ${k}.`,
        codeLine: 7,
        comparisons,
        swaps,
      });
      i++;
      k++;
    }

    while (j < rightPart.length) {
      placeAt(rightPart[j], k);
      swaps++;
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [k],
        sorted: [],
        range: [left, right],
        mergeSplit: { left, mid, right, phase: 'merge' },
        pointers: { k },
        narration: `Menyalin sisa run kanan (${arr[k].value}) ke indeks ${k}.`,
        codeLine: 7,
        comparisons,
        swaps,
      });
      j++;
      k++;
    }

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      range: [left, right],
      mergeSplit: { left, mid, right, phase: 'merged' },
      pointers: { L: left, R: right },
      narration: `Run [${left}..${right}] selesai digabungkan secara terurut!`,
      codeLine: 7,
      comparisons,
      swaps,
    });
  }

  // Tahap 2: Merge run secara bertahap (size = RUN, 2*RUN, 4*RUN, ...)
  for (let size = RUN; size < n; size *= 2) {
    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      pointers: {},
      narration: `Tahap Merge: Menggabungkan pasangan run berukuran ${size} menjadi ukuran ${size * 2}.`,
      codeLine: 5,
      comparisons,
      swaps,
    });

    for (let left = 0; left < n; left += 2 * size) {
      const mid = Math.min(left + size - 1, n - 1);
      const right = Math.min(left + 2 * size - 1, n - 1);
      if (mid < right) {
        mergeRun(left, mid, right);
      }
    }
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Seluruh run telah diurutkan dan digabungkan oleh Tim Sort.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function countingSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  const comparisons = 0; // Counting Sort adalah algoritma non-perbandingan!
  let swaps = 0;

  const maxVal = n > 0 ? Math.max(...arr.map((el) => el.value)) : 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: `Siap memulai Counting Sort! Tanpa membandingkan antar elemen, kita akan menghitung frekuensi tiap nilai (0..${maxVal}).`,
    codeLine: 1,
    comparisons,
    swaps,
  });

  const count = new Array<number>(maxVal + 1).fill(0);

  // Tahap 1: Hitung frekuensi setiap elemen
  for (let i = 0; i < n; i++) {
    const val = arr[i].value;
    count[val]++;
    steps.push({
      array: cloneArr(arr),
      comparing: [i],
      swapping: [],
      sorted: [],
      pointers: { i },
      narration: `Menghitung nilai ${val} di indeks ${i} → tabel count[${val}] = ${count[val]}.`,
      codeLine: 3,
      comparisons,
      swaps,
    });
  }

  // Tahap 2: Prefix sum (posisi kumulatif)
  const prefix = [...count];
  for (let v = 1; v <= maxVal; v++) {
    prefix[v] += prefix[v - 1];
  }

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: 'Menghitung jumlah kumulatif (prefix sum) untuk menentukan indeks posisi akhir setiap angka secara stabil.',
    codeLine: 4,
    comparisons,
    swaps,
  });

  // Bangun urutan output yang stabil (iterasi kanan ke kiri)
  const output = new Array<ArrayElement>(n);
  const posCounter = [...prefix];
  for (let i = n - 1; i >= 0; i--) {
    const val = arr[i].value;
    posCounter[val]--;
    output[posCounter[val]] = arr[i];
  }

  // Tahap 3: Tempatkan elemen satu per satu ke posisi akhirnya sambil menjaga keunikan id
  const placeAt = (chosen: ArrayElement, targetIdx: number) => {
    const srcIdx = arr.findIndex((item, idx) => idx >= targetIdx && item.id === chosen.id);
    if (srcIdx > targetIdx) {
      const [moved] = arr.splice(srcIdx, 1);
      arr.splice(targetIdx, 0, moved);
    }
  };

  const sortedIndices: number[] = [];
  for (let k = 0; k < n; k++) {
    const chosen = output[k];
    placeAt(chosen, k);
    swaps++;
    sortedIndices.push(k);
    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [k],
      sorted: [...sortedIndices],
      pointers: { pos: k },
      narration: `Menempatkan nilai ${chosen.value} langsung ke indeks final ${k} berdasarkan tabel kumulatif.`,
      codeLine: 6,
      comparisons,
      swaps,
    });
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Seluruh angka tersusun rapi dengan 0 perbandingan berkat tabel frekuensi Counting Sort.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}

function radixSteps(initial: ArrayElement[]): SortStep[] {
  const arr = cloneArr(initial);
  const n = arr.length;
  const steps: SortStep[] = [];
  const comparisons = 0; // Radix Sort adalah algoritma non-perbandingan!
  let swaps = 0;

  const maxVal = n > 0 ? Math.max(...arr.map((el) => el.value)) : 0;

  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    narration: `Siap memulai LSD Radix Sort! Angka akan dikelompokkan ke ember digit 0–9 mulai dari satuan hingga digit terbesar (maks ${maxVal}).`,
    codeLine: 1,
    comparisons,
    swaps,
  });

  const placeAt = (chosen: ArrayElement, targetIdx: number) => {
    const srcIdx = arr.findIndex((item, idx) => idx >= targetIdx && item.id === chosen.id);
    if (srcIdx > targetIdx) {
      const [moved] = arr.splice(srcIdx, 1);
      arr.splice(targetIdx, 0, moved);
    }
  };

  const getPlaceName = (exp: number) => {
    if (exp === 1) return 'satuan';
    if (exp === 10) return 'puluhan';
    if (exp === 100) return 'ratusan';
    return `10^${Math.round(Math.log10(exp))}`;
  };

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const placeName = getPlaceName(exp);
    const buckets: ArrayElement[][] = Array.from({ length: 10 }, () => []);

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: [],
      pointers: {},
      narration: `Putaran digit ${placeName} (exp = ${exp}): Menyiapkan 10 ember kosong (digit 0 sampai 9).`,
      codeLine: 3,
      comparisons,
      swaps,
    });

    // Masukkan tiap elemen ke bucket sesuai digit aktifnya
    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i].value / exp) % 10;
      buckets[digit].push({ ...arr[i] });
      steps.push({
        array: cloneArr(arr),
        comparing: [i],
        swapping: [],
        sorted: [],
        pointers: { i, [`d=${digit}`]: i },
        narration: `Digit ${placeName} dari ${arr[i].value} adalah ${digit} → masukkan ke ember (bucket) ${digit}.`,
        codeLine: 4,
        comparisons,
        swaps,
      });
    }

    // Gabungkan isi ember 0..9 secara stabil
    const nextOrder: ArrayElement[] = [];
    for (let b = 0; b < 10; b++) {
      for (const el of buckets[b]) {
        nextOrder.push(el);
      }
    }

    const isLastPass = Math.floor(maxVal / (exp * 10)) === 0;
    const placedSoFar: number[] = [];

    for (let k = 0; k < n; k++) {
      const chosen = nextOrder[k];
      const digit = Math.floor(chosen.value / exp) % 10;
      placeAt(chosen, k);
      swaps++;
      if (isLastPass) placedSoFar.push(k);
      steps.push({
        array: cloneArr(arr),
        comparing: [],
        swapping: [k],
        sorted: isLastPass ? [...placedSoFar] : [],
        pointers: { pos: k },
        narration: `Ambil ${chosen.value} dari ember ${digit} (digit ${placeName} = ${digit}) ke indeks ${k}.`,
        codeLine: 6,
        comparisons,
        swaps,
      });
    }

    steps.push({
      array: cloneArr(arr),
      comparing: [],
      swapping: [],
      sorted: isLastPass ? Array.from({ length: n }, (_, idx) => idx) : [],
      pointers: {},
      narration: `Putaran digit ${placeName} selesai! Array kini terurut berdasarkan digit ${placeName}.`,
      codeLine: 7,
      comparisons,
      swaps,
    });
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push({
    array: cloneArr(arr),
    comparing: [],
    swapping: [],
    sorted: allSorted,
    pointers: {},
    narration: 'Selesai! Seluruh digit dari satuan hingga tertinggi telah diurutkan oleh Radix Sort.',
    codeLine: 7,
    comparisons,
    swaps,
    isDone: true,
  });
  return steps;
}
