import { useBroker } from '@/data/Broker';
import {
  BrokerForm,
  PrivateScreenTemplate,
} from '@/presentation/atomic/templates';
import { CreateBrokerSchemaProps } from '@/presentation/validators/Broker';
import { removeMask } from '@/utils/removeMask';

export default function CreateBroker() {
  const { createBroker } = useBroker();

  const onSubmit = (data: CreateBrokerSchemaProps) => {
    createBroker({
      active: data.active,
      name: data.name,
      cnpj: removeMask(data.cnpj),
      responsibleName: data.responsibleName,
      address: {
        city: data.address.city,
        neighborhood: data.address.neighborhood,
        number: data.address.number,
        state: data.address.state,
        street: data.address.street,
        zipCode: data.address.zipCode,
        complement: data.address.complement,
      },
      phoneNumber: data.phoneNumber,
      susep: data.susep,
      image: data.image,
    });
  };

  return (
    <PrivateScreenTemplate title="Corretoras">
      <BrokerForm onSubmit={onSubmit} />
    </PrivateScreenTemplate>
  );
}
