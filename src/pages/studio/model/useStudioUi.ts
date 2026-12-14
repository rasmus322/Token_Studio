import { ref } from 'vue'

import type { TokenId } from '@entities/token'

export const useStudioUi = () => {
  const selectedTokenId = ref<TokenId | null>(null)

  const selectToken = (id: TokenId): void => {
    selectedTokenId.value = id
  }

  return { selectedTokenId, selectToken }
}
