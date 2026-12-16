import { Screen } from '@/components/ui';
import { useApp } from '@/state';

export default function VisitScreen() {
  const { t } = useApp();
  return <Screen title={t('book')}>{null}</Screen>;
}
