<script setup lang="ts">
import { computed, ref } from "vue";
import {
	SdPageShipmentsList,
	type SdNavigationProps,
	type SdPageShipmentsListProps,
	type SdTableProps,
} from "@shipments/ui-vue";
import * as api from "../../api";
import { useRouter } from "vue-router";
import type { Shipment } from "@shipments/types";

const router = useRouter();

const navigationData: SdNavigationProps = {
	nodes: [
		{
			label: "Shipments",
			action: () => router.push("/shipments"),
		},
	],
};

const shipments = ref<Shipment[]>([]);
api.shipments.getAll().then((res) => (shipments.value = res));

const tableData = computed<SdTableProps | undefined>(() => {
	if (!shipments.value.length) return undefined;

	const head: SdTableProps["head"] = [
		{ cells: Object.keys(shipments.value[0]) },
	];
	const body: SdTableProps["body"] = shipments.value.map((entry) => ({
		cells: Object.values(entry).map((value) => value ?? ""),
	}));

	return {
		body,
		head,
	};
});

const shipmentListData = computed((): SdPageShipmentsListProps => {
	return {
		shipments: tableData.value,
		navigation: navigationData,
	};
});
</script>

<template>
	<SdPageShipmentsList v-bind="shipmentListData" />
</template>
