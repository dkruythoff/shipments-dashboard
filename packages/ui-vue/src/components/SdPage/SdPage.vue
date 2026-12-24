<script setup lang="ts">
import { type SdPageProps } from "./SdPage.types";
import { SdHeader, SdLayout, SdNavigation } from "..";

defineProps<SdPageProps>();
</script>

<template>
	<SdLayout data-testid="sd-page">
		<template #aside>
			<SdNavigation v-if="navigation" v-bind="navigation" />
		</template>
		<template #header>
			<SdHeader>
				<slot name="header"></slot>
			</SdHeader>
		</template>
		<template #main>
			<div class="sd-page__main">
				<slot></slot>
			</div>
		</template>
	</SdLayout>
</template>
