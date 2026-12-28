/** biome-ignore-all lint/suspicious/useIterableCallbackReturn: <It will stay like this until the project cards are available.> */
/** biome-ignore-all lint/suspicious/noArrayIndexKey: <It will stay like this until the project cards are available.> */
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CardSection() {
	return (
		<section className="flex flex-col md:flex-row gap-8">
			{Array.from({ length: 3 }, () => {}).map((_, i) => {
				return (
					<Card
						className="border border-border h-117 rounded-4xl bg-transparent"
						key={i}
					>
						<CardHeader className="flex-1 text-center flex items-center justify-center font-bold">
							imagem de demonstração
						</CardHeader>
						<CardContent>
							<CardTitle className="text-foreground font-bold">Lorem ipsum dolor sit amet.</CardTitle>
							<CardDescription className="text-secondary-foreground">
								Lorem ipsum dolor sit amet consectetur adipiscing elit. Dolor sit amet consectetur
								adipiscing elit quisque faucibus.
							</CardDescription>
						</CardContent>
					</Card>
				);
			})}
		</section>
	);
}
