<script setup lang="ts">
import { type SdPageShipmentsListProps } from "./SdPageShipmentsList.types";
import { SdPage, SdTable } from "..";

defineProps<SdPageShipmentsListProps>();
</script>

<template>
	<SdPage
		:navigation
		data-testid="sd-page-shipments-list"
		class="sd-page-shipments-list"
	>
		<template #header>Shipment dashboard</template>
		<SdTable v-if="shipments" v-bind="shipments" />
	</SdPage>
</template>
