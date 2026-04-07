---
layout: page
---

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vitepress'
const router = useRouter()
onMounted(() => {
  router.go('/CodingAgents/PartI-Foundations-01-Introduction-Philosophy')
})
</script>
