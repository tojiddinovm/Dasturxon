import { Screen } from '@/components/ui';
import { useApp } from '@/state';

export default function KitchenScreen() {
  const { t } = useApp();
  return <Screen title={t('kitchen')}>{null}</Screen>;
}
