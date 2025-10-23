import { useState } from 'react';
import { api } from '../../api/client';
import { validateWords } from '../../utils/validators';
import { Input } from '../../elements/Input';
import { Button } from '../../elements/Button';
import { actions, form } from './WordForm.styles';
import Cookies from 'js-cookie';
import { useUI } from '../../store/ui';

export function WordForm({ onJob }: { onJob: (jobId: string, totalChunks: number) => void }) {
  const [wordsInput, setWordsInput] = useState<string>('why, if, when');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const words = validateWords(wordsInput);
  const { showToast } = useUI.getState();

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordInput(event.target.value);
  };

  const createJob = async () => {
    try {
      const resp = await api('/jobs', { method: 'POST', body: { words } });
      if (resp.cached) {
        showToast({ title: 'Result served from cache', kind: 'success' });
        onJob('', 0);
        window.dispatchEvent(new CustomEvent('drac:cached', { detail: resp.counts }));
        return;
      }
      showToast({ title: 'Job created', kind: 'success' });
      onJob(resp.jobId, resp.totalChunks);
    } catch (e: any) {
      showToast({ title: `Error:  'failed'}`, kind: 'error' });
    }
  };

  async function login(password: string) {
    await api('/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: { password },
    });

    showToast({ title: 'Login successful:', kind: 'success' });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const auth = Cookies.get('authToken');

    if (!passwordInput && !auth) {
      console.log('yes');
      return showToast({ title: 'Please enter password', kind: 'error' });
    }
    if (!words.length) return showToast({ title: 'Please enter words', kind: 'error' });

    if (!auth) {
      await login(passwordInput);
      await createJob();
    } else {
      await createJob();
    }
  }

  return (
    <form onSubmit={submit} css={form}>
      <Input
        type="password"
        value={passwordInput}
        onChange={handlePasswordChange}
        placeholder="Enter password"
      />
      <Input
        placeholder="Enter words separated by comma or space"
        value={wordsInput}
        onChange={(e) => setWordsInput(e.target.value)}
      />
      <div css={actions}>
        <Button type="submit" style={{ marginLeft: 8 }}>
          Count
        </Button>
      </div>
    </form>
  );
}
