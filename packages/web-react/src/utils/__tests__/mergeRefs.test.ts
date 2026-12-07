import { createRef } from 'react';
import { mergeRefs } from '../mergeRefs';

describe('mergeRefs', () => {
  it('should set ref objects and call callback refs', () => {
    const element = document.createElement('div');
    const objectRef = createRef<HTMLDivElement>();
    const callbackRef = jest.fn();

    mergeRefs(objectRef, callbackRef, undefined, null)(element);

    expect(objectRef.current).toBe(element);
    expect(callbackRef).toHaveBeenCalledWith(element);
  });

  it('should call the cleanup of a callback ref when the element detaches', () => {
    const element = document.createElement('div');
    const cleanup = jest.fn();
    const callbackRef = jest.fn(() => cleanup);
    const merged = mergeRefs(callbackRef);

    merged(element);

    expect(callbackRef).toHaveBeenCalledTimes(1);
    expect(cleanup).not.toHaveBeenCalled();

    merged(null);

    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(callbackRef).toHaveBeenCalledTimes(1);
  });

  it('should call a callback ref without cleanup with null when the element detaches', () => {
    const element = document.createElement('div');
    const callbackRef = jest.fn();
    const merged = mergeRefs(callbackRef);

    merged(element);
    merged(null);

    expect(callbackRef).toHaveBeenNthCalledWith(1, element);
    expect(callbackRef).toHaveBeenNthCalledWith(2, null);
  });
});
