import { renderHook, act, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCharm } from '../hooks/useCharm';

function todayString(): string {
  return new Date().toISOString().split('T')[0];
}

describe('useCharm', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
  });

  it('starts in loading then resolves to idle when no charm stored', async () => {
    const { result } = renderHook(() => useCharm());
    expect(result.current.state).toBe('loading');
    await waitFor(() => expect(result.current.state).toBe('idle'));
  });

  it('resolves to charmed when today charm is stored', async () => {
    await AsyncStorage.setItem('gla-ray-charm', JSON.stringify({ date: todayString() }));
    const { result } = renderHook(() => useCharm());
    await waitFor(() => expect(result.current.state).toBe('charmed'));
  });

  it('resolves to idle when stored date is not today', async () => {
    await AsyncStorage.setItem('gla-ray-charm', JSON.stringify({ date: '2020-01-01' }));
    const { result } = renderHook(() => useCharm());
    await waitFor(() => expect(result.current.state).toBe('idle'));
  });

  it('transitions to charmed state after generateCharm()', async () => {
    const { result } = renderHook(() => useCharm());
    await waitFor(() => expect(result.current.state).toBe('idle'));

    await act(async () => {
      await result.current.generateCharm();
    });

    expect(result.current.state).toBe('charmed');
  });

  it('persists today date to AsyncStorage after generateCharm()', async () => {
    const { result } = renderHook(() => useCharm());
    await waitFor(() => expect(result.current.state).toBe('idle'));

    await act(async () => {
      await result.current.generateCharm();
    });

    const stored = await AsyncStorage.getItem('gla-ray-charm');
    expect(JSON.parse(stored!).date).toBe(todayString());
  });

  it('defaults to idle when AsyncStorage throws on read', async () => {
    jest.spyOn(AsyncStorage, 'getItem').mockRejectedValueOnce(new Error('disk error'));
    const { result } = renderHook(() => useCharm());
    await waitFor(() => expect(result.current.state).toBe('idle'));
  });

  it('still transitions to charmed even when AsyncStorage write fails', async () => {
    const { result } = renderHook(() => useCharm());
    await waitFor(() => expect(result.current.state).toBe('idle'));

    jest.spyOn(AsyncStorage, 'setItem').mockRejectedValueOnce(new Error('disk full'));

    await act(async () => {
      await result.current.generateCharm();
    });

    expect(result.current.state).toBe('charmed');
  });
});
