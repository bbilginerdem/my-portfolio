import { serializeJsonLd } from "@/lib/structured-data";

type JsonLdProps = {
	data: unknown;
};

export default function JsonLd({ data }: Readonly<JsonLdProps>) {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
		/>
	);
}
