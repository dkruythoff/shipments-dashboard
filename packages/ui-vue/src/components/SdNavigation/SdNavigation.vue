<script setup lang="ts">
import type { SdNavigationProps } from "./SdNavigation.types";

defineProps<SdNavigationProps>();
</script>

<template>
	<ul v-if="nodes.length" class="sd-navigation" data-testid="sd-navigation">
		<li
			v-for="node in nodes"
			:class="[
				'sd-navigation__item',
				{ 'sd-navigation__item--active': node.active },
			]"
		>
			<component
				:is="node.href ? 'a' : 'button'"
				:href="node.href"
				@click="node.action"
			>
				{{ node.label }}
			</component>
		</li>
	</ul>
</template>
