export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const collection_2_asc: number[] = [];
  for (let i = collection_2.length - 1; i >= 0; i--) {
    collection_2_asc.push(collection_2[i]);
  }

  const mergeTwoAsc = (a: number[], b: number[]): number[] => {
    const result: number[] = [];
    let [i, j] = [0, 0];

    while (i < a.length && j < b.length) {
      if (a[i] <= b[j]) {
        result.push(a[i]);
        i++;
      } else {
        result.push(b[j]);
        j++;
      }
    }
    while (i < a.length) {
      result.push(a[i]);
      i++;
    }
    while (j < b.length) {
      result.push(b[j]);
      j++;
    }

    return result;
  };

  const sorted12 = mergeTwoAsc(collection_1, collection_2_asc);
  const sorted123 = mergeTwoAsc(sorted12, collection_3);

  return sorted123;
};

export function IsSortedAsc(collection: number[]): boolean {
    for (let i = 1; i < collection.length; i++) {
      if (collection[i] < collection[i - 1]) {
        return false;
      }
    }
    return true;
  }