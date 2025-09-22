"use client";

import {
	Container,
	Grid,
	GridItem,
	Flex,
	Box,
	Text,
	Heading,
} from "@chakra-ui/react";

export default function Statistics() {
	return (
		<Container
			py={5}
			maxW={"container.lg"}>
			<Grid
				templateColumns={{
					base: "repeat(1, 1fr)",
					sm: "repeat(2, 1fr)",
					md: "repeat(4, 1fr)",
				}}
				gap={6}>
				<GridItem
					w="100%"
					colSpan={{ base: 1, sm: 2, md: 2 }}>
					<Heading as={"h2"}> O Agendo Já ajudou {""}</Heading>
				</GridItem>
				<GridItem w="100%">
					<Flex flexDirection={"column"}>
						<Text
							fontSize={"4xl"}
							fontWeight={"bold"}>
							80%
						</Text>
						<Box fontSize={"sm"}>
							das pessoas perdem prazos porque não têm uma agenda centralizada.
							Com o Agendo Já, você mantém tudo organizado em um só lugar,
							facilitando a gestão do seu tempo e aumentando sua produtividade.
						</Box>
					</Flex>
				</GridItem>
				<GridItem w="100%">
					<Flex flexDirection={"column"}>
						<Text
							fontSize={"4xl"}
							fontWeight={"bold"}>
							20%
						</Text>
						<Box fontSize={"sm"}>
							das pessoas que usam agendas digitais relatam maior satisfação com
							o uso de ferramentas digitais para agendar seus compromissos.
						</Box>
					</Flex>
				</GridItem>
			</Grid>
		</Container>
	);
}
