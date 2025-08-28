import { merge, IsSortedAsc } from "../src/merge";

describe("merge function", () => {
  it("should merge three sorted arrays correctly", () => {
    const collection_1: number[] = [1, 3, 5];
    const collection_2: number[] = [9, 7, 4, 2];
    const collection_3: number[] = [6, 8, 10];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("should handle empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
    expect(merge([], [3, 2, 1], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [5, 6])).toEqual([5, 6]);
  });

  it("should handle arrays with duplicates", () => {
    const collection_1: number[] = [1, 2, 2];
    const collection_2: number[] = [5, 3, 2];
    const collection_3: number[] = [2, 6];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual([1, 2, 2, 2, 2, 3, 5, 6]);
  });

  it("should handle negative numbers", () => {
    const collection_1: number[] = [-5, -3, -1];
    const collection_2: number[] = [2, 0, -2];
    const collection_3: number[] = [-4, 1];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual([-5, -4, -3, -2, -1, 0, 1, 2]);
  });

  it("should handle single-element arrays", () => {
    const collection_1: number[] = [1];
    const collection_2: number[] = [3];
    const collection_3: number[] = [2];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual([1, 2, 3]);
  });

  it("should merge correctly when the first array is empty", () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [8, 5, 2];
    const collection_3: number[] = [1, 7];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual([1, 2, 5, 7, 8]);
  });

  it("should merge correctly when the second array is empty", () => {
    const collection_1: number[] = [3, 6];
    const collection_2: number[] = [];
    const collection_3: number[] = [1, 2, 5];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual([1, 2, 3, 5, 6]);
  });

  it("should merge correctly when the third array is empty", () => {
    const collection_1: number[] = [4, 9];
    const collection_2: number[] = [5, 3, 1];
    const collection_3: number[] = [];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual([1, 3, 4, 5, 9]);
  });

  it("should return reversed collection_2 when collection_1 and collection_3 are empty", () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [5, 4, 3, 2, 1];
    const collection_3: number[] = [];

    const result = merge(collection_1, collection_2, collection_3);
    expect(IsSortedAsc(result)).toEqual(true);
    expect(result).toEqual(collection_2.toReversed()); // reversed
  });
});
