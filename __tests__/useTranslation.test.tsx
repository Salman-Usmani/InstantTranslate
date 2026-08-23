/**
 * @format
 */

import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { useTranslation, UseTranslationResult } from '../src/screens/search/hooks/useTranslation';
import { Translator } from '../src/services/translator';

type HookState = UseTranslationResult;

function makeTranslator(
  impl: (text: string, targetLang: string, sourceLang?: string) => Promise<string>,
): Translator {
  return { translate: impl };
}

describe('useTranslation retry', () => {
  let stateRef: { current?: HookState };

  function renderHarness(translator: Translator) {
    stateRef = {};
    function Harness() {
      const state = useTranslation(translator);
      stateRef.current = state;
      return null;
    }
    return act(async () => {
      ReactTestRenderer.create(<Harness />);
    });
  }

  test('retry re-runs the failed request and clears the error on success', async () => {
    let calls = 0;
    const translator = makeTranslator(() => {
      calls += 1;
      if (calls === 1) {
        return Promise.reject(new Error('network down'));
      }
      return Promise.resolve('hello');
    });

    await renderHarness(translator);
    await act(async () => {
      await stateRef.current?.translate('hola', 'en', 'es');
    });
    expect(stateRef.current?.error).toBe('network down');
    expect(stateRef.current?.translation).toBe('');
    expect(calls).toBe(1);

    await act(async () => {
      await stateRef.current?.retry();
    });
    expect(stateRef.current?.error).toBeNull();
    expect(stateRef.current?.translation).toBe('hello');
    expect(calls).toBe(2);
  });

  test('retry is a no-op when no request was attempted', async () => {
    const translate = jest.fn(() => Promise.resolve('unused'));
    const translator = makeTranslator(translate);

    await renderHarness(translator);
    await act(async () => {
      await stateRef.current?.retry();
    });

    expect(translate).not.toHaveBeenCalled();
    expect(stateRef.current?.error).toBeNull();
  });

  test('retry replays the exact original request parameters', async () => {
    const calls: Array<[string, string, string | undefined]> = [];
    let failFirst = true;
    const translator = makeTranslator((text, targetLang, sourceLang) => {
      calls.push([text, targetLang, sourceLang]);
      if (failFirst) {
        failFirst = false;
        return Promise.reject(new Error('boom'));
      }
      return Promise.resolve('ok');
    });

    await renderHarness(translator);
    await act(async () => {
      await stateRef.current?.translate('hola', 'en', 'es');
    });
    // A subsequent no-op submit must not overwrite the stored request.
    await act(async () => {
      await stateRef.current?.translate('   ', 'en', 'es');
    });

    await act(async () => {
      await stateRef.current?.retry();
    });

    expect(calls).toEqual([
      ['hola', 'en', 'es'],
      ['hola', 'en', 'es'],
    ]);
  });

  test('a newer request replaces the one a retry would replay', async () => {
    const calls: Array<[string, string, string | undefined]> = [];
    let failFirst = true;
    const translator = makeTranslator((text, targetLang) => {
      calls.push([text, targetLang, undefined]);
      if (failFirst) {
        failFirst = false;
        return Promise.reject(new Error('boom'));
      }
      return Promise.resolve(`translated:${text}`);
    });

    await renderHarness(translator);
    await act(async () => {
      await stateRef.current?.translate('first', 'en');
    });
    await act(async () => {
      await stateRef.current?.translate('second', 'en');
    });
    await act(async () => {
      await stateRef.current?.retry();
    });

    expect(stateRef.current?.translation).toBe('translated:second');
    expect(calls).toEqual([
      ['first', 'en', undefined],
      ['second', 'en', undefined],
      ['second', 'en', undefined],
    ]);
  });

  test('retry is ignored while a request is already loading', async () => {
    let resolveFirst: ((value: string) => void) | undefined;
    const firstCall = new Promise<string>((resolve) => {
      resolveFirst = resolve;
    });
    let calls = 0;
    const translator = makeTranslator(() => {
      calls += 1;
      if (calls === 1) {
        return firstCall;
      }
      return Promise.resolve('done');
    });

    await renderHarness(translator);
    let pending!: Promise<void>;
    await act(async () => {
      pending = stateRef.current!.translate('hola', 'en');
    });
    expect(stateRef.current?.loading).toBe(true);

    await act(async () => {
      await stateRef.current?.retry();
      await stateRef.current?.retry();
    });
    expect(calls).toBe(1);

    await act(async () => {
      resolveFirst?.('hello');
      await pending;
    });
    expect(stateRef.current?.loading).toBe(false);
    expect(stateRef.current?.translation).toBe('hello');
  });
});
