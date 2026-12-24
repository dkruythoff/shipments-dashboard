import {
	createRouter,
	createWebHistory,
	type RouteRecordRaw,
} from "vue-router";
import { ViewShipments } from "../views";

const routes: RouteRecordRaw[] = [
	{
		path: "/",
		redirect: "/shipments",
		children: [
			{
				path: "shipments",
				component: ViewShipments,
			},
		],
	},
];

export const router = createRouter({
	history: createWebHistory(),
	routes,
});
