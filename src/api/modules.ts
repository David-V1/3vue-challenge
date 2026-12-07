import type { FeaturedProduct, Modules, Product } from "@/types/modules";
import { API_URL, apiGet } from "./client";

type ModulesResponse = Array<{
	module1?: { subContent: Product[] };
	module2?: FeaturedProduct;
}>;

export const getModules = async (signal?: AbortSignal): Promise<Modules> => {
	const json = (await apiGet(API_URL, signal)) as ModulesResponse;

	const featuredProduct = json.find((item) => item.module2)?.module2;
	const productCollection = json.find((item) => item.module1)?.module1?.subContent;

	if (!featuredProduct || !productCollection) {
		throw new Error("Invalid modules response: module1 or module2 is missing");
	}

	return { featuredProduct, productCollection };
};
