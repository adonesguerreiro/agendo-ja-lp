"use client";
import { Box, SimpleGrid, Icon } from "@chakra-ui/react";
import { FcClock, FcCalendar, FcBullish } from "react-icons/fc";

import Feature from "./Feature";

export default function Features() {
	return (
		<Box p={4}>
			<SimpleGrid
				columns={{ base: 1, md: 3 }}
				spacing={10}>
				<Feature
					icon={
						<Icon
							as={FcClock}
							w={10}
							h={10}
						/>
					}
					title={"Organização sem dor de cabeça"}
					text={
						"Chega de anotar horários no papel ou esquecer compromissos. Seus clientes podem agendar online e você mantém tudo no mesmo lugar."
					}
				/>
				<Feature
					icon={
						<Icon
							as={FcCalendar}
							w={10}
							h={10}
						/>
					}
					title={"Agenda sempre atualizada"}
					text={
						"Você define os dias e horários disponíveis, e seus clientes só veem o que realmente está livre. Nada de sobreposição ou confusão."
					}
				/>
				<Feature
					icon={
						<Icon
							as={FcBullish}
							w={10}
							h={10}
						/>
					}
					title={"Mais clientes, menos tempo perdido"}
					text={
						"Ao permitir que seus clientes agendem sozinhos, você ganha tempo para atender melhor e foca no que realmente importa: o serviço."
					}
				/>
			</SimpleGrid>
		</Box>
	);
}
