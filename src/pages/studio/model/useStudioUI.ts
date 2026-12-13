import { ref } from 'vue'

import type { TokenId } from '@entities/token'

export const useStudioUI = () => {
  const selectedTokenId = ref<TokenId | null>(null)

  const selectToken = (id: TokenId): void => {
    selectedTokenId.value = id
  }

  return { selectedTokenId, selectToken }
}
