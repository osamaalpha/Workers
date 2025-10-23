import { toastCard, toasterLayer } from './Toaster.styles';
import { useUI } from '../../store/ui';

export function Toaster() {
  const { toasts } = useUI();

  return (
    <div css={toasterLayer}>
      {toasts.map(
        (i) =>
          i && (
            <div key={i.title} css={i.kind && toastCard(i.kind)} role="status" aria-live="polite">
              {i.title}
            </div>
          ),
      )}
    </div>
  );
}
