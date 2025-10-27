import { MapInput } from '@/components/form/MapInput'
import { MaxmindSchema } from '@/types/tailnet'
import { configStore } from '../store'

export default function MaxmindConfigContent() {
  const [maxmindConfig, setMaxmindConfig] = configStore.configObject.providers.maxmind.useState()

  return (
    <MapInput
      label="Maxmind"
      card={false}
      schema={MaxmindSchema.definitions.MaxmindConfig}
      value={maxmindConfig}
      onChange={setMaxmindConfig}
    />
  )
}
