import { useRoadMap } from '@/data';
import { CreateRoadMapRequest } from '@/model';
import { Stepper } from '@/presentation/atomic/organisms';
import {
  CreateRoadMapStep1,
  CreateRoadMapStep2,
  PrivateScreenTemplate,
} from '@/presentation/atomic/templates';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

export default function CreateRoadMap() {
  const { setCreateRoadMapRequest } = useRoadMap();

  const [step, setStep] = useState<number>(1);
  const totalSteps = 2;

  const go = (n: number) => setStep(Math.max(1, Math.min(totalSteps, n)));
  const next = () => go(step + 1);
  const prev = () => go(step - 1);
  const resetFlow = () => {
    go(1);
  };

  useEffect(() => {
    return () => {
      setCreateRoadMapRequest({} as CreateRoadMapRequest);
    };
  }, []);

  return (
    <PrivateScreenTemplate title="Cadastro de Roteiro">
      <View
        style={{
          flex: 1,
        }}
      >
        <Stepper step={step} title={`Etapa ${step}`} total={totalSteps} />
        {step === 1 && <CreateRoadMapStep1 next={next} />}
        {step === 2 && <CreateRoadMapStep2 finish={resetFlow} prev={prev} />}
      </View>
    </PrivateScreenTemplate>
  );
}
